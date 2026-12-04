import {NextRequest} from "next/server";
import {authenticate,authResponse,sameOrigin,supabaseConfig} from "../../../lib/eduverso-auth";
export const runtime="nodejs";
export const dynamic="force-dynamic";
const GA_ID="G-SVKWQGPTND";
const campaignStart=Date.parse("2026-12-04T12:00:00Z");
type EventName="atlas_email_confirmed"|"atlas_first_access";
type Delivery="recorded"|"not_configured"|"missing_client"|"http_accepted"|"failed";
const validClient=(v:unknown):v is string=>typeof v==="string"&&/^\d{1,20}\.\d{1,20}$/.test(v);
const validSession=(v:unknown):v is string=>typeof v==="string"&&/^\d{1,16}$/.test(v);
export async function POST(request:NextRequest){
 try{
  if(!sameOrigin(request))return authResponse(request,{ok:false},403);
  const session=await authenticate(request);
  if(!session)return authResponse(request,{ok:false},401);
  const user=session.user;
  const created=Date.parse(user.created_at||""),confirmed=Date.parse(user.email_confirmed_at||"");
  // Only new, confirmed Atlas cohort accounts; no permission changes.
  if(user.user_metadata?.app!=="eduverso"||user.user_metadata?.signup_source!=="atlas_gratuito"||!Number.isFinite(created)||created<campaignStart||!Number.isFinite(confirmed)||confirmed<created)return authResponse(request,{ok:true,ignored:true},200,session);
  const raw=await request.text();
  if(raw.length>2048)return authResponse(request,{ok:false},413,session);
  let input;try{input=JSON.parse(raw)}catch{return authResponse(request,{ok:false},400,session)}
  if(input?.analyticsConsent!==true||!["confirmed","first_access"].includes(input?.kind))return authResponse(request,{ok:true,ignored:true},200,session);
  const key=process.env.SUPABASE_SERVICE_ROLE_KEY;
  if(!key)return authResponse(request,{ok:false},503,session);
  const {url}=supabaseConfig(),table=url+"/rest/v1/eduverso_atlas_acquisition_events";
  const headers={apikey:key,...(key.startsWith("sb_secret_")?{}:{Authorization:"Bearer "+key}),"Content-Type":"application/json"};
  const events:EventName[]=input.kind==="first_access"?["atlas_email_confirmed","atlas_first_access"]:["atlas_email_confirmed"];
  const secret=process.env.EDUVERSO_GA4_MEASUREMENT_PROTOCOL_SECRET;
  const client=validClient(input.clientId)?input.clientId:null;
  const sessionId=validSession(input.sessionId)?input.sessionId:null;
  const claims=await fetch(table+"?on_conflict=user_id,event_name",{method:"POST",headers:{...headers,Prefer:"resolution=ignore-duplicates,return=representation"},body:JSON.stringify(events.map(event_name=>({user_id:user.id,event_name}))),cache:"no-store",signal:AbortSignal.timeout(3000)});
  if(!claims.ok)return authResponse(request,{ok:false},503,session);
  const rows=await claims.json() as Array<{event_name:EventName}>;
  if(!Array.isArray(rows))return authResponse(request,{ok:false},503,session);
  const newlyClaimed=events.filter(name=>rows.some(r=>r.event_name===name));
  if(!newlyClaimed.length)return authResponse(request,{ok:true,duplicate:true},200,session);
  let delivery:Delivery=!secret?"not_configured":!client?"missing_client":"recorded";
  if(secret&&client){
   // No user_id, email, name, password, click ID or transaction data leaves the app.
   const endpoint=new URL("https://www.google-analytics.com/mp/collect");
   endpoint.searchParams.set("measurement_id",GA_ID);endpoint.searchParams.set("api_secret",secret);
   try{
    const response=await fetch(endpoint,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({client_id:client,consent:{ad_user_data:"DENIED",ad_personalization:"DENIED"},events:newlyClaimed.map(name=>({name,params:{acquisition_product:"atlas_gratuito",engagement_time_msec:1,...(sessionId?{session_id:sessionId}:{})}}))}),signal:AbortSignal.timeout(3000),cache:"no-store"});
    delivery=response.ok?"http_accepted":"failed";
   }catch{delivery="failed"}
  }
  // Record transport state; do not retry an ambiguous send and inflate conversions.
  await fetch(table+"?user_id=eq."+encodeURIComponent(user.id)+"&event_name=in.("+newlyClaimed.join(",")+")",{method:"PATCH",headers:{...headers,Prefer:"return=minimal"},body:JSON.stringify({delivery_state:delivery}),cache:"no-store",signal:AbortSignal.timeout(3000)}).catch(()=>null);
  return authResponse(request,{ok:true,recorded:newlyClaimed.length,delivery},200,session);
 }catch{return authResponse(request,{ok:false},503)}
}

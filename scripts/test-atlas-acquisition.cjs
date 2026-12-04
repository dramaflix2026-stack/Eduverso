const assert=require("node:assert/strict");
const fs=require("node:fs"),path=require("node:path"),vm=require("node:vm"),ts=require("typescript");
const code=fs.readFileSync(path.join(__dirname,"../app/api/marketing/atlas-event/route.ts"),"utf8");
const compiled=ts.transpileModule(code,{compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2022},reportDiagnostics:true});
assert.ok(!compiled.diagnostics?.some(d=>d.category===ts.DiagnosticCategory.Error));
let session=null,origin=true,rows=new Set(),deliveries=[],googleCalls=[],dbCalls=0,gaStatus=true;
const env={SUPABASE_SERVICE_ROLE_KEY:"test-key"};
const auth={sameOrigin:()=>origin,authenticate:async()=>session,authResponse:(_,body,status=200)=>({body,status}),supabaseConfig:()=>({url:"https://test.supabase.co"})};
async function fakeFetch(url,opts){
 const u=String(url);if(u.startsWith("https://www.google-analytics.com/")){googleCalls.push(JSON.parse(opts.body));return {ok:gaStatus}}
 dbCalls++;if(opts.method==="POST"){const body=JSON.parse(opts.body),fresh=body.filter(r=>{const k=r.user_id+":"+r.event_name;if(rows.has(k))return false;rows.add(k);return true});return {ok:true,json:async()=>fresh}}
 if(opts.method==="PATCH"){deliveries.push(JSON.parse(opts.body).delivery_state);return {ok:true}}
 throw Error("Unexpected request");
}
const exportsObj={};vm.runInNewContext(compiled.outputText,{exports:exportsObj,require:()=>auth,process:{env},fetch:fakeFetch,URL,AbortSignal});
const post=(body)=>exportsObj.POST({text:async()=>JSON.stringify(body)});
const user=(id,source="atlas_gratuito",confirmed="2026-12-04T13:05:00Z",created="2026-12-04T13:00:00Z")=>({user:{id,created_at:created,email_confirmed_at:confirmed,user_metadata:{app:"eduverso",signup_source:source}}});
(async()=>{
 assert.equal((await post({kind:"confirmed",analyticsConsent:true})).status,401);
 origin=false;assert.equal((await post({})).status,403);origin=true;
 session=user("a","enem_gratuito");assert.equal((await post({kind:"first_access",analyticsConsent:true})).body.ignored,true);
 session=user("a","atlas_gratuito",null);assert.equal((await post({kind:"confirmed",analyticsConsent:true})).body.ignored,true);
 session=user("a","atlas_gratuito","2026-12-04T13:00:00Z","2026-12-03T13:00:00Z");assert.equal((await post({kind:"confirmed",analyticsConsent:true})).body.ignored,true);
 session=user("a");assert.equal((await post({kind:"confirmed",analyticsConsent:false})).body.ignored,true);assert.equal(dbCalls,0);
 let r=await post({kind:"confirmed",analyticsConsent:true});assert.equal(r.body.recorded,1);assert.equal(r.body.delivery,"not_configured");
 r=await post({kind:"confirmed",analyticsConsent:true});assert.equal(r.body.duplicate,true);
 r=await post({kind:"first_access",analyticsConsent:true});assert.equal(r.body.recorded,1);assert.equal(rows.size,2);
 env.EDUVERSO_GA4_MEASUREMENT_PROTOCOL_SECRET="mock-secret";session=user("b");
 r=await post({kind:"first_access",analyticsConsent:true,clientId:"123456789.123456789",sessionId:"1796389200",email:"not-sent@example.com"});
 assert.equal(r.body.recorded,2);assert.equal(r.body.delivery,"http_accepted");assert.equal(googleCalls.length,1);
 assert.equal(googleCalls[0].events.length,2);assert.equal(googleCalls[0].client_id,"123456789.123456789");
 assert.equal(googleCalls[0].consent.ad_user_data,"DENIED");
 assert.ok(!JSON.stringify(googleCalls[0]).includes("not-sent@example.com"));assert.ok(!("user_id" in googleCalls[0]));
 await post({kind:"first_access",analyticsConsent:true,clientId:"123456789.123456789"});assert.equal(googleCalls.length,1);
 session=user("c");r=await post({kind:"confirmed",analyticsConsent:true,clientId:"malformed"});assert.equal(r.body.delivery,"missing_client");assert.equal(googleCalls.length,1);
 session=user("d");gaStatus=false;r=await post({kind:"confirmed",analyticsConsent:true,clientId:"123.456"});assert.equal(r.body.delivery,"failed");
 await post({kind:"confirmed",analyticsConsent:true,clientId:"123.456"});assert.equal(googleCalls.length,2);
 console.log("Atlas acquisition: authorization, consent, cohort, deduplication, privacy and delivery checks passed.");
})().catch(e=>{console.error(e);process.exitCode=1});

"use client";
import {ANALYTICS_KEY,readChoice} from "../commercial-attribution";
const KEY="eduverso-atlas-ga-session-v1";
export async function observeAtlasAcquisition(kind:"confirmed"|"first_access"){
 if(readChoice(ANALYTICS_KEY)!=="accepted")return;
 try{
  let attribution:{clientId?:string;sessionId?:string;at?:number}={};
  try{const stored=JSON.parse(localStorage.getItem(KEY)||"{}");if(typeof stored?.at==="number"&&Date.now()-stored.at>=0&&Date.now()-stored.at<24*60*60*1000)attribution=stored;}catch{}
  await fetch("/api/marketing/atlas-event",{method:"POST",credentials:"same-origin",headers:{"Content-Type":"application/json"},body:JSON.stringify({kind,analyticsConsent:true,clientId:attribution.clientId,sessionId:attribution.sessionId}),keepalive:true,signal:AbortSignal.timeout(2500)});
 }catch{/* Analytics must never block authentication or studying. */}
}

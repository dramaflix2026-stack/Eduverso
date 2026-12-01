// Attribution is restricted to explicit consent and a small commercial allowlist.
export const ANALYTICS_KEY="eduverso-ga4-consent-v1";
export const MARKETING_KEY="eduverso-marketing-consent-v1";
export const CONSENT_EVENT="eduverso-consent-change";
const SESSION="eduverso-attribution-v1";
type Choice="accepted"|"declined";
const memory:Record<string,Choice|undefined>={};
let cached:Record<string,string>={};
const utms=["utm_source","utm_medium","utm_campaign","utm_content","utm_term","src","sck"];
const adIds=["gclid","gbraid","wbraid","fbclid"];
function valid(value:string|null){return value!==null&&value.length>0&&value.length<=250&&/^[\p{L}\p{N} _.,+:/%~-]+$/u.test(value)&&!value.includes("://")?value:null}
export function readChoice(key:string):Choice|null{
 if(typeof window==="undefined")return null;
 try{const v=localStorage.getItem(key);if(v==="accepted"||v==="declined")return v}catch{}
 return memory[key]||null;
}
export function saveChoice(key:string,value:Choice){
 memory[key]=value;try{localStorage.setItem(key,value)}catch{}
 captureAttribution();
 window.dispatchEvent(new Event(CONSENT_EVENT));
}
function allowedKeys(){
 const analytics=readChoice(ANALYTICS_KEY)==="accepted",marketing=readChoice(MARKETING_KEY)==="accepted";
 return [...(analytics||marketing?utms:[]),...(marketing?adIds:[])];
}
export function captureAttribution(){
 if(typeof window==="undefined")return {};
 const keys=allowedKeys();
 let previous:Record<string,string>=cached;
 try{const parsed=JSON.parse(sessionStorage.getItem(SESSION)||"{}");if(parsed&&typeof parsed==="object"&&!Array.isArray(parsed))previous=parsed}catch{}
 const params=new URLSearchParams(location.search);
 const hasNewCampaign=utms.some(k=>params.has(k))||adIds.some(k=>params.has(k));
 const next:Record<string,string>={};
 for(const k of keys){const v=valid(params.get(k))||(!hasNewCampaign?valid(typeof previous[k]==="string"?previous[k]:null):null);if(v)next[k]=v}
 cached=next;
 try{if(Object.keys(next).length)sessionStorage.setItem(SESSION,JSON.stringify(next));else sessionStorage.removeItem(SESSION)}catch{}
 return next;
}
export function checkoutHref(base:string){
 const url=new URL(base);
 if(url.protocol!=="https:"||url.hostname!=="pay.kiwify.com.br")return base;
 const tags=captureAttribution();
 for(const [k,v] of Object.entries(tags))if(!url.searchParams.has(k))url.searchParams.set(k,v);
 return url.toString();
}
export function analyticsPageLocation(base:string){
 const url=new URL(base);
 const input=new URLSearchParams(location.search);
 // Only current page campaign parameters: never reattribute internal navigation.
 for(const k of allowedKeys()){
  if(k==="fbclid"||k==="src"||k==="sck")continue;
  const v=valid(input.get(k));if(v)url.searchParams.set(k,v);
 }
 return url.toString();
}

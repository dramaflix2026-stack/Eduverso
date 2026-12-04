/* Atlas public landing — consent-gated, same GA4 property as Eduverso. */
(function(){
 "use strict";
 if(location.origin!=="https://eduversoai.com.br"||location.pathname.replace(/\/$/,"")!=="/atlas-gratuito"||window.__eduversoAtlasMeasurement)return;
 window.__eduversoAtlasMeasurement=true;
 const GA="G-SVKWQGPTND", AK="eduverso-ga4-consent-v1", MK="eduverso-marketing-consent-v1", SESSION="eduverso-attribution-v1";
 const utms=["utm_source","utm_medium","utm_campaign","utm_content","utm_term","src","sck"], ids=["gclid","gbraid","wbraid","fbclid"];
 let a=null,m=null,loaded=false,viewed=false;
 function read(k){try{const v=localStorage.getItem(k);return v==="accepted"||v==="declined"?v:null}catch{return null}}
 function write(k,v){try{localStorage.setItem(k,v)}catch{}}
 function valid(v){return typeof v==="string"&&v.length>0&&v.length<=250&&/^[\p{L}\p{N} _.,+:/%~-]+$/u.test(v)&&!v.includes("://")?v:null}
 function capture(){
  const params=new URLSearchParams(location.search);
  let previous={};try{previous=JSON.parse(sessionStorage.getItem(SESSION)||"{}")||{}}catch{}
  const next={},fresh=[...utms,...ids].some(k=>params.has(k));
  for(const k of [...(a==="accepted"||m==="accepted"?utms:[]),...(m==="accepted"?ids:[])]){
   const v=valid(params.get(k))||(!fresh?valid(previous[k]):null);if(v)next[k]=v;
  }
  try{if(Object.keys(next).length)sessionStorage.setItem(SESSION,JSON.stringify(next));else sessionStorage.removeItem(SESSION)}catch{}
  return next;
 }
 function pageLocation(){
  const u=new URL("https://eduversoai.com.br/atlas-gratuito"),p=new URLSearchParams(location.search);
  for(const k of [...(a==="accepted"?utms.filter(x=>x!=="src"&&x!=="sck"):[]),...(m==="accepted"?ids.filter(x=>x!=="fbclid"):[])]){
   const v=valid(p.get(k));if(v)u.searchParams.set(k,v);
  }return u.href;
 }
 function send(event,extra){if(a!=="accepted"||!loaded)return;window.gtag("event",event,{send_to:GA,page_location:pageLocation(),page_title:"Atlas Anatômico Gratuito | Eduverso",page_type:"atlas_gratuito",...extra});}
 function rememberGaSession(){
  if(a!=="accepted")return;
  const key="eduverso-atlas-ga-session-v1";
  window.gtag("get",GA,"client_id",function(clientId){
   if(a!=="accepted"||typeof clientId!=="string"||!/^\d{1,20}\.\d{1,20}$/.test(clientId))return;
   window.gtag("get",GA,"session_id",function(sessionId){
    if(a!=="accepted")return;
    try{localStorage.setItem(key,JSON.stringify({clientId,sessionId:String(sessionId||""),at:Date.now()}))}catch{}
   });
  });
 }
 function activate(){
  capture();
  window["ga-disable-"+GA]=a!=="accepted";
  if(a!=="accepted"){try{localStorage.removeItem("eduverso-atlas-ga-session-v1")}catch{}if(loaded)window.gtag("consent","update",{analytics_storage:"denied",ad_storage:"denied",ad_user_data:"denied",ad_personalization:"denied"});return}
  if(!loaded){
   window.dataLayer=window.dataLayer||[];
   window.gtag=window.gtag||function(){window.dataLayer.push(arguments)};
   window.gtag("consent","default",{analytics_storage:"denied",ad_storage:"denied",ad_user_data:"denied",ad_personalization:"denied"});
   window.gtag("consent","update",{analytics_storage:"granted",ad_storage:"denied",ad_user_data:"denied",ad_personalization:"denied"});
   window.gtag("js",new Date());
   let ref="";try{ref=new URL(document.referrer).origin}catch{}
   window.gtag("config",GA,{send_page_view:false,allow_google_signals:false,allow_ad_personalization_signals:false,page_location:pageLocation(),page_referrer:ref});
   const script=document.createElement("script");script.async=true;script.src="https://www.googletagmanager.com/gtag/js?id="+GA;document.head.appendChild(script);loaded=true;
  }else window.gtag("consent","update",{analytics_storage:"granted",ad_storage:"denied",ad_user_data:"denied",ad_personalization:"denied"});
  if(!viewed){viewed=true;send("page_view",{});send("atlas_landing_view",{});}rememberGaSession();
 }
 function mount(){
  a=read(AK);m=read(MK);activate();
  const root=document.createElement("div");root.id="eduverso-atlas-consent";
  root.style.cssText="position:fixed;left:12px;bottom:12px;z-index:10000;max-width:min(420px,calc(100vw - 24px));font:14px/1.45 system-ui,sans-serif;color:#f4efff";
  function render(open){
   root.replaceChildren();
   if(!open){const b=document.createElement("button");b.type="button";b.textContent="Cookies";b.style.cssText="background:#17152b;color:#fff;border:1px solid #7961a4;border-radius:8px;padding:7px 12px;cursor:pointer";b.onclick=()=>render(true);root.append(b);return}
   const p=document.createElement("section");p.setAttribute("aria-label","Preferências de cookies");p.style.cssText="background:#17152b;border:1px solid #7961a4;border-radius:14px;padding:16px;box-shadow:0 8px 28px #0008";
   const t=document.createElement("strong");t.textContent="Privacidade e cookies";
   const d=document.createElement("p");d.textContent="Com sua autorização, medimos visitas e cliques e, opcionalmente, a origem dos anúncios. O acesso gratuito funciona mesmo sem cookies opcionais.";
   p.append(t,d);
   for(const [label,analytics,marketing] of [["Recusar opcionais","declined","declined"],["Permitir análise","accepted","declined"],["Permitir análise e anúncios","accepted","accepted"]]){
    const b=document.createElement("button");b.type="button";b.textContent=label;b.style.cssText="display:block;width:100%;margin:6px 0;padding:9px;border-radius:7px;background:#29213e;color:#fff;border:1px solid #7961a4;cursor:pointer";
    b.onclick=()=>{a=analytics;m=marketing;write(AK,a);write(MK,m);activate();render(false)};p.append(b);
   }root.append(p);
  }
  document.body.append(root);render(a===null||m===null);
  document.addEventListener("click",function(e){
   const link=e.target instanceof Element?e.target.closest("a[href]"):null;if(!link)return;
   let u;try{u=new URL(link.href,location.href)}catch{return}
   if(u.origin===location.origin&&u.pathname==="/cadastro"&&u.searchParams.get("origem")==="atlas_gratuito"){
    const tags=capture();for(const [k,v] of Object.entries(tags))if(!u.searchParams.has(k))u.searchParams.set(k,v);
    link.href=u.href;send("atlas_signup_click",{placement:link.dataset.commercialPlacement||"other"});
   }else if(link.dataset.commercialAction==="demo_click")send("atlas_demo_click",{placement:link.dataset.commercialPlacement||"other"});
  },true);
 }
 if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",mount,{once:true});else mount();
})();

import {NextRequest} from "next/server";
const origins={medicina:"https://atlas-lp-preview-preview.up.railway.app","atlas-gratuito":"https://atlas-gratuito-preview-preview.up.railway.app"} as const;
export async function serveLanding(request:NextRequest,kind:keyof typeof origins,asset?:string){
 if(asset&&!/^[a-zA-Z0-9][a-zA-Z0-9_.-]*$/.test(asset))return new Response("Not found",{status:404});
 const upstream=await fetch(origins[kind]+(asset?"/assets/"+asset:"/")+request.nextUrl.search,{redirect:"error",cache:"no-store",signal:AbortSignal.timeout(20000)}).catch(()=>null);
 if(!upstream||!upstream.ok)return new Response("Página temporariamente indisponível",{status:upstream?.status===404?404:503});
 const headers=new Headers({"Content-Type":upstream.headers.get("content-type")||"application/octet-stream","X-Content-Type-Options":"nosniff","Cache-Control":asset?"public, max-age=3600":"no-store"});
 if(asset)return new Response(upstream.body,{headers});
 const canonical="https://eduversoai.com.br/"+kind;
 const title=kind==="medicina"?"Medicina | Eduverso":"Atlas Anatômico Gratuito | Eduverso";
 let html=(await upstream.text()).replaceAll("/assets/","/"+kind+"/assets/").replace(/<meta name="robots" content="noindex,nofollow">/i,'<link rel="canonical" href="'+canonical+'">').replace(/<title>[^<]*<\/title>/,"<title>"+title+"</title>");
 if(kind==="atlas-gratuito"&&!html.includes("/atlas-measurement.js"))html=html.replace(/<\/head>/i,'<script defer src="/atlas-measurement.js"></script></head>');
 headers.set("Content-Security-Policy","frame-ancestors 'none'; base-uri 'none'; object-src 'none'; form-action 'none'");
 return new Response(html,{headers});
}

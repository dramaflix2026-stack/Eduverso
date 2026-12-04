import {NextRequest,NextResponse} from "next/server";
import {authenticate,hasPaidAccess,writeTokens} from "./app/lib/eduverso-auth";
const enemPath="/plataforma?disciplina=ENEM%20e%20Vestibulares";
export async function proxy(request:NextRequest){
 const path=request.nextUrl.pathname;
 const api=path.startsWith("/api/");
 try{
  const session=await authenticate(request);
  if(!session)return api?NextResponse.json({error:"Autenticação necessária."},{status:401}):NextResponse.redirect(new URL("/entrar",request.url));
  const atlas=path==="/atlas-premium"||path.startsWith("/atlas-premium/");
  const paid=await hasPaidAccess(session);
  // signup_source selects a freely offered study experience, not a paid entitlement.
  // Only the explicit ENEM allowlist below can be opened by this preference.
  const enem=!paid&&session.user.user_metadata?.signup_source==="enem_gratuito";
  const enemPlatform=path==="/plataforma"||path==="/plataforma/";
  const enemWriting=path==="/redacao-premium"||path==="/redacao-premium/";
  const enemArchive=path==="/api/enem/catalog"||path==="/api/enem/pdf";
  const headers=new Headers(request.headers);
  // Always replace any client-supplied mode with the server-derived value.
  headers.set("x-eduverso-study-mode",paid?"paid":enem?"enem":"atlas");
  let response:NextResponse;
  if(paid||atlas&&!enem){
   response=NextResponse.next({request:{headers}});
  }else if(enem&&(enemPlatform||enemWriting||enemArchive)){
   if(enemPlatform&&request.nextUrl.searchParams.get("disciplina")!=="ENEM e Vestibulares"){
    response=NextResponse.redirect(new URL(enemPath,request.url));
   }else response=NextResponse.next({request:{headers}});
  }else{
   response=api?NextResponse.json({error:"Conteúdo exclusivo dos planos pagos."},{status:403}):NextResponse.redirect(new URL(enem?enemPath:"/atlas-premium",request.url));
  }
  if(session.renewed)writeTokens(response,session.renewed);
  return response;
 }catch{return api?NextResponse.json({error:"Acesso indisponível."},{status:503}):NextResponse.redirect(new URL("/entrar",request.url));}
}
export const config={matcher:["/plataforma/:path*","/api/medicina/:path*","/api/materiais/:path*","/api/estudos/:path*","/api/enem/catalog","/api/enem/pdf","/api/progresso","/redacao-premium/:path*","/atlas-premium/:path*"]};

import {NextRequest,NextResponse} from "next/server";
import {authenticate,hasPaidAccess,writeTokens} from "./app/lib/eduverso-auth";
export async function proxy(request:NextRequest){
 const api=request.nextUrl.pathname.startsWith("/api/");
 try{
  const session=await authenticate(request);
  const path=request.nextUrl.pathname;
  const enemRoute=path==="/plataforma/enem"||path==="/api/enem/catalog"||path==="/api/enem/pdf";
  if(!session)return api?NextResponse.json({error:"Autenticação necessária."},{status:401}):NextResponse.redirect(new URL(enemRoute?"/entrar?origem=enem_gratuito":"/entrar",request.url));
  const atlas=request.nextUrl.pathname==="/atlas-premium"||request.nextUrl.pathname.startsWith("/atlas-premium/");
  const writing=request.nextUrl.pathname==="/redacao-premium"||request.nextUrl.pathname.startsWith("/redacao-premium/");
  const freeWriting=writing&&process.env.EDUVERSO_REDACAO_FREE_ENABLED==="true"&&!!session.user.email_confirmed_at;
  const freeEnem=enemRoute&&process.env.EDUVERSO_REDACAO_FREE_ENABLED==="true"&&!!session.user.email_confirmed_at;
  const authorized=atlas||freeWriting||freeEnem||await hasPaidAccess(session);
  const response=authorized?NextResponse.next():api?NextResponse.json({error:"Conteúdo exclusivo dos planos pagos."},{status:403}):NextResponse.redirect(new URL("/atlas-premium",request.url));
  if(session.renewed)writeTokens(response,session.renewed);
  return response;
 }catch{return api?NextResponse.json({error:"Acesso indisponível."},{status:503}):NextResponse.redirect(new URL("/entrar",request.url));}
}
export const config={matcher:["/plataforma/:path*","/api/medicina/:path*","/api/materiais/:path*","/api/estudos/:path*","/api/enem/catalog","/api/enem/pdf","/api/progresso","/redacao-premium/:path*","/atlas-premium/:path*"]};

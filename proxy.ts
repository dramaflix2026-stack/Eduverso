import {NextRequest,NextResponse} from "next/server";
import {authenticate,hasPaidAccess,writeTokens} from "./app/lib/eduverso-auth";
export async function proxy(request:NextRequest){
 const api=request.nextUrl.pathname.startsWith("/api/");
 const strict=process.env.EDUVERSO_REQUIRE_PURCHASE==="true";
 try{
  const session=await authenticate(request);
  if(!session&&!strict)return NextResponse.next();
  if(!session)return api?NextResponse.json({error:"Autenticação necessária."},{status:401}):NextResponse.redirect(new URL("/entrar",request.url));
  const atlasFree=session.user.user_metadata?.signup_source==="atlas_gratuito";
  if(!strict&&!atlasFree){const response=NextResponse.next();if(session.renewed)writeTokens(response,session.renewed);return response;}
  const authorized=await hasPaidAccess(session);
  const response=authorized?NextResponse.next():api?NextResponse.json({error:"Conteúdo exclusivo dos planos pagos."},{status:403}):NextResponse.redirect(new URL(atlasFree?"/atlas-premium":"/acesso-pendente",request.url));
  if(session.renewed)writeTokens(response,session.renewed);
  return response;
 }catch{return api?NextResponse.json({error:"Acesso indisponível."},{status:503}):NextResponse.redirect(new URL("/entrar",request.url));}
}
export const config={matcher:["/plataforma/:path*","/api/medicina/:path*","/api/materiais/:path*"]};

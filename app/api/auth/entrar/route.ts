import {NextRequest,NextResponse} from "next/server";
import {safeError,sameOrigin,supabaseRequest,writeTokens,getPaidPlan,type AuthUser} from "../../../lib/eduverso-auth";
export const dynamic="force-dynamic";
type Login={access_token?:string;refresh_token?:string;expires_in?:number};
export async function POST(request:NextRequest){
 if(!sameOrigin(request))return NextResponse.json({error:"Origem não autorizada."},{status:403});
 try{
  const input=await request.json();
  const email=typeof input.email==="string"?input.email.trim().toLowerCase():"";
  const password=typeof input.password==="string"?input.password:"";
  const origin=input.origin==="atlas_gratuito"||input.origin==="enem_gratuito"?input.origin:null;
  if(email.length>254||!/^\S+@\S+\.\S+$/.test(email)||password.length<1||password.length>128)
   return NextResponse.json({error:"Informe e-mail e senha válidos."},{status:400});
  const result=await supabaseRequest<Login>("/auth/v1/token?grant_type=password",{method:"POST",body:{email,password}});
  if(!result.ok||!result.data.access_token||!result.data.refresh_token)return NextResponse.json({error:safeError(result.data,"E-mail ou senha incorretos.")},{status:401});
  const checked=await supabaseRequest<AuthUser>("/auth/v1/user",{accessToken:result.data.access_token});
  if(!checked.ok||!checked.data.id)return NextResponse.json({error:"Não foi possível validar a conta."},{status:503});
  
  const paidPlan=await getPaidPlan({user:checked.data,accessToken:result.data.access_token});const source=checked.data.user_metadata?.signup_source;const effectiveSource=origin||source;const destination=effectiveSource==="enem_gratuito"?"/plataforma?disciplina=ENEM%20e%20Vestibulares&origem=enem_gratuito":paidPlan?"/plataforma":effectiveSource==="atlas_gratuito"?"/atlas-premium":"/plataforma";
  const response=NextResponse.json({ok:true,destination},{headers:{"Cache-Control":"no-store"}});
  writeTokens(response,{access_token:result.data.access_token,refresh_token:result.data.refresh_token,expires_in:result.data.expires_in||3600});
  return response;
 }catch{return NextResponse.json({error:"Não foi possível autenticar. Tente novamente."},{status:500});}
}

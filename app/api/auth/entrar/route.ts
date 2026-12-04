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
  if(email.length>254||!/^\S+@\S+\.\S+$/.test(email)||password.length<1||password.length>128)
   return NextResponse.json({error:"Informe e-mail e senha válidos."},{status:400});
  const result=await supabaseRequest<Login>("/auth/v1/token?grant_type=password",{method:"POST",body:{email,password}});
  if(!result.ok||!result.data.access_token||!result.data.refresh_token)return NextResponse.json({error:safeError(result.data,"E-mail ou senha incorretos.")},{status:401});
  const checked=await supabaseRequest<AuthUser>("/auth/v1/user",{accessToken:result.data.access_token});
  if(!checked.ok||!checked.data.id)return NextResponse.json({error:"Não foi possível validar a conta."},{status:503});
  
  const paidPlan=await getPaidPlan({user:checked.data,accessToken:result.data.access_token});
  let source=checked.data.user_metadata?.signup_source;
  // Recover only a missing free-study preference after authenticating the owner.
  // Never overwrite a registered Atlas origin or use this preference to grant paid access.
  if(!paidPlan&&source==null&&input.origin==="enem_gratuito"&&checked.data.email_confirmed_at&&checked.data.user_metadata?.app==="eduverso"){
   const repaired=await supabaseRequest<AuthUser>("/auth/v1/user",{method:"PUT",accessToken:result.data.access_token,body:{data:{signup_source:"enem_gratuito"}}});
   if(!repaired.ok||repaired.data.id!==checked.data.id||repaired.data.user_metadata?.signup_source!=="enem_gratuito")return NextResponse.json({error:"Não foi possível ativar o acesso gratuito ao ENEM. Tente novamente."},{status:503});
   source="enem_gratuito";
  }
  const destination=paidPlan?"/plataforma":source==="enem_gratuito"?"/plataforma?disciplina=ENEM%20e%20Vestibulares":source==="atlas_gratuito"?"/atlas-premium":"/plataforma";
  const response=NextResponse.json({ok:true,destination},{headers:{"Cache-Control":"no-store"}});
  writeTokens(response,{access_token:result.data.access_token,refresh_token:result.data.refresh_token,expires_in:result.data.expires_in||3600});
  return response;
 }catch{return NextResponse.json({error:"Não foi possível autenticar. Tente novamente."},{status:500});}
}

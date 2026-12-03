import {NextRequest,NextResponse} from "next/server";
import {publicOrigin,safeError,sameOrigin,supabaseRequest,writeTokens} from "../../../lib/eduverso-auth";
export const dynamic="force-dynamic";
type Signup={user?:{id:string};access_token?:string;refresh_token?:string;expires_in?:number};
export async function POST(request:NextRequest){
 if(!sameOrigin(request))return NextResponse.json({error:"Origem não autorizada."},{status:403});
 try{
  const input=await request.json();
  const name=typeof input.name==="string"?input.name.trim().replace(/\s+/g," "):"";
  const email=typeof input.email==="string"?input.email.trim().toLowerCase():"";
  const password=typeof input.password==="string"?input.password:"";
  const confirm=typeof input.confirm==="string"?input.confirm:"";
  if(name.length<2||name.length>120||email.length>254||!/^\S+@\S+\.\S+$/.test(email)||password.length<8||password.length>128||password!==confirm)
   return NextResponse.json({error:"Confira nome, e-mail e senhas (mínimo de 8 caracteres, duas senhas iguais)."},{status:400});
  const source=input.source==="atlas_gratuito"||input.source==="enem_gratuito"?input.source:null;
  const canonicalUrl=new URL("/entrar?confirmado=1",publicOrigin(request));
  if(source)canonicalUrl.searchParams.set("origem",source);
  const canonical=canonicalUrl.toString();
  // Preserve the acquisition origin through Supabase email confirmation.
  // Railway URL is already allowed by the shared Supabase Auth allowlist.
  const configured=process.env.EDUVERSO_AUTH_CONFIRM_REDIRECT_URL;
  let redirect=canonical;
  if(configured){
   const url=new URL(configured);
   if(url.protocol!=="https:"||!["eduversoai.com.br","eduverso-web-production.up.railway.app"].includes(url.hostname)||
      url.pathname!=="/entrar"||url.hash||url.username||url.password||
      url.searchParams.get("confirmado")!=="1")
    throw new Error("Invalid Eduverso confirmation redirect URL");
   if(source)url.searchParams.set("origem",source);
   else url.searchParams.delete("origem");
   redirect=url.toString();
  }
  const result=await supabaseRequest<Signup&{error_code?:string}>("/auth/v1/signup?redirect_to="+encodeURIComponent(redirect),{
   method:"POST",body:{email,password,data:{full_name:name,app:"eduverso",...(["atlas_gratuito","enem_gratuito"].includes(input.source)?{signup_source:input.source}:{})}}
  });
  if(!result.ok)return NextResponse.json({error:safeError(result.data,"Não foi possível concluir o cadastro. Tente novamente.")},{status:result.status===429?429:400});
  const authenticated=!!(result.data.access_token&&result.data.refresh_token);
  const response=NextResponse.json({ok:true,authenticated,message:authenticated?"Conta criada e sessão iniciada.":"Solicitação recebida. Em um primeiro cadastro, confira sua caixa de entrada para confirmar o e-mail. Se você já possui uma conta com esse endereço, um novo e-mail pode não ser enviado: entre usando sua senha cadastrada."},{headers:{"Cache-Control":"no-store"}});
  if(authenticated)writeTokens(response,{access_token:result.data.access_token!,refresh_token:result.data.refresh_token!,expires_in:result.data.expires_in||3600});
  return response;
 }catch{return NextResponse.json({error:"Não foi possível processar o cadastro."},{status:500});}
}

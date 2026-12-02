import {NextRequest} from "next/server";
import {authenticate,authResponse,sameOrigin,supabaseRequest} from "../../../lib/eduverso-auth";
import {hasWritingAccess} from "../../../lib/eduverso-redacao-access";
export const runtime="nodejs";
const draftPath="/rest/v1/eduverso_redacao_rascunhos";
const historyPath="/rest/v1/eduverso_redacao_avaliacoes";
export async function GET(request:NextRequest){
 try{
 const session=await authenticate(request);
 if(!session)return authResponse(request,{error:"Entre na sua conta."},401);
 if(!await hasWritingAccess(session))return authResponse(request,{error:"Acesso pago necessário."},403,session);
 const owner="user_id=eq."+encodeURIComponent(session.user.id);
 const [draft,history]=await Promise.all([
 supabaseRequest<Array<{conteudo:unknown;atualizado_em:string}>>(draftPath+"?select=conteudo,atualizado_em&"+owner+"&limit=1",{accessToken:session.accessToken}),
 supabaseRequest<Array<{id:string;tema:string;avaliacao:unknown;criado_em:string}>>(historyPath+"?select=id,tema,avaliacao,criado_em&"+owner+"&order=criado_em.desc&limit=30",{accessToken:session.accessToken})]);
 if(!draft.ok||!history.ok)return authResponse(request,{error:"Sincronização indisponível."},503,session);
 return authResponse(request,{userId:session.user.id,draft:draft.data[0]||null,history:history.data.map(h=>({id:h.id,date:h.criado_em,theme:h.tema,assessment:h.avaliacao}))},200,session);
 }catch{return authResponse(request,{error:"Sincronização indisponível."},503)}
}
export async function PUT(request:NextRequest){
 try{
 if(!sameOrigin(request))return authResponse(request,{error:"Origem inválida."},403);
 const session=await authenticate(request);
 if(!session)return authResponse(request,{error:"Entre na sua conta."},401);
 if(!await hasWritingAccess(session))return authResponse(request,{error:"Acesso pago necessário."},403,session);
 const raw=await request.text();if(new TextEncoder().encode(raw).length>38000)return authResponse(request,{error:"Rascunho muito grande."},413,session);
 let body;try{body=JSON.parse(raw)}catch{return authResponse(request,{error:"Dados inválidos."},400,session)}
 const {theme,draft,planning,checked,userId}=body||{};
 if(userId!==session.user.id)return authResponse(request,{error:"A conta mudou. Recarregue a página."},409,session);
 const keys=["tese","arg1","arg2","repertorio","agente","meio"];
 if(!Number.isInteger(theme)||theme<0||theme>=12||typeof draft!=="string"||draft.length>6000||!planning||typeof planning!=="object"||Array.isArray(planning)||Object.entries(planning).some(([k,v])=>!keys.includes(k)||typeof v!=="string"||v.length>1500)||!Array.isArray(checked)||checked.length>5||checked.some((v:unknown)=>!["C1","C2","C3","C4","C5"].includes(v as string)))return authResponse(request,{error:"Dados de rascunho inválidos."},400,session);
 const updated=new Date().toISOString();
 const saved=await supabaseRequest(draftPath+"?on_conflict=user_id",{method:"POST",accessToken:session.accessToken,headers:{Prefer:"resolution=merge-duplicates,return=minimal"},body:{user_id:session.user.id,conteudo:{theme,draft,planning,checked},atualizado_em:updated}});
 return authResponse(request,saved.ok?{updated}:{error:"Não foi possível sincronizar."},saved.ok?200:503,session);
 }catch{return authResponse(request,{error:"Sincronização indisponível."},503)}
}
export async function DELETE(request:NextRequest){
 try{
 if(!sameOrigin(request))return authResponse(request,{error:"Origem inválida."},403);
 const session=await authenticate(request);
 if(!session)return authResponse(request,{error:"Entre na sua conta."},401);
 if(request.headers.get("x-eduverso-user")!==session.user.id)return authResponse(request,{error:"A conta mudou. Recarregue a página."},409,session);
 const deleted=await supabaseRequest(historyPath+"?user_id=eq."+encodeURIComponent(session.user.id),{method:"DELETE",accessToken:session.accessToken});
 return authResponse(request,deleted.ok?{ok:true}:{error:"Não foi possível excluir o histórico."},deleted.ok?200:503,session);
 }catch{return authResponse(request,{error:"Exclusão indisponível."},503)}
}

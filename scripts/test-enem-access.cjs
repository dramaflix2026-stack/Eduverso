const assert=require("node:assert/strict");
const fs=require("node:fs");
const path=require("node:path");
const vm=require("node:vm");
const ts=require("typescript");
let session=null,paid=false,renewed=false,loginSource=null,loginApp="eduverso",confirmed=true,repairCount=0,repairFails=false;
const NextResponse={
 next:({request})=>({kind:"next",mode:request.headers.get("x-eduverso-study-mode")}),
 redirect:url=>({kind:"redirect",destination:url.pathname+url.search}),
 json:(body,{status=200}={})=>({kind:"json",status,body})
};
const auth={
 authenticate:async()=>session,
 hasPaidAccess:async()=>paid,
 getPaidPlan:async()=>paid?"estudante":null,
 writeTokens:res=>{res.renewed=true;renewed=true},
 sameOrigin:()=>true,
 safeError:(_,msg)=>msg,
 supabaseRequest:async(endpoint,options)=>{
  if(endpoint.includes("grant_type=password"))return {ok:true,data:{access_token:"test",refresh_token:"test"}};
  if(options?.method==="PUT"){repairCount++;assert.equal(options.body.data.signup_source,"enem_gratuito");if(repairFails)return {ok:false,data:{}};loginSource="enem_gratuito";}
  return {ok:true,data:{id:"test",email_confirmed_at:confirmed?"2026-12-04":null,user_metadata:{signup_source:loginSource,app:loginApp}}};
 }
};
function load(file){
 const source=fs.readFileSync(path.join(__dirname,"..",file),"utf8");
 const compiled=ts.transpileModule(source,{compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2022},reportDiagnostics:true});
 assert.ok(!compiled.diagnostics?.some(d=>d.category===ts.DiagnosticCategory.Error),file+" syntax");
 const exports={};
 vm.runInNewContext(compiled.outputText,{exports,require:id=>id==="next/server"?{NextResponse}:auth,URL,Headers});
 return exports;
}
const {proxy}=load("proxy.ts");
const {POST}=load("app/api/auth/entrar/route.ts");
const enem="/plataforma?disciplina=ENEM%20e%20Vestibulares";
const request=(p)=>({url:"https://eduversoai.com.br"+p,nextUrl:new URL("https://eduversoai.com.br"+p),headers:new Headers({"x-eduverso-study-mode":"paid"})});
const user=(source,refresh=false)=>({user:{user_metadata:{signup_source:source}},...(refresh?{renewed:{}}:{})});
async function check(p,kind,expected){
 const r=await proxy(request(p));
 assert.equal(r.kind,kind,p);
 if(kind==="next")assert.equal(r.mode,expected,p);
 if(kind==="redirect")assert.equal(r.destination,expected,p);
 if(kind==="json")assert.equal(r.status,expected,p);
}
(async()=>{
 await check("/plataforma","redirect","/entrar");
 await check("/api/enem/catalog","json",401);
 session=user("enem_gratuito",true);
 await check("/plataforma","redirect",enem);
 await check(enem,"next","enem");
 await check("/plataforma?disciplina=Medicina","redirect",enem);
 await check("/atlas-premium","redirect",enem);
 await check("/redacao-premium","next","enem");
 await check("/api/enem/catalog","next","enem");
 await check("/api/enem/pdf","next","enem");
 for(const p of ["/api/medicina/atlas","/api/materiais/pdf","/api/estudos/aulas","/api/progresso"])await check(p,"json",403);
 assert.equal(renewed,true);
 session=user("atlas_gratuito");
 await check("/atlas-premium","next","atlas");
 await check(enem,"redirect","/atlas-premium");
 await check("/api/enem/catalog","json",403);
 await check("/redacao-premium","redirect","/atlas-premium");
 session=user(null);
 await check("/plataforma?origem=enem_gratuito","redirect","/atlas-premium");
 paid=true;
 session=user("enem_gratuito");
 await check("/plataforma?disciplina=Medicina","next","paid");
 await check("/atlas-premium","next","paid");
 await check("/api/medicina/atlas","next","paid");
 const login=async(source,origin)=>{loginSource=source;return (await POST({json:async()=>({email:"teste@example.com",password:"password",origin})})).body.destination};
 assert.equal(await login("enem_gratuito","atlas_gratuito"),"/plataforma");
 paid=false;
 assert.equal(await login("enem_gratuito","atlas_gratuito"),enem);
 assert.equal(await login("atlas_gratuito","enem_gratuito"),"/atlas-premium");
 assert.equal(await login(null,"enem_gratuito"),enem);
 assert.equal(repairCount,1);
 assert.equal(await login("enem_gratuito",undefined),enem);
 assert.equal(await login(null,undefined),"/plataforma");
 loginApp="other";assert.equal(await login(null,"enem_gratuito"),"/plataforma");
 loginApp="eduverso";confirmed=false;assert.equal(await login(null,"enem_gratuito"),"/plataforma");
 confirmed=true;paid=true;assert.equal(await login(null,"enem_gratuito"),"/plataforma");
 assert.equal(repairCount,1);
 paid=false;repairFails=true;loginSource=null;
 assert.equal((await POST({json:async()=>({email:"teste@example.com",password:"password",origin:"enem_gratuito"})})).status,503);
 console.log("ENEM access: route, login, API and regression matrix passed.");
})().catch(e=>{console.error(e);process.exitCode=1});

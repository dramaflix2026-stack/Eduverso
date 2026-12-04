"use client";
import Link from "next/link";
import {FormEvent,useEffect,useState} from "react";
import "../auth.css";
export default function Cadastro(){
 const [name,setName]=useState("");const [email,setEmail]=useState("");
 const [password,setPassword]=useState("");const [confirm,setConfirm]=useState("");
 const [busy,setBusy]=useState(false);
 const [source,setSource]=useState<"atlas_gratuito"|"enem_gratuito"|null>(null);
 useEffect(()=>{const origin=new URLSearchParams(window.location.search).get("origem");setSource(origin==="atlas_gratuito"||origin==="enem_gratuito"?origin:null);},[]);
 const [selectedPlan,setSelectedPlan]=useState<""|"estudante"|"professores">("");
 useEffect(()=>{const value=new URLSearchParams(window.location.search).get("plano");if(value==="professores")setSelectedPlan("professores");else if(value==="estudante"||value==="avancado"||value==="inicial")setSelectedPlan("estudante");},[]);const [error,setError]=useState("");const [notice,setNotice]=useState("");
 async function submit(event:FormEvent<HTMLFormElement>){
  event.preventDefault();setError("");setNotice("");
  if(password!==confirm){setError("As senhas não conferem.");return;}
  setBusy(true);
  try{
   const requestedOrigin=new URLSearchParams(window.location.search).get("origem");
   const signupSource=requestedOrigin==="atlas_gratuito"||requestedOrigin==="enem_gratuito"?requestedOrigin:null;
   const response=await fetch("/api/auth/registrar",{method:"POST",headers:{"Content-Type":"application/json"},credentials:"same-origin",body:JSON.stringify({name,email,password,confirm,source:signupSource||undefined})});
   const data=await response.json();
   if(!response.ok){setError(typeof data.error==="string"?data.error:"Não foi possível concluir o cadastro.");return;}
   if(data.authenticated){window.location.assign(signupSource==="atlas_gratuito"?"/atlas-premium":signupSource==="enem_gratuito"?"/plataforma?disciplina=ENEM%20e%20Vestibulares":"/plataforma");return;}
   setNotice(data.message||"Solicitação recebida. Se você já possui uma conta, utilize o login; caso contrário, confira seu e-mail.");
   setPassword("");setConfirm("");
  }catch{setError("Não foi possível conectar ao servidor. Tente novamente.");}
  finally{setBusy(false);}
 }
 return <main className="auth-shell"><section className="auth-panel">
  <Link href="/" className="auth-logo">✦ Eduverso<span>.</span></Link>
  <div className="auth-tag">COMECE SUA JORNADA</div><h1>{source==="atlas_gratuito"?"Crie sua conta gratuita no Atlas":source==="enem_gratuito"?"Crie sua conta gratuita no ENEM":"Seu próximo capítulo começa aqui."}</h1>
  <p>{source==="atlas_gratuito"?"Acesse o Atlas com sua conta gratuita. Os demais recursos pagos mantêm suas condições de acesso.":source==="enem_gratuito"?"Acesse o ambiente gratuito do ENEM. Os demais módulos permanecem bloqueados conforme seu acesso.":"Crie sua conta para identificar seu perfil e guardar seu histórico de estudos. A liberação definitiva do conteúdo pago depende da confirmação da compra."}</p>{selectedPlan&&<div className="auth-existing-account"><strong>Plano de interesse: {selectedPlan==="estudante"?"Eduverso Estudante · R$ 49,90":"Eduverso Professor · R$ 79,90"}</strong>. Este cadastro não realiza pagamento ou reserva o valor escolhido; a contratação e as condições do pagamento único serão informadas antes das vendas. A geração em massa do plano Professor está em desenvolvimento. <Link href="/#planos">Ver outros planos</Link></div>}<div className="auth-existing-account">Já se cadastrou antes com este e-mail? <Link href={source?"/entrar?origem="+source:"/entrar"}>Entre na sua conta existente</Link>. Um segundo cadastro não gera outro e-mail de confirmação.</div>
  <form onSubmit={submit}>
   <label htmlFor="name">Nome completo</label><input id="name" value={name} onChange={e=>setName(e.target.value)} type="text" minLength={2} maxLength={120} required autoComplete="name" placeholder="Nome e sobrenome"/>
   <label htmlFor="email">E-mail para cadastro e compra</label><input id="email" value={email} onChange={e=>setEmail(e.target.value)} type="email" maxLength={254} required autoComplete="email" placeholder="seu@email.com"/>
   <label htmlFor="password">Senha</label><input id="password" value={password} onChange={e=>setPassword(e.target.value)} type="password" minLength={8} required autoComplete="new-password" placeholder="Mínimo de 8 caracteres"/>
   <label htmlFor="confirm">Confirmar senha</label><input id="confirm" value={confirm} onChange={e=>setConfirm(e.target.value)} type="password" minLength={8} required autoComplete="new-password" placeholder="Repita sua senha"/>
   <button type="submit" disabled={busy}>{busy?"Criando conta...":"Criar minha conta →"}</button>
   {error&&<div role="alert" className="auth-notice auth-error">{error}</div>}
   {notice&&<div role="status" className="auth-notice auth-info">{notice} <Link href={source?"/entrar?origem="+source:"/entrar"}>Ir para o login</Link></div>}
  </form>
  <div className="auth-footer">Já tem uma conta? <Link href={source?"/entrar?origem="+source:"/entrar"}>Entrar</Link></div>
  <Link className="auth-explore" href="/plataforma">Conhecer a demonstração ↗</Link>
 </section></main>
}

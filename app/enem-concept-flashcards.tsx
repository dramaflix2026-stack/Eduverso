"use client";
import {useEffect,useState} from "react";
import {flashAreas,flashCards} from "./enem-flashcards-data";
type Rating="again"|"hard"|"good";
type Review={rating:Rating;due:number};
type Reviews=Record<string,Review>;
const colors:Record<string,string>={"Linguagens":"#a78bfa","Ciências Humanas":"#60a5fa","Ciências da Natureza":"#34d399","Matemática":"#fbbf24"};
const intervals:Record<Rating,number>={again:600000,hard:86400000,good:604800000};
function Diagram({kind}:{kind:string}){
 const stroke="#c4b5fd",fill="#8b5cf626";
 const content=kind==="triangle"||kind==="right"?<><path d="M35 105 L145 105 L35 20 Z" fill={fill} stroke={stroke} strokeWidth="2"/><path d="M35 92 H48 V105" fill="none" stroke={stroke}/><text x="85" y="122">base</text><text x="10" y="65">h</text></>:kind==="circle"?<><circle cx="90" cy="66" r="48" fill={fill} stroke={stroke} strokeWidth="2"/><path d="M90 66 H138" stroke={stroke} strokeWidth="2"/><circle cx="90" cy="66" r="3" fill={stroke}/><text x="112" y="57">r</text></>:kind==="cylinder"?<><path d="M48 28 V101 A42 13 0 0 0 132 101 V28" stroke={stroke} fill={fill} strokeWidth="2"/><ellipse cx="90" cy="28" rx="42" ry="13" stroke={stroke} fill={fill}/><path d="M90 28 H132 M143 28 V101" stroke={stroke} strokeDasharray="4 3"/><text x="111" y="22">r</text><text x="149" y="68">h</text></>:kind==="line"||kind==="parabola"?<><path d="M15 110 H165 M90 120 V10" stroke={stroke} opacity=".7"/><path d={kind==="line"?"M27 100 L150 22":"M25 19 Q90 178 155 19"} fill="none" stroke="#a78bfa" strokeWidth="3"/><text x="158" y="105">x</text><text x="97" y="17">y</text></>:kind==="wave"?<><path d="M10 65 H170" stroke={stroke} opacity=".6"/><path d="M10 65 C30 5 50 5 70 65 S110 125 130 65 S150 5 170 65" fill="none" stroke="#a78bfa" strokeWidth="3"/><path d="M10 114 H130" stroke={stroke}/><text x="65" y="108">λ</text></>:kind==="punnett"?<><path d="M45 25 H145 V115 H45 Z M95 25 V115 M45 70 H145" fill={fill} stroke={stroke}/><text x="65" y="18">A</text><text x="115" y="18">a</text><text x="28" y="53">A</text><text x="28" y="98">a</text>{["AA","Aa","Aa","aa"].map((v,i)=><text key={i} x={59+i%2*50} y={53+Math.floor(i/2)*45}>{v}</text>)}</>:kind==="parallel"?<><path d="M20 65 H40 V30 H70 M110 30 H140 V100 H110 M70 100 H40 V65 M140 65 H160" fill="none" stroke={stroke} strokeWidth="2"/><rect x="70" y="19" width="40" height="22" rx="3" stroke={stroke} fill={fill}/><rect x="70" y="89" width="40" height="22" rx="3" stroke={stroke} fill={fill}/><text x="80" y="34">R₁</text><text x="80" y="104">R₂</text></>:kind==="lens"?<><path d="M90 12 Q60 65 90 118 Q120 65 90 12" fill={fill} stroke={stroke}/><path d="M12 65 H168" stroke={stroke} strokeDasharray="3 3"/><path d="M12 30 H90 L145 65 M12 100 H90 L145 65" stroke="#a78bfa" fill="none" strokeWidth="2"/><text x="142" y="80">F</text></>:kind==="chain"?<><rect x="15" y="10" width="150" height="30" rx="8" fill={fill} stroke={stroke}/><rect x="35" y="50" width="110" height="30" rx="8" fill={fill} stroke={stroke}/><rect x="55" y="90" width="70" height="30" rx="8" fill={fill} stroke={stroke}/><text x="47" y="29">Produtores</text><text x="48" y="69">Primários</text><text x="69" y="109">Sec.</text></>:null;
 if(!content)return null;
 return <svg viewBox="0 0 180 130" role="img" aria-label="Esquema didático do conceito" style={{display:"block",width:"100%",maxWidth:220,height:126,margin:"8px auto",color:stroke,fontSize:11,fill:stroke}}>{content}</svg>
}
export default function EnemFlashcards({userId}:{userId:string|null}){
 const key=userId?"eduverso-enem-concept-reviews-v2:"+userId:null;
 const [area,setArea]=useState<string>(flashAreas[0]);
 const [subject,setSubject]=useState("");
 const [mode,setMode]=useState<"all"|"due">("all");
 const [index,setIndex]=useState(0);
 const [flip,setFlip]=useState(false);
 const [reviews,setReviews]=useState<Reviews>({});
 const [loaded,setLoaded]=useState<string|null>(null);
 const [now,setNow]=useState(()=>Date.now());
 useEffect(()=>{setLoaded(null);setReviews({});if(!key)return;try{const parsed=JSON.parse(localStorage.getItem(key)||"{}");if(parsed&&typeof parsed==="object"&&!Array.isArray(parsed)){const clean:Reviews={};for(const card of flashCards){const item=parsed[card.id];if(item&&["again","hard","good"].includes(item.rating)&&Number.isFinite(item.due))clean[card.id]=item}setReviews(clean)}}catch{}finally{setLoaded(key)}},[key]);
 useEffect(()=>{if(key&&loaded===key)try{localStorage.setItem(key,JSON.stringify(reviews))}catch{}},[key,loaded,reviews]);
 useEffect(()=>{const timer=window.setInterval(()=>setNow(Date.now()),30000);return()=>window.clearInterval(timer)},[]);
 const inArea=flashCards.filter(c=>c.area===area);
 const subjects=[...new Set(inArea.map(c=>c.subject))];
 const filtered=inArea.filter(c=>!subject||c.subject===subject);
 const due=(id:string)=>!!reviews[id]&&reviews[id].due<=now;
 const deck=filtered.filter(c=>mode==="all"||due(c.id));
 const pos=Math.min(index,Math.max(0,deck.length-1)),card=deck[pos];
 const accent=colors[area]||"#a78bfa";
 const learned=filtered.filter(c=>reviews[c.id]?.rating==="good").length;
 const pending=filtered.filter(c=>due(c.id)).length;
 function reset(){setIndex(0);setFlip(false)}
 function move(n:number){setIndex(n);setFlip(false)}
 function rate(rating:Rating){if(!card)return;const t=Date.now();setNow(t);setReviews(prev=>({...prev,[card.id]:{rating,due:t+intervals[rating]}}));if(mode==="due")move(0);else move(Math.min(pos+1,deck.length-1))}
 return <section className="subject-course"><div className="subject-lesson" style={{padding:"clamp(12px,3vw,24px)"}}>
 <style>{`.ef-controls{display:flex;flex-wrap:wrap;gap:8px}.ef-controls>*{min-width:0;flex:1 1 130px}.ef-btn{padding:11px 12px;border:1px solid #8b5cf655;border-radius:12px;background:#211b35;color:#f5f3ff;min-height:44px;font:inherit;cursor:pointer}.ef-btn:disabled{opacity:.4;cursor:default}.ef-btn:focus-visible{outline:2px solid #c4b5fd;outline-offset:2px}.ef-primary{background:#6d28d9;border-color:#8b5cf6;font-weight:700}.ef-face{animation:efReveal .22s ease-out}@keyframes efReveal{from{opacity:.5;transform:translateY(4px)}to{opacity:1;transform:none}}@media(prefers-reduced-motion:reduce){.ef-face{animation:none}}`}</style>
 <header style={{display:"flex",justifyContent:"space-between",alignItems:"center",gap:10,marginBottom:12}}><div><span style={{fontSize:11,color:accent,fontWeight:800,letterSpacing:1.2}}>REVISÃO ATIVA · ENEM</span><h2 style={{margin:"4px 0",fontSize:22}}>Memorize um conceito por vez.</h2></div><span style={{color:accent,fontWeight:700,fontSize:13,whiteSpace:"nowrap"}}>{flashCards.length} cartões</span></header>
 <div className="ef-controls"><label style={{fontSize:12}}>Área<select className="ef-btn" style={{width:"100%",display:"block",marginTop:4}} value={area} onChange={e=>{setArea(e.target.value);setSubject("");reset()}}>{flashAreas.map(a=><option key={a}>{a}</option>)}</select></label><label style={{fontSize:12}}>Disciplina<select className="ef-btn" style={{width:"100%",display:"block",marginTop:4}} value={subject} onChange={e=>{setSubject(e.target.value);reset()}}><option value="">Todas</option>{subjects.map(s=><option key={s}>{s}</option>)}</select></label></div>
 <div className="ef-controls" style={{margin:"12px 0"}}><button className={"ef-btn "+(mode==="all"?"ef-primary":"")} aria-pressed={mode==="all"} onClick={()=>{setMode("all");reset()}}>Todos · {filtered.length}</button><button className={"ef-btn "+(mode==="due"?"ef-primary":"")} aria-pressed={mode==="due"} onClick={()=>{setMode("due");reset()}}>Revisar · {pending}</button></div>
 <p style={{fontSize:12,margin:"8px 0",color:"#c4b5fd"}}>{learned} aprendidos · {filtered.length} nesta seleção</p>
 {card?<><div style={{display:"flex",justifyContent:"space-between",fontSize:12,color:accent,marginTop:14}}><span>{card.subject} · {card.topic}</span><strong>{pos+1}/{deck.length}</strong></div><progress aria-label="Posição do cartão" value={pos+1} max={deck.length} style={{display:"block",width:"100%",height:6,margin:"8px 0 12px",accentColor:accent}}/>
 <div style={{border:"1px solid "+accent+"66",borderRadius:20,overflow:"hidden",background:"#19152a",boxShadow:"0 10px 32px #0003"}}>
 <div style={{height:4,background:accent}}/><div key={card.id+String(flip)} className="ef-face" aria-live="polite" style={{padding:"clamp(20px,5vw,36px)",minHeight:210,display:"flex",flexDirection:"column",justifyContent:"center",textAlign:"center",gap:12}}>
 <span style={{fontSize:11,letterSpacing:1.8,fontWeight:800,color:accent}}>{flip?"RESPOSTA":"PERGUNTA"}</span>
 <h3 style={{fontSize:"clamp(20px,4vw,28px)",lineHeight:1.4,margin:0,color:"#fff",overflowWrap:"anywhere"}}>{flip?card.answer:card.question}</h3>
 {flip&&card.formula&&<div style={{border:"1px solid "+accent+"55",background:"#8b5cf612",borderRadius:12,padding:14,color:"#fff",fontSize:"clamp(18px,4vw,25px)",fontWeight:700,overflowWrap:"anywhere"}}>{card.formula}</div>}
 {flip&&card.diagram&&<Diagram kind={card.diagram}/>}
 {!flip&&<small style={{color:"#aaa3bd"}}>Pense na resposta antes de revelar.</small>}
 </div><button className="ef-btn ef-primary" style={{width:"100%",borderRadius:0,border:0,minHeight:52}} aria-expanded={flip} onClick={()=>setFlip(v=>!v)}>{flip?"↶ Ver pergunta":"↻ Revelar resposta"}</button></div>
 {flip&&<div className="ef-controls" style={{marginTop:12}}>{([["again","Repetir","10 min"],["hard","Difícil","1 dia"],["good","Aprendi","7 dias"]] as const).map(([r,label,time])=><button key={r} className="ef-btn" style={{flex:"1 1 85px",background:r==="good"?"#14532d":r==="hard"?"#713f12":"#4c1d95",color:"white"}} onClick={()=>rate(r)}><strong>{label}</strong><small style={{display:"block",marginTop:3}}>{time}</small></button>)}</div>}
 <div className="ef-controls" style={{marginTop:12}}><button className="ef-btn" disabled={pos===0} onClick={()=>move(pos-1)}>← Anterior</button><button className="ef-btn" disabled={pos===deck.length-1} onClick={()=>move(pos+1)}>Próximo →</button></div></>:<div style={{padding:24,textAlign:"center",border:"1px solid #8b5cf655",borderRadius:16}}><strong>Revisões em dia!</strong><p>Nenhum cartão vencido nesta seleção.</p><button className="ef-btn" onClick={()=>{setMode("all");reset()}}>Estudar todos</button></div>}
 <p style={{fontSize:11,color:"#aaa3bd",textAlign:"center",margin:"16px 0 0"}}>{key?"Progresso salvo neste navegador, por conta.":"Entre na conta para salvar o progresso neste navegador."}</p>
 </div></section>
}

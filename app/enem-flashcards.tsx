"use client";
import {useEffect,useState} from "react";
import {flashAreas,flashCards} from "./enem-flashcards-data";

type Rating="again"|"hard"|"good";
type Entry={rating:Rating;due:number};
type Progress=Record<string,Entry>;
const colors=["#a78bfa","#60a5fa","#34d399","#fbbf24"];
const intervals:Record<Rating,number>={again:600000,hard:86400000,good:604800000};
const choices=[["again","Repetir","10 min"],["hard","Difícil","1 dia"],["good","Aprendi","7 dias"]] as const;
function Diagram({kind}:{kind:string}){
 let art:React.ReactNode=null;
 switch(kind){
 case "triangle":art=<><path d="M40 130 L120 25 L245 130 Z"/><path d="M120 25 V130" strokeDasharray="5 5"/><text x="130" y="83">h</text><text x="140" y="150">b</text></>;break;
 case "right":art=<><path d="M50 125 V30 L235 125 Z"/><path d="M50 110 H65 V125"/><text x="25" y="80">a</text><text x="135" y="145">b</text><text x="147" y="68">c</text></>;break;
 case "circle":art=<><circle cx="140" cy="80" r="58"/><circle cx="140" cy="80" r="2" fill="currentColor"/><path d="M140 80 H198"/><text x="165" y="72">r</text></>;break;
 case "cylinder":art=<><ellipse cx="140" cy="35" rx="65" ry="18"/><path d="M75 35 V120 A65 18 0 0 0 205 120 V35"/><path d="M140 35 H205 M225 35 V120"/><text x="166" y="29">r</text><text x="234" y="83">h</text></>;break;
 case "line":art=<><path d="M30 130 H255 M75 150 V10" opacity=".5"/><path d="M35 110 L245 25"/><text x="260" y="130">x</text><text x="80" y="15">y</text><text x="80" y="99">b</text></>;break;
 case "parabola":art=<><path d="M20 125 H260 M140 150 V10" opacity=".5"/><path d="M45 20 Q140 230 235 20"/><text x="255" y="140">x</text><text x="148" y="15">y</text></>;break;
 case "wave":art=<><path d="M10 80 H270" opacity=".5"/><path d="M10 80 Q40 0 70 80 T130 80 T190 80 T250 80"/><path d="M40 15 H160 M40 10 V20 M160 10 V20"/><text x="96" y="12">λ</text></>;break;
 case "parallel":art=<><path d="M20 80 H55 V35 H105 M175 35 H225 V80 H260 M55 80 V125 H105 M175 125 H225 V80"/><rect x="105" y="24" width="70" height="22" rx="4"/><rect x="105" y="114" width="70" height="22" rx="4"/><text x="128" y="19">R₁</text><text x="128" y="109">R₂</text></>;break;
 case "lens":art=<><path d="M10 80 H270" strokeDasharray="4 5" opacity=".5"/><path d="M140 15 Q185 80 140 145 Q95 80 140 15 Z"/><path d="M15 40 H140 L235 80 M15 120 H140 L235 80"/><circle cx="235" cy="80" r="3" fill="currentColor"/><text x="240" y="68">F</text></>;break;
 case "punnett":art=<><path d="M90 45 H210 V145 H90 Z M150 45 V145 M90 95 H210"/>{[["A",120,32],["a",180,32],["A",70,75],["a",70,125],["AA",120,75],["Aa",180,75],["Aa",120,125],["aa",180,125]].map(([t,x,y],i)=><text key={i} x={x} y={y} textAnchor="middle">{t}</text>)}</>;break;
 case "chain":art=<>{[["Planta",45],["Herbívoro",140],["Carnívoro",235]].map(([t,x],i)=><g key={i}><rect x={Number(x)-41} y="56" width="82" height="48" rx="8"/><text x={x} y="84" textAnchor="middle" fontSize="11">{t}</text></g>)}<path d="M86 80 H98 M94 76 L98 80 L94 84 M181 80 H193 M189 76 L193 80 L189 84"/></>;break;
 }
 if(!art)return null;
 return <svg className="enem-recall-diagram" role="img" aria-label="Esquema didático do conceito apresentado" viewBox="0 0 280 160" style={{display:"block",width:"100%",maxHeight:150,margin:"6px auto",color:"#c4b5fd"}} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round"><style>{" .enem-recall-diagram text{fill:currentColor;stroke:none;font-size:13px;font-family:inherit}"}</style>{art}</svg>
}

export default function EnemFlashcards({accountId}:{accountId:string|null}){
 const [area,setArea]=useState<string>(flashAreas[0]);
 const [subject,setSubject]=useState("");
 const [index,setIndex]=useState(0);
 const [flipped,setFlipped]=useState(false);
 const [mode,setMode]=useState<"all"|"due"|"new">("all");
 const [progress,setProgress]=useState<Progress>({});
 const [loaded,setLoaded]=useState(false);
 const [now,setNow]=useState(0);
 const [storageError,setStorageError]=useState(false);
 const key=accountId?"eduverso-enem-flash-v2:"+accountId:null;
 useEffect(()=>{setNow(Date.now());setLoaded(false);setStorageError(false);let parsed:Progress={};try{if(key){const raw=JSON.parse(localStorage.getItem(key)||"{}");if(raw&&typeof raw==="object"&&!Array.isArray(raw)){for(const c of flashCards){const p=raw[c.id];if(p&&["again","hard","good"].includes(p.rating)&&Number.isFinite(p.due))parsed[c.id]={rating:p.rating,due:p.due}}}}}catch{setStorageError(true)}setProgress(parsed);setLoaded(true);},[key]);
 useEffect(()=>{const timer=window.setInterval(()=>setNow(Date.now()),30000);return()=>window.clearInterval(timer)},[]);
 const areaCards=flashCards.filter(c=>c.area===area);
 const subjects=[...new Set(areaCards.map(c=>c.subject))];
 const scoped=areaCards.filter(c=>!subject||c.subject===subject);
 const due=(id:string)=>Boolean(progress[id]&&progress[id].due<=now);
 const cards=scoped.filter(c=>mode==="all"||(mode==="due"?due(c.id):!progress[c.id]));
 const pos=Math.min(index,Math.max(0,cards.length-1));
 const card=cards[pos];
 const accent=colors[flashAreas.indexOf(area as typeof flashAreas[number])]||colors[0];
 const learned=scoped.filter(c=>progress[c.id]?.rating==="good").length;
 const reviewed=scoped.filter(c=>progress[c.id]).length;
 const dueCount=scoped.filter(c=>due(c.id)).length;
 function move(i:number){setIndex(i);setFlipped(false)}
 function changeMode(m:typeof mode){setMode(m);move(0)}
 function rate(rating:Rating){if(!card||!loaded)return;const timestamp=Date.now();const next={...progress,[card.id]:{rating,due:timestamp+intervals[rating]}};setProgress(next);setNow(timestamp);if(key)try{localStorage.setItem(key,JSON.stringify(next));setStorageError(false)}catch{setStorageError(true)}setFlipped(false);if(mode==="all")setIndex(Math.min(pos+1,cards.length-1));else setIndex(Math.min(pos,Math.max(0,cards.length-2)))}
 const field={width:"100%",minHeight:44,border:"1px solid #a78bfa45",borderRadius:10,background:"#211b35",color:"#f5f3ff",padding:"8px 12px",fontSize:15,colorScheme:"dark" as const};
 const button={minHeight:44,border:"1px solid #a78bfa55",borderRadius:12,padding:"10px 12px",color:"#f5f3ff",background:"#211b35",fontWeight:650,cursor:"pointer"} as const;
 return <section aria-label="Flashcards ENEM" style={{maxWidth:720,margin:"12px auto",color:"#f5f3ff"}}>
 <style>{`@keyframes enemRecallReveal{from{opacity:.3;transform:rotateY(-7deg)}to{opacity:1;transform:rotateY(0)}} .enem-recall-face{animation:enemRecallReveal .2s ease-out} @media(prefers-reduced-motion:reduce){.enem-recall-face{animation:none}} .enem-recall button:focus-visible,.enem-recall select:focus-visible{outline:2px solid #ddd6fe;outline-offset:3px} .enem-recall button:disabled{opacity:.45;cursor:not-allowed}`}</style>
 <div className="enem-recall" style={{display:"grid",gap:14}}>
 <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",gap:10,flexWrap:"wrap"}}><div><span style={{fontSize:11,letterSpacing:1.4,fontWeight:800,color:accent}}>REVISÃO ATIVA · ENEM</span><h2 style={{fontSize:24,margin:"3px 0"}}>Memorize o essencial</h2></div><span style={{border:"1px solid #a78bfa55",padding:"5px 10px",borderRadius:20,fontSize:12}}>200 cartões</span></div>
 <div style={{display:"grid",gridTemplateColumns:"repeat(2,minmax(0,1fr))",gap:8}}><label style={{fontSize:12}}>Área<select style={field} value={area} onChange={e=>{setArea(e.target.value);setSubject("");move(0)}}>{flashAreas.map(a=><option key={a}>{a}</option>)}</select></label><label style={{fontSize:12}}>Disciplina<select style={field} value={subject} onChange={e=>{setSubject(e.target.value);move(0)}}><option value="">Todas</option>{subjects.map(s=><option key={s}>{s}</option>)}</select></label></div>
 <div style={{display:"grid",gridTemplateColumns:"repeat(3,minmax(0,1fr))",gap:8}}>{[["Revisados",reviewed],["Aprendidos",learned],["A revisar",dueCount]].map(([label,value])=><div key={label} style={{background:"#19172b",border:"1px solid #a78bfa35",borderRadius:12,padding:10,textAlign:"center"}}><strong style={{display:"block",fontSize:22,color:accent}}>{value}</strong><span style={{fontSize:11,color:"#c4bfd6"}}>{label}</span></div>)}</div>
 <div role="group" aria-label="Modo de revisão" style={{display:"grid",gridTemplateColumns:"repeat(3,minmax(0,1fr))",gap:6}}>{([["all","Todos"],["new","Novos"],["due","A revisar"]] as const).map(([m,label])=><button key={m} type="button" aria-pressed={mode===m} onClick={()=>changeMode(m)} style={{...button,fontSize:13,background:mode===m?"#5b21b6":"#19172b"}}>{label}</button>)}</div>
 {card?<><div style={{display:"flex",justifyContent:"space-between",fontSize:12,color:"#c4bfd6"}}><span>{card.subject} · {card.topic}</span><strong>{pos+1}/{cards.length}</strong></div><progress aria-label="Posição na seleção" value={pos+1} max={cards.length} style={{width:"100%",height:6,accentColor:accent}}/>
 <article style={{border:"1px solid #a78bfa55",borderRadius:22,background:"#19152a",overflow:"hidden",boxShadow:"0 12px 30px #0003"}}>
 <div style={{padding:"14px 18px",background:"#211b35",borderBottom:"1px solid #a78bfa35",display:"flex",justifyContent:"space-between",alignItems:"center",gap:8}}><strong style={{color:accent,fontSize:14}}>{card.topic}</strong><span style={{fontSize:11,color:"#c4bfd6"}}>{flipped?"VERSO":"FRENTE"}</span></div>
 <div key={card.id+String(flipped)} className="enem-recall-face" aria-live="polite" style={{padding:"clamp(20px,5vw,34px)",minHeight:185,display:"flex",flexDirection:"column",justifyContent:"center",gap:12,textAlign:"center",overflowWrap:"anywhere"}}><span style={{fontSize:11,letterSpacing:1.5,fontWeight:800,color:accent}}>{flipped?"RESPOSTA":"PERGUNTA"}</span><h3 style={{fontSize:"clamp(19px,4vw,26px)",lineHeight:1.38,margin:0,color:"white"}}>{flipped?card.answer:card.question}</h3>{flipped&&card.formula&&<div style={{padding:12,border:"1px solid #a78bfa55",background:"#2b2041",borderRadius:12,fontSize:"clamp(18px,4vw,25px)",fontWeight:750,color:"#ddd6fe"}}>{card.formula}</div>}{flipped&&card.diagram&&<Diagram kind={card.diagram}/>}<span style={{fontSize:12,color:"#c4bfd6"}}>{flipped?"Classifique sua lembrança abaixo.":"Tente responder antes de revelar."}</span></div>
 <button type="button" aria-expanded={flipped} onClick={()=>setFlipped(v=>!v)} style={{...button,width:"100%",border:0,borderRadius:0,background:"#6d28d9",minHeight:49}}>{flipped?"↶ Voltar à pergunta":"↻ Revelar resposta"}</button></article>
 {flipped&&<div style={{display:"grid",gridTemplateColumns:"repeat(3,minmax(0,1fr))",gap:7}}>{choices.map(([rating,label,time],i)=><button type="button" key={rating} disabled={!loaded} onClick={()=>rate(rating)} style={{...button,padding:"10px 3px",background:["#43246c","#643d13","#15472f"][i],fontSize:13}}>{label}<span style={{display:"block",fontSize:11,opacity:.85,marginTop:3}}>{time}</span></button>)}</div>}
 <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:8}}><button type="button" style={button} disabled={pos===0} onClick={()=>move(pos-1)}>← Anterior</button><button type="button" style={button} disabled={pos>=cards.length-1} onClick={()=>move(pos+1)}>Próximo →</button></div></>:<div role="status" style={{padding:22,textAlign:"center",border:"1px solid #a78bfa45",borderRadius:16}}><strong>{mode==="due"?"Nenhuma revisão vencida":"Nenhum cartão novo nesta seleção"}</strong><p>Você pode revisar os demais cartões.</p><button type="button" style={button} onClick={()=>changeMode("all")}>Mostrar todos</button></div>}
 <p style={{margin:0,fontSize:12,color:"#c4bfd6",textAlign:"center"}}>{storageError?"Não foi possível salvar neste navegador.":key?"Novo catálogo: progresso salvo neste navegador por conta. Os registros do catálogo anterior permanecem separados.":"Entre na conta para salvar o progresso neste navegador."}</p>
 </div></section>
}

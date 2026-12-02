"use client";
import {useEffect,useState} from "react";
import {enamedAreas,enamedQuestions,official2025Key,official2025Paper,official2025Answers,type EnamedQuestion} from "./enamed-bank";
import styles from "./medicine-hub.module.css";
import ui from "./enamed-simulator.module.css";
const letters=["A","B","C","D"];
type Attempt={mode:"official"|"author";title:string;questions:EnamedQuestion[];deadline:number;answers:Record<string,string>;index:number;flags:string[];finished:boolean};
const officialQuestions:EnamedQuestion[]=Array.from(official2025Key,(key,i)=>({id:"of-"+(i+1),area:"Prova oficial",stem:"Questão "+(i+1)+" do caderno 01. Consulte o enunciado e as alternativas no PDF oficial do Inep.",options:letters,key,explanation:""}));
function shuffle<T,>(items:T[]):T[]{const result=[...items];for(let i=result.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[result[i],result[j]]=[result[j],result[i]];}return result}
const clock=(s:number)=>[Math.floor(s/3600),Math.floor(s/60)%60,s%60].map(n=>String(n).padStart(2,"0")).join(":");
export default function EnamedSimulator(){
 const [attempt,setAttempt]=useState<Attempt|null>(null);
 const [area,setArea]=useState("Todas");
 const [count,setCount]=useState(10);
 const [difficulty,setDifficulty]=useState("Todas");
 const available=enamedQuestions.filter(q=>(area==="Todas"||q.area===area)&&(difficulty==="Todas"||q.difficulty===difficulty));
 const countOptions=[...new Set([3,7,10,21,25,50,100,Math.min(100,available.length)])].filter(n=>n>0&&n<=available.length).sort((a,b)=>a-b);
 const selectedCount=countOptions.includes(count)?count:countOptions[0]||0;
 const [study,setStudy]=useState(false);
 const [history,setHistory]=useState<Attempt[]>([]);
 const [reviewMode,setReviewMode]=useState(false);
 const [ready,setReady]=useState(false);
 useEffect(()=>{try{const raw=sessionStorage.getItem("eduverso-enamed-session-v1");if(raw){const saved=JSON.parse(raw);setAttempt(saved.attempt??null);setHistory(saved.history??[]);setReviewMode(saved.reviewMode??false);}}catch{}setReady(true)},[]);
 useEffect(()=>{if(!ready)return;try{sessionStorage.setItem("eduverso-enamed-session-v1",JSON.stringify({attempt,history,reviewMode}));}catch{}},[attempt,history,reviewMode,ready]);
 useEffect(()=>{if(attempt?.finished)setHistory(h=>h.some(a=>a.deadline===attempt.deadline)?h:[attempt,...h].slice(0,30))},[attempt]);
 const [now,setNow]=useState(0);
 const [confirm,setConfirm]=useState(false);
 const [errorsOnly,setErrorsOnly]=useState(false);
 useEffect(()=>{if(!attempt||attempt.finished)return;const tick=()=>{const time=Date.now();setNow(time);if(time>=attempt.deadline)setAttempt(a=>a?{...a,finished:true}:a)};tick();const timer=window.setInterval(tick,1000);return()=>window.clearInterval(timer)},[attempt?.deadline,attempt?.finished]);
 function start(mode:Attempt["mode"],count:number,selectedArea="Todas"){
  const pool=mode==="official"?officialQuestions:shuffle(enamedQuestions.filter(q=>(selectedArea==="Todas"||q.area===selectedArea)&&(difficulty==="Todas"||q.difficulty===difficulty)));
  const questions=pool.slice(0,count);
  if(!questions.length)return;setReviewMode(mode==="author"&&study);const time=Date.now();setNow(time);setConfirm(false);setErrorsOnly(false);setAttempt({mode,title:mode==="official"?"ENAMED 2025 · Caderno 01":selectedArea==="Todas"?"Simulado de treinamento ENAMED":selectedArea,questions,deadline:time+questions.length*180000,answers:{},index:0,flags:[],finished:false});
 }
 function change(patch:Partial<Attempt>){setAttempt(a=>a&&!a.finished?{...a,...patch}:a)}
 function finish(){setAttempt(a=>a?{...a,finished:true}:a);setConfirm(false)}
 function back(){if(attempt&&!attempt.finished&&!window.confirm("Sair e descartar esta tentativa?"))return;setAttempt(null);setConfirm(false)}
 const q=attempt?.questions[attempt.index];const total=attempt?.questions.length||0;
 const valid=attempt?.questions.filter(q=>letters.includes(q.key))||[];
 const correct=valid.filter(q=>attempt?.answers[q.id]===q.key).length;
 const answered=attempt?Object.keys(attempt.answers).length:0;
 const remaining=attempt?Math.max(0,Math.ceil((attempt.deadline-now)/1000)):0;
 return <section className={styles.med} aria-label="Simulados ENAMED">
 {!attempt?<><header className={ui.dashboard}><span className={styles.eyebrow}>✦ EDUVERSO MEDICINA</span><h1>Central <span>ENAMED</span></h1><p>Prepare-se com provas oficiais, casos clínicos e revisão direcionada.</p><div className={ui.metrics}>{[{label:"Questões de treinamento",value:enamedQuestions.length},{label:"Simulados concluídos",value:history.length},{label:"Questões respondidas",value:history.reduce((n,a)=>n+Object.keys(a.answers).length,0)},{label:"Áreas de estudo",value:enamedAreas.length}].map(m=><div key={m.label}><strong>{m.value}</strong><small>{m.label}</small></div>)}</div></header>
 <div className={ui.cards}>
 <article className={ui.card}><span className={styles.eyebrow}>01 · PROVA OFICIAL</span><h2>ENAMED 2025</h2><p>100 questões · 5 horas · Caderno 01</p><button className={styles.primary} onClick={()=>start("official",100)}>Iniciar prova completa →</button><a href={official2025Paper} target="_blank" rel="noreferrer">Consultar caderno oficial ↗</a></article>
 <article className={ui.card}><span className={styles.eyebrow}>02 · TREINO PERSONALIZADO</span><h2>Monte seu simulado</h2><label className={ui.field}>Área<select value={area} onChange={e=>{setArea(e.target.value);setCount(3)}}><option value="Todas">Todas as áreas</option>{enamedAreas.map(a=><option key={a}>{a}</option>)}</select></label><label className={ui.field}>Dificuldade<select value={difficulty} onChange={e=>{setDifficulty(e.target.value);setCount(3)}}><option value="Todas">Todos os níveis</option><option value="básica">Básica</option><option value="intermediária">Intermediária</option><option value="avançada">Avançada</option></select></label><label className={ui.field}>Questões<select value={selectedCount} onChange={e=>setCount(Number(e.target.value))}>{countOptions.map(n=><option key={n} value={n}>{n} questões</option>)}</select></label><label className={ui.toggle}><input type="checkbox" checked={study} onChange={e=>setStudy(e.target.checked)}/> Modo estudo: correção imediata</label><small>{available.length} questões disponíveis nesta seleção</small><button className={styles.primary} disabled={!selectedCount} onClick={()=>start("author",selectedCount,area)}>Começar treino →</button></article>
 <article className={ui.card}><span className={styles.eyebrow}>03 · DESEMPENHO</span><h2>Revisão por área</h2>{enamedAreas.map(a=>{const qs=history.flatMap(h=>h.questions.filter(q=>q.area===a).map(q=>({q,answer:h.answers[q.id]})));const pct=qs.length?Math.round(qs.filter(x=>x.answer===x.q.key).length/qs.length*100):0;return <div className={ui.areaRow} key={a}><span>{a}</span><strong>{qs.length?pct+"%":"—"}</strong><progress value={pct} max={100}/></div>})}</article></div>
 <article className={ui.card}><h2>Histórico e revisão</h2><p>Histórico temporário desta aba. A sincronização com sua conta será adicionada posteriormente.</p>{history.length?history.map(h=><button key={h.deadline} className={styles.secondary} onClick={()=>{setAttempt(h);setErrorsOnly(true)}}>{h.title} · {new Date(h.deadline-h.questions.length*180000).toLocaleDateString("pt-BR")} · Revisar tentativa</button>):<p>Nenhum simulado concluído.</p>}<p className={styles.note}>Questões autorais para estudo, sem equivalência psicométrica à prova oficial. <a href="https://www.gov.br/inep/pt-br/areas-de-atuacao/avaliacao-e-exames-educacionais/enamed/provas-e-gabaritos" target="_blank" rel="noreferrer">Acervo Inep ↗</a></p></article></>:<>
 <button type="button" className={styles.back} onClick={back}>← Voltar aos simulados</button>
 {attempt.finished?<div className={ui.card}><span className={styles.eyebrow}>RESULTADO DO SIMULADO</span><h2>{attempt.title}</h2><div className={ui.score}>{Math.round(correct/Math.max(valid.length,1)*100)}%</div><p>{correct} acertos de {valid.length} questões válidas · {answered} de {total} respondidas{attempt.mode==="official"?" · "+(total-valid.length)+" anuladas ou excluídas":""}.</p><p className={styles.note}>Percentual de acertos para estudo; não representa nota oficial, proficiência ou habilitação profissional.</p>
 {attempt.mode==="author"&&<div className={ui.breakdown}>{enamedAreas.map(a=>{const qs=valid.filter(q=>q.area===a);return qs.length?<div key={a}><span>{a}</span><strong>{qs.filter(q=>attempt.answers[q.id]===q.key).length}/{qs.length}</strong></div>:null})}</div>}
 {attempt.mode==="official"&&<a href={official2025Answers} target="_blank" rel="noreferrer">Conferir gabarito definitivo do Inep ↗</a>}
 <label className={ui.toggle}><input type="checkbox" checked={errorsOnly} onChange={e=>setErrorsOnly(e.target.checked)}/> Mostrar apenas erros e questões em branco</label>
 <div className={ui.review}>{attempt.questions.map((question,i)=>{const included=letters.includes(question.key);const good=attempt.answers[question.id]===question.key;if(errorsOnly&&(!included||good))return null;return <article key={question.id}><strong>{i+1}. {included?(good?"✓ Acerto":"✕ Revisar"):question.key==="X"?"Anulada":"Excluída"}</strong>{attempt.mode==="author"&&<p>{question.stem}</p>}<p>Sua resposta: {attempt.answers[question.id]||"Em branco"}{included?" · Gabarito: "+question.key:""}</p>{attempt.mode==="author"&&<p>{question.explanation}</p>}</article>})}</div><button className={styles.primary} onClick={back}>Escolher outro simulado</button></div>:q&&<div className={ui.card}>
 <div className={ui.top}><div><span className={styles.eyebrow}>{attempt.title}</span><h2>Questão {attempt.index+1} de {total}</h2></div><strong className={ui.timer} aria-label="Tempo restante">{clock(remaining)}</strong></div>
 <progress className={ui.progress} value={answered} max={total}/><small>{answered}/{total} respondidas · {attempt.flags.length} marcadas para revisão</small>
 {attempt.mode==="official"&&<a href={official2025Paper} target="_blank" rel="noreferrer">Abrir caderno 01 em outra aba ↗</a>}
 <p className={ui.stem}>{q.stem}</p>
 <div className={styles.options}>{q.options.map((option,i)=><button type="button" key={i} aria-pressed={attempt.answers[q.id]===letters[i]} className={attempt.answers[q.id]===letters[i]?styles.chosen:""} disabled={reviewMode&&Boolean(attempt.answers[q.id])} onClick={()=>change({answers:{...attempt.answers,[q.id]:letters[i]}})}>{letters[i]}{attempt.mode==="author"?". "+option:""}</button>)}</div>
 {reviewMode&&attempt.answers[q.id]&&<div className={ui.confirm}><strong>{attempt.answers[q.id]===q.key?"Resposta correta":"Gabarito: "+q.key}</strong><p>{q.explanation}</p></div>}
 <div className={ui.actions}><button className={styles.secondary} disabled={attempt.index===0} onClick={()=>change({index:attempt.index-1})}>← Anterior</button><button className={styles.secondary} aria-pressed={attempt.flags.includes(q.id)} onClick={()=>change({flags:attempt.flags.includes(q.id)?attempt.flags.filter(id=>id!==q.id):[...attempt.flags,q.id]})}>{attempt.flags.includes(q.id)?"★ Marcada":"☆ Revisar"}</button><button className={styles.primary} onClick={()=>attempt.index+1===total?setConfirm(true):change({index:attempt.index+1})}>{attempt.index+1===total?"Finalizar":"Próxima →"}</button></div>
 <details><summary>Mapa de questões</summary><div className={ui.navigator}>{attempt.questions.map((item,i)=><button key={item.id} type="button" aria-current={i===attempt.index?"step":undefined} aria-label={"Questão "+(i+1)+(attempt.answers[item.id]?", respondida":"")+(attempt.flags.includes(item.id)?", revisar":"")} data-answered={Boolean(attempt.answers[item.id])} onClick={()=>change({index:i})}>{i+1}{attempt.flags.includes(item.id)?"★":""}</button>)}</div></details>
 {!confirm?<button className={styles.secondary} onClick={()=>setConfirm(true)}>Entregar simulado</button>:<div className={ui.confirm} role="alert"><strong>Finalizar tentativa?</strong><p>{total-answered} questões em branco. Depois da entrega não será possível alterar as respostas.</p><div className={ui.actions}><button className={styles.secondary} onClick={()=>setConfirm(false)}>Continuar prova</button><button className={styles.primary} onClick={finish}>Confirmar entrega</button></div></div>}
 </div>}</>}
 </section>
}

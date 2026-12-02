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
const iconPaths={book:"M4 19V5a2 2 0 0 1 2-2h14v18H6a2 2 0 0 1 0-4h14M8 7h8M8 11h6",target:"M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20ZM12 17a5 5 0 1 0 0-10 5 5 0 0 0 0 10ZM12 12h.01",check:"M20 6 9 17l-5-5",grid:"M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z",file:"M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8ZM14 2v6h6M8 13h8M8 17h5",clock:"M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20ZM12 6v6l4 2",arrow:"M5 12h14m-6-6 6 6-6 6",external:"M13 5h6v6m0-6-9 9M19 13v6H5V5h6",sliders:"M4 6h16M4 12h16M4 18h16M8 3v6m8 0v6m-6 0v6",chart:"M4 19h16M7 15V9m5 6V5m5 10v-4",history:"M3 12a9 9 0 1 0 3-6.7L3 9m0-6v6h6m3-2v5l3 2",plus:"M12 5v14M5 12h14",heart:"M20.8 8.6c0 4.3-8.8 9.4-8.8 9.4S3.2 12.9 3.2 8.6a4.5 4.5 0 0 1 8.8-1.2 4.5 4.5 0 0 1 8.8 1.2Z",activity:"M3 12h4l3-7 4 14 3-7h4",users:"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8Zm13 10v-2a4 4 0 0 0-3-4m-2-12a4 4 0 0 1 0 8",brain:"M12 5a3 3 0 0 0-6 0 4 4 0 0 0-2 7 4 4 0 0 0 3 6 3 3 0 0 0 5 1m0-14a3 3 0 0 1 6 0 4 4 0 0 1 2 7 4 4 0 0 1-3 6 3 3 0 0 1-5 1V5",info:"M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20ZM12 11v5m0-9h.01"};
type IconName=keyof typeof iconPaths;
function Icon({name}:{name:IconName}){return <svg aria-hidden="true" focusable="false" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><path d={iconPaths[name]}/></svg>}
const areaIcons:IconName[]=["heart","plus","activity","users","users","brain","chart"];
const number=(value:number)=>value.toLocaleString("pt-BR");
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
 return <section className={`${styles.med} ${ui.root}`} aria-label="Simulados ENAMED">
 {!attempt?<><header className={ui.dashboard}>
 <div className={ui.heroTop}><span className={ui.kicker}><Icon name="plus"/> Eduverso Medicina</span><span className={ui.heroBadge}>Preparação médica</span></div>
 <h1>Central <span>ENAMED</span></h1><p>Pratique com questões, provas oficiais e revisão direcionada ao seu desempenho.</p>
 <div className={ui.metrics}>{([{label:"Questões de treinamento",value:enamedQuestions.length,icon:"book"},{label:"Áreas de estudo",value:enamedAreas.length,icon:"grid"},{label:"Questões respondidas",value:history.reduce((n,a)=>n+Object.keys(a.answers).length,0),icon:"check"},{label:"Simulados concluídos",value:history.length,icon:"target"}] as {label:string;value:number;icon:IconName}[]).map(m=><div key={m.label}><strong>{number(m.value)}</strong><span className={ui.metricIcon}><Icon name={m.icon}/></span><small>{m.label}</small></div>)}</div>
 </header>
 <div className={ui.cards}>
 <article className={`${ui.card} ${ui.official}`}>
 <div className={ui.sectionLabel}><span className={ui.sectionIcon}><Icon name="file"/></span> Prova oficial</div>
 <div className={ui.cardHeading}><h2>ENAMED 2025</h2><p>Faça a prova com o caderno e o gabarito oficiais do Inep.</p></div>
 <div className={ui.metaLine}><span><Icon name="book"/>100 questões</span><span><Icon name="clock"/>5 horas</span><span><Icon name="file"/>Caderno 01</span></div>
 <button type="button" className={ui.mainButton} onClick={()=>start("official",100)}>Iniciar prova completa <Icon name="arrow"/></button>
 <a className={ui.subButton} href={official2025Paper} target="_blank" rel="noreferrer">Consultar caderno oficial <Icon name="external"/></a>
 </article>
 <article id="enamed-treino" className={ui.card}>
 <div className={ui.sectionLabel}><span className={ui.sectionIcon}><Icon name="sliders"/></span> Treino personalizado</div>
 <div className={ui.cardHeading}><h2>Monte seu simulado</h2><p>Escolha o conteúdo e o ritmo da sua preparação.</p></div>
 <div className={ui.fieldGrid}>
 <label className={`${ui.field} ${ui.fieldWide}`}><span className={ui.fieldName}><Icon name="grid"/>Área de estudo</span><select value={area} onChange={e=>{setArea(e.target.value);setCount(3)}}><option value="Todas">Todas as áreas</option>{enamedAreas.map(a=><option key={a}>{a}</option>)}</select></label>
 <label className={ui.field}><span className={ui.fieldName}><Icon name="chart"/>Dificuldade</span><select value={difficulty} onChange={e=>{setDifficulty(e.target.value);setCount(3)}}><option value="Todas">Todos os níveis</option><option value="básica">Básica</option><option value="intermediária">Intermediária</option><option value="avançada">Avançada</option></select></label>
 <label className={ui.field}><span className={ui.fieldName}><Icon name="book"/>Quantidade</span><select value={selectedCount} disabled={!countOptions.length} onChange={e=>setCount(Number(e.target.value))}>{!countOptions.length&&<option value={0}>Sem questões</option>}{countOptions.map(n=><option key={n} value={n}>{n} questões</option>)}</select></label>
 </div>
 <label className={ui.studySwitch}><input type="checkbox" checked={study} onChange={e=>setStudy(e.target.checked)}/><span className={ui.switchCopy}><strong>Modo estudo</strong><small>Receba a correção logo após responder.</small></span></label>
 <span className={ui.available} aria-live="polite"><Icon name="info"/>{number(available.length)} questões disponíveis nesta seleção</span>
 <button type="button" className={ui.mainButton} disabled={!selectedCount} onClick={()=>start("author",selectedCount,area)}>Começar treino <Icon name="arrow"/></button>
 </article>
 <article className={`${ui.card} ${ui.performance}`}>
 <div className={ui.sectionLabel}><span className={ui.sectionIcon}><Icon name="chart"/></span> Acompanhamento</div>
 <div className={ui.cardHeading}><h2>Desempenho por área</h2><p>Identifique os conteúdos que precisam de mais revisão.</p></div>
 <div className={ui.areaGrid}>{enamedAreas.map((a,i)=>{const qs=history.flatMap(h=>h.questions.filter(q=>q.area===a).map(q=>({q,answer:h.answers[q.id]})));const pct=qs.length?Math.round(qs.filter(x=>x.answer===x.q.key).length/qs.length*100):0;return <div className={ui.areaRow} key={a}><span className={ui.areaName}><Icon name={areaIcons[i]??"book"}/>{a}</span><strong>{qs.length?pct+"%":"Sem dados"}</strong><progress aria-label={a+(qs.length?" · percentual de acertos":" · sem tentativas")} value={pct} max={100}/></div>})}</div>
 </article></div>
 <article className={ui.card}>
 <div className={ui.sectionLabel}><span className={ui.sectionIcon}><Icon name="history"/></span> Histórico e revisão</div>
 <div className={ui.cardHeading}><h2>Suas tentativas</h2><p>Consulte resultados e revise as questões respondidas.</p></div>
 {history.length?<div className={ui.historyList}>{history.map(h=>{const valid=h.questions.filter(q=>letters.includes(q.key));const right=valid.filter(q=>h.answers[q.id]===q.key).length;return <button type="button" key={h.deadline} className={ui.historyItem} onClick={()=>{setAttempt(h);setErrorsOnly(true)}}><span><strong>{h.title}</strong><small>{new Date(h.deadline-h.questions.length*180000).toLocaleDateString("pt-BR")} · {right}/{valid.length} acertos · Revisar</small></span><Icon name="arrow"/></button>})}</div>:<div className={ui.emptyHistory}><span className={ui.sectionIcon}><Icon name="history"/></span><strong>Seu histórico começa aqui</strong><p>Conclua um simulado para acompanhar seus resultados e revisar seus erros.</p><button type="button" className={ui.subButton} onClick={()=>document.getElementById("enamed-treino")?.scrollIntoView({block:"start"})}>Configurar primeiro treino <Icon name="arrow"/></button></div>}
 <p className={ui.footnote}>O histórico é temporário nesta aba, sem sincronização com a conta. Questões autorais para estudo, sem equivalência psicométrica à prova oficial. <a href="https://www.gov.br/inep/pt-br/areas-de-atuacao/avaliacao-e-exames-educacionais/enamed/provas-e-gabaritos" target="_blank" rel="noreferrer">Acervo Inep ↗</a></p>
 </article></>:<>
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
 <div className={ui.answerList}>{q.options.map((option,i)=><button type="button" key={i} aria-pressed={attempt.answers[q.id]===letters[i]} className={ui.answerOption} disabled={reviewMode&&Boolean(attempt.answers[q.id])} onClick={()=>change({answers:{...attempt.answers,[q.id]:letters[i]}})}><span className={ui.answerLetter}>{letters[i]}</span>{attempt.mode==="author"?<span>{option}</span>:null}</button>)}</div>
 {reviewMode&&attempt.answers[q.id]&&<div className={ui.confirm}><strong>{attempt.answers[q.id]===q.key?"Resposta correta":"Gabarito: "+q.key}</strong><p>{q.explanation}</p></div>}
 <div className={ui.actions}><button className={styles.secondary} disabled={attempt.index===0} onClick={()=>change({index:attempt.index-1})}>← Anterior</button><button className={styles.secondary} aria-pressed={attempt.flags.includes(q.id)} onClick={()=>change({flags:attempt.flags.includes(q.id)?attempt.flags.filter(id=>id!==q.id):[...attempt.flags,q.id]})}>{attempt.flags.includes(q.id)?"★ Marcada":"☆ Revisar"}</button><button className={styles.primary} onClick={()=>attempt.index+1===total?setConfirm(true):change({index:attempt.index+1})}>{attempt.index+1===total?"Finalizar":"Próxima →"}</button></div>
 <details><summary>Mapa de questões</summary><div className={ui.navigator}>{attempt.questions.map((item,i)=><button key={item.id} type="button" aria-current={i===attempt.index?"step":undefined} aria-label={"Questão "+(i+1)+(attempt.answers[item.id]?", respondida":"")+(attempt.flags.includes(item.id)?", revisar":"")} data-answered={Boolean(attempt.answers[item.id])} onClick={()=>change({index:i})}>{i+1}{attempt.flags.includes(item.id)?"★":""}</button>)}</div></details>
 {!confirm?<button className={styles.secondary} onClick={()=>setConfirm(true)}>Entregar simulado</button>:<div className={ui.confirm} role="alert"><strong>Finalizar tentativa?</strong><p>{total-answered} questões em branco. Depois da entrega não será possível alterar as respostas.</p><div className={ui.actions}><button className={styles.secondary} onClick={()=>setConfirm(false)}>Continuar prova</button><button className={styles.primary} onClick={finish}>Confirmar entrega</button></div></div>}
 </div>}</>}
 </section>
}

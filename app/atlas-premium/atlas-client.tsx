"use client";
import Link from "next/link";
import {useEffect,useMemo,useState} from "react";
import {atlasAreas,atlasViews,skullLandmarks,type Landmark} from "./catalog";
import styles from "./atlas.module.css";
import {muscularLabs} from "./muscular-data";
import {nervosoLabs} from "./nervoso-data";
import {cardiovascularLabs} from "./cardiovascular-data";
import {expandedLabs} from "./expanded-data";
import {sceneOverrides} from "./expanded-landmarks";
import AtlasIcon from "./atlas-icon";
import {observeAtlasAcquisition} from "../lib/atlas-acquisition-client";


const systemIllustrations:Record<string,string>={
  "esqueletico": "/atlas-premium/sistemas/file_00000000612c820e92eb83856f80db99.webp",
  "muscular": "/atlas-premium/sistemas/file_00000000e784820ea3917caa54194331.webp",
  "nervoso": "/atlas-premium/sistemas/file_000000004838820ea9bccca0f9e8a4c3.webp",
  "cardiovascular": "/atlas-premium/sistemas/file_00000000bb44820eb24080b0c10bf5e6.webp",
  "respiratorio": "/atlas-premium/sistemas/file_00000000ca84820e95986e857b4eab82.webp",
  "digestorio": "/atlas-premium/sistemas/file_000000005108820e8adb7b4db56dc2ae.webp",
  "urinario": "/atlas-premium/sistemas/file_00000000db20820eba0355fc066effe9.webp",
  "endocrino": "/atlas-premium/sistemas/file_00000000c4a0820e9063a05a0cde5500.webp",
  "linfatico": "/atlas-premium/sistemas/file_00000000631c820e95410f0d1a6cb52f.webp",
  "reprodutor": "/atlas-premium/sistemas/file_0000000054b4820eaef4e61e56ce8f41.webp",
  "tegumentar": "/atlas-premium/sistemas/file_000000007de4820ea67d46bdb7c3b204.webp",
  "sentidos": "/atlas-premium/sistemas/file_000000000c48820e9b9ac7ac08e08c88.webp"
};
function SystemIllustration({id}:{id:string}){const [failed,setFailed]=useState(false);return <span className={styles.cardIllustration} aria-hidden="true">{systemIllustrations[id]&&!failed?<img src={systemIllustrations[id]} alt="" width={512} height={512} loading="lazy" decoding="async" onError={()=>setFailed(true)}/>:<span className={styles.cardIcon}><AtlasIcon id={id}/></span>}</span>}

type Gate={paidPlan?:"estudante"|"professor"|null;authenticated:boolean;hasAccess:boolean;status:"guest"|"locked"|"active"|"unavailable"};
type View=typeof atlasViews[number]["id"];
function SkullDiagram({view,select,active,unlocked}:{view:View;select:(id:string)=>void;active:string|null;unlocked:boolean}){
 const current=skullLandmarks.filter(item=>item.view===view);
 const imageByView:Record<Exclude<View,"3d">,string>={
  frontal:"/atlas-premium/cranio/file_00000000c6a0820ea00f04273a6a00c2.webp",
  lateral:"/atlas-premium/cranio/file_000000002da8820e98301ea893946a63.webp",
  posterior:"/atlas-premium/cranio/file_0000000026c4820e9b7ff7ba08152f15.webp",
  inferior:"/atlas-premium/cranio/file_00000000363c820eabaf4385cff0ed5d.webp"
 };
 const [zoom,setZoom]=useState(1);
 useEffect(()=>setZoom(1),[view]);
 return <div className={styles.diagramShell}>
  {view==="3d"?<div className={styles.placeholder3d}><span aria-hidden="true">◇</span><strong>Modelo tridimensional</strong><p>Em preparação. A rotação 3D real será disponibilizada após a produção e revisão de um modelo anatômico GLB.</p></div>:<>
   <div className={styles.visualFrame}>
    <div className={styles.zoomLayer} style={{transform:"scale("+zoom+")"}}>
     <img className={styles.skullPhoto} src={imageByView[view]} alt={"Ilustração anatômica em alta definição do crânio humano — "+atlasViews.find(item=>item.id===view)?.label} width={1101} height={1376} decoding="async"/>
     <div className={styles.pins}>{current.map((item,i)=>{const disabled=!unlocked&&i>1;return <button key={item.id} type="button" style={{left:item.x+"%",top:item.y+"%"}} className={styles.pin+(active===item.id?" "+styles.pinActive:"")} onClick={()=>select(item.id)} disabled={disabled} aria-label={(disabled?"Bloqueado: ":"Selecionar ")+item.name} title={disabled?"Desbloqueie o Atlas Premium":item.name}>{disabled?"🔒":i+1}</button>})}</div>
    </div>
   </div>
   <div className={styles.zoomControls} role="group" aria-label="Zoom da imagem anatômica"><button type="button" onClick={()=>setZoom(v=>Math.max(1,Math.round((v-.25)*100)/100))} disabled={zoom===1} aria-label="Diminuir zoom">−</button><span>{Math.round(zoom*100)}%</span><button type="button" onClick={()=>setZoom(v=>Math.min(2.5,Math.round((v+.25)*100)/100))} disabled={zoom>=2.5} aria-label="Aumentar zoom">+</button><button type="button" onClick={()=>setZoom(1)} disabled={zoom===1}>Redefinir</button></div>
  </>}
 </div>;
}
function lessonDescription(point:Landmark|null,unlocked:boolean){
 if(!point)return <p>Selecione um marcador sobre a imagem para conhecer a localização e a função de uma estrutura.</p>;
 const current=skullLandmarks.filter(p=>p.view===point.view);if(!unlocked&&current.findIndex(p=>p.id===point.id)>1)return <p>Esta estrutura exige a liberação do complemento.</p>;
 return <><h3>{point.name}</h3><p>{point.description}</p><small>Texto introdutório. A imagem e a posição dos marcadores são ilustrativas e dependem de revisão anatômica antes do lançamento comercial.</small></>;
}
type AtlasMode="home"|"system"|"lab";
export default function PremiumAtlasClient({mode="home",systemId="esqueletico"}:{mode?:AtlasMode;systemId?:string}){
 useEffect(()=>{if(mode==="home")void observeAtlasAcquisition("first_access");},[mode]);
 const [gateReady,setGateReady]=useState(false);
 const [gate,setGate]=useState<Gate>({authenticated:false,hasAccess:false,status:"unavailable"});
 const [view,setView]=useState<View>("frontal");
 const [active,setActive]=useState<string|null>(null);
 const [query,setQuery]=useState("");
 const [quiz,setQuiz]=useState<string|null>(null);
 useEffect(()=>{
  let live=true;
  fetch("/api/atlas-premium/status",{cache:"no-store",credentials:"same-origin"}).then(r=>r.ok?r.json():null).then((data:Gate|null)=>{
   if(live)setGate(data&&typeof data.hasAccess==="boolean"?data:{authenticated:false,hasAccess:false,status:"unavailable"});
  }).catch(()=>{if(live)setGate({authenticated:false,hasAccess:false,status:"unavailable"})}).finally(()=>{if(live)setGateReady(true)});
  return()=>{live=false};
 },[]);
 const filtered=useMemo(()=>atlasAreas.filter(a=>(a.name+" "+a.topics.join(" ")).toLocaleLowerCase("pt-BR").includes(query.toLocaleLowerCase("pt-BR").trim())),[query]);
 const selectedSystem=atlasAreas.find(a=>a.id===systemId)??atlasAreas[0];
 const selectedPoint=skullLandmarks.find(p=>p.id===active)||null;
 const changeView=(next:View)=>{setView(next);setActive(null);setQuiz(null)};
 if(!gateReady&&mode==="home")return <div className={styles.root}><div className={styles.wrap}><div role="status" aria-live="polite" style={{minHeight:"65vh",display:"grid",placeContent:"center",textAlign:"center",gap:12,color:"#c9b3ff"}}><span aria-hidden="true" style={{fontSize:32}}>✦</span><span>Preparando seu Atlas…</span></div></div></div>;
 return <div className={styles.root}>
  <div className={styles.wrap}>
   {mode!=="home"&&<div className={styles.returnLink}><Link href={mode==="lab"?"/atlas-premium/sistema/esqueletico":"/atlas-premium"}>← {mode==="lab"?"Sistema Esquelético":"Todos os sistemas"}</Link></div>}

   {mode==="home"&&<>
    {gate.authenticated&&gate.paidPlan===null&&<section aria-label="Seu plano gratuito" style={{display:"flex",flexWrap:"wrap",alignItems:"center",justifyContent:"space-between",gap:16,padding:"18px 20px",margin:"0 0 18px",border:"1px solid rgba(166,132,255,.35)",borderRadius:18,background:"linear-gradient(115deg,#21173b,#151226)"}}><div style={{flex:"1 1 240px",minWidth:0}}><span style={{display:"inline-flex",alignItems:"center",gap:7,color:"#c9b3ff",fontSize:11,fontWeight:700,letterSpacing:1.2}}><span aria-hidden="true" style={{width:8,height:8,borderRadius:"50%",background:"#77d9ad"}}/> ACESSO GRATUITO ATIVO</span><h2 style={{fontSize:"clamp(18px,3vw,24px)",lineHeight:1.25,margin:"8px 0 5px"}}>Seu Atlas está liberado!</h2><p style={{fontSize:13,lineHeight:1.5,margin:0,color:"#bdb2d6"}}>Explore a anatomia sem custo. Desbloqueie outros recursos quando quiser.</p></div><Link href="https://eduversoai.com.br/medicina?utm_source=atlas_gratuito&utm_medium=internal&utm_campaign=upgrade_medicina" style={{display:"inline-flex",alignItems:"center",justifyContent:"center",gap:8,padding:"11px 16px",borderRadius:10,background:"#7045ce",color:"#fff",fontSize:13,fontWeight:700,textDecoration:"none"}}>Conhecer planos <span aria-hidden="true">↗</span></Link></section>}
    <section className={styles.hero+" "+styles.catalogHero}><div className={styles.heroCopy}><span className={styles.eyebrow}>ATLAS PREMIUM</span><h1>Anatomia em <em>cada detalhe.</em></h1><p>Explore estruturas, imagens interativas e desafios anatômicos.</p><a className={styles.primary} href="#catalog-title">Explorar sistemas <span aria-hidden="true">↓</span></a></div><div className={styles.heroPortrait} aria-hidden="true"><img src="/atlas-premium/file_000000009800820e8a031bbb7fbafd13.webp" alt="" width={1536} height={1024} decoding="async"/><span>ANATOMIA INTERATIVA</span></div><div className={styles.heroStats}><div><strong>{atlasAreas.length}</strong><small>Sistemas</small></div><div><strong>{atlasAreas.reduce((total,item)=>total+item.topics.length,0)}</strong><small>Áreas de estudo</small></div><div><strong>{16+Object.keys(nervosoLabs).length+Object.keys(cardiovascularLabs).length+Object.values(expandedLabs).reduce((n,labs)=>n+Object.keys(labs).length,0)}</strong><small>Laboratórios disponíveis</small></div></div></section>
    
    <section className={styles.catalog} aria-labelledby="catalog-title">
     <div className={styles.sectionHead}><div><span className={styles.eyebrow}>CATÁLOGO ANATÔMICO</span><h2 id="catalog-title">Escolha um sistema</h2></div><label className={styles.searchField}><AtlasIcon id="search"/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Buscar sistema ou estrutura" aria-label="Buscar sistema ou estrutura"/></label></div>
     <div className={styles.cards}>{filtered.map(item=><Link href={"/atlas-premium/sistema/"+item.id} key={item.id} className={styles.card}><span className={styles.cardTop}><SystemIllustration id={item.id}/><span className={styles.cardArrow} aria-hidden="true">↗</span></span><strong>{item.name}</strong><small>{item.description}</small><span className={styles.cardBottom}><span>{item.id==="cardiovascular"?(Object.keys(cardiovascularLabs).length+Object.keys(expandedLabs[item.id]??{}).length)+"/"+item.topics.length:expandedLabs[item.id]?Object.keys(expandedLabs[item.id]).length+"/"+item.topics.length:item.id==="nervoso"?Object.keys(nervosoLabs).length+"/"+item.topics.length:item.topics.length} {(["nervoso","cardiovascular"].includes(item.id)||!!expandedLabs[item.id])?"laboratórios":"subitens"}</span><span className={item.available||!!expandedLabs[item.id]?styles.availableDot:styles.pendingDot}>{item.available?"Disponível":expandedLabs[item.id]?"Disponível · em revisão":"Em preparação"}</span></span></Link>)}</div>
     {filtered.length===0&&<p className={styles.empty}>Nenhum sistema encontrado. Tente outra palavra.</p>}
    </section>
   </>}

   {mode==="system"&&<section className={styles.systemPage}>
    <nav className={styles.crumb} aria-label="Caminho de navegação"><Link href="/atlas-premium">Atlas Premium</Link><span>›</span><span>{selectedSystem.name}</span></nav>
    <div className={styles.systemIntro}><span className={styles.eyebrow}>SISTEMA ANATÔMICO</span><span className={styles.systemGlyph} aria-hidden="true"><AtlasIcon id={selectedSystem.id}/></span><h1>{selectedSystem.name}</h1><p>{selectedSystem.description} Selecione uma área de estudo abaixo.</p><span className={styles.systemCount}>{selectedSystem.topics.length} subitens organizados</span></div>
    <div className={styles.topicGrid}>{selectedSystem.topics.map((topic,i)=>{
     const muscular=selectedSystem.id==="muscular";
     const nervousPaths=["cerebro","cerebelo","tronco-encefalico","medula","nervos-cranianos","nervos-perifericos","sinapses","reflexos"];
     const nervous=selectedSystem.id==="nervoso"&&Object.prototype.hasOwnProperty.call(nervosoLabs,nervousPaths[i]);
     const nervousCount=nervous?nervosoLabs[nervousPaths[i]].scenes.filter(s=>s.ready).length:0;
     const nervousComplete=nervousCount===4;
     const cardioPaths=["anatomia-cardiaca","camaras","valvulas","arterias","veias","circulacao-pulmonar","circulacao-sistemica","conducao-cardiaca"];
     const cardio=selectedSystem.id==="cardiovascular"&&Object.prototype.hasOwnProperty.call(cardiovascularLabs,cardioPaths[i]);
     const expandedEntry=Object.entries(expandedLabs[selectedSystem.id]??{}).find(([,lab])=>lab.title===topic);
     const ready=!!expandedEntry||cardio||(selectedSystem.id==="esqueletico"&&i<8)||muscular||nervous;
     const paths=["/atlas-premium/cranio/estudo","/atlas-premium/coluna-vertebral/estudo","/atlas-premium/caixa-toracica/estudo","/atlas-premium/membros-superiores/estudo","/atlas-premium/membros-inferiores/estudo","/atlas-premium/articulacoes/estudo","/atlas-premium/tecido-osseo/estudo","/atlas-premium/anatomia-aplicada/estudo"];
     const summaries=["4 vistas HD, zoom, pontos clicáveis e desafio inicial","4 vistas ilustradas, estudo das 5 regiões e desafio explicado","4 cenas ilustradas, 6 marcadores anatômicos e questões comentadas","4 ilustrações frontais, 6 estruturas interativas e desafio explicado","4 imagens HD, 6 estruturas clicáveis e desafio comentado","4 vistas, 6 articulações explicadas e desafio comentado","4 cenas HD, microarquitetura óssea e 6 questões comentadas","4 cenas clínicas didáticas, marcadores e 6 questões comentadas"];
     const muscularPaths=["cabeca-pescoco","torax-abdomen","costas","membros-superiores","membros-inferiores","tendoes-fascias","contracao","biomecanica"];
     const muscularReadyCount=muscular?muscularLabs[muscularPaths[i]]?.scenes.filter(s=>s.ready).length??0:0;
     const muscularComplete=muscularReadyCount===4;
     return ready?<Link href={expandedEntry?"/atlas-premium/sistema/"+selectedSystem.id+"/"+expandedEntry[0]+"/estudo":cardio?"/atlas-premium/cardiovascular/"+cardioPaths[i]+"/estudo":nervous?"/atlas-premium/nervoso/"+nervousPaths[i]+"/estudo":muscular?"/atlas-premium/muscular/"+muscularPaths[i]+"/estudo":paths[i]} key={topic} className={styles.topicCard}><span className={styles.topicNumber}>{String(i+1).padStart(2,"0")}</span><strong>{topic}</strong><small>{expandedEntry?expandedEntry[1].scenes.filter(s=>(sceneOverrides[s.id]?.ready??s.ready)&&!sceneOverrides[s.id]?.blocked).length+"/4 imagens · "+expandedEntry[1].scenes.filter(s=>s.mapped||sceneOverrides[s.id]?.mapped).length+"/4 cenas com marcadores · 6 questões":cardio?"4 cenas anatômicas, marcadores e 6 questões comentadas":muscular?(muscularComplete?"4 vistas anatômicas, marcadores e 6 questões comentadas":muscularReadyCount>0?muscularReadyCount+"/4 imagens integradas · 6 questões comentadas":"4 cenas de estudo e 6 questões · imagens em preparação"):nervous?(nervousComplete?"4 vistas anatômicas, marcadores e 6 questões comentadas":nervousCount+"/4 imagens integradas · 6 questões comentadas"):summaries[i]}</small><span className={styles.topicReady}>{(expandedEntry&&expandedEntry[1].scenes.some(s=>(!s.mapped&&!sceneOverrides[s.id]?.mapped)||!s.ready||sceneOverrides[s.id]?.blocked))||(muscular&&!muscularComplete)||(nervous&&!nervousComplete)?"Abrir prévia de estudo ↗":"Abrir laboratório ↗"}</span></Link>
       :<div key={topic} className={styles.topicCard+" "+styles.topicPending}><span className={styles.topicNumber}>{String(i+1).padStart(2,"0")}</span><strong>{topic}</strong><small>Conteúdo anatômico em preparação</small><span className={styles.topicUnavailable}>Em desenvolvimento</span></div>;
    })}</div>
    <div className={styles.returnLink}><Link href="/atlas-premium">← Escolher outro sistema anatômico</Link></div>
   </section>}

   {mode==="lab"&&<section className={styles.labPage}>
    <nav className={styles.crumb} aria-label="Caminho de navegação"><Link href="/atlas-premium">Atlas Premium</Link><span>›</span><Link href="/atlas-premium/sistema/esqueletico">Sistema Esquelético</Link><span>›</span><span>Crânio e face</span></nav>
    <div className={styles.sectionHead}><div><span className={styles.eyebrow}>LABORATÓRIO ANATÔMICO</span><h1>Crânio humano</h1><p>Quatro vistas em alta definição com marcadores e zoom. Imagens geradas por IA, pendentes de revisão anatômica. Modelo 3D real em preparação.</p></div><span className={styles.chip}>Demonstração</span></div>
    <div className={styles.labGrid}><div className={styles.viewer}><div className={styles.tabs} role="group" aria-label="Selecionar vista">{atlasViews.map(item=><button key={item.id} type="button" className={view===item.id?styles.tabActive:""} onClick={()=>changeView(item.id)}>{item.label}</button>)}</div><SkullDiagram view={view} select={setActive} active={active} unlocked={gate.hasAccess}/><div className={styles.diagramNote}>Toque nos marcadores para identificar estruturas. Entre na sua conta gratuita para liberar todos os marcadores.</div></div>
     <aside className={styles.details}><span className={styles.eyebrow}>ESTRUTURA SELECIONADA</span>{lessonDescription(selectedPoint,gate.hasAccess)}<div className={styles.divider}/><strong>Desafio rápido</strong><p>Qual osso participa da formação da testa?</p><div className={styles.quiz}>{["Frontal","Temporal","Occipital"].map(answer=><button type="button" key={answer} onClick={()=>setQuiz(answer)}>{answer}</button>)}</div>{quiz&&<div className={styles.answer} role="status">{quiz==="Frontal"?"✓ Correto! O frontal forma a região da testa.":"Ainda não. O osso frontal constitui a testa; tente novamente."}</div>}<div className={styles.divider}/><span className={styles.muted}>Material educativo, não diagnóstico. Imagens geradas por IA: detalhes e marcadores precisam de validação técnica.</span></aside></div>
    <div className={styles.returnLink}><Link href="/atlas-premium/sistema/esqueletico">← Voltar aos subitens do Sistema Esquelético</Link></div>
   </section>}

   <footer className={styles.footer}>Atlas Premium Eduverso · <Link href={gate.paidPlan?"/plataforma":"https://eduversoai.com.br/medicina?utm_source=atlas_gratuito&utm_medium=internal&utm_campaign=upgrade_medicina"}>{gate.paidPlan?"Voltar ao Eduverso":"Conhecer o Eduverso completo"}</Link></footer>
  </div>
 </div>;
}

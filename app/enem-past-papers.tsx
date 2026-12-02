"use client";
import {useEffect,useMemo,useState} from "react";
import EnemPdfViewer from "./enem-pdf-viewer";
import type {EnemBook,EnemCatalog,EnemFile} from "./lib/enem-archive";
import styles from "./enem-past-papers.module.css";

const archive="https://www.gov.br/inep/pt-br/areas-de-atuacao/avaliacao-e-exames-educacionais/enem/provas-e-gabaritos";
const years=Array.from({length:2026-1998+1},(_,index)=>2026-index);
type Navigation={year:number|null;bookId:string;fileId:string};
const empty:Navigation={year:null,bookId:"",fileId:""};
const bookColors:Record<string,{stripe:string;contrast:string}>={
 Azul:{stripe:"#3286df",contrast:"#fff"},Amarelo:{stripe:"#f6c44e",contrast:"#161021"},
 Branco:{stripe:"#f5f3ff",contrast:"#18122b"},Verde:{stripe:"#51ba84",contrast:"#10251a"},
 Rosa:{stripe:"#e77bb3",contrast:"#1c0920"},Cinza:{stripe:"#aab0bf",contrast:"#181424"},
 Laranja:{stripe:"#f4a34f",contrast:"#241007"},Roxo:{stripe:"#a17ae4",contrast:"#180d27"},
 Marrom:{stripe:"#9d785e",contrast:"#fff"},Preto:{stripe:"#31323b",contrast:"#fff"},
 Vermelho:{stripe:"#df5b67",contrast:"#fff"}
};
function readLocation():Navigation{
 if(typeof window==="undefined")return empty;
 const params=new URLSearchParams(window.location.search);
 const year=Number(params.get("enemAno"));
 return {year:params.has("enemAno")&&Number.isInteger(year)&&year>=1998&&year<=2026?year:null,
  bookId:params.get("enemLivro")||"",fileId:params.get("enemDocumento")||""};
}
function labelFor(book:EnemBook){
 return book.number?"Caderno "+book.number+" · "+book.color:"Caderno "+book.color;
}
export default function EnemPastPapers(){
 const [nav,setNav]=useState<Navigation>(empty);
 const [ready,setReady]=useState(false);
 const [catalog,setCatalog]=useState<EnemCatalog|null>(null);
 const [pending,setPending]=useState(false);
 const [failure,setFailure]=useState("");
 const [attempt,setAttempt]=useState(0);
 const [yearFilter,setYearFilter]=useState("all");
 const [applicationFilter,setApplicationFilter]=useState("");
 const [dayFilter,setDayFilter]=useState("all");
 useEffect(()=>{
  const restore=()=>{setNav(readLocation());setApplicationFilter("");setDayFilter("all");setReady(true);};
  restore();window.addEventListener("popstate",restore);
  return()=>window.removeEventListener("popstate",restore);
 },[]);
 useEffect(()=>{
  if(nav.year===null){setCatalog(null);setFailure("");setPending(false);return;}
  const ctrl=new AbortController();
  const year=nav.year;
  setPending(true);setFailure("");setCatalog(null);
  fetch("/api/enem/catalog?ano="+year,{signal:ctrl.signal}).then(async res=>{
   const result=await res.json();
   if(!res.ok)throw Error(result.error||"Falha ao consultar o Inep.");
   if(!ctrl.signal.aborted)setCatalog(result as EnemCatalog);
  }).catch(err=>{if(!ctrl.signal.aborted&&err?.name!=="AbortError")setFailure("Não foi possível carregar o catálogo oficial deste ano. Tente novamente.");})
   .finally(()=>{if(!ctrl.signal.aborted)setPending(false);});
  return()=>ctrl.abort();
 },[nav.year,attempt]);
 function navigate(next:Navigation){
  if(next.year!==nav.year){setApplicationFilter("");setDayFilter("all");}
  setNav(next);
  const url=new URL(window.location.href);
  if(next.year===null){for(const key of ["enemAno","enemLivro","enemDocumento","enemDia","enemCaderno","enemTipo"])url.searchParams.delete(key);}
  else{
   url.searchParams.set("enemAno",String(next.year));
   if(next.bookId)url.searchParams.set("enemLivro",next.bookId);else url.searchParams.delete("enemLivro");
   if(next.fileId)url.searchParams.set("enemDocumento",next.fileId);else url.searchParams.delete("enemDocumento");
   for(const key of ["enemDia","enemCaderno","enemTipo"])url.searchParams.delete(key);
  }
  window.history.pushState({},"",url.pathname+url.search+url.hash);
 }
 const books=catalog?.books||[];
 const currentBook=useMemo(()=>books.find(b=>b.id===nav.bookId),[books,nav.bookId]);
 const currentFile=useMemo(()=>currentBook?.documents.find(d=>d.id===nav.fileId),[currentBook,nav.fileId]);
 const applications=[...new Set(books.map(book=>book.application))];
 const visibleBooks=books.filter(b=>(!applicationFilter||b.application===applicationFilter)&&(dayFilter==="all"||String(b.day)===dayFilter));
 const source=catalog?.source||(archive+"/"+nav.year);
 function openFile(book:EnemBook,file:EnemFile){
  navigate({year:nav.year,bookId:book.id,fileId:file.id});
  window.requestAnimationFrame(()=>{document.getElementById("enem-document-reader")?.scrollIntoView({behavior:"smooth",block:"start"});});
 }
 return <section className="subject-course">
  <div className="subject-lesson">
   <span className="eyebrow">✦ EDUVERSO · PROVAS OFICIAIS</span>
   <h2>ENEM · Provas passadas</h2>
   {!ready?<p role="status">Carregando sua seleção...</p>:nav.year===null?<>
    <p>Explore as edições de 1998 a 2026. Abra um ano para escolher o dia, a cor do caderno e ler a prova ou seu gabarito diretamente no Eduverso, quando publicados pelo Inep.</p>
    <label style={{display:"grid",gap:8,margin:"20px 0"}}>Período do acervo<select value={yearFilter} onChange={e=>setYearFilter(e.target.value)} style={{padding:12,borderRadius:12,background:"#211b35",color:"white",border:"1px solid #8b5cf655"}}><option value="all">Todas as edições</option><option value="recent">2020–2026</option><option value="2010">2010–2019</option><option value="historic">1998–2009</option></select></label><div className="enem-years" style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(min(100%,140px),1fr))",gap:12}}>
     {years.filter(y=>yearFilter==="all"||(yearFilter==="recent"?y>=2020:yearFilter==="2010"?y>=2010&&y<2020:y<2010)).map(year=><button key={year} type="button" className="enem-year" onClick={()=>navigate({year,bookId:"",fileId:""})}>
      <span>EDIÇÃO</span><strong>{year}</strong><small>Ver provas →</small>
     </button>)}
    </div>
   </>:<>
    <button type="button" className={styles.back} onClick={()=>navigate(empty)}>← Todos os anos</button>
    <div className={styles.archiveHero}>
     <div><span className={styles.eyebrow}>ACERVO OFICIAL · {nav.year}</span><h3>ENEM {nav.year}</h3>
      <p>Escolha o caderno pela cor original. Os documentos podem ser consultados na própria página, com indicação de sua fonte de origem.</p></div>
     {catalog&&<strong>{books.length} caderno{books.length===1?"":"s"} listado{books.length===1?"":"s"}</strong>}
    </div>
    {pending&&<div className={styles.status} role="status">Consultando provas e gabaritos oficiais de {nav.year}...</div>}
    {failure&&<div className={styles.status} role="alert"><p>{failure}</p><button onClick={()=>setAttempt(x=>x+1)}>↻ Tentar novamente</button></div>}
    {catalog&&books.length===0&&<div className={styles.status}>
     <p>{catalog.warning||"Nenhum arquivo PDF foi localizado para este ano no índice do Inep."}</p>
     <a href={source} target="_blank" rel="noopener noreferrer">Consultar página oficial de {nav.year}</a>
    </div>}
    {books.length>0&&<div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(min(100%,180px),1fr))",gap:12,margin:"20px 0"}}><label>Aplicação<select value={applicationFilter} onChange={e=>setApplicationFilter(e.target.value)} style={{display:"block",width:"100%",padding:12,marginTop:8,borderRadius:10,background:"#211b35",color:"white"}}><option value="">Todas</option>{applications.map(a=><option key={a}>{a}</option>)}</select></label><label>Dia de prova<select value={dayFilter} onChange={e=>setDayFilter(e.target.value)} style={{display:"block",width:"100%",padding:12,marginTop:8,borderRadius:10,background:"#211b35",color:"white"}}><option value="all">Todos</option>{[null,1,2].filter(d=>books.some(b=>b.day===d)).map(d=><option key={String(d)} value={String(d)}>{d===null?"Edição histórica":d+"º dia"}</option>)}</select></label></div>}{books.length>0&&<p role="status">{visibleBooks.length} de {books.length} cadernos encontrados.{visibleBooks.length===0&&<> Nenhum caderno corresponde aos filtros. <button type="button" className={styles.back} onClick={()=>{setApplicationFilter("");setDayFilter("all")}}>Limpar filtros</button></>}</p>}{applications.filter(a=>visibleBooks.some(b=>b.application===a)).map(application=><div className={styles.application} key={application}>
     <h4>{application}</h4>
     {[null,1,2].map(day=>{
      const collection=books.filter(book=>book.application===application&&book.day===day&&(dayFilter==="all"||dayFilter===String(day)));
      if(!collection.length)return null;
      return <div key={day===null?"unico":day}>
       <div className={styles.dayTitle}>{day===null?"Edição histórica · prova de um dia":day+"º dia"}</div>
       <div className={styles.bookGrid}>{collection.map(book=>{
        const palette=bookColors[book.color]||{stripe:"#9f82e0",contrast:"#fff"};
        const files=book.documents.filter(file=>file.label==="Prova"||file.kind==="gabarito"||book.documents.filter(f=>f.kind==="prova").length===1);
        const extras=book.documents.filter(file=>!files.includes(file));
        return <article key={book.id} className={styles.bookCard} style={{borderTopColor:palette.stripe}}>
         <div className={styles.bookTop}>
          <span className={styles.colorDot} style={{backgroundColor:palette.stripe}} aria-hidden="true"/>
          <div><strong>{labelFor(book)}</strong><small>{book.special?"Versão "+book.special:"Documento oficial"}</small></div>
         </div>
         <div className={styles.bookButtons}>
          {files.map(file=><button key={file.id} type="button" aria-pressed={nav.fileId===file.id}
            className={nav.fileId===file.id?styles.fileActive:""} onClick={()=>openFile(book,file)}>
            {file.kind==="prova"?"📄 ":"✓ "}{file.label==="Prova"?"Ler prova":file.label==="Gabarito"?"Ver gabarito":file.label}
           </button>)}
          {!files.some(file=>file.kind==="gabarito")&&<span className={styles.noKey}>Gabarito não listado no acervo</span>}
         </div>
         {extras.length>0&&<details className={styles.extraVersions}><summary>Mais versões oficiais ({extras.length})</summary>
           {extras.map(file=><button type="button" key={file.id} onClick={()=>openFile(book,file)}>{file.label}</button>)}
         </details>}
        </article>;
       })}</div>
      </div>;
     })}
    </div>)}
    {currentBook&&currentFile&&<div id="enem-document-reader" className={styles.readerSection}>
     <span className={styles.eyebrow}>LEITURA INTEGRADA · DOCUMENTO ORIGINAL</span>
     <h4>{labelFor(currentBook)} · {currentFile.kind==="prova"?"Prova":"Gabarito"}</h4>
     <EnemPdfViewer key={currentFile.id} src={"/api/enem/pdf?ano="+nav.year+"&livro="+encodeURIComponent(currentBook.id)+"&documento="+encodeURIComponent(currentFile.id)}
       officialUrl={currentFile.url} title={"ENEM "+nav.year+" · "+labelFor(currentBook)+" · "+currentFile.label} sourceLabel={currentFile.url.includes("fep.if.usp.br")?"Acervo histórico · USP":"Fonte oficial · Inep"}/>
    </div>}
    {catalog&&<p className={styles.official}>A disponibilidade de cores, cadernos e gabaritos varia por ano. Para as edições históricas, o catálogo inclui cópias e gabaritos preservados pelo Instituto de Física da USP. <a href={source} target="_blank" rel="noopener noreferrer">Índice oficial do Inep.</a>{nav.year!==null&&nav.year<=2010&&<><span> · </span><a href={"https://fep.if.usp.br/~profis/arquivo/avaliacao/enem/provas_gabaritos/"+nav.year+"/"} target="_blank" rel="noopener noreferrer">Acervo histórico USP.</a></>}</p>}
   </>}
  </div>
 </section>;
}

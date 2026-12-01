"use client";
import {useEffect,useMemo,useState} from "react";
import {getMathLessons} from "./math-curriculum";
import {fractionUnits} from "./fraction-curriculum";
import {getLessons} from "./course-catalog";
import {medicineDisciplines} from "./medicine-curriculum";
import {entranceSubjects} from "./medicine-entrance";
import {medicalTracks,getMedicalChoices,getMedicalTopics,getMedicalContent,chooseMedicalQuestions,type MedicalTrack} from "./creation-medical-catalog";
import {buildExercises,type LessonSource,type ExerciseItem} from "./exercise-bank";
import {downloadStudyPdf,type PdfDocumentRequest,type PdfSection} from "./lib/lesson-pdf";
import {makeBooklet,type BookletFormat} from "./booklet-content";
import {createOfflineBooklet,combineOfflineBooklets,completeOfflineBooklet,type OfflineBookletResult} from "./booklet-offline";
import {professionalTracks,getProfessionalTrack} from "./learning-professions";
import {makeProfessionalBooklet} from "./professional-course-pdf";

import styles from "./creation-center.module.css";

export type CreationTool="inicio"|"provas"|"apostilas"|"arquivos"|"biblioteca";
type SubjectOption={name:string;topics:{name:string}[]};
type Props={tool:CreationTool;onNavigate:(tool:CreationTool,professional?:boolean,trackId?:string)=>void;subjects:SubjectOption[];initialProfessional?:boolean;initialProfessionalTrack?:string};
type SavedMaterial={id:string;title:string;kind:string;date:string;pdf:PdfDocumentRequest};
const STORAGE="eduverso:central-criacao:material:v1";
const NAV: {id:Exclude<CreationTool,"inicio">;title:string;icon:string;subtitle:string}[]=[
 {id:"provas",title:"Gerador de provas",icon:"📝",subtitle:"Monte até 100 questões e baixe a prova completa com gabarito comentado ao final."},
 {id:"apostilas",title:"Criador de apostilas",icon:"📚",subtitle:"Material teórico completo ou apostila com atividades ao final, em PDF diagramado."},
 {id:"arquivos",title:"Transformar arquivos em materiais",icon:"📄",subtitle:"Importe texto ou PDF e prepare um roteiro de estudo."},
 {id:"biblioteca",title:"Biblioteca de materiais prontos",icon:"▤",subtitle:"Acesse guias do catálogo e seus documentos salvos."}
];
const availableSubjects=["Matemática","Português","Física","Química","Biologia","História","Geografia","Inglês","Anatomia","ENEM e Vestibulares"];
const enemBookletTopics=["Matemática ENEM","Redação ENEM","Ciências da Natureza","Educação física","Filosofia","Sociologia","Artes","Espanhol"].map(name=>({name}));
const noTopics:SubjectOption["topics"]=[];
const starterMaterials=[
 {subject:"Geografia",topic:"Clima"},
 {subject:"Geografia",topic:"Biomas e Vegetação"},
 {subject:"Matemática",topic:"Porcentagem"},
 {subject:"Matemática",topic:"Equações e inequações"},
 {subject:"Matemática",topic:"Geometria"},
 {subject:"Português",topic:"Gramática"},
 {subject:"Biologia",topic:"Genética"},
 {subject:"Física",topic:"Mecânica"}
];
const fileSafe=(value:string)=>value.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"").slice(0,60)||"material";
const options=["A","B","C","D","E","F"];
function allLessons(subject:string,topic:string):LessonSource[]{
 if(subject==="Matemática"&&topic==="Frações")return fractionUnits.map(l=>({...l,feedback:l.explain}));
 if(subject==="Matemática")return getMathLessons(topic).map(l=>({...l,explain:l.body}));
 return getLessons(subject,topic).map(l=>({...l,body:l.explain}));
}
function makeExam(subject:string,topic:string,items:ExerciseItem[],onlyAnswerKey=false,studentOnly=false,school="",teacher="",className="",totalPoints=10,format:"objetiva"|"discursiva"|"mista"="objetiva"):PdfDocumentRequest{
 const limited=items.slice(0,100);
 const open=(i:number)=>format==="discursiva"||(format==="mista"&&i%2===1);
 const questionSections:PdfSection[]=limited.map((q,i)=>({
  heading:"Questão "+String(i+1).padStart(2,"0")+" ("+((Math.floor(Math.round(totalPoints*100)/limited.length)+(i<Math.round(totalPoints*100)%limited.length?1:0))/100).toLocaleString("pt-BR",{maximumFractionDigits:2})+" ponto(s)",
  kind:"question",
  paragraphs:open(i)?[q.question,"Justifique sua resposta.","________________________________________________","________________________________________________","________________________________________________"]:[q.question,...q.options.map((choice,j)=>options[j]+") "+choice)]
 }));
 const summaryRows=Array.from({length:Math.ceil(limited.length/10)},(_,row)=>{
  const from=row*10;
  return limited.slice(from,from+10).map((q,i)=>{
   return String(from+i+1).padStart(2,"0")+" - "+(open(from+i)?"Discursiva":options[q.correct]);
  }).join("     ");
 });
 const commentarySections:PdfSection[]=limited.map((q,i)=>{
  const letter=options[q.correct]??"?";
  const correct=q.options[q.correct]??"";
  const rationale=q.explanation.trim();
  return {
   heading:"Questão "+String(i+1).padStart(2,"0")+(open(i)?" — resposta esperada":" — alternativa "+letter),
   kind:"answer",
   paragraphs:[
    (open(i)?"Resposta esperada: ":"Resposta correta: "+letter+") ")+correct,
    "Justificativa e resolução: "+(rationale||"A explicação específica ainda não está registrada no catálogo desta questão; confira o material da disciplina antes de usar este gabarito."),
    "Conteúdo para revisão: "+q.sourceTitle
   ]
  };
 });
 const answerKey:PdfSection[]=[
  {heading:"GABARITO COMENTADO",kind:"chapter",pageBreakBefore:!onlyAnswerKey,
   paragraphs:["Conferência das respostas e resoluções das "+limited.length+" questões. Esta seção é destinada à correção e à revisão pedagógica."]},
  {heading:"Gabarito rápido — alternativas",kind:"standard",paragraphs:summaryRows},
  ...commentarySections
 ];
 return {
  examLayout:true,examTopics:topic,includesAnswerKey:!studentOnly,
  title:(onlyAnswerKey?"Gabarito comentado":studentOnly?"Prova":"Prova com gabarito comentado")+" — "+subject+(topic.match(/Versão [AB]$/)?.[0]?" · "+topic.match(/Versão [AB]$/)?.[0]:""),
  subtitle:subject+" · "+limited.length+" questões · Eduverso",
  fileName:"eduverso-"+(onlyAnswerKey?"gabarito":studentOnly?"prova":"prova-com-gabarito")+"-"+fileSafe(topic)+".pdf",
  responseFields:!onlyAnswerKey,
  sections:onlyAnswerKey?answerKey:studentOnly?[{heading:"Identificação e instruções",paragraphs:[...([school&&"Instituição: "+school,teacher&&"Professor(a): "+teacher,className&&"Turma: "+className].filter(Boolean)),format==="objetiva"?"Assinale uma alternativa por questão.":format==="discursiva"?"Responda às questões com justificativa.":"Responda às questões discursivas com justificativa e assinale uma alternativa nas objetivas."]},...questionSections]:[{heading:"Origem e critérios de estudo",kind:"chapter",paragraphs:[
    "Questões de treinamento originadas do banco editorial Eduverso. Não são provas oficiais de universidades, do ENEM, do Revalida ou de outras instituições, salvo quando identificadas expressamente como documento oficial.",
    "Dificuldade: a seleção considera o acervo existente e a abrangência escolhida. O material pode reunir níveis diferentes e não deve ser apresentado como máxima complexidade sem revisão pedagógica específica.",
    "O gabarito comentado está reunido ao final. Confira cada resolução, a pertinência das alternativas e a matriz do processo seletivo ou curso antes de aplicar a prova."
   ]},...questionSections,...answerKey],
  note:"Questões e explicações organizadas a partir do acervo Eduverso. Antes da aplicação, revise enunciados, alternativas, resoluções e adequação à turma. Não se trata de uma avaliação oficial."
 };
}

// Minimal OOXML package using uncompressed ZIP entries, no external dependency.
function downloadExamWord(pdf:PdfDocumentRequest){
 const enc=new TextEncoder();
 const esc=(v:string)=>v.replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&apos;"}[c]||c));
 const para=(v:string,bold=false)=>'<w:p><w:r>'+(bold?'<w:rPr><w:b/></w:rPr>':'')+'<w:t xml:space="preserve">'+esc(v)+'</w:t></w:r></w:p>';
 const booklet=!!pdf.coverPage&&!pdf.examLayout;
 const styled=(v:string,kind:"title"|"subtitle"|"chapter"|"heading"|"body"|"caption"="body")=>{
 const size={title:56,subtitle:24,chapter:36,heading:27,body:22,caption:19}[kind];
 const heading=kind==="chapter"||kind==="heading";
 const color=kind==="title"||heading?"30234D":kind==="subtitle"||kind==="caption"?"655D70":"25232B";
 return '<w:p><w:pPr>'+(heading?'<w:keepNext/><w:keepLines/><w:outlineLvl w:val="'+(kind==="chapter"?0:1)+'"/>':'')+'<w:spacing w:before="'+(heading?240:0)+'" w:after="'+(kind==="body"?140:220)+'" w:line="300" w:lineRule="auto"/></w:pPr><w:r><w:rPr><w:rFonts w:ascii="Calibri" w:hAnsi="Calibri"/><w:color w:val="'+color+'"/><w:sz w:val="'+size+'"/>'+(heading||kind==="title"?'<w:b/>':'')+'</w:rPr><w:t xml:space="preserve">'+esc(v)+'</w:t></w:r></w:p>';
 };
 const pageBreak='<w:p><w:r><w:br w:type="page"/></w:r></w:p>';
 const bookletBody=()=>styled("EDUVERSO | MATERIAL DIDÁTICO","caption")+styled(pdf.title,"title")+styled(pdf.subtitle||"","subtitle")+pageBreak+pdf.sections.map(sec=>(sec.pageBreakBefore?pageBreak:"")+styled(sec.heading,sec.kind==="chapter"?"chapter":"heading")+sec.paragraphs.map(p=>styled(p)).join("")+(sec.diagram?styled(sec.diagram.title,"heading")+styled(sec.diagram.labels.join(" → "))+styled(sec.diagram.caption,"caption"):"")).join("")+(pdf.note?styled("Nota editorial","heading")+styled(pdf.note,"caption"):"");
 const files:Record<string,string>={
 "[Content_Types].xml":'<?xml version="1.0"?><Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/></Types>',
 "_rels/.rels":'<?xml version="1.0"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/></Relationships>',
 "word/document.xml":'<?xml version="1.0" encoding="UTF-8"?><w:document xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main"><w:body>'+(booklet?bookletBody():para(pdf.title,true)+para(pdf.subtitle||"")+(pdf.responseFields?para("Aluno(a): __________________________  Data: __________"):"")+pdf.sections.map(sec=>(sec.pageBreakBefore?'<w:p><w:r><w:br w:type="page"/></w:r></w:p>':'')+para(sec.heading,true)+sec.paragraphs.map(p=>para(p)).join("")).join(""))+'<w:sectPr><w:pgSz w:w="11906" w:h="16838"/><w:pgMar w:top="1134" w:right="1134" w:bottom="1134" w:left="1134"/></w:sectPr></w:body></w:document>'
 };
 const chunks:Uint8Array<ArrayBuffer>[]=[];const central:Uint8Array<ArrayBuffer>[]=[];let offset=0,centralSize=0;
 for(const [name,value] of Object.entries(files)){
 const n=enc.encode(name),d=enc.encode(value);let crc=0xffffffff;
 for(const b of d){crc^=b;for(let k=0;k<8;k++)crc=(crc>>>1)^((crc&1)?0xedb88320:0);}crc=(crc^0xffffffff)>>>0;
 const h=new Uint8Array(30+n.length),v=new DataView(h.buffer);
 v.setUint32(0,0x04034b50,true);v.setUint16(4,20,true);v.setUint32(14,crc,true);v.setUint32(18,d.length,true);v.setUint32(22,d.length,true);v.setUint16(26,n.length,true);h.set(n,30);
 const c=new Uint8Array(46+n.length),w=new DataView(c.buffer);w.setUint32(0,0x02014b50,true);w.setUint16(4,20,true);w.setUint16(6,20,true);w.setUint32(16,crc,true);w.setUint32(20,d.length,true);w.setUint32(24,d.length,true);w.setUint16(28,n.length,true);w.setUint32(42,offset,true);c.set(n,46);
 chunks.push(h,d);central.push(c);offset+=h.length+d.length;centralSize+=c.length;
 }
 const end=new Uint8Array(22),e=new DataView(end.buffer);e.setUint32(0,0x06054b50,true);e.setUint16(8,central.length,true);e.setUint16(10,central.length,true);e.setUint32(12,centralSize,true);e.setUint32(16,offset,true);
 const url=URL.createObjectURL(new Blob([...chunks,...central,end],{type:"application/vnd.openxmlformats-officedocument.wordprocessingml.document"}));const a=document.createElement("a");a.href=url;a.download=pdf.fileName.replace(/\.pdf$/i,".docx");a.click();setTimeout(()=>URL.revokeObjectURL(url),30000);
}

function readSaved():SavedMaterial[]{
 try{const raw=JSON.parse(localStorage.getItem(STORAGE)||"[]");return Array.isArray(raw)?raw.filter(x=>x&&typeof x.id==="string"&&typeof x.title==="string"&&x.pdf&&Array.isArray(x.pdf.sections)).slice(0,12):[];}catch{return [];}
}
export default function CreationCenter({tool,onNavigate,subjects,initialProfessional=false,initialProfessionalTrack="web"}:Props){
 const choices=useMemo(()=>{
  const list=subjects.filter(s=>availableSubjects.includes(s.name)&&s.topics.length&&s.name!=="ENEM e Vestibulares");
  return [...list,{name:"ENEM e Vestibulares",topics:enemBookletTopics}];
 },[subjects]);
 const [sourceArea,setSourceArea]=useState<"escolar"|"profissional"|MedicalTrack>(initialProfessional?"profissional":"escolar");
 const [professionalId,setProfessionalId]=useState(initialProfessionalTrack);
 const [bookletFormat,setBookletFormat]=useState<BookletFormat>("teoria");
 const [medChoice,setMedChoice]=useState("geral");
 const [medTopic,setMedTopic]=useState("");
 const [subject,setSubject]=useState("Matemática");
 const [topic,setTopic]=useState("Porcentagem");
 const [quantity,setQuantity]=useState(10);
 const [extraTopics,setExtraTopics]=useState<string[]>([]);
 const [bookletTopics,setBookletTopics]=useState<string[]>([]);
 const [level,setLevel]=useState<"all"|"fundamentos"|"aprofundado">("all");
 const [excluded,setExcluded]=useState<string[]>([]);
 const [school,setSchool]=useState("");
 const [teacher,setTeacher]=useState("");
 const [className,setClassName]=useState("");
 const [preview,setPreview]=useState(false);
 const [totalPoints,setTotalPoints]=useState(10);
 const [edits,setEdits]=useState<Record<string,string>>({});
 const [version,setVersion]=useState("A");
 const [versionDrafts,setVersionDrafts]=useState<Record<string,{seed:number;excluded:string[];edits:Record<string,string>}>>({});
 const [examFormat,setExamFormat]=useState<"objetiva"|"discursiva"|"mista">("objetiva");
 const [seed,setSeed]=useState(0);
 const [lessonLimit,setLessonLimit]=useState(5);
 const [bookletInstitution,setBookletInstitution]=useState("");
 const [bookletAuthor,setBookletAuthor]=useState("");
 const [bookletPreviewOpen,setBookletPreviewOpen]=useState(false);
 const [customSubject,setCustomSubject]=useState("");
 const [customTopic,setCustomTopic]=useState("");
 const [saved,setSaved]=useState<SavedMaterial[]>([]);
 const [busy,setBusy]=useState(false);
 const [aiAvailable,setAiAvailable]=useState(false);
 useEffect(()=>{fetch("/api/apostilas/gerar",{cache:"no-store"}).then(r=>r.json()).then(r=>setAiAvailable(r.available===true)).catch(()=>setAiAvailable(false));},[]);
 const [notice,setNotice]=useState("");
 const [fileText,setFileText]=useState("");
 const [fileName,setFileName]=useState("");
 const [fileReading,setFileReading]=useState(false);
 useEffect(()=>{setSaved(readSaved());},[]);
 useEffect(()=>{setNotice("");},[tool]);
 const topics=choices.find(s=>s.name===subject)?.topics??noTopics;
 const resolvedTopic=topics.some(t=>t.name===topic)?topic:(topics[0]?.name||"");
 const medChoices=useMemo(()=>sourceArea==="escolar"||sourceArea==="profissional"?[]:getMedicalChoices(sourceArea),[sourceArea]);
 const resolvedMedChoice=medChoices.find(c=>c.id===medChoice)?.id??medChoices[0]?.id??"";
 const entry=entranceSubjects.find(s=>s.id===resolvedMedChoice);
 const entranceTopics=choices.find(s=>s.name===entry?.subject)?.topics??noTopics;
 const medTopics=useMemo(()=>sourceArea==="escolar"||sourceArea==="profissional"?[]:getMedicalTopics(sourceArea,resolvedMedChoice,entranceTopics),[sourceArea,resolvedMedChoice,entranceTopics]);
 const resolvedMedTopic=medTopics.some(t=>t.id===medTopic)?medTopic:"";
 const medContent=useMemo(()=>sourceArea==="escolar"||sourceArea==="profissional"?null:getMedicalContent(sourceArea,resolvedMedChoice,resolvedMedTopic,entranceTopics),[sourceArea,resolvedMedChoice,resolvedMedTopic,entranceTopics]);
 const professional=getProfessionalTrack(professionalId)??professionalTracks[0];
 const professionalMode=tool==="apostilas"&&sourceArea==="profissional";
 const lessons=useMemo(()=>professionalMode?professional.lessons:(medContent?.lessons??allLessons(subject,resolvedTopic)),[professionalMode,professional,medContent,subject,resolvedTopic]);
 useEffect(()=>{if(tool==="provas"&&sourceArea==="profissional")setSourceArea("escolar");},[tool,sourceArea]);
 useEffect(()=>{if(initialProfessional&&tool==="apostilas")setSourceArea("profissional");},[initialProfessional,tool]);
 const rawExam=useMemo(()=>{
 const selected=[resolvedTopic,...extraTopics.filter(t=>t!==resolvedTopic&&topics.some(x=>x.name===t))];
 const pools=medContent?[chooseMedicalQuestions(medContent.questions,100,seed)]:selected.map(t=>buildExercises(allLessons(subject,t),100,seed,undefined,subject,t));
 const seen=new Set<string>();const result:ExerciseItem[]=[];
 for(let i=0;i<100&&result.length<quantity;i++)for(const pool of pools){
 const q=pool[i];if(!q||result.length>=quantity||(level!=="all"&&q.level!==level)||excluded.includes(q.question))continue;
 const key=q.question.trim().toLowerCase();if(seen.has(key))continue;seen.add(key);result.push(q);
 }
 return result;
 },[medContent,quantity,seed,subject,resolvedTopic,extraTopics,topics,level,excluded]);
 const exam=useMemo(()=>rawExam.map(q=>({...q,question:edits[q.question]?.trim()||q.question})),[rawExam,edits]);
 const activeSubject=professionalMode?professional.category:(medContent?.subjectLabel??subject);
 const activeTopic=professionalMode?professional.name:(medContent?.label??(tool==="provas"&&extraTopics.length? [resolvedTopic,...extraTopics.filter(t=>t!==resolvedTopic)].join(" / "):resolvedTopic));
 const singleBooklet=useMemo(()=>createOfflineBooklet({
  subject:customSubject.trim()||activeSubject,
  topic:customTopic.trim()||activeTopic,
  limit:Math.min(lessonLimit,Math.max(1,lessons.length)),lessons,format:bookletFormat,
  professional:professionalMode?professional:undefined,
  sourceSubject:activeSubject,sourceTopic:activeTopic
 }),[customSubject,customTopic,activeSubject,activeTopic,lessonLimit,lessons,bookletFormat,professionalMode,professional]);


 const extraBookletChoices=useMemo(()=>professionalMode?professionalTracks.filter(t=>t.id!==professional.id).map(t=>({id:t.id,name:t.name})):sourceArea==="escolar"?topics.filter(t=>t.name!==resolvedTopic).map(t=>({id:t.name,name:t.name})):medTopics.filter(t=>t.id!==resolvedMedTopic).map(t=>({id:t.id,name:t.name})),[professionalMode,professional.id,sourceArea,topics,resolvedTopic,medTopics,resolvedMedTopic]);
 const selectedBookletExtras=useMemo(()=>extraBookletChoices.filter(t=>bookletTopics.includes(t.id)),[extraBookletChoices,bookletTopics]);
 const explicitMedicalTopics=!professionalMode&&sourceArea!=="escolar"&&!resolvedMedTopic&&selectedBookletExtras.length>0;
 const bookletTopicCount=selectedBookletExtras.length+(explicitMedicalTopics?0:1);
 const extraBookletSources=useMemo(()=>selectedBookletExtras.map(t=>{
  const track=professionalMode?getProfessionalTrack(t.id):undefined;
  const med=sourceArea!=="escolar"&&sourceArea!=="profissional"?getMedicalContent(sourceArea,resolvedMedChoice,t.id,entranceTopics):null;
  return {name:t.name,track,med,items:track?.lessons??med?.lessons??allLessons(subject,t.id)};
 }),[selectedBookletExtras,professionalMode,sourceArea,resolvedMedChoice,entranceTopics,subject]);
 const maxBookletLimit=Math.max(1,Math.min(20,Math.max(explicitMedicalTopics?0:lessons.length,...extraBookletSources.map(t=>t.items.length))));
 const bookletParts=useMemo(()=>{
  const parts=[...(explicitMedicalTopics?[]:[{name:activeTopic,result:singleBooklet}]),...extraBookletSources.map(({name,track,med,items})=>{
   const sourceSubject=track?.category??med?.subjectLabel??activeSubject;
   const sourceTopic=track?.name??med?.label??name;
   return {name,result:createOfflineBooklet({subject:sourceSubject,topic:sourceTopic,limit:Math.min(lessonLimit,Math.max(1,items.length)),lessons:items,format:bookletFormat,professional:track,sourceSubject,sourceTopic})};
  })];
  return parts;
 },[singleBooklet,extraBookletSources,explicitMedicalTopics,activeSubject,activeTopic,lessonLimit,bookletFormat]);
 const offlineMaterial=useMemo(()=>{
  if(tool!=="apostilas"||!selectedBookletExtras.length)return singleBooklet;
  return combineOfflineBooklets(activeSubject,bookletParts);
 },[tool,singleBooklet,selectedBookletExtras,bookletParts,activeSubject]);
 const canComplement=aiAvailable&&bookletParts.every(p=>Boolean(p.result.document||p.result.completion));
 const completionBatches=bookletParts.reduce((n,p)=>n+(p.result.completion?Math.ceil(p.result.missing.length/10):0),0);
 const quantityShortfall=bookletParts.filter(p=>p.result.requested<lessonLimit);
 const pendingChapters=Math.max(0,offlineMaterial.requested-offlineMaterial.reviewed);
 const partialBooklet=tool==="apostilas"&&!offlineMaterial.document?validatedTheoryOnly():null;
 function validatedTheoryOnly():PdfDocumentRequest|null{
  const sections:PdfSection[]=[];let chapter=0;
  const norm=(v:string)=>v.normalize("NFD").replace(/[\u0300-\u036f]/g,"").trim().toLowerCase();
  const numbered=(sec:PdfSection)=>sec.kind==="chapter"&&(/^\d{2,}\s{2}/.test(sec.heading)||/^Capítulo \d+\s*[-–]/.test(sec.heading));
  for(const part of bookletParts){
   const result=part.result;const source=result.document??result.completion?.document;
   if(!source){if(result.reviewed>0)return null;continue;}
   const end=source.sections.findIndex(sec=>/^(Atividades de fixação|Caderno de exercícios|Gabarito|Referências|Leitura de referência)/i.test(sec.heading));
   const body=end<0?source.sections:source.sections.slice(0,end);const starts=body.map((sec,i)=>numbered(sec)?i:-1).filter(i=>i>=0);
   const missing=new Set(result.missing.map(norm));let count=0;
   for(const [i,start] of starts.entries()){
    const title=body[start].heading.replace(/^\d{2,}\s{2}/,"").replace(/^Capítulo \d+\s*[-–]\s*/,"");
    if(missing.has(norm(title)))continue;
    const block=body.slice(start,starts[i+1]??body.length).filter(sec=>sec.kind!=="question"&&sec.kind!=="answer");
    sections.push({...block[0],heading:String(++chapter).padStart(2,"0")+"  "+title,pageBreakBefore:true},...block.slice(1));count++;
   }
   if(count!==result.reviewed)return null;
  }
  if(!chapter||chapter!==offlineMaterial.reviewed)return null;
  return {title:"Apostila parcial — "+activeSubject,subtitle:chapter+" capítulos disponíveis · Somente teoria · Seleção incompleta",fileName:"eduverso-apostila-parcial-"+fileSafe(activeSubject)+".pdf",coverPage:true,sections,note:"Exportação parcial solicitada pelo usuário. Inclui somente capítulos que passaram na validação estrutural; não inclui atividades nem gabaritos e não substitui a apostila completa."};
 }
 function switchSubject(next:string){setBookletTopics([]);setVersionDrafts({});setEdits({});setExtraTopics([]);setExcluded([]);setSubject(next);setTopic(choices.find(s=>s.name===next)?.topics[0]?.name||"");setCustomSubject("");setCustomTopic("");setSeed(0);setNotice("");}
 function switchArea(next:"escolar"|"profissional"|MedicalTrack){setBookletTopics([]);setVersionDrafts({});setEdits({});setExtraTopics([]);setExcluded([]);setLevel("all");setSourceArea(next);setCustomSubject("");setCustomTopic("");setMedChoice(next==="vestibular"?"biologia":next==="atlas"?"esqueleto":"geral");setMedTopic("");setSeed(0);setNotice("");}
 function switchMedicineChoice(next:string){setBookletTopics([]);setVersionDrafts({});setExcluded([]);setEdits({});setMedChoice(next);setCustomSubject("");setCustomTopic("");setMedTopic("");setSeed(0);setNotice("");}
 function summaryLabel(pdf:PdfDocumentRequest|null):PdfDocumentRequest|null{
  if(!pdf)return null;
  // Um resumo NÃO deve reaproveitar capítulos mínimos, capa e paginação de uma apostila.
  const topic=pdf.title.replace(/^Apostila de estudos\s*[-—]\s*/,"").replace(/^Eduverso\s*[-—]\s*/,"");
  const chapters=pdf.sections.filter(s=>s.kind==="chapter"&&
   (/^\d{2,}\s{2}/.test(s.heading)||/^Capítulo \d+\s*[-–]/.test(s.heading)));
  const brief=chapters.map((section,index)=>{
   const first=(section.paragraphs.find(p=>p.trim().length>15)||"Conteúdo introdutório disponível no catálogo.").trim();
   const words=first.split(/\s+/).slice(0,65).join(" ");
   return {heading:String(index+1).padStart(2,"0")+" · "+section.heading.replace(/^\d{2,}\s{2}/,"").replace(/^Capítulo \d+\s*[-–]\s*/,""),
    kind:"standard" as const,paragraphs:[words+(words.length<first.length?"…":"")]};
  });
  return {
   title:"Resumo rápido — "+topic,
   subtitle:"Prévia do acervo · Síntese breve · NÃO substitui uma apostila aprofundada",
   fileName:"eduverso-resumo-rapido-"+fileSafe(topic)+".pdf",
   coverPage:false,expectedContentPages:undefined,
   sections:[
    {heading:"Como usar este resumo",kind:"standard",paragraphs:[
     "Este é um roteiro de revisão rápida com conceitos resumidos do catálogo. Para explicações, exemplos completos e exercícios comentados, use as apostilas aprofundadas já disponíveis.",
     "Uma síntese de poucas linhas não substitui o estudo do capítulo completo."
    ]},
    ...brief
   ],
   note:"RESUMO RÁPIDO: material de consulta inicial. Não apresentar como apostila aprofundada, conteúdo integral ou preparação completa para exames."
  };
 }
 function store(pdf:PdfDocumentRequest,kind:string){
  const entry:SavedMaterial={id:String(Date.now())+"-"+Math.round(Math.random()*100000),title:pdf.title,kind,date:new Date().toLocaleDateString("pt-BR"),pdf};
  try{
   const next=[entry,...readSaved()].slice(0,12);
   localStorage.setItem(STORAGE,JSON.stringify(next));setSaved(next);
   return true;
  }catch{return false;}
 }
 async function create(pdf:PdfDocumentRequest|null,kind:string,save=true){
  if(!pdf){setNotice("Este assunto ainda não possui conteúdo suficiente no catálogo. Escolha outro.");return;}
  setBusy(true);setNotice("Preparando o documento. Apostilas extensas podem exigir mais processamento neste dispositivo.");
  try{
   // Let the disabled button and preparation message paint before CPU-heavy PDF export.
   await new Promise<void>(resolve=>window.setTimeout(resolve,0));
   await downloadStudyPdf(pdf);const wasSaved=save?store(pdf,kind):false;
   setNotice("PDF preparado para download."+(save?(wasSaved?" Uma cópia ficou na biblioteca deste navegador.":" Seu navegador não permitiu salvar uma cópia."):""));
  }catch{setNotice("O PDF não pôde ser preparado. Tente novamente.");}
  finally{setBusy(false);}
 }
 function personalizeBooklet(doc:PdfDocumentRequest):PdfDocumentRequest{
 const identification=[bookletInstitution.trim(),bookletAuthor.trim()].filter(Boolean).join(" · ");
 return {...doc,subtitle:[doc.subtitle,identification].filter(Boolean).join(" · ")};
 }
 async function createEditorialBooklet(override?:{subject:string;topic:string;chapters:LessonSource[];professional?:typeof professional}){
  if(busy)return;
  const result=override?createOfflineBooklet({
   subject:override.subject,topic:override.topic,limit:lessonLimit,
   lessons:override.chapters,professional:override.professional,format:bookletFormat
  }):offlineMaterial;
  if(!result.document&&!override&&canComplement){
   if(completionBatches>4){setNotice("Esta seleção exige mais de quatro lotes de complementação. Divida os assuntos em apostilas menores para respeitar o limite de geração.");return;}
   setBusy(true);
   try{
    const completed:Array<{name:string;result:OfflineBookletResult}>=[];
    for(const part of bookletParts){
     let current=part.result;
     if(!current.document){
      const draft=current.completion;
      if(!draft)throw new Error(current.reason);
      const pages:Array<{heading:string;paragraphs:string[]}>=[];
      for(let offset=0;offset<current.missing.length;offset+=10){
       const chapters=current.missing.slice(offset,offset+10);
       setNotice("Complementando "+part.name+" · "+(offset+1)+"–"+(offset+chapters.length)+" de "+current.missing.length+" capítulos pendentes…");
       const response=await fetch("/api/apostilas/gerar",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({mode:"supplement",subject:draft.subject,topic:draft.topic,pageCount:chapters.length,format:"teoria",chapters})});
       const data=await response.json();
       if(!response.ok||!Array.isArray(data.pages))throw new Error(response.status===429?"Limite temporário atingido. Baixe o material disponível ou tente mais tarde.":response.status===401||response.status===403?"Entre em uma conta com acesso ativo.":"Não foi possível concluir o aprofundamento de "+part.name+". Tente novamente ou ajuste a seleção.");
       pages.push(...data.pages);
      }
      current=completeOfflineBooklet(current,pages);
      if(!current.document)throw new Error("O aprofundamento de "+part.name+" não passou na revisão automática. Tente novamente ou ajuste a seleção.");
     }
     completed.push({name:part.name,result:current});
    }
    const merged=completed.length===1?completed[0].result:combineOfflineBooklets(activeSubject,completed);
    if(!merged.document)throw new Error(merged.reason);
    const doc={...merged.document,subtitle:merged.document.subtitle+(merged.document.subtitle.includes("assistida por IA")?"":" · Complementação assistida por IA"),note:"Acervo editorial preservado, com complementação assistida por IA. Revise a precisão pedagógica antes de distribuir."};
    await create(personalizeBooklet(doc),"Apostila híbrida");
   }catch(e){setNotice(e instanceof Error?e.message:"Não foi possível gerar a apostila.");}finally{setBusy(false);}
   return;
  }
  if(!result.document){
   setNotice(result.reason+" "+(result.missing.length?" Pendências: "+result.missing.slice(0,5).join("; ")+(result.missing.length>5?" e outros.":"."):""));
   return;
  }
  await create(personalizeBooklet(result.document),"Apostila editorial sem IA");
 }
 async function receiveFile(file?:File){
  if(!file)return;
  setNotice("");setFileText("");setFileName("");
  if(file.size>8*1024*1024){setNotice("O arquivo deve ter no máximo 8 MB.");return;}
  const type=file.name.toLowerCase();
  if(!type.endsWith(".txt")&&!type.endsWith(".pdf")){setNotice("Use um arquivo TXT ou PDF com texto selecionável.");return;}
  setFileReading(true);
  try{
   let text="";
   if(type.endsWith(".txt"))text=await file.text();
   else{
    const pdfjs=await import("pdfjs-dist/legacy/build/pdf.mjs");
    pdfjs.GlobalWorkerOptions.workerSrc="/api/enem/worker";
    const doc=await pdfjs.getDocument({data:new Uint8Array(await file.arrayBuffer())}).promise;
    try{
     const n=Math.min(doc.numPages,30);
     for(let i=1;i<=n;i++){
      const page=await doc.getPage(i);
      const content=await page.getTextContent();
      text+="\n"+content.items.map(item=>"str" in item?item.str:"").join(" ");
     }
     if(doc.numPages>30)setNotice("Foram lidas somente as primeiras 30 páginas.");
    }finally{await doc.destroy();}
   }
   const cleaned=text.replace(/\s+/g," ").trim().slice(0,25000);
   if(cleaned.length<80){setNotice("Não foi encontrado texto suficiente. PDFs digitalizados como imagem precisam de OCR, que ainda não está disponível.");return;}
   setFileText(cleaned);setFileName(file.name);
  }catch{setNotice("Não foi possível ler o arquivo. Confirme se o PDF possui texto selecionável.");}
  finally{setFileReading(false);}
 }
 function fromFile():PdfDocumentRequest|null{
  if(!fileText)return null;
  const chunks=fileText.match(/.{1,620}(?:\s|$)/g)?.map(x=>x.trim()).filter(Boolean)??[fileText];
  return {title:"Roteiro de estudo — "+fileName,subtitle:"Material importado e organizado no Eduverso",
    fileName:"eduverso-revisao-"+fileSafe(fileName)+".pdf",
    sections:[
     {heading:"Objetivo",paragraphs:["Leia as informações fornecidas no arquivo e identifique os conceitos principais. Esta versão reorganiza o texto original: não cria explicações novas por IA."]},
     {heading:"Conteúdo do arquivo",paragraphs:chunks.slice(0,45)},
     {heading:"Revisão ativa",paragraphs:["Escreva, com suas palavras, os principais conceitos do material.","Liste três exemplos do conteúdo.","Crie cinco perguntas sobre os assuntos abordados.","Releia os pontos em que houver dúvidas."]}
    ],note:"Conteúdo extraído do arquivo enviado e processado localmente no navegador. A IA não foi usada. Confira integridade do texto e formatação antes de distribuir."};
 }
 function section(title:string,children:React.ReactNode){return <section className={styles.panel}><h2>{title}</h2>{children}</section>;}
 const selectedTool=NAV.find(x=>x.id===tool);
 return <div className={styles.root} data-exam={tool==="provas"?"true":undefined} data-booklet={tool==="apostilas"?"true":undefined}>
  <header className={styles.hero}>
   <span className={styles.eyebrow}>✦ EDUVERSO · FERRAMENTAS EDUCACIONAIS</span>
   <h1>{selectedTool?selectedTool.title:"Central de Criação"}<span>.</span></h1>
   <p>{selectedTool?selectedTool.subtitle:"Crie, organize e baixe materiais educativos usando as aulas do Eduverso. Escolha a ferramenta que atende ao seu objetivo."}</p>
   {tool!=="inicio"&&<button type="button" className={styles.back} onClick={()=>onNavigate("inicio")}>← Voltar para as ferramentas</button>}
  </header>
  {tool==="inicio"&&<><div className={styles.grid}>{NAV.map(t=><button key={t.id} type="button" className={styles.tile} onClick={()=>onNavigate(t.id)}><span className={styles.tileIcon}>{t.icon}</span><strong>{t.title}</strong><small>{t.subtitle}</small><span className={styles.tileAction}>Abrir ferramenta ↗</span></button>)}</div>
   <div className={styles.highlightFeature}><span>✦ NOVAS FORMAÇÕES</span><strong>Programação, TI, Design, Dados e Negócios</strong><p>Trilhas introdutórias com capítulos explicativos e apostilas para baixar. Selecione Criador de Apostilas e escolha a área Formação profissional.</p><button type="button" onClick={()=>onNavigate("apostilas",true)}>Explorar trilhas e apostilas →</button></div></>}
  {(tool==="provas"||tool==="apostilas")&&section(tool==="provas"?"Monte sua prova":"Crie sua apostila",
   <><div className={styles.subjectPicker}>
     {tool==="apostilas"&&<div id="booklet-configuration" className={styles.bookletStep}><span>01</span><div><strong>Escolha o conteúdo</strong><p>Selecione a área, a disciplina e os assuntos.</p></div></div>}<span className={styles.subjectTitle}>Área de conhecimento</span>
     <label><select style={{width:"100%",minHeight:48,padding:"12px 14px",border:"1px solid #65547d",borderRadius:12,background:"#292238",color:"#f5efff",font:"inherit",colorScheme:"dark"}} aria-label="Área de conhecimento" value={sourceArea} onChange={e=>switchArea(e.target.value as typeof sourceArea)}><option value="escolar">Fundamental e Médio</option>{tool==="apostilas"&&<option value="profissional">Formação profissional</option>}{medicalTracks.map(item=><option key={item.id} value={item.id}>{item.name}</option>)}</select></label>
   </div>
   {professionalMode?<div className={styles.professionalArea}>
     <div className={styles.subjectPicker}>
      <span className={styles.subjectTitle}>Formações profissionais · escolha sua área <small>· {professionalTracks.length} trilhas disponíveis</small></span>
      <div className={styles.professionalGrid}>{professionalTracks.map(track=><button type="button" key={track.id}
       className={styles.professionalCard} aria-pressed={professionalId===track.id} onClick={()=>{setBookletTopics(v=>v.filter(id=>id!==track.id));setProfessionalId(track.id);setNotice("");setBookletPreviewOpen(false);}}>
       <span className={styles.professionalIcon}>{track.icon}</span><span><small>{track.category}</small><strong>{track.name}</strong><em>{track.description}</em></span>
      </button>)}</div>
     </div>
     <div className={styles.professionalSyllabus}><strong>Conteúdo inicial: {professional.name}</strong>
       {professional.lessons.map((lesson,i)=><span key={lesson.title}>{String(i+1).padStart(2,"0")} · {lesson.title}</span>)}
       <small>Trilha introdutória baseada em conteúdo editorial, com leitura de referência indicada no PDF. Não equivale a curso superior nem a certificação.</small>
     </div>
    </div>:sourceArea==="escolar"?<div className={styles.subjectPicker}>
     <span className={styles.subjectTitle}>Selecione a disciplina <small>· {choices.length} disponíveis</small></span>
     <label><select style={{width:"100%",minHeight:48,padding:"12px 14px",border:"1px solid #65547d",borderRadius:12,background:"#292238",color:"#f5efff",font:"inherit",colorScheme:"dark"}} aria-label="Disciplina" value={subject} onChange={e=>switchSubject(e.target.value)}>{choices.map(item=><option key={item.name}>{item.name}</option>)}</select></label>
   </div>:<div className={styles.subjectPicker}>
     <span className={styles.subjectTitle}>{sourceArea==="vestibular"?"Matérias do vestibular":sourceArea==="atlas"?"Módulo de Atlas":"Disciplinas de Medicina"} <small>· {medChoices.length} opções</small></span>
     <div className={styles.subjectChoices} role="group" aria-label="Escolher disciplina ou módulo de Medicina" hidden={tool==="apostilas"}>
       {medChoices.map(item=><button type="button" key={item.id} title={item.description} aria-pressed={resolvedMedChoice===item.id} className={styles.subjectChoice+" "+(resolvedMedChoice===item.id?styles.subjectChoiceActive:"")} onClick={()=>switchMedicineChoice(item.id)}>{item.name}</button>)}
     </div>
     {tool==="apostilas"&&<select aria-label="Disciplina de Medicina" style={{width:"100%",minHeight:48,padding:"12px 14px",border:"1px solid #65547d",borderRadius:12,background:"#292238",color:"#f5efff",font:"inherit",colorScheme:"dark"}} value={resolvedMedChoice} onChange={e=>switchMedicineChoice(e.target.value)}>{medChoices.map(item=><option key={item.id} value={item.id}>{item.name}</option>)}</select>}{sourceArea==="revalida"&&<p className={styles.hint}>Revisão com questões autorais de clínica, internato e saúde coletiva. Não reproduz provas oficiais do Revalida ou de residência.</p>}
   </div>}
   <div className={styles.formGrid}>
    {tool==="apostilas"&&!professionalMode?<details className={styles.bookletTopics} open><summary>Selecionar assuntos ({bookletTopicCount})</summary><div className={styles.bookletTopicList}>{(sourceArea==="escolar"?topics.map(t=>({id:t.name,name:t.name})):medTopics).map(t=>{const primary=sourceArea==="escolar"?resolvedTopic:resolvedMedTopic;const checked=t.id===primary||bookletTopics.includes(t.id);return <label key={t.id} style={{display:"flex",alignItems:"center",gap:12,minHeight:44,padding:"8px 4px"}}><input type="checkbox" style={{width:22,height:22,minHeight:22,flexShrink:0,accentColor:"#a78bfa"}} checked={checked} onChange={()=>{if(t.id===primary){const next=selectedBookletExtras[0]?.id;if(sourceArea==="escolar"){if(!next)return;setTopic(next);}else setMedTopic(next||"");setBookletTopics(v=>v.filter(id=>id!==t.id&&id!==next));}else if(!primary&&sourceArea!=="escolar"){setMedTopic(t.id);setBookletTopics(v=>v.filter(id=>id!==t.id));}else setBookletTopics(v=>checked?v.filter(id=>id!==t.id):[...v,t.id]);setNotice("");setBookletPreviewOpen(false);}}/>{t.name}</label>})}</div><p className={styles.hint}>Marque vários assuntos na mesma lista. {sourceArea==="escolar"?"Mantenha pelo menos um assunto selecionado.":"Sem seleção específica, utiliza todos os assuntos disponíveis."}</p></details>:professionalMode?null:sourceArea==="escolar"?<label>Assunto<select value={resolvedTopic} onChange={e=>{setTopic(e.target.value);setVersionDrafts({});setExcluded([]);setEdits({});setSeed(0);setNotice("");}}>{topics.map(t=><option key={t.name} value={t.name}>{t.name}</option>)}</select></label>:
     <label>Assunto ou abrangência<select value={resolvedMedTopic} onChange={e=>{setMedTopic(e.target.value);setVersionDrafts({});setExcluded([]);setEdits({});setSeed(0);setNotice("");}}>
       <option value="">Todos os assuntos disponíveis</option>
       {medTopics.map(t=><option key={t.id} value={t.id}>{t.name}</option>)}
     </select></label>}
    {tool==="provas"?<label>Quantidade de questões<select value={quantity} onChange={e=>{setQuantity(Number(e.target.value));setNotice("");}}>{[5,10,15,20,25,30,40,50,60,70,80,90,100].map(n=><option key={n} value={n}>{n} questões</option>)}</select></label>:
      <><label>Até quantos capítulos {selectedBookletExtras.length?"por assunto":"você quer"}?<select value={lessonLimit} onChange={e=>{setLessonLimit(Number(e.target.value));setNotice("");}}>{Array.from(new Set([lessonLimit,...Array.from({length:maxBookletLimit},(_,i)=>i+1)])).sort((a,b)=>a-b).map(n=><option key={n} value={n}>{n} {n===1?"capítulo":"capítulos"}{n>maxBookletLimit?" (limitado ao acervo)":""}</option>)}</select></label>
      <div className={styles.hint}>{selectedBookletExtras.length?`Até ${lessonLimit*bookletTopicCount} capítulos em ${bookletTopicCount} assuntos. O total efetivo aparece no resumo.`:`Até ${lessonLimit} capítulos, conforme o acervo do assunto.`}</div></>}
   </div>
   {tool==="apostilas"&&professionalMode&&extraBookletChoices.length>0&&<details className={styles.examDetails}><summary>Adicionar outros {professionalMode?"cursos":"assuntos"} ({bookletTopicCount} no total)</summary><p className={styles.hint}>A quantidade selecionada é o máximo por assunto. Temas com menos capítulos usam apenas o acervo disponível, sujeito à validação. Ao marcar temas específicos de Medicina, a opção Todos os assuntos deixa de ser incluída.</p>{extraBookletChoices.map(t=><label key={t.id} style={{display:"flex",alignItems:"center",gap:10,padding:"10px 0"}}><input type="checkbox" style={{width:20,height:20,minHeight:20,flexShrink:0,accentColor:"#a78bfa"}} checked={bookletTopics.includes(t.id)} onChange={e=>{setBookletTopics(v=>e.target.checked?Array.from(new Set([...v,t.id])):v.filter(id=>id!==t.id));setNotice("");setBookletPreviewOpen(false);}}/>{t.name}</label>)}</details>}
   {tool==="apostilas"&&<details className={styles.examDetails}><summary>Assunto personalizado (avançado)</summary><div className={styles.formGrid}>
     <label>Outra disciplina (opcional)<input value={customSubject} onChange={e=>{setCustomSubject(e.target.value);setNotice("");}} placeholder="Ex.: Filosofia, Sociologia, Engenharia" maxLength={90}/></label>
     <label>Outro assunto (opcional)<input value={customTopic} onChange={e=>{setCustomTopic(e.target.value);setNotice("");}} placeholder="Ex.: Biomas e vegetação" maxLength={110}/></label>
   </div></details>}
   {tool==="apostilas"&&<div className={styles.bookletMode}><div className={styles.bookletStep}><span>02</span><div><strong>Defina o formato</strong><p>Escolha teoria ou material com atividades.</p></div></div>
     <details className={styles.examDetails}><summary>Rascunho da apostila</summary><div className={styles.formGrid}><button type="button" className={styles.secondary} onClick={()=>{try{localStorage.setItem("eduverso-booklet-draft-v1",JSON.stringify({sourceArea,subject,topic,professionalId,medChoice,medTopic,bookletTopics,lessonLimit,bookletFormat,bookletInstitution,bookletAuthor}));setNotice("Rascunho da apostila salvo neste navegador.");}catch{setNotice("Não foi possível salvar.");}}}>Salvar rascunho</button><button type="button" className={styles.secondary} onClick={()=>{try{const raw=localStorage.getItem("eduverso-booklet-draft-v1");if(!raw){setNotice("Nenhum rascunho salvo.");return;}const d=JSON.parse(raw);if(typeof d.subject!=="string"||typeof d.topic!=="string"||(!Number.isInteger(d.lessonLimit)||d.lessonLimit<1||d.lessonLimit>20)||!["teoria","com-atividades"].includes(d.bookletFormat))throw Error("invalid");setSourceArea(d.sourceArea);setSubject(d.subject);setTopic(d.topic);setProfessionalId(d.professionalId);setMedChoice(d.medChoice);setMedTopic(d.medTopic);setBookletTopics(Array.isArray(d.bookletTopics)?d.bookletTopics.filter((v:unknown)=>typeof v==="string"):[]);setLessonLimit(d.lessonLimit);setBookletFormat(d.bookletFormat);setBookletInstitution(d.bookletInstitution||"");setBookletAuthor(d.bookletAuthor||"");setNotice("Rascunho recuperado.");}catch{setNotice("Não foi possível recuperar o rascunho.");}}}>Recuperar rascunho</button><button type="button" className={styles.secondary} onClick={()=>{try{localStorage.removeItem("eduverso-booklet-draft-v1");setNotice("Rascunho excluído.");}catch{setNotice("Não foi possível excluir.");}}}>Excluir rascunho</button></div></details><div className={styles.formGrid}><label>Formato da apostila<select value={bookletFormat} onChange={e=>setBookletFormat(e.target.value as BookletFormat)}><option value="teoria">Apostila teórica</option><option value="com-atividades">Teoria + atividades e gabarito</option></select></label></div><details className={styles.examDetails}><summary>Personalizar identificação da apostila</summary><div className={styles.formGrid}><label>Instituição<input value={bookletInstitution} onChange={e=>setBookletInstitution(e.target.value)} maxLength={100}/></label><label>Professor(a) ou responsável<input value={bookletAuthor} onChange={e=>setBookletAuthor(e.target.value)} maxLength={100}/></label></div></details>
     <div className={styles.bookletStep}><span>03</span><div><strong>Confira sua apostila</strong><p>Veja o que será incluído antes de gerar.</p></div></div>
     <section className={styles.bookletSummary} aria-label="Resumo da apostila">
      <h3>Resumo da apostila</h3><strong>{customSubject.trim()||activeSubject}</strong>
      <p>{bookletFormat==="teoria"?"Apostila teórica":"Teoria, atividades e gabarito"} · Até {lessonLimit} capítulos por assunto</p>
      <div className={styles.bookletChips}>{bookletParts.map((p,i)=><span key={i}>{p.name}</span>)}</div>
      <div className={styles.bookletMetrics}><div><small>Assuntos</small><strong>{bookletTopicCount}</strong></div><div><small>Capítulos previstos</small><strong>{offlineMaterial.requested}</strong></div></div>
      {quantityShortfall.length>0&&<p>Alguns assuntos têm menos capítulos no acervo: {quantityShortfall.map(p=>p.name+" ("+p.result.requested+")").join(", ")}.</p>}
     </section>
     <section className={styles.bookletSummary} aria-label="Status do conteúdo">
      <h3>Status do conteúdo</h3><div className={styles.bookletMetrics}><div><small>Disponíveis</small><strong>{offlineMaterial.reviewed}</strong></div><div><small>Pendentes</small><strong>{pendingChapters}</strong></div></div>
      <progress className={styles.bookletProgress} value={offlineMaterial.reviewed} max={Math.max(1,offlineMaterial.requested)} aria-label="Capítulos disponíveis"/>
      <p>{offlineMaterial.document?"Seu material está pronto para exportação.":canComplement?completionBatches>4?"Reduza a seleção para respeitar o limite de quatro lotes.":"Vamos aprofundar somente os capítulos pendentes antes de exportar.":"A seleção contém conteúdo ainda indisponível para exportação completa. Ajuste os assuntos."}</p>
      <details className={styles.examDetails}><summary>Cobertura por assunto</summary>{bookletParts.map((p,i)=><p key={i}>{p.name} · {p.result.reviewed}/{p.result.requested} disponíveis</p>)}</details>
     </section>
    </div>}
   {tool==="provas"&&<><details className={styles.examDetails}><summary>Gerenciar rascunho</summary><div className={styles.formGrid}><button type="button" className={styles.secondary} onClick={()=>{try{localStorage.setItem("eduverso-exam-draft-v1",JSON.stringify({sourceArea,subject,topic,medChoice,medTopic,quantity,extraTopics,level,excluded,school,teacher,className,totalPoints,edits,version,versionDrafts,examFormat,seed}));setNotice("Rascunho salvo neste navegador.");}catch{setNotice("Não foi possível salvar o rascunho.");}}}>Salvar rascunho</button><button type="button" className={styles.secondary} onClick={()=>{try{const raw=localStorage.getItem("eduverso-exam-draft-v1");if(!raw){setNotice("Nenhum rascunho salvo.");return;}const d=JSON.parse(raw);if(!d||typeof d.subject!=="string"||!Array.isArray(d.extraTopics)||!Array.isArray(d.excluded)||!Number.isFinite(d.quantity))throw Error("invalid");setSourceArea(d.sourceArea);setSubject(d.subject);setTopic(d.topic);setMedChoice(d.medChoice);setMedTopic(d.medTopic);setQuantity(Math.max(1,Math.min(100,d.quantity)));setExtraTopics(d.extraTopics);setLevel(d.level);setExcluded(d.excluded);setSchool(d.school);setTeacher(d.teacher);setClassName(d.className);setTotalPoints(d.totalPoints);setEdits(d.edits);setVersion(d.version);setVersionDrafts(d.versionDrafts);setExamFormat(d.examFormat);setSeed(d.seed);setNotice("Rascunho recuperado.");}catch{setNotice("Não foi possível recuperar o rascunho.");}}}>Recuperar rascunho</button><button type="button" className={styles.secondary} onClick={()=>{try{localStorage.removeItem("eduverso-exam-draft-v1");setNotice("Rascunho local excluído.");}catch{setNotice("Não foi possível excluir o rascunho.");}}}>Excluir rascunho salvo</button></div></details><div className={styles.formGrid}><label>Nível editorial<select value={level} onChange={e=>{setLevel(e.target.value as typeof level);setVersionDrafts({});setExcluded([]);}}><option value="all">Todos os níveis</option><option value="fundamentos">Fundamentos</option><option value="aprofundado">Aprofundado</option></select></label></div>{sourceArea==="escolar"&&<details><summary>Adicionar outros assuntos ({extraTopics.length})</summary>{topics.filter(t=>t.name!==resolvedTopic).map(t=><label key={t.name} style={{display:"flex",gap:8,padding:"8px 0"}}><input type="checkbox" checked={extraTopics.includes(t.name)} onChange={e=>{setExtraTopics(v=>e.target.checked?[...v,t.name]:v.filter(x=>x!==t.name));setVersionDrafts({});setExcluded([]);}}/>{t.name}</label>)}</details>}<details><summary>Personalizar identificação da prova</summary><div className={styles.formGrid}><label>Instituição<input value={school} onChange={e=>setSchool(e.target.value)} maxLength={100}/></label><label>Professor(a)<input value={teacher} onChange={e=>setTeacher(e.target.value)} maxLength={100}/></label><label>Turma<input value={className} onChange={e=>setClassName(e.target.value)} maxLength={60}/></label><label>Formato das questões<select value={examFormat} onChange={e=>setExamFormat(e.target.value as typeof examFormat)}><option value="objetiva">Objetivas</option><option value="discursiva">Discursivas adaptadas</option><option value="mista">Mistas</option></select></label><small>Discursivas adaptadas do banco objetivo: revise o enunciado e a resposta esperada antes de aplicar.</small><label>Valor total da prova<input type="number" min="1" max="100" step="0.5" value={totalPoints} onChange={e=>setTotalPoints(Math.max(1,Math.min(100,Number(e.target.value)||1)))}/></label><label>Identificação da versão<select value={version} onChange={e=>{const next=e.target.value;const saved=versionDrafts[next];setVersionDrafts(v=>({...v,[version]:{seed,excluded,edits}}));setVersion(next);setSeed(saved?.seed??seed+37);setExcluded(saved?.excluded??[]);setEdits(saved?.edits??{});}}><option>A</option><option>B</option></select></label></div></details><button type="button" className={styles.secondary} aria-expanded={preview} onClick={()=>setPreview(v=>!v)}>{preview?"Ocultar prévia":"Visualizar questões"}</button>{preview&&<section className={styles.examPreview} aria-label="Prévia da prova"><div className={styles.examPreviewHeader}><strong>Prévia da prova</strong><small>{exam.length} questões · Versão {version}</small></div><p className={styles.hint}>Confira os enunciados e as alternativas. Se editar uma questão, revise também seu gabarito.</p><ol className={styles.examQuestionList}>{exam.map((q,i)=><li className={styles.examQuestion} key={rawExam[i].question}><div className={styles.examQuestionHeader}><span>QUESTÃO {String(i+1).padStart(2,"0")}</span><button type="button" className={styles.examReplace} onClick={()=>setExcluded(v=>[...v,rawExam[i].question])}>↻ Substituir</button></div><p className={styles.examPrompt}>{q.question}</p>{examFormat==="discursiva"||(examFormat==="mista"&&i%2===1)?<p className={styles.hint}>Resposta aberta com justificativa.</p>:<div className={styles.examOptions}>{q.options.map((o,j)=><div key={j}><span>{options[j]}</span><p>{o}</p></div>)}</div>}<details className={styles.examEdit}><summary>Editar enunciado</summary><textarea rows={4} aria-label={"Editar questão "+(i+1)} value={edits[rawExam[i].question]??rawExam[i].question} onChange={e=>setEdits(v=>({...v,[rawExam[i].question]:e.target.value}))}/></details></li>)}</ol></section>}</>}
   {tool==="provas"&&<p className={styles.hint}>{tool==="provas"?"Questões distintas disponíveis nesta rodada: "+exam.length+" de "+quantity+". Os PDFs de provas utilizam o banco editorial existente.":"Capítulos validados para exportação: "+offlineMaterial.reviewed+" de "+offlineMaterial.requested+"."}</p>}
   {tool==="apostilas"&&<div className={styles.bookletStep}><span>04</span><div><strong>Gere e baixe</strong><p>Exporte seu material no formato desejado.</p></div></div>}
   {tool==="provas"&&exam.length<quantity&&<p className={styles.notice} role="status">Este recorte possui {exam.length} questões distintas disponíveis. O PDF terá somente essas {exam.length} questões — sem repetir perguntas para atingir {quantity}. Para ampliar o banco, selecione todos os assuntos ou outra disciplina.</p>}
   {tool==="provas"&&<button type="button" className={styles.secondary} onClick={()=>{setSeed(v=>v+37);setExcluded([]);setEdits({});setNotice("");}}>↻ Sortear outra versão</button>}
   <div className={styles.actions}>
    {tool==="provas"?<>
      <button disabled={busy||!exam.length} className={styles.primary} onClick={()=>create(makeExam(activeSubject,activeTopic+" — Versão "+version,exam,false,true,school,teacher,className,totalPoints,examFormat),"Prova sem gabarito")}>↓ Baixar somente a prova (PDF)</button>
      <details className={styles.examDetails}><summary>Outros formatos de download</summary><div className={styles.formGrid}>
      <button disabled={busy||!exam.length} className={styles.secondary} onClick={()=>create(makeExam(activeSubject,activeTopic+" — Versão "+version,exam,false,false,school,teacher,className,totalPoints,examFormat),"Prova")}>↓ Baixar prova + gabarito comentado (PDF)</button>
      <button disabled={busy||!exam.length} className={styles.secondary} onClick={()=>create(makeExam(activeSubject,activeTopic+" — Versão "+version,exam,true,false,school,teacher,className,totalPoints,examFormat),"Gabarito")}>↓ Baixar somente o gabarito (PDF)</button>
<button type="button" disabled={busy||!exam.length} className={styles.secondary} onClick={()=>downloadExamWord(makeExam(activeSubject,activeTopic+" — Versão "+version,exam,false,true,school,teacher,className,totalPoints,examFormat))}>↓ Baixar prova editável (Word)</button>
      <button type="button" disabled={busy||!exam.length} className={styles.secondary} onClick={()=>downloadExamWord(makeExam(activeSubject,activeTopic+" — Versão "+version,exam,true,false,school,teacher,className,totalPoints,examFormat))}>↓ Baixar gabarito editável (Word)</button>
      </div></details>
     </>:<>
      <button disabled={busy||(!offlineMaterial.document&&(!canComplement||completionBatches>4))} className={styles.primary} onClick={()=>{void createEditorialBooklet();}}>{busy?"Preparando apostila…":!offlineMaterial.document&&canComplement?"Gerar capítulos faltantes e baixar":"↓ Baixar apostila completa (PDF)"}</button>
      {notice&&<div className={styles.bookletFeedback} role="status" aria-live="polite">{notice}</div>}
      {partialBooklet&&<button type="button" disabled={busy} className={styles.secondary} onClick={()=>void create(personalizeBooklet(partialBooklet),"Apostila parcial — teoria")}>Baixar {offlineMaterial.reviewed} capítulos disponíveis (somente teoria)</button>}
      {!offlineMaterial.document&&<button type="button" disabled={busy} className={styles.secondary} onClick={()=>document.getElementById("booklet-configuration")?.scrollIntoView({behavior:"smooth",block:"start"})}>Ajustar seleção</button>}
      {offlineMaterial.document&&<><button type="button" className={styles.secondary} aria-expanded={bookletPreviewOpen} onClick={()=>setBookletPreviewOpen(v=>!v)}>{bookletPreviewOpen?"Ocultar prévia":"Visualizar conteúdo"}</button>{bookletPreviewOpen&&<div className={styles.bookletPreview} aria-label="Prévia do documento"><strong>{offlineMaterial.document.title}</strong><p className={styles.hint}>{offlineMaterial.document.subtitle}</p>{offlineMaterial.document.sections.map((sec,i)=><details key={i}><summary>{sec.heading}</summary>{sec.paragraphs.map((p,j)=><p key={j}>{p}</p>)}</details>)}</div>}<button type="button" className={styles.secondary} disabled={busy} onClick={()=>{if(offlineMaterial.document)downloadExamWord(personalizeBooklet(offlineMaterial.document));}}>↓ Baixar apostila editável (Word)</button></>}
      <details className={styles.examDetails}><summary>Outros formatos</summary><button disabled={busy||!lessons.length||(selectedBookletExtras.length>0&&!offlineMaterial.document)} className={styles.secondary} onClick={()=>create(summaryLabel(selectedBookletExtras.length?offlineMaterial.document:professionalMode?makeProfessionalBooklet(professional,lessonLimit,bookletFormat):makeBooklet(activeSubject,activeTopic,lessonLimit,lessons,bookletFormat)) ,"Resumo rápido")}>↓ Baixar resumo rápido (PDF)</button></details>
     </>}
   </div></>)}
  {tool==="arquivos"&&section("Importar material de estudo",
    <><p className={styles.hint}>Envie um PDF com texto selecionável ou um arquivo TXT. A leitura acontece no navegador; nesta etapa, o arquivo é organizado em um PDF de revisão, sem reescrita por IA.</p>
    <label className={styles.upload}>📤 Selecionar arquivo TXT ou PDF<input type="file" accept=".txt,.pdf,text/plain,application/pdf" onChange={e=>{void receiveFile(e.target.files?.[0]);e.currentTarget.value="";}}/></label>
    {fileReading&&<p role="status">Lendo conteúdo do arquivo...</p>}
    {fileText&&<div className={styles.preview}><strong>{fileName}</strong><p>{fileText.slice(0,600)}{fileText.length>600?"...":""}</p><span>{fileText.length.toLocaleString("pt-BR")} caracteres extraídos</span></div>}
    <button type="button" className={styles.primary} disabled={busy||fileReading||!fileText} onClick={()=>create(fromFile(),"Roteiro de arquivo")}>↓ Preparar roteiro de estudo PDF</button></>)}
  {tool==="biblioteca"&&<>
    <div className={styles.panel}>
     <h2>Apostilas editoriais sem IA</h2>
     <p className={styles.hint}>O sistema só libera materiais aprovados no controle de cobertura. Conteúdos ainda curtos permanecem disponíveis como resumos claramente identificados, sem serem chamados de apostilas aprofundadas.</p>
    </div>
    {section("Materiais do catálogo — gerar versão aprofundada",<div className={styles.readyGrid}>{starterMaterials.map(entry=><div className={styles.readyCard} key={entry.subject+"-"+entry.topic}><span>▤ {entry.subject}</span><strong>{entry.topic}</strong><button type="button" disabled={busy} onClick={()=>{void createEditorialBooklet({subject:entry.subject,topic:entry.topic,chapters:allLessons(entry.subject,entry.topic)});}}>↓ Apostila editorial sem IA</button><button type="button" disabled={busy} onClick={()=>create(summaryLabel(makeBooklet(entry.subject,entry.topic,10,allLessons(entry.subject,entry.topic),"teoria")) ,"Resumo rápido")}>↓ Resumo rápido (prévia)</button></div>)}</div>)}
    {section("Medicina — apostilas das 18 disciplinas",<div className={styles.readyGrid}>{medicineDisciplines.map(d=><div className={styles.readyCard} key={d.slug}><span>🫀 Faculdade de Medicina</span><strong>{d.title}</strong><button type="button" disabled={busy} onClick={()=>{const content=getMedicalContent("faculdade",d.slug,"");void createEditorialBooklet({subject:"Faculdade de Medicina",topic:d.title,chapters:content.lessons});}}>↓ Apostila editorial sem IA</button><button type="button" disabled={busy} onClick={()=>{const content=getMedicalContent("faculdade",d.slug,"");void create(summaryLabel(makeBooklet("Faculdade de Medicina",d.title,10,content.lessons,"teoria")) ,"Resumo rápido");}}>↓ Resumo rápido (prévia)</button></div>)}</div>)}
    {section("Formações profissionais — apostilas introdutórias",<div className={styles.readyGrid}>
     {professionalTracks.map(t=><div className={styles.readyCard} key={t.id}><span>{t.icon} {t.category}</span><strong>{t.name}</strong>
      <p className={styles.hint}>{t.description}</p>
      <button type="button" disabled={busy} onClick={()=>{void createEditorialBooklet({subject:t.category,topic:t.name,chapters:t.lessons,professional:t});}}>↓ Apostila editorial sem IA</button>
      <button type="button" disabled={busy} onClick={()=>create(summaryLabel(makeProfessionalBooklet(t,20,"teoria")) ,"Resumo rápido")}>↓ Resumo rápido (prévia)</button>
     </div>)}
    </div>)}
    {section("Meus materiais salvos",<><p className={styles.hint}>Cópias dos materiais gerados nesta Central. Armazenadas somente neste navegador, não sincronizadas entre dispositivos.</p>
     {saved.length===0?<div className={styles.empty}>Ainda não há materiais salvos aqui. Gere uma prova, uma apostila ou um roteiro para começar.</div>:
     <div className={styles.savedList}>{saved.map(item=><div className={styles.savedItem} key={item.id}><div><strong>{item.title}</strong><small>{item.kind} · {item.date}</small></div><button type="button" disabled={busy} onClick={()=>create(item.pdf,item.kind,false)}>↓ PDF</button><button type="button" onClick={()=>{const next=saved.filter(x=>x.id!==item.id);try{localStorage.setItem(STORAGE,JSON.stringify(next));setSaved(next);}catch{setNotice("Não foi possível remover o registro.");}}}>Excluir</button></div>)}</div>}</>)}
   </>}
  {notice&&tool!=="apostilas"&&<p className={styles.notice} role="status">{notice}</p>}
  {tool!=="inicio"&&<p className={styles.footnote}>Material de apoio pedagógico. Antes de usar provas, exemplos ou gabaritos em sala de aula, confira a precisão do conteúdo e a adequação à turma.</p>}
 </div>;
}

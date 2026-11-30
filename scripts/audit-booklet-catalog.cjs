/* Auditoria reproduzível do catálogo escolar e ENEM; sem API e sem gerar PDFs.
 * Modo diagnóstico: node scripts/audit-booklet-catalog.cjs
 * Modo de aprovação: node scripts/audit-booklet-catalog.cjs --strict
 */
const fs=require("node:fs");
const path=require("node:path");
const ts=require("typescript");
const assert=require("node:assert/strict");
require.extensions[".ts"]=(mod,filename)=>{
 const src=fs.readFileSync(filename,"utf8");
 mod._compile(ts.transpileModule(src,{fileName:filename,compilerOptions:{
  module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2022,
  moduleResolution:ts.ModuleResolutionKind.Node10,esModuleInterop:true,jsx:ts.JsxEmit.ReactJSX
 }}).outputText,filename);
};
const root=path.join(__dirname,"..");
const {getLessons}=require("../app/course-catalog.ts");
const {getMathLessons,mathTopics}=require("../app/math-curriculum.ts");
const {fractionUnits}=require("../app/fraction-curriculum.ts");
const {getDeepChapter}=require("../app/booklet-rich-content.ts");
const {makeBooklet}=require("../app/booklet-content.ts");
const {createOfflineBooklet}=require("../app/booklet-offline.ts");
const {isValidExercise}=require("../app/exercise-bank.ts");
const files={"Português":["portuguese-topics.ts","portuguese-curriculum-expanded.ts"],"Física":["physics-topics.ts"],"Química":["chemistry-topics.ts"],"Biologia":["biology-topics.ts"],"Anatomia":["anatomy-topics.ts"],"História":["history-topics.ts"],"Geografia":["geography-topics.ts"],"Inglês":["english-topics.ts"],"ENEM e Vestibulares":[]};
const subjects=new Set(["Matemática",...Object.keys(files)]);
const topics=new Map([...subjects].map(s=>[s,new Set()]));
function keys(file,subject){
 const f=ts.createSourceFile(file,fs.readFileSync(path.join(root,"app",file),"utf8"),ts.ScriptTarget.Latest,true);
 function walk(n){
  if(ts.isPropertyAssignment(n)&&(ts.isStringLiteral(n.name)||ts.isIdentifier(n.name))){
   const k=n.name.text;
   if(subject&&ts.isArrayLiteralExpression(n.initializer)&&n.initializer.elements.some(e=>ts.isObjectLiteralExpression(e)&&e.properties.some(p=>ts.isPropertyAssignment(p)&&p.name&&p.name.text==="title")))topics.get(subject).add(k);
   else if(!subject&&k.includes("|")){
    const [s,t]=k.split("|");
    if(subjects.has(s)&&s!=="Matemática"&&t)topics.get(s).add(t);
   }
  }
  ts.forEachChild(n,walk);
 }
 walk(f);
}
keys("course-catalog.ts");
topics.get("ENEM e Vestibulares").add("Educação física");
for(const [subject,paths] of Object.entries(files))for(const file of paths)keys(file,subject);
for(const t of [...mathTopics,"Frações"])topics.get("Matemática").add(t);
function lessonsFor(s,t){
 if(s==="Matemática"&&t==="Frações")return fractionUnits.map(l=>({...l,feedback:l.explain}));
 if(s==="Matemática")return getMathLessons(t).map(l=>({...l,explain:l.body}));
 return getLessons(s,t).map(l=>({...l,body:l.explain}));
}
const norm=s=>s.normalize("NFD").replace(/[\u0300-\u036f]/g,"").trim().toLowerCase();
const words=s=>s.trim().split(/\s+/u).filter(Boolean).length;
function measure(doc,titles){
 if(!doc)return titles.map(title=>({title,words:0,example:false,passed:false}));
 const sections=doc.sections;
 const end=sections.findIndex(s=>/^(Atividades de fixação|Caderno de exercícios|Gabarito|Referências|Leitura de referência)/i.test(s.heading));
 const starts=sections.map((s,index)=>({s,index})).filter(({s,index})=>(end<0||index<end)&&s.kind==="chapter"&&(/^\d{2}\s{2}/.test(s.heading)||/^Capítulo \d+\s*[-–]/.test(s.heading)));
 return titles.map((title,i)=>{
  const start=starts[i]?.index;
  if(start===undefined)return {title,words:0,example:false,passed:false};
  const body=sections.slice(start,starts[i+1]?.index??(end>=0?end:sections.length));
  const text=[...new Set(body.filter(s=>s.kind!=="summary"&&s.heading!=="Revisão ativa").flatMap(s=>s.paragraphs).map(p=>p.trim().replace(/\s+/g," ")).filter(Boolean))];
  const n=words(text.join(" "));
  const example=body.some(s=>s.kind==="example"||/exemplo|resolução|aplicação|prátic/i.test(s.heading));
  return {title,words:n,example,passed:n>=200&&example};
 });
}
const report={generatedAt:new Date().toISOString(),minimumWords:200,scope:"Catálogo escolar e ENEM; exclui os catálogos médicos e profissionais separados.",subjects:[],topics:[]};
for(const [subject,set] of topics){
 const summary={subject,topics:0,entries:0,uniqueTitles:0,covered:0,belowDepth:0,duplicateEntries:0,invalidExercises:0,blockedTopics:0,topicsWithSpecialRoute:0};
 for(const topic of [...set].sort((a,b)=>a.localeCompare(b,"pt-BR"))){
  const lessons=lessonsFor(subject,topic);
  if(!lessons.length)continue;
  const titles=lessons.map(l=>l.title);
  const unique=new Set(titles.map(norm));
  const duplicates=titles.filter((t,i)=>titles.slice(0,i).some(x=>norm(x)===norm(t)));
  const uncovered=titles.filter(title=>!getDeepChapter(subject,topic,title));
  const invalid=lessons.filter(l=>!isValidExercise({question:l.question,options:l.options,correct:l.correct,explanation:l.feedback||l.explain||l.body||""})).map(l=>l.title);
  const depths=[];
  // makeBooklet caps each document at 20; inspect all catalog entries in batches.
  for(let i=0;i<lessons.length;i+=20){
   const batch=lessons.slice(i,i+20);
   depths.push(...measure(makeBooklet(subject,topic,batch.length,batch,"teoria"),batch.map(l=>l.title)));
  }
  const limit=Math.min(20,lessons.length);
  const args={subject,topic,limit,lessons,sourceSubject:subject,sourceTopic:topic};
  const theory=createOfflineBooklet({...args,format:"teoria"});
  const activities=createOfflineBooklet({...args,format:"com-atividades"});
  const normal=makeBooklet(subject,topic,limit,lessons,"teoria");
  const specialRoute=Boolean(theory.document&&normal&&theory.document.title!==normal.title);
  const blocked=!theory.document||!activities.document;
  const activityCount=activities.document?.sections.filter(s=>s.kind==="question").length??0;
  const answerCount=activities.document?.sections.filter(s=>s.kind==="answer").length??0;
  const expectedTitles=titles.slice(0,limit);
  const actualTitles=d=>d?.sections.filter(s=>s.kind==="chapter"&&/^\d{2}\s{2}/.test(s.heading)).map(s=>s.heading.replace(/^\d{2}\s{2}/,""))??[];
  const titleMismatch=Boolean(theory.document&&JSON.stringify(actualTitles(theory.document))!==JSON.stringify(expectedTitles))||Boolean(activities.document&&JSON.stringify(actualTitles(activities.document))!==JSON.stringify(expectedTitles));
  const answers=activities.document?.sections.filter(s=>s.kind==="answer")??[];
  const questions=activities.document?.sections.filter(s=>s.kind==="question")??[];
  const answerMismatch=Boolean(activities.document&&!specialRoute&&lessons.slice(0,limit).some((l,i)=>!answers[i]?.paragraphs.some(p=>p==="Resposta: "+String.fromCharCode(65+l.correct)+") "+l.options[l.correct])));
  const questionMismatch=Boolean(activities.document&&!specialRoute&&lessons.slice(0,limit).some((l,i)=>questions[i]?.paragraphs[0]!==l.question));
  const activityMismatch=Boolean(activities.document&&(activityCount!==limit||answerCount!==limit))||answerMismatch||questionMismatch;
  const below=depths.filter(d=>!d.passed);
  summary.topics++;summary.entries+=titles.length;summary.uniqueTitles+=unique.size;summary.covered+=titles.length-uncovered.length;summary.belowDepth+=below.length;summary.duplicateEntries+=duplicates.length;summary.invalidExercises+=invalid.length;summary.blockedTopics+=Number(blocked);summary.topicsWithSpecialRoute+=Number(specialRoute);
  report.topics.push({subject,topic,entries:titles.length,requested:limit,uncovered,duplicates,invalidExercises:invalid,belowDepth:below,minimumWords:Math.min(...depths.map(d=>d.words)),maximumWords:Math.max(...depths.map(d=>d.words)),specialRoute,blocked,reviewed:theory.reviewed,reason:theory.reason,activityCount,answerCount,activityMismatch,titleMismatch,answerMismatch,questionMismatch});
 }
 report.subjects.push(summary);
}
assert.ok(report.topics.length>0,"Nenhum assunto descoberto");
const output=path.join(root,"test-artifacts","booklet-catalog-audit.json");
fs.mkdirSync(path.dirname(output),{recursive:true});
fs.writeFileSync(output,JSON.stringify(report,null,2));
console.table(report.subjects);
console.log("Relatório detalhado:",output);
const issues=report.topics.filter(t=>t.uncovered.length||t.belowDepth.length||t.duplicates.length||t.invalidExercises.length||t.blocked||t.activityMismatch||t.titleMismatch);
console.log("Assuntos com pendências:",issues.length,"de",report.topics.length);
if(process.argv.includes("--strict")&&issues.length)process.exitCode=1;

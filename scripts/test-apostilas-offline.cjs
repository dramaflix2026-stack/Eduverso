/* Smoke test real do motor editorial Eduverso, sem dependência da API OpenAI. */
const assert=require("node:assert/strict");
const fs=require("node:fs");
const path=require("node:path");
const ts=require("typescript");

require.extensions[".ts"]=(mod,filename)=>{
 const src=fs.readFileSync(filename,"utf8");
 const js=ts.transpileModule(src,{fileName:filename,compilerOptions:{
  module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2022,
  moduleResolution:ts.ModuleResolutionKind.Node10,esModuleInterop:true,
  jsx:ts.JsxEmit.ReactJSX
 }}).outputText;
 mod._compile(js,filename);
};

const {createOfflineBooklet,combineOfflineBooklets,completeOfflineBooklet}=require("../app/booklet-offline.ts");
const {downloadStudyPdf}=require("../app/lib/lesson-pdf.ts");
function result(subject,topic,limit,format="teoria",options={}){
 return createOfflineBooklet({subject,topic,limit,format,lessons:[],...options});
}
// Exercise the real route with a mocked provider and authorization. No network calls or paid usage.
async function validateSupplementRoute(){
 const Module=require("node:module");
 const load=Module._load,originalFetch=global.fetch;
 const oldEnabled=process.env.EDUVERSO_AI_ENABLED,oldKey=process.env.EDUVERSO_AI_API_KEY;
 let account=0, authorized=true, paid=true, origin=true, calls=[],responses=[];
 const page=(heading,tag,n=72)=>({heading,paragraphs:Array.from({length:4},(_,i)=>Array.from({length:n},(_,j)=>tag+"_"+i+"_"+j).join(" "))});
 const a=page("Porcentagem aplicada","a"),b=page("Geometria aplicada","b");
 try{
  process.env.EDUVERSO_AI_ENABLED="true";process.env.EDUVERSO_AI_API_KEY="mock-not-a-real-key";
  Module._load=function(request,parent,isMain){
   if(request==="next/server")return {NextResponse:{json:(data,options)=>Response.json(data,options)}};
   if(request==="../../../lib/eduverso-auth")return {
    authenticate:async()=>authorized?{user:{id:"apostila-regression-"+account,email:"fixture@example.invalid"}}:null,
    getPaidPlan:async()=>paid?"active":null,sameOrigin:()=>origin,
    authResponse:(_req,data,status)=>Response.json(data,{status})
   };
   return load.call(this,request,parent,isMain);
  };
  const {POST}=require("../app/api/apostilas/gerar/route.ts");
  Module._load=load;
  global.fetch=async(url,init)=>{
   assert.equal(url,"https://api.openai.com/v1/chat/completions");
   calls.push(JSON.parse(init.body));
   assert.ok(responses.length,"Unexpected extra provider request");
   const pages=responses.shift();
   return Response.json({choices:[{message:{content:JSON.stringify({pages,activities:[]})}}]});
  };
  const run=(chapters=["Porcentagem aplicada","Geometria aplicada"])=>POST(new Request("https://fixture.invalid/api/apostilas/gerar",{method:"POST",body:JSON.stringify({mode:"supplement",subject:"Matemática",topic:"Revisão",pageCount:chapters.length,chapters})}));
  account++;responses=[[a,page(b.heading,"short",50)],[b]];
  let res=await run();
  assert.equal(res.status,200);assert.deepEqual((await res.json()).pages,[a,b]);
  assert.equal(calls.length,2);
  assert.ok(calls[1].messages[1].content.includes(JSON.stringify([b.heading])));
  assert.ok(!calls[1].messages[1].content.includes(JSON.stringify([a.heading,b.heading])));
  assert.equal(responses.length,0);
  account++;calls=[];responses=[[a,page(b.heading,"short",50)],[page(b.heading,"short-again",50)]];
  res=await run();assert.equal(res.status,502);assert.equal(calls.length,2);
  assert.equal((await res.json()).pages,undefined);
  account++;calls=[];responses=[[a,{...a,heading:b.heading}],[b]];
  res=await run();assert.equal(res.status,200);assert.deepEqual((await res.json()).pages,[a,b]);assert.equal(calls.length,2);
  account++;calls=[];responses=[[b,a]];
  res=await run();assert.equal(res.status,200);assert.deepEqual((await res.json()).pages,[a,b]);assert.equal(calls.length,1);
  account++;calls=[];responses=[];res=await run([a.heading,a.heading]);assert.equal(res.status,400);assert.equal(calls.length,0);
  account++;authorized=false;res=await run();assert.equal(res.status,401);authorized=true;
  origin=false;res=await run();assert.equal(res.status,403);origin=true;
  account++;calls=[];responses=Array.from({length:4},()=>[a,b]);
  for(let i=0;i<4;i++)assert.equal((await run()).status,200);
  assert.equal((await run()).status,429);assert.equal(calls.length,4);
  console.log("API apostilas: 8 cenários de regressão com provedor simulado passaram");
 }finally{
  Module._load=load;global.fetch=originalFetch;
  if(oldEnabled===undefined)delete process.env.EDUVERSO_AI_ENABLED;else process.env.EDUVERSO_AI_ENABLED=oldEnabled;
  if(oldKey===undefined)delete process.env.EDUVERSO_AI_API_KEY;else process.env.EDUVERSO_AI_API_KEY=oldKey;
 }
}

async function validatePdf(){
 // Browser download stub: captures the exact pdf-lib output without opening a browser.
 let generated=null;
 global.URL.createObjectURL=blob=>{generated=blob;return "blob:eduverso-test";};
 global.URL.revokeObjectURL=()=>{};
 global.document={body:{appendChild(){}},createElement(){return{
  set href(v){this._href=v;},set download(v){this._download=v;},click(){},remove(){}
 }}};
 global.window={setTimeout(){}};
 const climate=result("Geografia","Climas",5);
 assert.ok(climate.document,"Climas 5 capítulos: conteúdo bloqueado indevidamente");
 assert.equal(climate.requested,5);
 assert.equal(climate.reviewed,5);
 const chapters=climate.document.sections.filter(s=>s.kind==="chapter"&&/^\d{2}  /.test(s.heading));
 assert.equal(chapters.length,5,"Quantidade de capítulos diferente da solicitada");
 chapters.forEach((ch,i)=>{
  assert.ok(ch.paragraphs.join(" ").split(/\s+/).length>=200,"Capítulo "+(i+1)+" curto demais");
  assert.ok(ch.diagram&&ch.diagram.labels.length>=2,"Diagrama ausente no capítulo "+(i+1));
 });
 await downloadStudyPdf(climate.document);
 assert.ok(generated,"Falhou a exportação pelo pdf-lib");
 const bytes=new Uint8Array(await generated.arrayBuffer());
 assert.ok(bytes.length>15000,"PDF inesperadamente pequeno: "+bytes.length);
 fs.mkdirSync(path.join(__dirname,"../test-artifacts"),{recursive:true});
 fs.writeFileSync(path.join(__dirname,"../test-artifacts/climas-sem-ia-5-capitulos.pdf"),bytes);
 const {PDFDocument}=require("pdf-lib");
 const pdf=await PDFDocument.load(bytes);
 assert.ok(pdf.getPageCount()>=5,"PDF contém poucas páginas: "+pdf.getPageCount());

 // Real page text extraction: detect empty pages and verify all chapters appear.
 // Use the real Node.js runtime for pdfjs; the browser mocks are no longer needed.
 delete global.window;delete global.document;
 const pdfjs=await import("pdfjs-dist/legacy/build/pdf.mjs");
 const reader=await pdfjs.getDocument({data:new Uint8Array(bytes),useSystemFonts:true,disableFontFace:true}).promise;
 const perPage=[];
 for(let i=1;i<=reader.numPages;i++){
  const pg=await reader.getPage(i);
  const txt=(await pg.getTextContent()).items.map(t=>t.str||"").join(" ").trim();
  perPage.push(txt);
  assert.ok(txt.length>45,"Página "+i+" aparentemente vazia ("+txt.length+" caracteres)");
 }
 const full=perPage.join(" ");
 for(const name of ["Tempo atmosférico","Latitude","Circulação do ar","Climas brasileiros","Climogramas"]){
  assert.ok(full.includes(name),"Capítulo ausente no PDF: "+name);
 }
 await reader.destroy();
 console.log("PDF CLIMAS OK",JSON.stringify({pages:pdf.getPageCount(),bytes:bytes.length,charsPerPage:perPage.map(x=>x.length)}));
}

async function validateMechanicsPdf(){
 const {mechanicsChapters}=require("../app/booklet-mechanics.ts");
 assert.equal(mechanicsChapters.length,10,"Acervo de Mecânica precisa ter dez capítulos");
 mechanicsChapters.forEach((chapter,index)=>{
  const text=[...chapter.theory,...chapter.worked,chapter.warning,chapter.check].join(" ");
  assert.ok(text.split(/\s+/).length>=190,"Mecânica, capítulo "+(index+1)+" continua superficial");
  assert.ok(chapter.worked.length>=2,"O capítulo precisa ter resolução guiada");
  assert.ok(chapter.theory.length>=3,"O capítulo precisa ter teoria explicada");
 });
 const five=result("Física","Mecânica",5);
 const ten=result("Física","Mecânica",10);
 assert.equal(five.document.sections.filter(x=>x.kind==="chapter").length,5);
 assert.equal(ten.document.sections.filter(x=>x.kind==="chapter").length,10);
 assert.equal(ten.reviewed,10);
 for(const qty of [15,20]){
  const blocked=result("Física","Mecânica",qty);
  assert.equal(blocked.document,null,"Não pode inventar capítulos "+qty);
  assert.equal(blocked.reviewed,10);
 }
 const activities=result("Física","Mecânica",5,"com-atividades");
 assert.equal(activities.document.sections.filter(x=>x.kind==="question").length,5);
 assert.ok(!ten.document.title.startsWith("Resumo"),"Apostila não pode ser nomeada resumo");

 let generated=null;
 global.URL.createObjectURL=blob=>{generated=blob;return "blob:eduverso-mecanica-test";};
 global.URL.revokeObjectURL=()=>{};
 global.document={body:{appendChild(){}},createElement(){return {click(){},remove(){}}}};
 global.window={setTimeout(){}};
 await downloadStudyPdf(ten.document);
 assert.ok(generated,"PDF de Mecânica não foi gerado");
 const bytes=new Uint8Array(await generated.arrayBuffer());
 delete global.window;delete global.document;
 assert.ok(bytes.length>19000,"PDF de Mecânica suspeitamente curto");
 fs.mkdirSync(path.join(__dirname,"../test-artifacts"),{recursive:true});
 fs.writeFileSync(path.join(__dirname,"../test-artifacts/mecanica-sem-ia-10-capitulos.pdf"),bytes);
 const {PDFDocument}=require("pdf-lib");
 const pdf=await PDFDocument.load(bytes);
 assert.ok(pdf.getPageCount()>=10,"Dez capítulos profundos geraram poucas páginas: "+pdf.getPageCount());
 const pdfjs=await import("pdfjs-dist/legacy/build/pdf.mjs");
 const reader=await pdfjs.getDocument({data:new Uint8Array(bytes),useSystemFonts:true,disableFontFace:true}).promise;
 const all=[];const perPage=[];
 for(let i=1;i<=reader.numPages;i++){
  const pg=await reader.getPage(i);
  const txt=(await pg.getTextContent()).items.map(t=>t.str||"").join(" ");
  perPage.push(txt.length);
  assert.ok(txt.trim().length>75,"Página "+i+" vazia ou excessivamente curta no PDF Mecânica");
  all.push(txt);
 }
 const body=all.join(" ");
 assert.ok(body.length>13000,"Texto total insuficiente para dez capítulos");
 for(const chapter of mechanicsChapters){
  assert.ok(body.includes(chapter.title),"Capítulo faltando no PDF: "+chapter.title);
 }
 assert.ok(body.includes("Exemplo resolvido e comentado"),"Resolução comentada não encontrada");
 assert.ok(body.includes("Leituras para aprofundar"),"Leituras não encontradas");
 await reader.destroy();
 console.log("PDF MECÂNICA OK",JSON.stringify({pages:pdf.getPageCount(),bytes:bytes.length,charsPerPage:perPage}));
}

async function main(){
 for(const topic of ["Biomas e Vegetação","Climas"]){
  const good=result("Geografia",topic,5);
  assert.ok(good.document,topic+" deveria aceitar 5 capítulos");
  assert.equal(good.requested,5);
  assert.equal(good.reviewed,5);
  assert.equal(good.missing.length,0);
  assert.equal(good.document.sections.filter(s=>s.kind==="chapter"&&/^\d{2}  /.test(s.heading)).length,5);
  const activities=result("Geografia",topic,5,"com-atividades");
  assert.ok(activities.document,"Formato com atividades deve estar disponível: "+topic);
  assert.equal(activities.document.sections.filter(s=>/^Atividade \d{2}$/.test(s.heading)&&s.kind==="question").length,5);
  assert.equal(activities.document.sections.filter(s=>/^Atividade \d{2}$/.test(s.heading)&&s.kind==="answer").length,5);
  for(const count of [10,15,20]){
   const blocked=result("Geografia",topic,count);
   assert.equal(blocked.document,null,"O sistema não pode apresentar 5 capítulos como "+count);
   assert.equal(blocked.requested,count);
   assert.equal(blocked.reviewed,5);
   assert.equal(blocked.missing.length,count-5);
  }
 }
 // Never silently generate a Geografia booklet from Mathematics lesson sources.
 const unrelated=createOfflineBooklet({
  subject:"Filosofia",topic:"Ética",sourceSubject:"Matemática",sourceTopic:"Frações",
  limit:5,format:"teoria",lessons:Array.from({length:5},(_,i)=>({
   title:"Fração "+i,question:"Qual é a resposta correta?",options:["1","2","3"],correct:0,
   example:"Exemplo da Matemática",body:"Uma explicação curta."
  }))
 });
 assert.equal(unrelated.document,null,"Tema personalizado usou conteúdo de outra disciplina");
 const shallow=createOfflineBooklet({subject:"Matemática",topic:"Frações",limit:5,format:"teoria",
  lessons:Array.from({length:5},(_,i)=>({
   title:"Aula "+i,question:"Qual é a fração?",options:["1","2","3"],correct:0,
   example:"Exemplo curto.",body:"Explicação insuficiente."
  }))});
 assert.equal(shallow.document,null,"Apostila superficial foi aceita como aprofundada");
 // Exact source identity must be checked before any legacy curated route.
 const wrongClimate=createOfflineBooklet({subject:"Geografia",topic:"Clima",sourceSubject:"Inglês",sourceTopic:"Vocabulário",limit:5,format:"teoria",lessons:[]});
 assert.equal(wrongClimate.document,null,"Clima não pode ignorar a origem incompatível");
 const climateChange=result("Geografia","Mudança climática",5);
 assert.equal(climateChange.document,null,"Assunto diferente não pode receber apostila de Climas");
 const biomechanics=result("Física","Biomecânica",5);
 assert.equal(biomechanics.document,null,"Assunto diferente não pode receber apostila de Mecânica");
 const {getLessons}=require("../app/course-catalog.ts");
 for(const topic of ["Matemática ENEM","Redação ENEM","Ciências da Natureza","Educação física","Filosofia","Sociologia","Artes","Espanhol"]){
  const lessons=getLessons("ENEM e Vestibulares",topic).map(l=>({...l,body:l.explain}));
  assert.ok(lessons.length===20||lessons.length===2,topic+": quantidade inesperada de capítulos no catálogo");
  for(const limit of (lessons.length===2?[1,2]:[5,10,15,20]))for(const format of ["teoria","com-atividades"]){
   const tested=createOfflineBooklet({subject:"ENEM e Vestibulares",topic,limit,lessons,format});
   assert.ok(tested.document,topic+": "+tested.reason+" "+tested.missing.join(", "));
   assert.equal(tested.reviewed,limit);
   const chapters=tested.document.sections.filter(s=>s.kind==="chapter"&&/^\d{2}\s{2}/.test(s.heading));
   assert.equal(chapters.length,limit);
   assert.deepEqual(chapters.map(s=>s.heading.replace(/^\d{2}\s{2}/,"")),lessons.slice(0,limit).map(l=>l.title));
   assert.equal(tested.document.sections.filter(s=>s.kind==="question").length,format==="com-atividades"?limit:0);
   assert.equal(tested.document.sections.filter(s=>s.kind==="answer").length,format==="com-atividades"?limit:0);
  }
 }
 for(const topic of ["Fundamentos do Inglês","Pronúncia e Fonética","Tempos Verbais","Verbos Modais","Leitura e Interpretação","Escrita em Inglês","Compreensão Oral","Inglês no Dia a Dia","Phrasal Verbs e Expressões","Inglês para Viagens","Inglês Profissional","Cultura e Literatura","Inglês para o ENEM","Vocabulário","Conversação","Gramática"]){
  const lessons=getLessons("Inglês",topic).map(l=>({...l,body:l.explain}));
  const expected=["Vocabulário","Conversação","Gramática"].includes(topic)?20:10;
  assert.equal(lessons.length,expected,topic+": quantidade inesperada de capítulos");
  assert.equal(new Set(lessons.map(l=>l.title.normalize("NFD").replace(/[\u0300-\u036f]/g,"").trim().toLowerCase())).size,expected,topic+": títulos duplicados no catálogo");
  for(const limit of (expected===20?[5,10,15,20]:[5,10]))for(const format of ["teoria","com-atividades"]){
   const tested=createOfflineBooklet({subject:"Inglês",topic,limit,lessons,format});
   assert.ok(tested.document,topic+": "+tested.reason+" "+tested.missing.join(", "));
   assert.equal(tested.reviewed,limit);
   const chapters=tested.document.sections.filter(s=>s.kind==="chapter"&&/^\d{2}\s{2}/.test(s.heading));
   assert.deepEqual(chapters.map(s=>s.heading.replace(/^\d{2}\s{2}/,"")),lessons.slice(0,limit).map(l=>l.title));
   assert.equal(tested.document.sections.filter(s=>s.kind==="question").length,format==="com-atividades"?limit:0);
   assert.equal(tested.document.sections.filter(s=>s.kind==="answer").length,format==="com-atividades"?limit:0);
  }
 }
 // Verify every Geography catalog entry and both booklet formats, including full legacy-route subjects.
 const {geographyEditorial}=require("../app/booklet-geography-editorial.ts");
 for(const topic of ["Introdução à Geografia","Geologia e Relevo","Hidrografia","Biomas e Vegetação","População e Demografia","Urbanização","Geografia do Brasil","Geografia Econômica","Globalização","Questões Ambientais","Energia e Recursos Naturais","Geografia Agrária","Regionalização Mundial","Cartografia","Clima","Geopolítica"]){
  const lessons=getLessons("Geografia",topic).map(l=>({...l,body:l.explain}));
  const expected=["Cartografia","Clima","Geopolítica"].includes(topic)?20:10;
  assert.equal(lessons.length,expected,topic+": quantidade inesperada de capítulos");
  assert.equal(new Set(lessons.map(l=>l.title.normalize("NFD").replace(/[\u0300-\u036f]/g,"").trim().toLowerCase())).size,expected,topic+": títulos duplicados no catálogo");
  for(const lesson of lessons){
   const chapter=geographyEditorial[topic]?.[lesson.title];
   assert.ok(chapter,topic+": capítulo editorial ausente: "+lesson.title);
   const words=[...new Set([...chapter.theory,...chapter.worked,...chapter.warnings,...chapter.check].map(p=>p.trim().replace(/\s+/g," ")))].join(" ").split(/\s+/u).filter(Boolean).length;
   assert.ok(words>=200,topic+": densidade insuficiente em "+lesson.title);
   assert.ok(chapter.theory.length>=2&&chapter.worked.length>=2,topic+": aprofundamento incompleto em "+lesson.title);
  }
  for(const limit of (expected===20?[5,10,15,20]:[5,10]))for(const format of ["teoria","com-atividades"]){
   const tested=createOfflineBooklet({subject:"Geografia",topic,limit,lessons,format});
   assert.ok(tested.document,topic+": "+tested.reason+" "+tested.missing.join(", "));
   assert.equal(tested.reviewed,limit);
   const chapters=tested.document.sections.filter(s=>s.kind==="chapter"&&/^\d{2}\s{2}/.test(s.heading));
   assert.equal(chapters.length,limit);
   assert.deepEqual(chapters.map(s=>s.heading.replace(/^\d{2}\s{2}/,"")),lessons.slice(0,limit).map(l=>l.title));
   assert.equal(tested.document.sections.filter(s=>s.kind==="question").length,format==="com-atividades"?limit:0);
   assert.equal(tested.document.sections.filter(s=>s.kind==="answer").length,format==="com-atividades"?limit:0);
  }
 }

 // Real multi-topic selection, including global sequence, complete index and final answer key.
 for(const [subject,topics,limit] of [
  ["Geografia",["Cartografia","Clima","Biomas e Vegetação"],10],
  ["Inglês",["Vocabulário","Conversação","Gramática"],20],
  ["ENEM e Vestibulares",["Matemática ENEM","Redação ENEM","Ciências da Natureza"],20]
 ])for(const format of ["teoria","com-atividades"]){
  const parts=topics.map(topic=>{
   const lessons=getLessons(subject,topic).map(l=>({...l,body:l.explain}));
   return {name:topic,lessons,result:createOfflineBooklet({subject,topic,limit,lessons,format,sourceSubject:subject,sourceTopic:topic})};
  });
  const merged=combineOfflineBooklets(subject,parts);
  assert.ok(merged.document,subject+": "+merged.reason+" "+merged.missing.join(", "));
  const total=topics.length*limit;
  assert.equal(merged.requested,total);
  assert.equal(merged.reviewed,total);
  const sections=merged.document.sections;
  const headings=sections.filter(s=>s.kind==="chapter"&&/^\d{2,}\s{2}/.test(s.heading));
  const expected=parts.flatMap(p=>p.lessons.slice(0,limit));
  assert.deepEqual(headings.map(s=>s.heading),expected.map((l,i)=>String(i+1).padStart(2,"0")+"  "+l.title));
  const indexes=sections.filter(s=>s.kind==="summary");
  assert.equal(indexes.length,1);
  assert.equal(indexes[0].paragraphs.length,total);
  const questions=sections.filter(s=>s.kind==="question"),answers=sections.filter(s=>s.kind==="answer");
  assert.equal(questions.length,format==="com-atividades"?total:0);
  assert.equal(answers.length,questions.length);
  if(questions.length){
   assert.ok(sections.indexOf(questions.at(-1))<sections.indexOf(answers[0]),"Gabarito aparece antes do fim das questões");
   assert.equal(new Set(questions.map(q=>q.heading)).size,total);
   assert.deepEqual(questions.map(q=>q.heading),answers.map(a=>a.heading));
   questions.forEach((q,i)=>{
    assert.equal(q.paragraphs[0],expected[i].question);
    assert.ok(answers[i].paragraphs.includes("Resposta: "+String.fromCharCode(65+expected[i].correct)+") "+expected[i].options[expected[i].correct]));
   });
  }
  const blocked=combineOfflineBooklets(subject,[...parts,{name:"Tema indisponível",result:{document:null,requested:5,reviewed:0,missing:["Capítulo ausente"],reason:"Sem acervo"}}]);
  assert.equal(blocked.document,null);
  assert.ok(blocked.missing.some(m=>m.includes("Tema indisponível")));
 }
 // The legacy no-catalog route still exists, but a supplied catalog must never be silently replaced.
 const mechanicsLessons=getLessons("Física","Mecânica").map(l=>({...l,body:l.explain}));
 assert.equal(mechanicsLessons.length,20);
 const actualMechanics=createOfflineBooklet({subject:"Física",topic:"Mecânica",limit:20,lessons:mechanicsLessons,format:"teoria",sourceSubject:"Física",sourceTopic:"Mecânica"});
 if(actualMechanics.document){
  const actualTitles=actualMechanics.document.sections.filter(s=>s.kind==="chapter"&&/^\d{2}\s{2}/.test(s.heading)).map(s=>s.heading.replace(/^\d{2}\s{2}/,""));
  assert.deepEqual(actualTitles,mechanicsLessons.map(l=>l.title));
 }else assert.ok(actualMechanics.missing.length>0,"Catálogo de Mecânica bloqueado sem diagnóstico");
 const fakeMechanics=createOfflineBooklet({subject:"Física",topic:"Mecânica",limit:5,lessons:[{title:"Tema sem cobertura",body:"Curto",question:"Qual é a resposta correta?",options:["A","B","C"],correct:0}],format:"teoria"});
 assert.equal(fakeMechanics.document,null,"Mecânica não pode substituir uma fonte incompleta por capítulos de outra origem.");

 // Test the complete fraction and percentage catalogs, including entries after the 20-chapter request cap.
 const {fractionUnits}=require("../app/fraction-curriculum.ts");
 const {getMathLessons}=require("../app/math-curriculum.ts");
 for(const [topic,lessons,expected] of [
  ["Frações",fractionUnits.map(l=>({...l,feedback:l.explain})),24],
  ["Porcentagem",getMathLessons("Porcentagem").map(l=>({...l,explain:l.body})),18]
 ]){
  assert.equal(lessons.length,expected);
  assert.equal(new Set(lessons.map(l=>l.title)).size,expected);
  for(const limit of [...new Set([5,10,15,Math.min(20,expected)])])for(const format of ["teoria","com-atividades"]){
   const result=createOfflineBooklet({subject:"Matemática",topic,limit,lessons,format,sourceSubject:"Matemática",sourceTopic:topic});
   assert.ok(result.document,topic+": "+result.reason+" "+result.missing.join(", "));
   assert.equal(result.reviewed,limit);
   const chapterSections=result.document.sections.filter(s=>s.kind==="chapter"&&/^\d{2}\s{2}/.test(s.heading));
   assert.deepEqual(chapterSections.map(s=>s.heading.replace(/^\d{2}\s{2}/,"")),lessons.slice(0,limit).map(l=>l.title));
   const questions=result.document.sections.filter(s=>s.kind==="question"),answers=result.document.sections.filter(s=>s.kind==="answer");
   assert.equal(questions.length,format==="com-atividades"?limit:0);
   assert.equal(answers.length,questions.length);
   questions.forEach((q,i)=>{
    assert.equal(q.paragraphs[0],lessons[i].question);
    assert.ok(answers[i].paragraphs.includes("Resposta: "+String.fromCharCode(65+lessons[i].correct)+") "+lessons[i].options[lessons[i].correct]));
   });
  }
  for(let offset=0;offset<lessons.length;offset+=20){
   const batch=lessons.slice(offset,offset+20);
   for(const format of ["teoria","com-atividades"]){
    const result=createOfflineBooklet({subject:"Matemática",topic,limit:batch.length,lessons:batch,format});
    assert.ok(result.document,topic+" (lote "+offset+"): "+result.missing.join(", "));
    assert.equal(result.reviewed,batch.length);
   }
  }
 }

 // Real catalog regression: the reported Algebra/Operations failure must no longer require any AI.
 for(const format of ["teoria","com-atividades"]){
  for(const topic of ["Álgebra","Operações","Geometria","Funções"]){
   const lessons=getMathLessons(topic).map(l=>({...l,explain:l.body}));
   const expected=topic==="Operações"?20:18;
   assert.equal(lessons.length,expected);
   for(const limit of [...new Set([5,10,15,expected])]){
    const r=createOfflineBooklet({subject:"Matemática",topic,limit,lessons,format,sourceSubject:"Matemática",sourceTopic:topic});
    assert.ok(r.document,topic+" "+limit+" "+format+": "+r.reason+" "+r.missing.join(", "));
    assert.equal(r.reviewed,limit);assert.equal(r.missing.length,0);
   }
  }
  const parts=["Porcentagem","Álgebra","Geometria","Operações"].map(topic=>{
   const lessons=getMathLessons(topic).map(l=>({...l,explain:l.body}));
   return {name:topic,result:createOfflineBooklet({subject:"Matemática",topic,limit:5,lessons,format,sourceSubject:"Matemática",sourceTopic:topic})};
  });
  const merged=combineOfflineBooklets("Matemática",parts);
  assert.ok(merged.document,"Seleção do print: "+merged.missing.join(", "));
  assert.equal(merged.reviewed,20);assert.equal(merged.requested,20);assert.equal(merged.missing.length,0);
  console.log("Matemática print Álgebra: "+format+"; 20/20 capítulos editoriais SEM IA");
 }
 // Check the eight distinct applications that replaced repeated high-school slots.
 const correctedMathSlots={
  "Conjuntos numéricos":["União e interseção em problemas de contagem"],
  "Produtos notáveis e fatoração":["Quadrado da diferença com coeficientes","Diferença de quadrados de monômios","Fator comum numérico e literal"],
  "Função afim":["Sinal da inclinação e comportamento da reta"],
  "Função quadrática":["Vértice e otimização em domínio restrito","Raízes por fatoração com coeficiente não unitário"],
  "Funções exponenciais e logarítmicas":["Crescimento percentual por períodos sucessivos"]
 };
 for(const [topic,titles] of Object.entries(correctedMathSlots)){
  const lessons=getMathLessons(topic).map(l=>({...l,explain:l.body}));
  assert.equal(new Set(lessons.map(l=>l.title)).size,lessons.length,topic+": títulos ainda repetidos");
  for(const title of titles){
   const lesson=lessons.find(l=>l.title===title);
   assert.ok(lesson,title+": aula não localizada");
   for(const format of ["teoria","com-atividades"]){
    const result=createOfflineBooklet({subject:"Matemática",topic,limit:1,lessons:[lesson],format,sourceSubject:"Matemática",sourceTopic:topic});
    assert.ok(result.document,title+": "+result.reason);
    assert.equal(result.reviewed,1);
    if(format==="com-atividades"){
     const q=result.document.sections.find(s=>s.kind==="question"),a=result.document.sections.find(s=>s.kind==="answer");
     assert.equal(q.paragraphs[0],lesson.question);
     assert.ok(a.paragraphs.includes("Resposta: "+String.fromCharCode(65+lesson.correct)+") "+lesson.options[lesson.correct]));
    }
   }
  }
 }
 console.log("MATEMÁTICA: 8 capítulos anteriormente duplicados validados individualmente nos dois formatos, SEM IA");

 // Every remaining repeated math slot now has an independent applied chapter.
 const remainingMathSlots={
 "Progressões PA e PG":["PG de razão dois e duplicação sucessiva","Determinação de termos distantes em uma PA","Soma de inteiros consecutivos por emparelhamento","PG de razão três e crescimento multiplicativo"],
 "Matrizes e determinantes":["Adição matricial com matriz identidade","Multiplicação escalar e leitura de índices"],
 "Sistemas lineares":["Eliminação direta de incógnita em sistemas","Substituição com incógnita isolada por rearranjo","Eliminação por multiplicação de equações","Sistemas incompatíveis e retas paralelas"],
 "Análise combinatória":["Formação de comissões sem ordem"],
 "Probabilidade":["Cálculo do risco pelo evento complementar","Probabilidade em espaço amostral condicionado"],
 "Geometria espacial":["Volume de prismas com base de área conhecida"],
 "Geometria analítica":["Ponto médio por média das coordenadas","Inclinação de retas a partir de dois pontos"],
 "Números complexos":["Distância à origem e módulo no plano complexo"],
 "Polinômios":["Cálculo direto do resto sem divisão longa"],
 "Estatística":["Média aritmética em séries de observações","Média ponderada com pesos de avaliação"],
 "Matemática financeira":["Capitalização composta em dois ou mais períodos","Desconto comercial e recuperação do preço original"]
 };
 let revisedCount=0;
 for(const [topic,titles] of Object.entries(remainingMathSlots)){
  const lessons=getMathLessons(topic).map(l=>({...l,explain:l.body}));
  for(const title of titles){
   const lesson=lessons.find(l=>l.title===title);
   assert.ok(lesson,title+": aula não localizada");
   for(const format of ["teoria","com-atividades"]){
    const result=createOfflineBooklet({subject:"Matemática",topic,limit:1,lessons:[lesson],format,sourceSubject:"Matemática",sourceTopic:topic});
    assert.ok(result.document,title+": "+result.reason);
    assert.equal(result.reviewed,1);
    if(format==="com-atividades"){
     const q=result.document.sections.find(s=>s.kind==="question"),a=result.document.sections.find(s=>s.kind==="answer");
     assert.equal(q.paragraphs[0],lesson.question);
     assert.ok(a.paragraphs.includes("Resposta: "+String.fromCharCode(65+lesson.correct)+") "+lesson.options[lesson.correct]));
    }
   }
   revisedCount++;
  }
 }
 assert.equal(revisedCount,22);
 const {mathTopics:allMathTopics}=require("../app/math-curriculum.ts");
 let mathSlotCount=fractionUnits.length;
 for(const topic of allMathTopics){
  if(topic==="Frações")continue;
  const lessons=getMathLessons(topic);
  mathSlotCount+=lessons.length;
  const keys=lessons.map(l=>l.title.trim().normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase());
  assert.equal(new Set(keys).size,keys.length,topic+": colisão de títulos");
 }
 assert.equal(mathSlotCount,413,"Quantidade de aulas de Matemática alterada");
 console.log("MATEMÁTICA: 22 novos capítulos testados nos dois formatos; 413 aulas preservadas, zero títulos duplicados");

 // Fully deepened foundational math topics must remain exportable without AI.
 for(const [topic,expected] of [["Conjuntos numéricos",14],["Potenciação e radiciação",13],["Produtos notáveis e fatoração",12],["Equações e inequações",13],["Função afim",15],["Função quadrática",16],["Funções exponenciais e logarítmicas",15],["Progressões PA e PG",15],["Trigonometria",16],["Matrizes e determinantes",15],["Sistemas lineares",14],["Análise combinatória",15],["Probabilidade",15],["Geometria espacial",16],["Geometria analítica",15],["Números complexos",15],["Polinômios",15],["Estatística",17],["Matemática financeira",16],["Razões e proporções",15]]){
  const lessons=getMathLessons(topic).map(l=>({...l,explain:l.body}));
  assert.equal(lessons.length,expected);
  for(const format of ["teoria","com-atividades"]){
   const result=createOfflineBooklet({subject:"Matemática",topic,limit:expected,lessons,format,sourceSubject:"Matemática",sourceTopic:topic});
   assert.ok(result.document,topic+" / "+format+": "+result.reason+" "+result.missing.join(", "));
   assert.equal(result.reviewed,expected);assert.equal(result.missing.length,0);
   if(format==="com-atividades"){
    assert.equal(result.document.sections.filter(s=>s.kind==="question").length,expected);
    assert.equal(result.document.sections.filter(s=>s.kind==="answer").length,expected);
   }
  }
  console.log("MATEMÁTICA FUNDAMENTOS: "+topic+" "+expected+"/"+expected+" nos dois formatos SEM IA");
 }

 // Audit the exact school catalog rendered by the platform, including Frações.
 // Keep diagnostic output separate from pass/fail claims; unfinished topics remain visible.
 const shell=ts.createSourceFile("platform-shell.tsx",fs.readFileSync(path.join(__dirname,"../app/plataforma/platform-shell.tsx"),"utf8"),ts.ScriptTarget.Latest,true,ts.ScriptKind.TSX);
 const property=(node,key)=>node.properties.find(p=>ts.isPropertyAssignment(p)&&p.name.getText(shell).replace(/^["']|["']$/g,"")===key)?.initializer;
 const declarations=shell.statements.filter(ts.isVariableStatement).flatMap(n=>Array.from(n.declarationList.declarations));
 const catalog=declarations.find(d=>d.name.getText(shell)==="subjects")?.initializer;
 assert.ok(catalog&&ts.isArrayLiteralExpression(catalog),"Catálogo da plataforma não localizado");
 const schoolNames=["Matemática","Português","Física","Química","Biologia","História","Geografia","Inglês","Anatomia"];
 const selection=catalog.elements.filter(ts.isObjectLiteralExpression).map(n=>({subject:property(n,"name")?.text,topics:property(n,"topics")?.elements?.filter(ts.isObjectLiteralExpression).map(t=>property(t,"name")?.text)})).filter(s=>schoolNames.includes(s.subject));
 assert.equal(selection.length,schoolNames.length);
 selection.push({subject:"ENEM e Vestibulares",topics:["Matemática ENEM","Redação ENEM","Ciências da Natureza","Educação física","Filosofia","Sociologia","Artes","Espanhol"]});
 const {getDeepChapter}=require("../app/booklet-rich-content.ts");
 const normTitle=s=>s.trim().normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase();
 const report=[];
 const questionIntegrity={checked:0,exported:0,issues:[]};
 for(const {subject,topics} of selection){
  const total={subject,topics:topics.length,chapters:0,unique:0,linked:0,withoutEditorial:0,offlineTheory:0,offlineActivities:0,duplicateSlots:0,emptyTopics:0};
  const topicReports=[];
  for(const topic of topics){
   const lessons=subject==="Matemática"?(topic==="Frações"?fractionUnits.map(l=>({...l,feedback:l.explain})):getMathLessons(topic).map(l=>({...l,explain:l.body}))):getLessons(subject,topic).map(l=>({...l,body:l.explain}));
   const unique=new Set(lessons.map(l=>normTitle(l.title))).size;
   const row={topic,chapters:lessons.length,unique,linked:0,withoutEditorial:0,offlineTheory:0,offlineActivities:0,duplicateSlots:lessons.length-unique,emptyTopics:lessons.length?0:1,missingEditorial:[],insufficient:[],duplicates:[]};
   const seen=new Set();
   for(const lesson of lessons){
    questionIntegrity.checked++;
    const issues=[];
    if(typeof lesson.question!=="string"||!lesson.question.trim())issues.push("enunciado vazio");
    if(!Array.isArray(lesson.options)||lesson.options.length<2)issues.push("alternativas insuficientes");
    else{
     if(lesson.options.some(o=>typeof o!=="string"||!o.trim()))issues.push("alternativa vazia");
     if(new Set(lesson.options.map(o=>normTitle(String(o)).replace(/\s+/g," "))).size!==lesson.options.length)issues.push("alternativas repetidas");
     if(!Number.isInteger(lesson.correct)||lesson.correct<0||lesson.correct>=lesson.options.length)issues.push("índice de resposta inválido");
    }
    if(issues.length)questionIntegrity.issues.push({subject,topic,title:lesson.title,issues});
    const key=normTitle(lesson.title);
    if(seen.has(key))row.duplicates.push(lesson.title);seen.add(key);
    if(getDeepChapter(subject,topic,lesson.title))row.linked++;
    else{row.withoutEditorial++;row.missingEditorial.push(lesson.title);}
   }
   for(const format of ["teoria","com-atividades"]){
    for(let offset=0;offset<lessons.length;offset+=20){
     const batch=lessons.slice(offset,offset+20);
     const result=createOfflineBooklet({subject,topic,limit:batch.length,lessons:batch,format,sourceSubject:subject,sourceTopic:topic});
     row[format==="teoria"?"offlineTheory":"offlineActivities"]+=result.reviewed;
     if(format==="teoria")row.insufficient.push(...result.missing);
     if(format==="com-atividades"&&result.document){
      const questions=result.document.sections.filter(x=>x.kind==="question");
      const answers=result.document.sections.filter(x=>x.kind==="answer");
      assert.equal(questions.length,batch.length,subject+" / "+topic+": quantidade de questões");
      assert.equal(answers.length,batch.length,subject+" / "+topic+": quantidade de respostas");
      assert.ok(result.document.sections.indexOf(questions.at(-1))<result.document.sections.indexOf(answers[0]),subject+" / "+topic+": gabarito fora da seção final");
      batch.forEach((lesson,i)=>{
       const location=subject+" / "+topic+" / "+lesson.title;
       assert.equal(questions[i].paragraphs[0],lesson.question,location+": enunciado alterado");
       assert.deepEqual(questions[i].paragraphs.slice(1),lesson.options.map((opt,j)=>(["A","B","C","D","E"][j]||String(j+1))+") "+opt),location+": alternativas alteradas");
       assert.ok(Number.isInteger(lesson.correct)&&lesson.correct>=0&&lesson.correct<lesson.options.length,location+": resposta inválida");
       assert.ok(answers[i].paragraphs.includes("Resposta: "+String.fromCharCode(65+lesson.correct)+") "+lesson.options[lesson.correct]),location+": resposta divergente");
       questionIntegrity.exported++;
      });
     }
    }
   }
   for(const key of ["chapters","unique","linked","withoutEditorial","offlineTheory","offlineActivities","duplicateSlots","emptyTopics"])total[key]+=row[key];
   topicReports.push(row);
   if(row.offlineTheory!==row.chapters||row.offlineActivities!==row.chapters||row.duplicateSlots||row.emptyTopics)console.log("AUDITORIA LACUNA "+subject+" / "+topic+": "+row.offlineTheory+"/"+row.chapters+" teoria; "+row.offlineActivities+" atividades; "+row.withoutEditorial+" sem vínculo; "+row.duplicateSlots+" duplicados");
  }
  console.log("AUDITORIA INTEGRACAO "+JSON.stringify(total));
  if(subject==="Matemática"){assert.equal(total.chapters,413);assert.equal(total.duplicateSlots,0);assert.equal(total.withoutEditorial,0);assert.equal(total.offlineTheory,total.chapters,"Matemática: teoria incompleta");assert.equal(total.offlineActivities,total.chapters,"Matemática: atividades incompletas");console.log("MATEMÁTICA INTEGRAL: 413/413 capítulos, 26 assuntos, ambos formatos offline, zero duplicidades");}
  if(subject==="Português"){
   assert.equal(total.topics,30,"Português: catálogo de assuntos alterado");
   assert.equal(total.chapters,340,"Português: quantidade de capítulos alterada");
   assert.equal(total.unique,340,"Português: títulos repetidos no mesmo assunto");
   assert.equal(total.linked,340,"Português: vínculos editoriais incompletos");
   assert.equal(total.withoutEditorial,0);
   assert.equal(total.duplicateSlots,0);
   assert.equal(total.emptyTopics,0);
   for(const row of topicReports){
    assert.equal(row.offlineTheory,row.chapters,"Português / "+row.topic+": teoria incompleta");
    assert.equal(row.offlineActivities,row.chapters,"Português / "+row.topic+": atividades incompletas");
   }
   assert.equal(total.offlineTheory,340);
   assert.equal(total.offlineActivities,340);
   console.log("PORTUGUÊS INTEGRAL: 340/340 capítulos, 30 assuntos, ambos formatos offline, zero duplicidades");
  }
  if(subject==="Física"){
   assert.equal(total.topics,12,"Física: catálogo de assuntos alterado");
   assert.equal(total.chapters,160,"Física: quantidade de capítulos alterada");
   assert.equal(total.unique,160,"Física: títulos repetidos no mesmo assunto");
   assert.equal(total.linked,160,"Física: vínculos editoriais incompletos");
   assert.equal(total.withoutEditorial,0);
   assert.equal(total.duplicateSlots,0);
   assert.equal(total.emptyTopics,0);
   for(const row of topicReports){
    assert.equal(row.offlineTheory,row.chapters,"Física / "+row.topic+": teoria incompleta");
    assert.equal(row.offlineActivities,row.chapters,"Física / "+row.topic+": atividades incompletas");
   }
   assert.equal(total.offlineTheory,160);
   assert.equal(total.offlineActivities,160);
   console.log("FÍSICA INTEGRAL: 160/160 capítulos, 12 assuntos, ambos formatos offline, zero duplicidades");
  }
  report.push({...total,details:topicReports});
 }
 fs.mkdirSync(path.join(__dirname,"../test-artifacts"),{recursive:true});
 fs.writeFileSync(path.join(__dirname,"../test-artifacts/booklet-coverage-audit.json"),JSON.stringify(report,null,2));
 console.log("AUDITORIA GLOBAL "+JSON.stringify(report.reduce((acc,r)=>{for(const key of ["topics","chapters","unique","linked","withoutEditorial","offlineTheory","offlineActivities","duplicateSlots","emptyTopics"])acc[key]=(acc[key]||0)+r[key];return acc;},{})));

 // Release gate: every visible school/ENEM chapter must pass both offline formats.
 // The aggregate report above is printed before asserting, so a failed build preserves the diagnosis.
 assert.equal(report.length,10,"Todas as dez matérias precisam constar da auditoria");
 assert.ok(report.reduce((sum,row)=>sum+row.chapters,0)>=2143,"Catálogo editorial abaixo da base homologada");
 for(const row of report){
  assert.equal(row.emptyTopics,0,row.subject+": assuntos sem capítulos");
  assert.equal(row.duplicateSlots,0,row.subject+": títulos duplicados");
  assert.equal(row.linked,row.chapters,row.subject+": vínculos editoriais incompletos");
  for(const topic of row.details){
   assert.equal(topic.offlineTheory,topic.chapters,row.subject+" / "+topic.topic+": teoria incompleta: "+topic.insufficient.join(", "));
   assert.equal(topic.offlineActivities,topic.chapters,row.subject+" / "+topic.topic+": atividades incompletas");
  }
 }
 assert.equal(questionIntegrity.checked,report.reduce((sum,row)=>sum+row.chapters,0));
 assert.equal(questionIntegrity.exported,questionIntegrity.checked,"Nem todas as atividades foram conferidas na exportação");
 fs.writeFileSync(path.join(__dirname,"../test-artifacts/booklet-question-integrity.json"),JSON.stringify(questionIntegrity,null,2));
 // Semantic correctness is not inferred from matching the source answer key.
 // Report duplicate/empty options explicitly for a separate editorial review.
 console.log("AUDITORIA GABARITOS "+JSON.stringify({checked:questionIntegrity.checked,exported:questionIntegrity.exported,issues:questionIntegrity.issues.length}));
 for(const issue of questionIntegrity.issues)console.log("AUDITORIA QUESTAO "+JSON.stringify(issue));
 console.log("HOMOLOGACAO GLOBAL: todos os capítulos em teoria e atividades sem IA; zero lacunas editoriais");
 
 // Extended functional homologation: use the same catalog and source mapping as the full audit.
 const sourceLessons=(subject,topic)=>subject==="Matemática"?(topic==="Frações"?fractionUnits.map(l=>({...l,feedback:l.explain})):getMathLessons(topic).map(l=>({...l,explain:l.body}))):getLessons(subject,topic).map(l=>({...l,body:l.explain}));
 const mergeCase=(subject,topics,limit,format)=>{
  const parts=topics.map(topic=>{
   const lessons=sourceLessons(subject,topic).slice(0,limit);
   assert.ok(lessons.length>0,subject+" / "+topic+": catálogo vazio");
   const result=createOfflineBooklet({subject,topic,limit:lessons.length,lessons,format,sourceSubject:subject,sourceTopic:topic});
   assert.ok(result.document,subject+" / "+topic+": "+result.reason+" "+result.missing.join(", "));
   return {name:topic,lessons,result};
  });
  const expected=parts.flatMap(p=>p.lessons.map(lesson=>({topic:p.name,lesson})));
  const merged=combineOfflineBooklets(subject,parts);
  assert.ok(merged.document,subject+": "+merged.reason+" "+merged.missing.join(", "));
  assert.equal(merged.requested,expected.length);
  assert.equal(merged.reviewed,expected.length);
  assert.equal(merged.missing.length,0);
  const sections=merged.document.sections;
  const chapters=sections.filter(x=>x.kind==="chapter"&&/^\d{2,}\s{2}/.test(x.heading));
  const headings=expected.map(({lesson},i)=>String(i+1).padStart(2,"0")+"  "+lesson.title);
  assert.deepEqual(chapters.map(x=>x.heading),headings);
  const summary=sections.filter(x=>x.kind==="summary");
  assert.equal(summary.length,1);
  assert.deepEqual(summary[0].paragraphs,expected.map(({topic},i)=>headings[i]+" — "+topic));
  const questions=sections.filter(x=>x.kind==="question"),answers=sections.filter(x=>x.kind==="answer");
  assert.equal(questions.length,format==="com-atividades"?expected.length:0);
  assert.equal(answers.length,questions.length);
  if(questions.length){
   assert.ok(sections.indexOf(questions.at(-1))<sections.indexOf(answers[0]),"Questões e gabarito intercalados");
   expected.forEach(({lesson,topic},i)=>{
    const heading="Atividade "+String(i+1).padStart(2,"0")+" — "+topic;
    assert.equal(questions[i].heading,heading);
    assert.equal(answers[i].heading,heading);
    assert.ok(Number.isInteger(lesson.correct)&&lesson.correct>=0&&lesson.correct<lesson.options.length,"Gabarito fora das alternativas: "+lesson.title);
    assert.equal(questions[i].paragraphs[0],lesson.question);
    assert.deepEqual(questions[i].paragraphs.slice(1),lesson.options.map((opt,j)=>(["A","B","C","D","E"][j]||String(j+1))+") "+opt));
    assert.ok(answers[i].paragraphs.includes("Resposta: "+String.fromCharCode(65+lesson.correct)+") "+lesson.options[lesson.correct]),"Gabarito alterado: "+lesson.title);
   });
  }
  const rejected=combineOfflineBooklets(subject,[...parts,{name:"Tema sem cobertura",result:{document:null,requested:1,reviewed:0,missing:["Capítulo ausente"],reason:"Sem acervo"}}]);
  assert.equal(rejected.document,null,"Combinação incompleta não pode ser exportada");
  assert.ok(rejected.missing.some(m=>m.includes("Tema sem cobertura")));
  return {document:merged.document,headings,total:expected.length,subject,format};
 };
 // PDF checks use the production renderer and PDF.js text extraction, not mocked PDF bytes.
 const pdfjsExtended=await import("pdfjs-dist/legacy/build/pdf.mjs");
 const {PDFDocument:ExtendedPDF}=require("pdf-lib");
 const pdfReports=[];
 const normalizedPdfText=value=>value.replace(/[“”]/g,'"').replace(/[‘’]/g,"'").replace(/[—–−]/g," - ").replace(/[→⇒↗]/g," -> ").replace(/←/g," <- ").replace(/×/g," x ").replace(/÷/g," / ").replace(/≥/g,">=").replace(/≤/g,"<=").replace(/√/g,"raiz de ").replace(/∑/g,"soma").replace(/π/g,"pi").replace(/[₀₁₂₃₄₅₆₇₈₉]/g,c=>"_"+"₀₁₂₃₄₅₆₇₈₉".indexOf(c)).replace(/ᵀ/g,"T").replace(/[^\x20-\xFF\n]/g," ").replace(/\s+/g," ").trim();
 async function exportAndAudit(caseData,label){
  let generated=null,filename="";
  const originalCreate=global.URL.createObjectURL,originalRevoke=global.URL.revokeObjectURL;
  const oldWindow=global.window,oldDocument=global.document;
  try{
   global.URL.createObjectURL=blob=>{generated=blob;return "blob:eduverso-extended-test";};
   global.URL.revokeObjectURL=()=>{};
   global.document={body:{appendChild(){}},createElement(){return{set download(v){filename=v;},click(){},remove(){}}}};
   global.window={setTimeout(){}};
   await downloadStudyPdf(caseData.document);
  }finally{
   global.URL.createObjectURL=originalCreate;global.URL.revokeObjectURL=originalRevoke;
   if(oldWindow===undefined)delete global.window;else global.window=oldWindow;
   if(oldDocument===undefined)delete global.document;else global.document=oldDocument;
  }
  assert.ok(generated,label+": exportação não ocorreu");
  assert.ok(filename.endsWith(".pdf"),label+": extensão incorreta");
  const bytes=new Uint8Array(await generated.arrayBuffer());
  const parsed=await ExtendedPDF.load(bytes);
  const pageCount=parsed.getPageCount();
  assert.ok(pageCount>2,label+": sem páginas de conteúdo");
  const reader=await pdfjsExtended.getDocument({data:new Uint8Array(bytes),useSystemFonts:true,disableFontFace:true}).promise;
  try{
   assert.equal(reader.numPages,pageCount);
   const pages=[];
   for(let n=1;n<=pageCount;n++){
    const page=await reader.getPage(n);
    const content=await page.getTextContent();
    const text=content.items.map(item=>item.str||"").join(" ").replace(/\s+/g," ").trim();
    pages.push(text);
    assert.ok(text.length>45,label+": página "+n+" vazia");
    if(n>1){
     assert.ok(text.includes("Página "+n+" de "+pageCount),label+": rodapé inconsistente na página "+n);
     const body=content.items.filter(item=>item.transform&&item.transform[5]>80&&item.transform[5]<770).map(item=>item.str||"").join(" ").trim();
     assert.ok(body.length>0,label+": página "+n+" sem conteúdo útil");
    }
    page.cleanup();
   }
   assert.ok(pages[0].includes(String(caseData.total).padStart(2,"0")+" CAPÍTULOS"),label+": contagem incorreta na capa");
   let tocCount=0;
   while(tocCount+1<pages.length&&/Sumário(?: - continuação)?/.test(pages[tocCount+1]))tocCount++;
   assert.ok(tocCount>=1,label+": sumário ausente");
   if(label==="multitemas-matematica-revisao-mobile")assert.equal(tocCount,1,"A seleção real de 15 capítulos em três blocos deve caber em uma página de sumário");
   const toc=pages.slice(1,tocCount+1).join(" ");
   assert.ok(toc.includes("Sumário"),label+": sumário ausente");
   const body=pages.slice(tocCount+1).join(" ");
   for(const heading of caseData.headings){
    const needle=normalizedPdfText(heading);
    const bodyPage=pages.findIndex((text,i)=>i>tocCount&&text.includes(needle));
    assert.ok(bodyPage>=0,label+": capítulo ausente no corpo: "+needle);
    assert.ok(toc.includes(needle+" "+(bodyPage+1)),label+": título ou página incorreta no sumário: "+needle);
   }
   const themeMarkers=caseData.document.sections.filter(sec=>sec.kind==="chapter"&&sec.paragraphs.length===1&&sec.paragraphs[0]==="Bloco de estudo: "+sec.heading);
   if(themeMarkers.length>1){
    assert.ok(pages[0].includes(themeMarkers.length+" TEMAS"),label+": quantidade de temas ausente na capa");
    assert.ok(body.includes("Mapa da coletânea"),label+": mapa da coletânea ausente");
    let previousDivider=tocCount;
    themeMarkers.forEach((marker,i)=>{
     const block=String(i+1).padStart(2,"0");
     const theme=normalizedPdfText(marker.heading);
     const themeLabel=normalizedPdfText("BLOCO "+block+" - "+marker.heading);
     assert.ok(toc.includes(themeLabel),label+": bloco ausente no sumário: "+theme);
     const divider=pages.findIndex((text,j)=>j>previousDivider&&text.includes("BLOCO DE ESTUDO "+block+" /")&&text.includes(theme));
     assert.ok(divider>previousDivider,label+": divisória ausente ou fora da ordem: "+theme);
     assert.ok(toc.includes(themeLabel+" "+(divider+1)),label+": página da divisória divergente: "+theme);
     const firstChapter=caseData.document.sections.slice(caseData.document.sections.indexOf(marker)+1).find(sec=>sec.kind==="chapter"&&/^\d{2,}\s{2}/.test(sec.heading));
     const chapterText=normalizedPdfText(firstChapter.heading);
     const chapterPage=pages.findIndex((text,j)=>j>divider&&text.includes(chapterText));
     assert.ok(chapterPage>divider,label+": capítulo não inicia após a divisória: "+theme);
     assert.ok(pages[chapterPage].includes(themeLabel),label+": identificação do tema ausente no cabeçalho: "+theme);
     previousDivider=divider;
    });
   }
   assert.ok(!body.includes("Índice geral"),label+": índice redundante no corpo");
   if(caseData.format==="com-atividades"){
    const questions=body.indexOf("Atividades de fixação");
    const answers=body.indexOf("Gabarito comentado");
    assert.ok(questions>=0&&answers>questions,label+": ordem das atividades e do gabarito");
   }else assert.ok(!body.includes("Gabarito comentado"),label+": teoria recebeu gabarito indevido");
  }finally{await reader.destroy();}
  fs.writeFileSync(path.join(__dirname,"../test-artifacts/"+label+".pdf"),bytes);
  const item={label,subject:caseData.subject,chapters:caseData.total,pages:pageCount,bytes:bytes.length,format:caseData.format};
  pdfReports.push(item);console.log("PDF MULTITEMAS OK "+JSON.stringify(item));
 }
 let functionalCases=0;
 for(const {subject,topics} of selection){
  const ranked=topics.slice().sort((a,b)=>sourceLessons(subject,b).length-sourceLessons(subject,a).length);
  for(const format of ["teoria","com-atividades"]){
   const combined=mergeCase(subject,ranked.slice(0,4),20,format);
   functionalCases++;
   console.log("MULTITEMAS OK "+JSON.stringify({subject,format,topics:4,chapters:combined.total}));
  }
  // One real PDF per subject, with activities, two topics, and five chapters per topic.
  const sample=mergeCase(subject,ranked.slice(0,2),5,"com-atividades");
  await exportAndAudit(sample,"multitemas-"+normTitle(subject).replace(/[^a-z0-9]+/g,"-"));
 }
 const mathSelection=selection.find(s=>s.subject==="Matemática");
 const largestMath=mathSelection.topics.slice().sort((a,b)=>sourceLessons("Matemática",b).length-sourceLessons("Matemática",a).length).slice(0,7);
 const stress=mergeCase("Matemática",largestMath,20,"com-atividades");
 assert.ok(stress.total>=100,"Teste de escala precisa atravessar 100 capítulos");
 await exportAndAudit(stress,"multitemas-estresse-100");
 functionalCases++;
 // Reproduce the mobile screenshots exactly: three topics, five chapters each, theory only.
 const mobileReview=mergeCase("Matemática",["Porcentagem","Conjuntos numéricos","Potenciação e radiciação"],5,"teoria");
 assert.equal(mobileReview.total,15);
 await exportAndAudit(mobileReview,"multitemas-matematica-revisao-mobile");
 functionalCases++;
 assert.equal(functionalCases,22);
 assert.equal(pdfReports.length,12);
 fs.writeFileSync(path.join(__dirname,"../test-artifacts/booklet-functional-audit.json"),JSON.stringify({functionalCases,pdfs:pdfReports},null,2));
 console.log("HOMOLOGACAO FUNCIONAL: "+functionalCases+" combinacoes, "+pdfReports.length+" PDFs reais, sem API paga");

 // Reproduce the reported four-topic selection, 5 chapters per topic, in both formats.
 // Synthetic paragraphs verify only structure, ordering and preservation, not factual content or real AI.
 for(const format of ["teoria","com-atividades"]){
  const topics=["Porcentagem","Geometria","Funções","Operações"];
  let initiallyReviewed=0, pending=0;
  const expected=[];
  const parts=topics.map((topic,t)=>{
   const lessons=getMathLessons(topic).map(l=>({...l,explain:l.body})).slice(0,5);
   assert.equal(lessons.length,5,topic+": seleção não possui cinco capítulos");
   expected.push(...lessons);
   const original=createOfflineBooklet({subject:"Matemática",topic,limit:5,lessons,format,sourceSubject:"Matemática",sourceTopic:topic});
   initiallyReviewed+=original.reviewed;
   pending+=5-original.reviewed;
   if(original.document)return {name:topic,result:original};
   assert.ok(original.completion,topic+": faltou rascunho para complementação");
   const pages=original.missing.map((heading,h)=>({heading,paragraphs:Array.from({length:4},(_,p)=>Array.from({length:72},(_,w)=>"fixture_"+t+"_"+h+"_"+p+"_"+w).join(" "))}));
   const completed=completeOfflineBooklet(original,pages);
   assert.ok(completed.document,topic+": "+completed.reason);
   assert.equal(completed.reviewed,5);
   assert.deepEqual(completed.document.sections.filter(s=>s.kind==="question"||s.kind==="answer"),original.completion.document.sections.filter(s=>s.kind==="question"||s.kind==="answer"));
   return {name:topic,result:completed};
  });
  assert.equal(initiallyReviewed,20,"Seleção original deve funcionar integralmente sem IA");
  assert.equal(pending,0,"Nenhum capítulo do teste original pode depender de complementação");
  const merged=combineOfflineBooklets("Matemática",parts);
  assert.ok(merged.document,merged.reason);
  assert.equal(merged.reviewed,20);
  assert.equal(merged.requested,20);
  const sections=merged.document.sections;
  assert.deepEqual(sections.filter(s=>s.kind==="chapter"&&/^\d{2,}\s{2}/.test(s.heading)).map(s=>s.heading),expected.map((l,i)=>String(i+1).padStart(2,"0")+"  "+l.title));
  const indexes=sections.filter(s=>s.kind==="summary");
  assert.equal(indexes.length,1);assert.equal(indexes[0].paragraphs.length,20);
  const questions=sections.filter(s=>s.kind==="question"),answers=sections.filter(s=>s.kind==="answer");
  assert.equal(questions.length,format==="com-atividades"?20:0);assert.equal(answers.length,questions.length);
  if(questions.length){
   assert.ok(sections.indexOf(questions.at(-1))<sections.indexOf(answers[0]));
   questions.forEach((q,i)=>{
    assert.equal(q.paragraphs[0],expected[i].question);
    assert.ok(answers[i].paragraphs.includes("Resposta: "+String.fromCharCode(65+expected[i].correct)+") "+expected[i].options[expected[i].correct]));
   });
  }
  console.log("Matemática quatro assuntos: "+format+"; "+initiallyReviewed+" disponíveis, "+pending+" pendentes, 20/20 SEM IA");
 }

 // Deterministic fixture: supplement one short chapter without replacing its title or exercise.
 // These synthetic paragraphs test structure only, never factual accuracy or a live AI provider.
 const original=createOfflineBooklet({subject:"Teste editorial",topic:"Complementação",limit:1,format:"com-atividades",lessons:[{
  title:"Capítulo de teste",body:"Uma explicação curta para verificar o fluxo.",example:"Um exemplo inicial.",question:"Qual alternativa está marcada no teste?",options:["Primeira","Segunda","Terceira"],correct:1,feedback:"A segunda alternativa foi escolhida para verificar a preservação do gabarito."
 }]});
 assert.equal(original.document,null);
 assert.ok(original.completion);
 const fixture=Array.from({length:4},(_,i)=>Array.from({length:70},(_,j)=>"teste"+i+"palavra"+j).join(" "));
 const correct=[{heading:"Capítulo de teste",paragraphs:fixture}];
 assert.equal(completeOfflineBooklet(original,[]).document,null);
 assert.equal(completeOfflineBooklet(original,[{heading:"Título errado",paragraphs:fixture}]).document,null);
 assert.equal(completeOfflineBooklet(original,[{heading:"Capítulo de teste",paragraphs:["curto"]}]).document,null);
 const completed=completeOfflineBooklet(original,correct);
 assert.ok(completed.document,completed.reason);
 assert.equal(completed.reviewed,1);
 assert.equal(completed.document.sections.filter(s=>s.kind==="question").length,1);
 assert.deepEqual(completed.document.sections.filter(s=>s.kind==="question"||s.kind==="answer"),original.completion.document.sections.filter(s=>s.kind==="question"||s.kind==="answer"));
 assert.ok(completed.document.sections.some(s=>s.kind==="example"&&s.heading.includes("assistido por IA")));
 const merged=combineOfflineBooklets("Teste editorial",[{name:"A",result:completed},{name:"B",result:completed}]);
 assert.ok(merged.document,merged.reason);
 assert.equal(merged.document.sections.filter(s=>s.kind==="summary").length,1);
 assert.equal(merged.document.sections.filter(s=>s.kind==="question").length,2);
 assert.equal(merged.document.sections.filter(s=>s.kind==="answer").length,2);
 assert.ok(merged.document.sections.findIndex(s=>s.kind==="answer")>merged.document.sections.map(s=>s.kind).lastIndexOf("question"));
 await validateSupplementRoute();
 await validatePdf();
 await validateMechanicsPdf();
 console.log("TODOS OS TESTES DE APOSTILAS OFFLINE PASSARAM");
}
main().catch(e=>{console.error(e);process.exitCode=1});

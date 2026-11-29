const assert=require("node:assert/strict");
const fs=require("node:fs");
const ts=require("typescript");
const Module=require("node:module");
const filename=require("node:path").resolve(__dirname,"../app/exercise-bank.ts");
const mod=new Module(filename,module);
mod._compile(ts.transpileModule(fs.readFileSync(filename,"utf8"),{compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2022}}).outputText,filename);
const {buildExercises,isValidExercise}=mod.exports;
const topics=[["Matemática","Porcentagem"],["Matemática","Estatística"],["Matemática","Sistemas lineares"],["Matemática","Geometria espacial"],["Física","Mecânica"],["Física","Energia"],["Física","Eletricidade"],["Física","Óptica"],["Química","Átomos"],["Biologia","Genética"],["Geografia","Cartografia"],["Português","Gramática"],["História","História do Brasil"],["Inglês","Gramática"],["Anatomia","Sistema nervoso"]];
let cases=0;
for(const [subject,topic] of topics)for(const count of [10,25,50,100])for(const seed of [0,37,74]){
 const result=buildExercises([],count,seed,undefined,subject,topic);
 assert(result.length>0,subject+" "+topic);
 assert(result.length<=count);
 assert.equal(new Set(result.map(q=>q.question.normalize("NFD").replace(/[\u0300-\u036f]/g,"").trim().toLowerCase())).size,result.length);
 for(const q of result){assert(isValidExercise(q));assert(Number.isInteger(q.correct));assert(q.options[q.correct]);}
 assert.deepEqual(result,buildExercises([],count,seed,undefined,subject,topic));
 cases++;
}
assert.deepEqual(buildExercises([],100,0,undefined,"Inexistente","Inexistente"),[]);
for(const q of buildExercises([],100,0,undefined,"Matemática","Porcentagem")){
 const m=q.question.match(/Calcule (\d+)% de (\d+)/);
 if(m)assert.equal(Number(q.options[q.correct]),Number(m[1])*Number(m[2])/100);
}
console.log("Exercise bank: "+cases+" scenarios passed");

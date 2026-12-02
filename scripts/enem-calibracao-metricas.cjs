const assert=require('node:assert/strict');
const {validate,bands}=require('./enem-calibracao-import.cjs');
function stats(errors){
 const n=errors.length;if(!n)return {n:0,mae:null,bias:null,rmse:null,within40:null,within80:null};
 const mean=a=>a.reduce((s,v)=>s+v,0)/n;
 return {n,mae:mean(errors.map(Math.abs)),bias:mean(errors),rmse:Math.sqrt(mean(errors.map(x=>x*x))),within40:mean(errors.map(x=>+(Math.abs(x)<=40))),within80:mean(errors.map(x=>+(Math.abs(x)<=80)))};
}
function evaluate(corpus,predictions,partition='holdout'){
 assert(['development','holdout'].includes(partition),'Invalid evaluation partition');
 const v=validate(corpus);assert.equal(v.rejected.length,0,'Invalid corpus');
 const samples=v.accepted.filter(r=>r.partition===partition);
 const ids=new Set(samples.map(r=>r.id)),map=new Map();
 for(const p of predictions){
 assert(ids.has(p.id)&&!map.has(p.id),'Unknown or duplicate prediction');
 assert(Number.isInteger(p.total)&&p.total>=0&&p.total<=1000,'Invalid prediction');
 assert(Array.isArray(p.competencies)&&p.competencies.length===5&&p.competencies.every(n=>Number.isInteger(n)&&n>=0&&n<=200&&n%20===0),'Invalid predicted competencies');
 assert.equal(p.competencies.reduce((a,b)=>a+b,0),p.total,'Prediction sum mismatch');
 map.set(p.id,p);
 }
 const report={};
 for(const type of ['official-enem','external-human','synthetic']){
 const all=samples.filter(r=>r.gradeType===type),rows=all.filter(r=>map.has(r.id)),errors=rs=>rs.map(r=>map.get(r.id).total-r.total);
 report[type]={expected:all.length,missing:all.length-rows.length,overall:stats(errors(rows)),bands:Object.fromEntries(bands.map(b=>[b,stats(errors(rows.filter(r=>r.band===b)))])),competencies:Array.from({length:5},(_,i)=>stats(rows.filter(r=>r.competencies).map(r=>map.get(r.id).competencies[i]-r.competencies[i]))),falseZeros:rows.filter(r=>r.total>0&&map.get(r.id).total===0).length,missedZeros:rows.filter(r=>r.total===0&&map.get(r.id).total>0).length};
 }
 return report;
}
if(require.main===module){
 if(process.argv[2]==='--self-test'){
 const s=stats([-40,0,80]);assert.equal(s.mae,40);assert.equal(s.within80,1);assert.equal(stats([]).mae,null);console.log('Metrics self-test passed');
 }else{
 const fs=require('node:fs');const [corpus,predictions]=process.argv.slice(2);assert(corpus&&predictions,'Provide corpus and predictions JSON');const result=evaluate(JSON.parse(fs.readFileSync(corpus)),JSON.parse(fs.readFileSync(predictions)));console.log(JSON.stringify(result,null,2));if(Object.values(result).some(r=>r.missing))process.exitCode=1;
 }
}
module.exports={evaluate,stats};

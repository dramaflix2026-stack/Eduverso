const assert=require('node:assert/strict');
function check(a){assert(Array.isArray(a)&&a.length===5&&a.every(n=>[0,40,80,120,160,200].includes(n)),'Invalid evaluator scores');return a}
const total=a=>a.reduce((s,n)=>s+n,0);
// Only the actual examination material may cross the evaluator boundary.
// Explicitly reject structured motivators rather than serializing hidden metadata.
function evaluatorInput(sample){
 assert(sample&&typeof sample.theme==='string'&&sample.theme.trim(),'Invalid theme');
 assert(typeof sample.text==='string'&&sample.text.trim(),'Invalid essay');
 const motivators=sample.motivators??[];
 assert(Array.isArray(motivators)&&motivators.every(x=>typeof x==='string'),'Invalid motivators');
 return {theme:sample.theme,text:sample.text,motivators:[...motivators]};
}
function discrepancy(a,b){return Math.abs(total(a)-total(b))>100||a.some((n,i)=>Math.abs(n-b[i])>80)}
async function assess(sample,evaluate){
 const input=evaluatorInput(sample);
 const [a,b]=await Promise.all([evaluate(evaluatorInput(input),1),evaluate(evaluatorInput(input),2)]).then(x=>x.map(check));
 const average=(x,y)=>x.map((n,i)=>(n+y[i])/2);
 if(!discrepancy(a,b)){const competencies=average(a,b);return {competencies,total:total(competencies),evaluators:[a,b],status:'consensus'}}
 const c=check(await evaluate(evaluatorInput(input),3));
 const pairs=[[a,b],[a,c],[b,c]].filter(([x,y])=>!discrepancy(x,y)).sort(([x,y],[u,v])=>Math.abs(total(x)-total(y))-Math.abs(total(u)-total(v)));
 if(!pairs.length)return {status:'human-review',evaluators:[a,b,c],total:null,competencies:null};
 const competencies=average(...pairs[0]);return {competencies,total:total(competencies),evaluators:[a,b,c],status:'third-evaluator'};
}
async function selfTest(){
 const a=[200,200,160,160,200],b=[200,200,160,200,200];
 let calls=0;const r=await assess({theme:'Fixture',text:'Synthetic'},async(_,i)=>{calls++;return i===1?a:b});assert.equal(r.total,940);assert.equal(calls,2);
 const s=await assess({theme:'Fixture',text:'Synthetic'},async(_,i)=>i===2?[0,0,0,0,0]:a);assert.equal(s.total,920);assert.equal(s.status,'third-evaluator');
 const t=await assess({theme:'Fixture',text:'Synthetic'},async(_,i)=>Array(5).fill([0,80,200][i-1]));assert.equal(t.status,'human-review');
 console.log('Consensus self-test passed');
}
if(require.main===module)selfTest().catch(e=>{console.error(e);process.exitCode=1});
async function assessWithFindings(sample,evaluate){
 const {applyConstraints}=require('./enem-calibracao-restricoes.cjs');
 const input=evaluatorInput(sample);
 const read=async i=>{
  const raw=await evaluate(evaluatorInput(input),i);
  const scores=check(raw.competencies);
  const constrained=applyConstraints(scores,raw.findings);
  return {raw:scores,findings:raw.findings,...constrained};
 };
 const results=await Promise.all([read(1),read(2)]);
 const compatible=(a,b)=>a.status==='scored'&&b.status==='scored'&&['theme','genre','intervention'].every(k=>a.findings[k]===b.findings[k])&&!discrepancy(a.competencies,b.competencies);
 if(!compatible(...results))results.push(await read(3));
 const pairs=[];for(let i=0;i<results.length;i++)for(let j=i+1;j<results.length;j++)if(compatible(results[i],results[j]))pairs.push([results[i],results[j]]);
 if(!pairs.length)return {status:'human-review',total:null,competencies:null,evaluators:results};
 pairs.sort(([a,b],[c,d])=>Math.abs(a.total-b.total)-Math.abs(c.total-d.total));
 const [a,b]=pairs[0],competencies=a.competencies.map((n,i)=>(n+b.competencies[i])/2);
 return {status:results.length===2?'consensus':'third-evaluator',competencies,total:total(competencies),evaluators:results,findings:a.findings};
}
module.exports={assess,discrepancy,assessWithFindings,evaluatorInput};

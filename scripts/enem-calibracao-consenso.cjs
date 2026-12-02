const assert=require('node:assert/strict');
function check(a){assert(Array.isArray(a)&&a.length===5&&a.every(n=>[0,40,80,120,160,200].includes(n)),'Invalid evaluator scores');return a}
const total=a=>a.reduce((s,n)=>s+n,0);
function discrepancy(a,b){return Math.abs(total(a)-total(b))>100||a.some((n,i)=>Math.abs(n-b[i])>80)}
async function assess(sample,evaluate){
 const input={theme:sample.theme,text:sample.text,motivators:sample.motivators||[]};
 assert(typeof input.theme==='string'&&typeof input.text==='string');
 const [a,b]=await Promise.all([evaluate(input,1),evaluate(input,2)]).then(x=>x.map(check));
 const average=(x,y)=>x.map((n,i)=>(n+y[i])/2);
 if(!discrepancy(a,b)){const competencies=average(a,b);return {competencies,total:total(competencies),evaluators:[a,b],status:'consensus'}}
 const c=check(await evaluate(input,3));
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
module.exports={assess,discrepancy};

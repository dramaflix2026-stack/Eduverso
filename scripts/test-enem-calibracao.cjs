const assert=require('node:assert/strict');
const {validate,bands}=require('./enem-calibracao-import.cjs');
const {run}=require('./enem-calibracao-experimental.cjs');
const {assess,discrepancy,assessWithFindings,evaluatorInput}=require('./enem-calibracao-consenso.cjs');
async function main(){
 const rows=bands.map((_,i)=>({id:'fixture-'+i,text:'Synthetic fixture '+i,theme:'Fixture',total:i*100,gradeType:'synthetic',source:'https://example.invalid',evidence:'fixture',rights:{commercialApproved:true,evidence:'fixture'},reviewed:true,partition:'development',group:'fixture-'+i}));
 assert.equal(validate(rows).accepted.length,11);
 assert.equal(validate([...rows,{...rows[0],id:'duplicate'}]).rejected.length,1);
 assert.equal(validate([{...rows[0],rights:{}}]).rejected.length,1);
 assert.equal(discrepancy([0,0,0,0,0],[80,0,0,0,0]),false);
 assert.equal(discrepancy([0,0,0,0,0],[120,0,0,0,0]),true);
 const result=await run(rows,async()=>[80,80,80,80,80],11);
 assert.equal(result.predictions.length,11);
 assert.equal(result.metrics.synthetic.overall.mae,3100/11);
 assert.equal(result.metrics.synthetic.overall.bias,-100);
 assert.equal(result.metrics.synthetic.missedZeros,1);
 assert.equal(result.metrics['official-enem'].overall.n,0);
 const partial=await run(rows,async()=>{throw Error('fixture failure')},1);
 assert.equal(partial.unresolved.length,1);assert.equal(partial.metrics.synthetic.missing,11);
 const r=await assess(rows[0],async(_,i)=>i===1?[0,0,0,0,0]:[200,200,200,200,200]);assert.equal(r.total,1000);
 const base={theme:'on-topic',genre:'compatible',intervention:'present'};
 const response=(findings)=>({competencies:Array(5).fill(200),findings});
 const tangent={...base,theme:'tangent'};
 const t=await assessWithFindings(rows[0],async()=>response(tangent));assert.equal(t.total,520);
 const z=await assessWithFindings(rows[0],async()=>response({...base,theme:'off-topic'}));assert.equal(z.total,0);
 const third=await assessWithFindings(rows[0],async(_,i)=>response(i===2?base:tangent));assert.equal(third.total,520);assert.equal(third.status,'third-evaluator');
 const uncertain=await assessWithFindings(rows[0],async(_,i)=>response([base,tangent,{...base,theme:'uncertain'}][i-1]));assert.equal(uncertain.status,'human-review');
 const structured=await run(rows,async()=>response(tangent),11,'development',true);assert.equal(structured.predictions.length,11);assert(structured.predictions.every(p=>p.total===520));
 // Both evaluator paths must be blind to human grades, metadata and prior evaluator inputs.
 const blind={...rows[0],total:1000,competencies:Array(5).fill(200),motivators:['Text A'],secretReference:'do-not-send'};
 const expected={theme:blind.theme,text:blind.text,motivators:['Text A']};
 assert.deepEqual(evaluatorInput(blind),expected);
 for(const structuredMode of [false,true]){
  const seen=[];
  const evaluate=async(input,i)=>{
   assert.deepEqual(input,expected);
   seen.push(i);
   input.motivators.push('mutation');
   input.text='mutation';
   const scores=Array(5).fill(i===2?0:200);
   return structuredMode?{competencies:scores,findings:base}:scores;
  };
  const result=await (structuredMode?assessWithFindings:assess)(blind,evaluate);
  assert.equal(result.total,1000);assert.deepEqual(seen,[1,2,3]);
 }
 assert.deepEqual(blind.motivators,['Text A']);
 for(const assessFn of [assess,assessWithFindings]){
  let calls=0;
  await assert.rejects(assessFn({...blind,motivators:[{text:'A',total:1000}]},async()=>{calls++}),/Invalid motivators/);
  assert.equal(calls,0);
 }
 console.log('Offline calibration integration checks passed');
}
main().catch(e=>{console.error(e);process.exitCode=1});

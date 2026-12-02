const assert=require('node:assert/strict');
const {validate,bands}=require('./enem-calibracao-import.cjs');
const {run}=require('./enem-calibracao-experimental.cjs');
const {assess,discrepancy}=require('./enem-calibracao-consenso.cjs');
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
 console.log('Offline calibration integration checks passed');
}
main().catch(e=>{console.error(e);process.exitCode=1});

const fs=require('node:fs');
const assert=require('node:assert/strict');
const {createHash}=require('node:crypto');
const {validate,bands}=require('./enem-calibracao-import.cjs');
const {corpusFingerprint}=require('./enem-calibracao-laboratorio.cjs');
const rank=(seed,id)=>createHash('sha256').update(JSON.stringify([seed,id])).digest('hex');
function preparePilot(corpus,{gradeType,seed,limit=20}={}){
 assert(['official-enem','external-human'].includes(gradeType),'Choose one real grade origin');
 assert(typeof seed==='string'&&seed.trim(),'Fixed seed required');
 assert(Number.isInteger(limit)&&limit>=1&&limit<=20,'Pilot limit 1–20');
 const v=validate(corpus);assert.equal(v.rejected.length,0,'Invalid corpus');
 const eligible=v.accepted.filter(r=>r.partition==='development'&&r.gradeType===gradeType);
 assert(eligible.length>=limit,'Insufficient development records');
 assert(eligible.every(r=>r.rights?.aiProcessorApproved===true),'AI processing permission missing');
 const queues=bands.map(b=>eligible.filter(r=>r.band===b).sort((a,b)=>rank(seed,a.id).localeCompare(rank(seed,b.id))||a.id.localeCompare(b.id)));
 const chosen=[];
 while(chosen.length<limit){
  for(const q of queues){if(q.length&&chosen.length<limit)chosen.push(q.shift());}
 }
 const selected=chosen.map(({hash,band,...r})=>r);
 const coverage=bands.map(b=>({band:b,available:eligible.filter(r=>r.band===b).length,selected:chosen.filter(r=>r.band===b).length}));
 return {selected,report:{version:1,status:'pilot-only',gradeType,seed,selected:selected.length,coverage,uncovered:coverage.filter(x=>x.selected===0).map(x=>x.band),maxRequests:selected.length*3,corpusFingerprint:corpusFingerprint(selected,'development'),automaticRelease:false}};
}
function selfTest(){
 const rows=Array.from({length:11},(_,i)=>Array.from({length:3},(_,j)=>({id:i+'-'+j,text:'Synthetic fixture '+i+' '+j,theme:'Fixture '+i+' '+j,total:i*100,gradeType:'external-human',source:'https://example.invalid',evidence:'test-only',rights:{commercialApproved:true,aiProcessorApproved:true,evidence:'fixture'},reviewed:true,partition:'development',group:i+'-'+j}))).flat();
 const opt={gradeType:'external-human',seed:'fixture',limit:20};
 const p=preparePilot(rows,opt);
 assert.equal(p.selected.length,20);assert.equal(p.report.maxRequests,60);
 assert.equal(p.report.uncovered.length,0);assert.equal(p.report.automaticRelease,false);
 assert.deepEqual(p,preparePilot([...rows].reverse(),opt));
 assert(!JSON.stringify(p.report).includes('Synthetic fixture'));
 assert.throws(()=>preparePilot(rows.slice(0,5),opt),/Insufficient/);
 assert.throws(()=>preparePilot([{...rows[0],rights:{...rows[0].rights,aiProcessorApproved:false}},...rows.slice(1)],opt),/permission missing/);
 assert.throws(()=>preparePilot(rows,{...opt,gradeType:'synthetic'}),/real grade origin/);
 const holdout={...rows[0],id:'holdout-only',text:'Held out fixture',group:'holdout-only',partition:'holdout'};
 assert(!preparePilot([...rows,holdout],opt).selected.some(r=>r.id===holdout.id));
 console.log('Pilot planning checks passed');
}
if(require.main===module){
 try{
  if(process.argv[2]==='--self-test')selfTest();
  else{
   const [input,output,report,gradeType,seed,limit='20']=process.argv.slice(2);
   assert(input&&output&&report&&output!==report,'Usage: node scripts/enem-calibracao-piloto.cjs private-corpus.json private-pilot.json private-report.json gradeType seed [limit]');
   assert(!fs.existsSync(output)&&!fs.existsSync(report),'Refusing to overwrite pilot plan');
   const result=preparePilot(JSON.parse(fs.readFileSync(input,'utf8')),{gradeType,seed,limit:Number(limit)});
   fs.writeFileSync(output,JSON.stringify(result.selected,null,2),{flag:'wx',mode:0o600});
   fs.writeFileSync(report,JSON.stringify(result.report,null,2),{flag:'wx',mode:0o600});
   console.log(JSON.stringify({selected:result.report.selected,maxRequests:result.report.maxRequests,uncovered:result.report.uncovered}));
  }
 }catch(e){console.error(e.message);process.exitCode=1;}
}
module.exports={preparePilot};

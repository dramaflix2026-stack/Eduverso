const fs=require('node:fs');
const crypto=require('node:crypto');
const assert=require('node:assert/strict');
const {validate,bands}=require('./enem-calibracao-import.cjs');
const {evaluatorInput}=require('./enem-calibracao-consenso.cjs');
const digest=s=>crypto.createHash('sha256').update(s).digest('hex');
const nonempty=s=>typeof s==='string'&&s.trim().length>0;
const types=['official-enem','external-human'];
function prepare(records,registry){
 assert(Array.isArray(records),'Invalid records');
 assert(registry?.version===2&&Array.isArray(registry.sources),'Invalid registry');
 const ids=registry.sources.map(s=>s.id);assert(ids.every(nonempty)&&new Set(ids).size===ids.length,'Invalid source IDs');
 const sources=new Map(registry.sources.map(s=>[s.id,s]));
 const candidates=[],rejected=[],seen=new Set(),seenIds=new Set();
 for(let i=0;i<records.length;i++){
  try{
   const r=records[i],s=sources.get(r?.sourceId);
   assert(s,'Unknown source');
   assert(s.status==='approved'&&types.includes(s.gradeType),'Source not approved');
   const a=s.approval;
   assert(a?.commercialInternal===true&&a.aiProcessor===true&&a.storage===true&&nonempty(a.evidence)&&nonempty(a.reviewer)&&/^\d{4}-\d{2}-\d{2}$/.test(a.reviewedOn),'Source permissions incomplete');
   assert(r.gradeType===s.gradeType,'Grade origin mismatch');
   assert(nonempty(r.sampleKey)&&nonempty(r.gradeEvidence)&&nonempty(r.group),'Missing sample provenance');
   assert(r.review?.anonymized===true&&r.review.gradeVerified===true&&r.review.textRightsVerified===true&&r.review.duplicateReviewed===true&&nonempty(r.review.evidence),'Sample review incomplete');
   assert(r.partition==null,'Input already partitioned');
   const input=evaluatorInput(r);
   const id=digest(JSON.stringify([s.id,r.sampleKey]));
   const candidate={id,...input,total:r.total,gradeType:s.gradeType,source:s.url,evidence:r.gradeEvidence,rights:{commercialApproved:true,aiProcessorApproved:true,evidence:a.evidence+'; '+r.review.evidence},reviewed:true,group:r.group,sourceId:s.id};
   if(r.competencies!=null)candidate.competencies=r.competencies;
   const checked=validate([{...candidate,partition:'reference'}]);assert.equal(checked.rejected.length,0,'Invalid score or sample structure');
   const hash=checked.accepted[0].hash;
   assert(!seenIds.has(id),'Duplicate source sample ID');assert(!seen.has(hash),'Duplicate essay text');
   seen.add(hash);seenIds.add(id);candidates.push(candidate);
  }catch(e){rejected.push({index:i,reason:e instanceof assert.AssertionError?e.message:'Invalid record'});}
 }
 const byType=Object.fromEntries(types.map(t=>[t,Object.fromEntries(bands.map(b=>[b,0]))]));
 for(const r of candidates)byType[r.gradeType][bands[Math.floor(r.total/100)]]++;
 const counts=Object.fromEntries(types.map(t=>[t,candidates.filter(r=>r.gradeType===t).length]));
 return {candidates,report:{version:1,received:records.length,accepted:candidates.length,rejected,counts,byType,sourceStatus:registry.sources.map(s=>({id:s.id,status:s.status}))}};
}
if(require.main===module){
 try{
  const [input,registry,output,report]=process.argv.slice(2);
  assert(input&&registry&&output&&report&&output!==report,'Usage: node scripts/enem-calibracao-acervo.cjs input.json private-registry.json private-candidates.json private-report.json');
  assert(!fs.existsSync(output)&&!fs.existsSync(report),'Output already exists');
  const result=prepare(JSON.parse(fs.readFileSync(input,'utf8')),JSON.parse(fs.readFileSync(registry,'utf8')));
  fs.writeFileSync(report,JSON.stringify(result.report,null,2),{flag:'wx',mode:0o600});
  if(result.report.rejected.length){console.error('Batch blocked: review rejected records');process.exitCode=1;}
  else fs.writeFileSync(output,JSON.stringify(result.candidates,null,2),{flag:'wx',mode:0o600});
 }catch(e){console.error(e instanceof assert.AssertionError?e.message:'Preparation failed');process.exitCode=1;}
}
module.exports={prepare};

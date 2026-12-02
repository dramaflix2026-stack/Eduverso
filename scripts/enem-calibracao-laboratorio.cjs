const fs=require('node:fs');
const assert=require('node:assert/strict');
const {createHash}=require('node:crypto');
const {evaluate,stats}=require('./enem-calibracao-metricas.cjs');
const {validate,bands}=require('./enem-calibracao-import.cjs');
const digest=x=>createHash('sha256').update(JSON.stringify(x)).digest('hex');
const limits=Object.freeze({minPerBand:10,minCompetency:110,mae:40,within80:.9,maxAbsBias:20,minZero:5,maxFalseZeros:0,maxMissedZeros:0,maxRepeatRange:80});
function corpusFingerprint(corpus,partition){
 assert(['development','holdout'].includes(partition),'Invalid partition');
 const v=validate(corpus);assert.equal(v.rejected.length,0,'Invalid corpus');
 return digest(v.accepted.filter(r=>r.partition===partition).sort((a,b)=>a.id<b.id?-1:a.id>b.id?1:0).map(r=>[r.id,r.gradeType,r.theme,r.text,r.motivators??[],r.total,r.competencies??null,r.group]));
}
function inspect(corpus,run){
 assert(run&&typeof run.model==='string'&&run.model.trim()&&typeof run.version==='string'&&run.version.trim()&&run.rubricVersion!=null,'Missing run metadata');
 assert.equal(run.corpusFingerprint,corpusFingerprint(corpus,run.partition),'Corpus mismatch');
 const metrics=evaluate(corpus,run.predictions,run.partition);
 const m=metrics['official-enem'],byId=new Map(run.predictions.map(p=>[p.id,p]));
 const official=corpus.filter(r=>r.partition===run.partition&&r.gradeType==='official-enem');
 const zeroCount=official.filter(r=>r.total===0&&byId.has(r.id)).length;
 const checks=[
 ['holdout',run.partition==='holdout'],
 ['official-only',corpus.filter(r=>r.partition===run.partition).every(r=>r.gradeType==='official-enem')],
 ['coverage',m.expected>0&&m.missing===0&&bands.every(b=>m.bands[b].n>=limits.minPerBand)],
 ['competencies',m.competencies.every(c=>c.n>=limits.minCompetency)],
 ['mae',m.overall.n>0&&m.overall.mae<=limits.mae],
 ['within80',m.overall.n>0&&m.overall.within80>=limits.within80],
 ['bias',m.overall.n>0&&Math.abs(m.overall.bias)<=limits.maxAbsBias],
 ['zero-safety',zeroCount>=limits.minZero&&m.falseZeros<=limits.maxFalseZeros&&m.missedZeros<=limits.maxMissedZeros]
 ].map(([name,passed])=>({name,passed}));
 return {metrics,zeroCount,checks,eligibleForReview:checks.every(c=>c.passed),diagnostics:m.competencies.map((c,i)=>({competency:i+1,...c,direction:c.n===0?'insufficient':c.bias>0?'overestimate':c.bias<0?'underestimate':'neutral'}))};
}
function compare(corpus,baseline,candidate){
 assert.equal(baseline.partition,'development','Compare versions on development only');assert.equal(candidate.partition,'development','Compare versions on development only');
 assert.equal(baseline.model,candidate.model,'Compare with the same model');
 const a=inspect(corpus,baseline),b=inspect(corpus,candidate);
 const am=new Map(baseline.predictions.map(p=>[p.id,p])),bm=new Map(candidate.predictions.map(p=>[p.id,p]));
 const ids=[...am.keys()].filter(id=>bm.has(id));
 assert.equal(ids.length,am.size,'Prediction sets differ');assert.equal(ids.length,bm.size,'Prediction sets differ');
 assert(ids.length>0,'No paired predictions');
 const byType={};for(const type of ['official-enem','external-human','synthetic']){
  const rows=corpus.filter(r=>r.partition==='development'&&r.gradeType===type&&am.has(r.id));
  const changes=rows.map(r=>Math.abs(bm.get(r.id).total-r.total)-Math.abs(am.get(r.id).total-r.total));
  byType[type]={n:rows.length,meanAbsoluteErrorChange:changes.length?changes.reduce((s,x)=>s+x,0)/changes.length:null,improved:changes.filter(x=>x<0).length,worsened:changes.filter(x=>x>0).length,tied:changes.filter(x=>x===0).length,missing:a.metrics[type].missing,baseline:a.metrics[type],candidate:b.metrics[type],competencyChanges:Array.from({length:5},(_,i)=>{const paired=rows.filter(r=>r.competencies);const delta=paired.map(r=>Math.abs(bm.get(r.id).competencies[i]-r.competencies[i])-Math.abs(am.get(r.id).competencies[i]-r.competencies[i]));return {competency:i+1,n:delta.length,meanAbsoluteErrorChange:delta.length?delta.reduce((s,x)=>s+x,0)/delta.length:null};})};
 }
 const expected=Object.values(a.metrics).reduce((s,m)=>s+m.expected,0);
 return {coverage:{expected,paired:ids.length,missing:expected-ids.length,complete:ids.length===expected},status:ids.length===expected?'complete-development-comparison':'incomplete-development-comparison',automaticRelease:false,baseline:{model:baseline.model,version:baseline.version,rubricVersion:baseline.rubricVersion},candidate:{model:candidate.model,version:candidate.version,rubricVersion:candidate.rubricVersion},byType};
}
function finalReview(corpus,runs){
 assert(Array.isArray(runs)&&runs.length===3,'Three independent runs required');
 const first=runs[0];assert.equal(first.partition,'holdout','Final review requires holdout');
 assert(runs.every(r=>r.partition===first.partition&&r.model===first.model&&r.version===first.version&&r.rubricVersion===first.rubricVersion&&r.corpusFingerprint===first.corpusFingerprint),'Inconsistent run configuration');
 assert(runs.every(r=>typeof r.runId==='string'&&r.runId.trim())&&new Set(runs.map(r=>r.runId)).size===3,'Distinct run IDs required');
 const results=runs.map(r=>inspect(corpus,r));
 const maps=runs.map(r=>new Map(r.predictions.map(p=>[p.id,p.total])));
 const official=corpus.filter(r=>r.partition==='holdout'&&r.gradeType==='official-enem');
 const ranges=official.filter(r=>maps.every(m=>m.has(r.id))).map(r=>{const scores=maps.map(m=>m.get(r.id));return Math.max(...scores)-Math.min(...scores);});
 const repeat={n:ranges.length,expected:official.length,maxRange:ranges.length?Math.max(...ranges):null,meanRange:ranges.length?ranges.reduce((s,x)=>s+x,0)/ranges.length:null};
 const stable=repeat.n>0&&repeat.n===repeat.expected&&repeat.maxRange<=limits.maxRepeatRange;
 return {limits,results,repeat,stable,status:stable&&results.every(r=>r.eligibleForReview)?'eligible-for-human-review':'blocked',automaticRelease:false};
}
if(require.main===module){
 try{
  const [mode,input,...args]=process.argv.slice(2);
  const read=p=>JSON.parse(fs.readFileSync(p,'utf8'));
  assert(input&&['inspect','compare','final'].includes(mode),'Usage: inspect corpus run | compare corpus baseline candidate | final corpus run1 run2 run3');
  const corpus=read(input);
  assert.equal(args.length,{inspect:1,compare:2,final:3}[mode],'Invalid arguments');
  const runs=args.map(read);
  const result=mode==='inspect'?inspect(corpus,runs[0]):mode==='compare'?compare(corpus,...runs):finalReview(corpus,runs);
  console.log(JSON.stringify(result,null,2));
  if(mode==='final'&&result.status==='blocked')process.exitCode=1;
 }catch(e){console.error(e.message);process.exitCode=1;}
}
module.exports={corpusFingerprint,inspect,compare,finalReview,limits};

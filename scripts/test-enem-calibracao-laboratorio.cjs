const assert=require('node:assert/strict');
const {corpusFingerprint,inspect,compare,finalReview}=require('./enem-calibracao-laboratorio.cjs');
const scores=[0,100,200,300,400,500,600,700,800,900,1000];
function comps(total){return Array.from({length:5},(_,i)=>Math.max(0,Math.min(200,total-i*200)));}
const rows=scores.flatMap((s,i)=>Array.from({length:10},(_,j)=>({id:i+'-'+j,text:'Synthetic fixture '+i+' '+j,theme:'Fixture '+i+' '+j,total:s,competencies:comps(s),gradeType:'official-enem',source:'https://example.invalid',evidence:'test-only',rights:{commercialApproved:true,evidence:'fixture'},reviewed:true,partition:'holdout',group:i+'-'+j})));
function make(corpus,runId='a',offset=0){const partition=corpus[0].partition;return {model:'fixture',version:'fixture',rubricVersion:1,runId,partition,corpusFingerprint:corpusFingerprint(corpus,partition),predictions:corpus.map(r=>{const total=Math.max(0,Math.min(1000,r.total+offset));return {id:r.id,total,competencies:comps(total)};})};}
const a=make(rows);assert.equal(inspect(rows,a).eligibleForReview,true);
assert.equal(inspect(rows,{...a,predictions:a.predictions.slice(1)}).eligibleForReview,false);
assert.throws(()=>inspect(rows,{...a,corpusFingerprint:'wrong'}),/Corpus mismatch/);
assert.equal(finalReview(rows,[a,make(rows,'b'),make(rows,'c')]).status,'eligible-for-human-review');
assert.equal(finalReview(rows,[a,make(rows,'b'),make(rows,'c')]).automaticRelease,false);
assert.throws(()=>finalReview(rows,[a,a,a]),/Distinct run IDs/);
assert.equal(finalReview(rows,[a,make(rows,'b'),make(rows,'c',100)]).status,'blocked');
const external=rows.map(r=>({...r,gradeType:'external-human'}));assert.equal(inspect(external,make(external)).eligibleForReview,false);
const dev=rows.map(r=>({...r,partition:'development'}));const old=make(dev,'old',100),newer=make(dev,'new');
const comparison=compare(dev,old,newer);
assert(comparison.byType['official-enem'].meanAbsoluteErrorChange<0);
assert.equal(comparison.coverage.complete,true);
assert.equal(comparison.automaticRelease,false);
assert.equal(comparison.byType['official-enem'].competencyChanges.length,5);
assert.equal(comparison.byType['official-enem'].competencyChanges[0].n,110);
assert.throws(()=>compare(dev,old,{...newer,model:'different'}),/same model/);
const partial=compare(dev,{...old,predictions:old.predictions.slice(1)},{...newer,predictions:newer.predictions.slice(1)});
assert.equal(partial.status,'incomplete-development-comparison');
assert.equal(partial.coverage.missing,1);
assert.throws(()=>compare(dev,{...old,predictions:[]},{...newer,predictions:[]}),/No paired predictions/);
assert.throws(()=>compare(rows,a,a),/development only/);
assert.throws(()=>compare(dev,old,{...newer,predictions:newer.predictions.slice(1)}),/Prediction sets differ/);
assert.equal(corpusFingerprint(rows,'holdout'),corpusFingerprint([...rows].reverse(),'holdout'));
console.log('Calibration laboratory checks passed');


const {planExecution}=require('./enem-calibracao-experimental.cjs');
assert.deepEqual(planExecution(110,20,'development',{}),{count:20,maxRequests:60});
assert.throws(()=>planExecution(110,110,'holdout',{}),/Final holdout requires/);
assert.throws(()=>planExecution(110,20,'holdout',{ENEM_CALIBRATION_FINAL:'true'}),/entire partition/);
assert.throws(()=>planExecution(110,110,'holdout',{ENEM_CALIBRATION_FINAL:'true'}),/large-run opt-in/);
const large={ENEM_CALIBRATION_FINAL:'true',ENEM_CALIBRATION_ALLOW_LARGE:'true',ENEM_CALIBRATION_MAX_REQUESTS:'330'};
assert.throws(()=>planExecution(110,110,'holdout',{...large,ENEM_CALIBRATION_MAX_REQUESTS:'329'}),/request cap/);
assert.deepEqual(planExecution(110,110,'holdout',large),{count:110,maxRequests:330});
assert.throws(()=>planExecution(110,551,'development',large),/1–550/);
console.log('Execution planning checks passed (offline)');

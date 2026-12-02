const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const {input,parse,checkSnapshot,runBaseline,promptFor}=require('./enem-calibracao-baseline.cjs');
const fixture={id:'fixture',theme:'Tema de teste',text:'Texto sintético para testar o contrato. '.repeat(10),total:800,competencies:Array(5).fill(160),gradeType:'external-human',source:'https://example.invalid',evidence:'fixture only',rights:{commercialApproved:true,aiProcessorApproved:true,evidence:'fixture only'},reviewed:true,partition:'development',group:'fixture'};
const response={competencias:[5,3,2,4,1].map(n=>({id:'C'+n,nota:40*n,justificativa:'fixture',melhoria:'fixture',trecho:''}))};
async function main(){
 const src=fs.readFileSync(path.join(__dirname,'../app/api/redacao/corrigir/route.ts'),'utf8');
 assert.match(checkSnapshot(src),/^[a-f0-9]{64}$/);
 assert.throws(()=>checkSnapshot(src.replace('max_completion_tokens:2200','max_completion_tokens:2201')),/changed/);
 assert.throws(()=>promptFor(undefined),/explicit baseline variant/);
 assert.throws(()=>promptFor('unknown'),/explicit baseline variant/);
 const original=promptFor('baseline-v1'),refined=promptFor('rubrica-v2-piloto');
 assert(refined.startsWith(original+'\n')&&refined.includes('Não use distribuição de notas históricas'));
 assert.throws(()=>checkSnapshot(src.replace('Não use distribuição de notas históricas','Alteração de rubrica')),/changed/);
 assert.throws(()=>checkSnapshot(src.replace('if(refined)messages[0].content','if(!refined)messages[0].content')),/changed/);
 assert.deepEqual(input(fixture),{theme:fixture.theme,draft:fixture.text});
 assert.throws(()=>input({...fixture,text:'short'}),/input limits/);
 assert.deepEqual(parse(response),{competencies:[40,80,120,160,200],total:600});
 assert.throws(()=>parse({competencias:response.competencias.map(x=>({...x,id:'C1'}))}),/Invalid production response/);
 assert.throws(()=>parse({competencias:response.competencias.map(x=>({...x,nota:180}))}),/Invalid production response/);
 let calls=0;const out=await runBaseline([fixture],async sample=>{calls++;assert.deepEqual(sample,input(fixture));return response});
 assert.equal(calls,1);assert.equal(out.predictions[0].total,600);assert.equal(out.metrics['external-human'].overall.mae,200);
 const short=await runBaseline([{...fixture,text:'Short fixture'}],async()=>{throw Error('Unexpected call')});
 assert.equal(short.unresolved[0].status,'outside-production-input-limits');assert.equal(short.predictions.length,0);
 await assert.rejects(()=>runBaseline([{...fixture,rights:{...fixture.rights,aiProcessorApproved:false}}],async()=>response),/authorized real/);
 console.log('Production baseline contract checks passed');
}
main().catch(e=>{console.error(e.message);process.exitCode=1});

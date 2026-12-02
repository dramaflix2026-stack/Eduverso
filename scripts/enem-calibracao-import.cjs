const fs=require('node:fs');
const crypto=require('node:crypto');
const assert=require('node:assert/strict');
const bands=['0–99','100–199','200–299','300–399','400–499','500–599','600–699','700–799','800–899','900–999','1000'];
function validate(rows){
 if(!Array.isArray(rows))throw Error('Expected array');
 const seen=new Set(),ids=new Set(),groups=new Map(),accepted=[],rejected=[];
 for(const r of rows){
 try{
 assert(r&&typeof r.id==='string'&&r.id.trim()&&!ids.has(r.id),'Invalid or duplicate ID');
 assert(['official-enem','external-human','synthetic'].includes(r.gradeType),'Unknown grade origin');
 assert(typeof r.text==='string'&&r.text.trim(),'Missing text');
 assert(typeof r.theme==='string'&&r.theme.trim(),'Missing theme');
 assert(Number.isInteger(r.total)&&r.total>=0&&r.total<=1000,'Invalid score');
 assert(typeof r.evidence==='string'&&r.evidence.trim(),'Missing grade evidence');
 assert(typeof r.source==='string'&&r.source.startsWith('https://'),'Missing source');
 assert(r.rights?.commercialApproved===true&&typeof r.rights.evidence==='string'&&r.rights.evidence.trim(),'Rights not verified');
 assert(r.reviewed===true,'Human review required');
 assert(['reference','development','holdout'].includes(r.partition),'Invalid partition');
 assert(typeof r.group==='string'&&r.group.trim(),'Missing duplicate group');
 if(r.competencies!=null){assert(Array.isArray(r.competencies)&&r.competencies.length===5&&r.competencies.every(n=>Number.isInteger(n)&&n>=0&&n<=200),'Invalid competencies');assert(r.competencies.reduce((a,b)=>a+b,0)===r.total,'Score mismatch');}
 const hash=crypto.createHash('sha256').update(r.text.normalize('NFKC').toLowerCase().replace(/\s+/g,' ').trim()).digest('hex');
 assert(!seen.has(hash),'Duplicate text');
 assert(!groups.has(r.group)||groups.get(r.group)===r.partition,'Group leakage');
 seen.add(hash);ids.add(r.id);groups.set(r.group,r.partition);
 accepted.push({...r,hash,band:bands[Math.floor(r.total/100)]});
 }catch(e){rejected.push({id:r?.id||null,reason:e.message});}
 }
 const coverage={};for(const type of ['official-enem','external-human','synthetic'])coverage[type]=Object.fromEntries(bands.map(b=>[b,{reference:0,development:0,holdout:0}]));
 for(const r of accepted)coverage[r.gradeType][r.band][r.partition]++;
 return {accepted,rejected,coverage};
}
if(require.main===module){
 if(process.argv[2]==='--self-test'){
 const r={id:'test',text:'Synthetic fixture only',theme:'Test',total:800,gradeType:'synthetic',source:'https://example.invalid',evidence:'fixture',rights:{commercialApproved:true,evidence:'fixture'},reviewed:true,partition:'reference',group:'test'};
 const out=validate([r,{...r,id:'duplicate'},{...r,id:'bad',text:'different',rights:{}},{...r,id:'leak',text:'other',partition:'holdout'}]);assert.equal(out.accepted.length,1);assert.equal(out.rejected.length,3);assert.equal(out.coverage.synthetic['800–899'].reference,1);console.log('Self-test passed');
 }else{
 const input=process.argv[2];if(!input)throw Error('Usage: node scripts/enem-calibracao-import.cjs input.json');
 const result=validate(JSON.parse(fs.readFileSync(input,'utf8')));
 console.log(JSON.stringify({accepted:result.accepted.length,rejected:result.rejected,coverage:result.coverage},null,2));
 if(result.rejected.length)process.exitCode=1;
 }
}
module.exports={validate,bands};

const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const source=fs.readFileSync(path.join(__dirname,'../app/plataforma/platform-shell.tsx'),'utf8');
const match=source.match(/ const authored=(\[.*?\]);\n/s);
assert.ok(match,'ENEM question bank not found');
const bank=JSON.parse(match[1]);
assert.equal(bank.length,200);
const normalize=s=>s.normalize('NFKC').trim().replace(/\s+/g,' ').toLowerCase();
const areas=['Linguagens','Ciências Humanas','Ciências da Natureza','Matemática'];
for(const area of areas)assert.equal(bank.filter(q=>q.area===area).length,50,area);
assert.equal(new Set(bank.map(q=>normalize(q.question))).size,200,'Duplicate questions');
for(const [i,q] of bank.entries()){
 const label='ENEM question '+(i+1);
 assert.ok(areas.includes(q.area),label);
 for(const key of ['subject','trail','question','feedback','explain'])assert.ok(typeof q[key]==='string'&&q[key].trim().length>0,label+' '+key);
 assert.ok(Array.isArray(q.options)&&q.options.length===5,label+' options');
 assert.ok(q.options.every(v=>typeof v==='string'&&v.trim()),label+' blank option');
 assert.equal(new Set(q.options.map(normalize)).size,5,label+' duplicate option');
 assert.ok(Number.isInteger(q.correct)&&q.correct>=0&&q.correct<5,label+' answer index');
}
assert.ok(source.includes('const unique=authored;'),'Practice tools must share reviewed bank');
console.log('ENEM: 200 questions, 50 per area, structural validation passed.');

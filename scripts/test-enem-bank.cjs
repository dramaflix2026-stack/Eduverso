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

const guided=source.match(/const enemGuidedLessons=(\[.*?\]);\n/s);
const grouped=source.match(/const enemAreaGuides:Record<string,string\[\]\[\]>=(\{.*?\});\n/s);
assert.ok(guided&&grouped,'Guided lessons not found');
const baseLessons=JSON.parse(guided[1]),areaLessons=JSON.parse(grouped[1]);
assert.equal(baseLessons.length,22);
for(const area of areas.slice(0,3))assert.equal(areaLessons[area].length,10,area);
const lessons=[...baseLessons,...Object.values(areaLessons).flat()];
assert.equal(lessons.length,52);
for(const [i,lesson] of lessons.entries()){
 assert.equal(lesson.length,7,'Lesson '+(i+1)+' fields');
 assert.ok(lesson.every(field=>typeof field==='string'&&field.trim()),'Empty lesson field');
}
assert.ok(source.includes('enemGuidedLessons.slice(0,8)')&&source.includes('enemGuidedLessons.slice(8)'),'Writing/math lesson boundary changed');
console.log('ENEM: 52 guided lessons, all seven required fields populated.');

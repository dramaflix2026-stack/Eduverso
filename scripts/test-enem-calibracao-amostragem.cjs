const assert=require('node:assert/strict');
const {plan}=require('./enem-calibracao-amostragem.cjs');
const make=(i,j)=>({id:i+'-'+j,text:'Synthetic essay '+i+' '+j,theme:'Synthetic theme '+i+' '+j,total:i*100,gradeType:'synthetic',source:'https://example.invalid',evidence:'fixture',rights:{commercialApproved:true,evidence:'fixture'},reviewed:true,group:'fixture '+i+' '+j});
const options={gradeType:'synthetic',seed:'fixture-v1',target:5,allowSynthetic:true};
const rows=Array.from({length:11},(_,i)=>Array.from({length:8},(_,j)=>make(i,j))).flat();
const a=plan(rows,options);
assert.equal(a.selected.length,55);assert.equal(a.report.complete,true);assert.equal(a.report.holdoutCount,11);
assert.deepEqual(a,plan([...rows].reverse(),options));
for(const b of a.report.coverage){assert.equal(b.reference.selected,3);assert.equal(b.development.selected,1);assert.equal(b.holdout.selected,1);}
const sparse=plan([make(0,0)],options);assert.equal(sparse.report.complete,false);assert.equal(sparse.selected.length,1);
assert.throws(()=>plan(rows,{...options,allowSynthetic:false}),/explicit opt-in/);
assert.throws(()=>plan([{...rows[0],partition:'holdout'}],options),/unpartitioned/);
assert.throws(()=>plan([{...rows[0],gradeType:'official-enem'}],options),/single-origin/);
assert.throws(()=>plan([{...rows[0],rights:{}}],options),/Invalid or duplicate/);
assert.throws(()=>plan([rows[0],{...rows[0],id:'other'}],options),/Invalid or duplicate/);
const linked=[{...make(0,0),theme:'Same theme',group:'A'},{...make(1,0),theme:' same THEME ',group:'B'},{...make(2,0),theme:'Another',group:'B'}];
const g=plan(linked,options);assert.equal(g.selected.length,3);assert.equal(new Set(g.selected.map(r=>r.partition)).size,1);assert.equal(new Set(g.selected.map(r=>r.group)).size,1);
console.log('Stratified sampling checks passed');

const assert=require('node:assert/strict');
function applyConstraints(scores, findings){
 assert(Array.isArray(scores)&&scores.length===5&&scores.every(n=>Number.isInteger(n)&&n>=0&&n<=200&&n%20===0),'Invalid scores');
 assert(findings&&['on-topic','tangent','off-topic','uncertain'].includes(findings.theme),'Invalid theme finding');
 assert(['compatible','incompatible','uncertain'].includes(findings.genre),'Invalid genre finding');
 assert(['present','absent','violates-rights','uncertain'].includes(findings.intervention),'Invalid intervention finding');
 if(Object.values(findings).includes('uncertain'))return {status:'human-review',competencies:null,total:null};
 const result=scores.slice(),reasons=[];
 if(findings.theme==='off-topic'||findings.genre==='incompatible'){result.fill(0);reasons.push('global-zero');}
 else {
 if(findings.theme==='tangent'){for(const i of [1,2,4])result[i]=Math.min(result[i],40);reasons.push('tangent-cap');}
 if(['absent','violates-rights'].includes(findings.intervention)){result[4]=0;reasons.push('intervention-zero');}
 }
 return {status:'scored',competencies:result,total:result.reduce((a,b)=>a+b,0),reasons};
}
if(require.main===module){
 const scores=Array(5).fill(200),base={theme:'on-topic',genre:'compatible',intervention:'present'};
 assert.equal(applyConstraints(scores,base).total,1000);
 assert.equal(applyConstraints(scores,{...base,theme:'tangent'}).total,520);
 assert.equal(applyConstraints(scores,{...base,theme:'off-topic'}).total,0);
 assert.equal(applyConstraints(scores,{...base,genre:'incompatible'}).total,0);
 assert.equal(applyConstraints(scores,{...base,intervention:'violates-rights'}).total,800);
 assert.equal(applyConstraints(scores,{...base,intervention:'absent',theme:'tangent'}).total,480);
 assert.equal(applyConstraints(scores,{...base,theme:'uncertain'}).status,'human-review');
 console.log('Constraint checks passed');
}
module.exports={applyConstraints};

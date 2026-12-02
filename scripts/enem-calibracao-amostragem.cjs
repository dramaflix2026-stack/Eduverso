const fs=require('node:fs');
const crypto=require('node:crypto');
const assert=require('node:assert/strict');
const {validate,bands}=require('./enem-calibracao-import.cjs');
const types=['official-enem','external-human','synthetic'];
const partitions=['reference','development','holdout'];
const digest=s=>crypto.createHash('sha256').update(s).digest('hex');
const norm=s=>s.normalize('NFKC').toLowerCase().replace(/\s+/g,' ').trim();
const band=r=>bands[Math.floor(r.total/100)];
function plan(rows,{gradeType,seed,target=50,allowSynthetic=false}={}){
 assert(types.includes(gradeType),'Choose exactly one grade origin');
 assert(gradeType!=='synthetic'||allowSynthetic,'Synthetic planning requires explicit opt-in');
 assert(typeof seed==='string'&&seed.trim(),'Explicit fixed seed required');
 assert(Number.isInteger(target)&&target>=5&&target%5===0,'Target must be a positive multiple of five');
 assert(Array.isArray(rows),'Expected array');
 assert(rows.every(r=>r&&r.gradeType===gradeType&&r.partition==null),'Input must be unpartitioned and single-origin');
 // Validate all candidates, not just the selected ones. Never silently skip unapproved or duplicate rows.
 const v=validate(rows.map(r=>({...r,partition:'reference'})));
 assert.equal(v.rejected.length,0,'Invalid or duplicate candidates; resolve before planning');
 const byId=new Map(v.accepted.map(r=>[r.id,r]));
 const order=(a,b)=>a<b?-1:a>b?1:0;
 const rank=s=>digest(JSON.stringify([seed,s]));
 const parent=new Map();
 function root(x){if(!parent.has(x))parent.set(x,x);while(parent.get(x)!==x){parent.set(x,parent.get(parent.get(x)));x=parent.get(x);}return x;}
 function join(a,b){a=root(a);b=root(b);if(a!==b){if(order(a,b)>0)[a,b]=[b,a];parent.set(b,a);}}
 // Connected components join related themes and manually reviewed duplicate groups, transitively.
 for(const r of v.accepted)join('group:'+norm(r.group),'theme:'+norm(r.theme));
 const groups=new Map();
 for(const r of v.accepted){const k=root('group:'+norm(r.group));if(!groups.has(k))groups.set(k,[]);groups.get(k).push(r);}
 const desired=Object.fromEntries(partitions.map((p,i)=>[p,target*[.6,.2,.2][i]]));
 const remaining=Object.fromEntries(partitions.map(p=>[p,Object.fromEntries(bands.map(b=>[b,desired[p]]))]));
 const selected=[],assignments=[];
 const available=Object.fromEntries(bands.map(b=>[b,0]));
 for(const r of v.accepted)available[band(r)]++;
 // Prioritize scarce bands; large connected components cannot straddle partitions.
 const components=[...groups.entries()].map(([key,rs])=>({key,rs:rs.sort((a,b)=>order(rank(a.id),rank(b.id))||order(a.id,b.id)),scarcity:Math.min(...rs.map(r=>available[band(r)]))}));
 components.sort((a,b)=>a.scarcity-b.scarcity||b.rs.length-a.rs.length||order(rank(a.key),rank(b.key)));
 for(const {key,rs} of components){
  const counts=Object.fromEntries(bands.map(b=>[b,0]));for(const r of rs)counts[band(r)]++;
  const score=p=>bands.reduce((s,b)=>s+Math.min(remaining[p][b],counts[b])/Math.max(1,available[b]),0);
  const options=[...partitions].sort((a,b)=>score(b)-score(a)||order(rank(key+':'+a),rank(key+':'+b)));
  const p=options[0];if(score(p)===0)continue;
  const group=digest(key);
  assignments.push({group,partition:p});
  for(const r of rs){const b=band(r);if(remaining[p][b]===0)continue;remaining[p][b]--;const original=byId.get(r.id);const {hash,band:ignored,...clean}=original;selected.push({...clean,group,partition:p});}
 }
 const check=validate(selected);assert.equal(check.rejected.length,0,'Invalid generated partition');
 selected.sort((a,b)=>order(a.id,b.id));assignments.sort((a,b)=>order(a.group,b.group));
 const coverage=bands.map(b=>({band:b,available:available[b],...Object.fromEntries(partitions.map(p=>[p,{target:desired[p],selected:desired[p]-remaining[p][b],missing:remaining[p][b]}]))}));
 const holdout=selected.filter(r=>r.partition==='holdout');
 const manifest=holdout.map(r=>({id:r.id,hash:digest(norm(r.text)),themeHash:digest(norm(r.theme)),group:r.group,total:r.total,competencies:r.competencies??null,motivatorsHash:digest(JSON.stringify(r.motivators??[]))}));
 return {selected,report:{version:1,gradeType,seed,target,available:rows.length,selected:selected.length,unselected:rows.length-selected.length,coverage,complete:coverage.every(r=>partitions.every(p=>r[p].missing===0)),holdoutCount:holdout.length,holdoutDigest:digest(JSON.stringify(manifest)),assignmentDigest:digest(JSON.stringify(assignments)),algorithm:'deterministic greedy; quotas may remain unmet due to grouped themes'}};
}
if(require.main===module){
 try{
  const [input,output,report,gradeType,seed,target='50']=process.argv.slice(2);
  assert(input&&output&&report&&output!==report,'Usage: node scripts/enem-calibracao-amostragem.cjs input.json private-selected.json private-report.json gradeType seed [target]');
  assert(!fs.existsSync(output)&&!fs.existsSync(report),'Refusing to overwrite a frozen plan');
  const result=plan(JSON.parse(fs.readFileSync(input,'utf8')),{gradeType,seed,target:Number(target),allowSynthetic:process.env.ENEM_CALIBRATION_ALLOW_SYNTHETIC==='true'});
  fs.writeFileSync(output,JSON.stringify(result.selected,null,2),{flag:'wx',mode:0o600});
  fs.writeFileSync(report,JSON.stringify(result.report,null,2),{flag:'wx',mode:0o600});
  console.log(JSON.stringify({selected:result.report.selected,complete:result.report.complete,holdoutCount:result.report.holdoutCount}));
 }catch(e){console.error(e.message);process.exitCode=1;}
}
module.exports={plan};

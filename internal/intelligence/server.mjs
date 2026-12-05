import http from 'node:http';
import fs from 'node:fs';
import {DatabaseSync} from 'node:sqlite';
import {timingSafeEqual,createHash,randomBytes,createHmac} from 'node:crypto';
const dir=process.env.DATA_DIR||'/data';
fs.mkdirSync(dir,{recursive:true});
const db=new DatabaseSync(dir+'/intelligence.sqlite');
db.exec("PRAGMA journal_mode=WAL; PRAGMA synchronous=NORMAL; PRAGMA busy_timeout=5000;");
db.exec(`
CREATE TABLE IF NOT EXISTS campaigns(id TEXT PRIMARY KEY,name TEXT NOT NULL,status TEXT,budget_mode TEXT,daily_budget REAL,lifetime_budget REAL,objective TEXT,scope TEXT NOT NULL DEFAULT 'tracked',seen_at TEXT);
CREATE TABLE IF NOT EXISTS adsets(id TEXT PRIMARY KEY,campaign_id TEXT NOT NULL,name TEXT,status TEXT,daily_budget REAL,lifetime_budget REAL,seen_at TEXT);
CREATE TABLE IF NOT EXISTS ads(id TEXT PRIMARY KEY,campaign_id TEXT NOT NULL,adset_id TEXT,name TEXT,status TEXT,creative_id TEXT,seen_at TEXT);
CREATE TABLE IF NOT EXISTS profiles(ad_id TEXT PRIMARY KEY,format TEXT,angle TEXT,hook TEXT,voice TEXT,visual TEXT,audience TEXT,duration TEXT,transcript TEXT);
CREATE TABLE IF NOT EXISTS runs(id TEXT PRIMARY KEY,at TEXT NOT NULL,source TEXT NOT NULL,kind TEXT NOT NULL,status TEXT NOT NULL,count INTEGER NOT NULL DEFAULT 0,error TEXT);
CREATE TABLE IF NOT EXISTS daily(date TEXT NOT NULL,ad_id TEXT NOT NULL,campaign_id TEXT NOT NULL,adset_id TEXT,source TEXT NOT NULL,at TEXT NOT NULL,currency TEXT,spend REAL,impressions REAL,clicks REAL,visits REAL,checkouts REAL,purchases REAL,revenue REAL,PRIMARY KEY(date,ad_id));
CREATE INDEX IF NOT EXISTS daily_campaign_date ON daily(campaign_id,date);
CREATE TABLE IF NOT EXISTS observations(run_id TEXT NOT NULL,date TEXT NOT NULL,ad_id TEXT NOT NULL,campaign_id TEXT NOT NULL,adset_id TEXT,currency TEXT,spend REAL,impressions REAL,clicks REAL,visits REAL,checkouts REAL,purchases REAL,revenue REAL,PRIMARY KEY(run_id,date,ad_id));
CREATE INDEX IF NOT EXISTS observations_date_campaign ON observations(date,campaign_id);
CREATE TABLE IF NOT EXISTS decisions(id INTEGER PRIMARY KEY AUTOINCREMENT,at TEXT NOT NULL,campaign_id TEXT NOT NULL,hypothesis TEXT NOT NULL,action TEXT NOT NULL,status TEXT NOT NULL DEFAULT 'planned',outcome TEXT,updated_at TEXT);
CREATE TABLE IF NOT EXISTS settings(key TEXT PRIMARY KEY,value TEXT NOT NULL);
CREATE TABLE IF NOT EXISTS funnel_plans(id TEXT PRIMARY KEY,name TEXT NOT NULL,graph TEXT NOT NULL,revision INTEGER NOT NULL,updated_at TEXT NOT NULL);
CREATE TABLE IF NOT EXISTS funnel_events(event_id TEXT PRIMARY KEY,at TEXT NOT NULL,date TEXT NOT NULL,kind TEXT NOT NULL,session_hash TEXT NOT NULL,campaign_id TEXT,ad_id TEXT);
CREATE INDEX IF NOT EXISTS funnel_date ON funnel_events(date,kind);
CREATE INDEX IF NOT EXISTS funnel_session ON funnel_events(session_hash,at);
CREATE TABLE IF NOT EXISTS kiwify_orders(order_id TEXT PRIMARY KEY,product_id TEXT NOT NULL,product_name TEXT,approved_day TEXT,terminal_status TEXT,terminal_day TEXT,gross_cents INTEGER,fee_cents INTEGER,commission_cents INTEGER,received_at TEXT NOT NULL);
CREATE INDEX IF NOT EXISTS kiwify_approved_day ON kiwify_orders(approved_day);
CREATE INDEX IF NOT EXISTS kiwify_terminal_day ON kiwify_orders(terminal_day);
CREATE TABLE IF NOT EXISTS kiwify_pix(order_id TEXT PRIMARY KEY,product_id TEXT NOT NULL,created_day TEXT NOT NULL,amount_cents INTEGER,received_at TEXT NOT NULL);
CREATE INDEX IF NOT EXISTS kiwify_pix_day ON kiwify_pix(created_day);
CREATE TABLE IF NOT EXISTS learning_trials(id INTEGER PRIMARY KEY AUTOINCREMENT,campaign_id TEXT NOT NULL,created_at TEXT NOT NULL,rule TEXT NOT NULL,hypothesis TEXT NOT NULL,baseline_from TEXT NOT NULL,baseline_to TEXT NOT NULL,baseline_json TEXT NOT NULL,eval_from TEXT NOT NULL,eval_to TEXT NOT NULL,target_cpa REAL NOT NULL,status TEXT NOT NULL DEFAULT 'pending',result_json TEXT,evaluated_at TEXT,review TEXT,reviewed_at TEXT,UNIQUE(campaign_id,created_at,rule));
CREATE INDEX IF NOT EXISTS learning_trials_campaign ON learning_trials(campaign_id,status);
CREATE TABLE IF NOT EXISTS experiments(id INTEGER PRIMARY KEY AUTOINCREMENT,campaign_id TEXT NOT NULL,title TEXT NOT NULL,category TEXT NOT NULL,hypothesis TEXT NOT NULL,planned_action TEXT NOT NULL,metric TEXT NOT NULL,target REAL NOT NULL,days INTEGER NOT NULL,status TEXT NOT NULL DEFAULT 'planned',created_at TEXT NOT NULL,started_at TEXT,actual_action TEXT,base_from TEXT,base_to TEXT,baseline_json TEXT,eval_from TEXT,eval_to TEXT,result_json TEXT,evaluated_at TEXT,review TEXT,reviewed_at TEXT);
CREATE INDEX IF NOT EXISTS experiments_campaign_status ON experiments(campaign_id,status);
CREATE TABLE IF NOT EXISTS experiment_links(experiment_id INTEGER PRIMARY KEY,recommendation_id INTEGER NOT NULL UNIQUE);
CREATE TABLE IF NOT EXISTS experiment_events(id INTEGER PRIMARY KEY AUTOINCREMENT,experiment_id INTEGER NOT NULL,at TEXT NOT NULL,kind TEXT NOT NULL,detail TEXT NOT NULL);
CREATE INDEX IF NOT EXISTS experiment_events_exp ON experiment_events(experiment_id,at);
CREATE TABLE IF NOT EXISTS learning_daily(campaign_id TEXT NOT NULL,date TEXT NOT NULL,recorded_at TEXT NOT NULL,rule_version TEXT NOT NULL,metrics_json TEXT NOT NULL,alerts_json TEXT NOT NULL,PRIMARY KEY(campaign_id,date,rule_version));
CREATE TABLE IF NOT EXISTS strategy_recommendations(id INTEGER PRIMARY KEY AUTOINCREMENT,campaign_id TEXT NOT NULL,day TEXT NOT NULL,created_at TEXT NOT NULL,version TEXT NOT NULL,action TEXT NOT NULL,evidence_json TEXT NOT NULL,recommendation_json TEXT NOT NULL,review_status TEXT NOT NULL DEFAULT 'unreviewed',review_note TEXT,reviewed_at TEXT,UNIQUE(campaign_id,day,version,action));
CREATE INDEX IF NOT EXISTS strategy_campaign_day ON strategy_recommendations(campaign_id,day);
CREATE TABLE IF NOT EXISTS manager_decisions(id INTEGER PRIMARY KEY AUTOINCREMENT,campaign_id TEXT NOT NULL,fingerprint TEXT NOT NULL UNIQUE,created_at TEXT NOT NULL,action TEXT NOT NULL,evidence_json TEXT NOT NULL,decision_json TEXT NOT NULL,proposal_json TEXT,status TEXT NOT NULL DEFAULT 'proposed',approved_at TEXT,review_note TEXT,experiment_id INTEGER,updated_at TEXT NOT NULL);
CREATE INDEX IF NOT EXISTS manager_campaign_id ON manager_decisions(campaign_id,id);
CREATE TABLE IF NOT EXISTS manager_events(id INTEGER PRIMARY KEY AUTOINCREMENT,decision_id INTEGER NOT NULL,at TEXT NOT NULL,kind TEXT NOT NULL,detail TEXT NOT NULL);
CREATE TABLE IF NOT EXISTS manager_checks(decision_id INTEGER NOT NULL,stamp TEXT NOT NULL,checked_at TEXT NOT NULL,result TEXT NOT NULL,evidence_json TEXT NOT NULL,PRIMARY KEY(decision_id,stamp));
CREATE TABLE IF NOT EXISTS finance(date TEXT PRIMARY KEY,gross REAL,fees REAL,refunds REAL,taxes REAL,infra REAL,other REAL,updated_at TEXT);
`);
const now=()=>new Date().toISOString();
const today=()=>new Intl.DateTimeFormat('sv-SE',{timeZone:'America/Sao_Paulo'}).format(new Date());
const dayShift=(d,n)=>{const x=new Date(d+'T12:00:00Z');x.setUTCDate(x.getUTCDate()+n);return x.toISOString().slice(0,10)};
const dateOK=d=>typeof d==='string'&&/^\d{4}-\d{2}-\d{2}$/.test(d)&&Number.isFinite(Date.parse(d+'T12:00:00Z'))&&new Date(d+'T12:00:00Z').toISOString().slice(0,10)===d;
const validID=x=>typeof x==='string'&&/^\d{1,30}$/.test(x);
const clean=(x,n=300)=>typeof x==='string'?x.slice(0,n):'';
const num=x=>x===null||x===undefined||x===''?null:(Number.isFinite(Number(x))&&Number(x)>=0?Number(x):null);
const metricKeys=['spend','impressions','clicks','visits','checkouts','purchases','revenue'];
const excluded=new Set((process.env.INTEL_EXCLUDED_CAMPAIGNS||'').split(',').map(x=>x.trim()).filter(Boolean));
const original=process.env.META_CAMPAIGN_ID||'';
const setting=k=>db.prepare('SELECT value FROM settings WHERE key=?').get(k)?.value;
const setSetting=(k,v)=>db.prepare('INSERT INTO settings VALUES(?,?) ON CONFLICT(key) DO UPDATE SET value=excluded.value').run(k,String(v));
const tx=fn=>{db.exec('BEGIN IMMEDIATE');try{const v=fn();db.exec('COMMIT');return v}catch(e){db.exec('ROLLBACK');throw e}};
const runStmt=db.prepare('INSERT OR IGNORE INTO runs(id,at,source,kind,status,count,error) VALUES(?,?,?,?,?,?,?)');
const campStmt=db.prepare("INSERT INTO campaigns(id,name,scope,seen_at) VALUES(?,?,?,?) ON CONFLICT(id) DO UPDATE SET name=CASE WHEN excluded.name<>'' THEN excluded.name ELSE campaigns.name END,seen_at=MAX(COALESCE(campaigns.seen_at,''),excluded.seen_at)");
const setStmt=db.prepare("INSERT INTO adsets(id,campaign_id,name,seen_at) VALUES(?,?,?,?) ON CONFLICT(id) DO UPDATE SET campaign_id=excluded.campaign_id,name=CASE WHEN excluded.name<>'' THEN excluded.name ELSE adsets.name END,seen_at=MAX(COALESCE(adsets.seen_at,''),excluded.seen_at)");
const adStmt=db.prepare("INSERT INTO ads(id,campaign_id,adset_id,name,seen_at) VALUES(?,?,?,?,?) ON CONFLICT(id) DO UPDATE SET campaign_id=excluded.campaign_id,adset_id=COALESCE(excluded.adset_id,ads.adset_id),name=CASE WHEN excluded.name<>'' THEN excluded.name ELSE ads.name END,seen_at=MAX(COALESCE(ads.seen_at,''),excluded.seen_at)");
const dailyStmt=db.prepare('INSERT INTO daily VALUES(?,?,?,?,?,?,?,?,?,?,?,?,?,?) ON CONFLICT(date,ad_id) DO UPDATE SET campaign_id=excluded.campaign_id,adset_id=excluded.adset_id,source=excluded.source,at=excluded.at,currency=excluded.currency,spend=excluded.spend,impressions=excluded.impressions,clicks=excluded.clicks,visits=excluded.visits,checkouts=excluded.checkouts,purchases=excluded.purchases,revenue=excluded.revenue WHERE excluded.at>=daily.at');
const observationStmt=db.prepare('INSERT OR REPLACE INTO observations VALUES(?,?,?,?,?,?,?,?,?,?,?,?,?)');
function ingest(payload){
 const source=payload.source;
 if(!['meta','supermetrics','manual','legacy'].includes(source)||!Array.isArray(payload.rows)||payload.rows.length>20000)throw Error('Formato de coleta inválido');
 const stamp=typeof payload.at==='string'&&Number.isFinite(Date.parse(payload.at))?new Date(payload.at).toISOString():null;
 if(!stamp||Date.parse(stamp)>Date.now()+5*60000)throw Error('Horário da coleta inválido');
 const id=source==='supermetrics'?'supermetrics-'+createHash('sha256').update(JSON.stringify([stamp,payload.rows])).digest('hex'):(clean(payload.id,120)||createHash('sha256').update(JSON.stringify(payload)).digest('hex'));
 const prepared=payload.rows.map(r=>{
  if(!dateOK(r.date)||r.date>today()||!validID(r.campaign_id)||!validID(r.ad_id)||(r.adset_id&&!validID(r.adset_id)))throw Error('Identificador ou data inválida');
  const currency=typeof r.currency==='string'&&/^[A-Z]{3}$/.test(r.currency)?r.currency:null;
  return {...r,adset_id:r.adset_id||null,currency,metrics:metricKeys.map(k=>num(r[k]))}
 });
 if(new Set(prepared.map(r=>r.date+'|'+r.ad_id)).size!==prepared.length)throw Error('Linhas duplicadas na mesma coleta');
 return tx(()=>{
  if(db.prepare('SELECT 1 FROM runs WHERE id=?').get(id))return {duplicate:true,count:0};
  if(source==='supermetrics'&&payload.id&&db.prepare('SELECT 1 FROM runs WHERE id=? AND at=?').get(clean(payload.id,120),stamp))return {duplicate:true,count:0};
  runStmt.run(id,stamp,source,'insights','success',prepared.length,null);
  for(const r of prepared){
   campStmt.run(r.campaign_id,clean(r.campaign_name),excluded.has(r.campaign_id)?'excluded':'tracked',stamp);
   if(r.adset_id)setStmt.run(r.adset_id,r.campaign_id,clean(r.adset_name),stamp);
   adStmt.run(r.ad_id,r.campaign_id,r.adset_id,clean(r.ad_name),stamp);
   dailyStmt.run(r.date,r.ad_id,r.campaign_id,r.adset_id,source,stamp,r.currency,...r.metrics);
   observationStmt.run(id,r.date,r.ad_id,r.campaign_id,r.adset_id,r.currency,...r.metrics);
  }
  return {duplicate:false,count:prepared.length};
 });
}
const actionValue=(r,k,field='actions')=>{const a=(r[field]||[]).find(x=>x.action_type===k);return a?num(a.value):null};
function metaRow(r){return {date:r.date_start,campaign_id:r.campaign_id,campaign_name:r.campaign_name,adset_id:r.adset_id,adset_name:r.adset_name,ad_id:r.ad_id,ad_name:r.ad_name,currency:r.account_currency,spend:r.spend,impressions:r.impressions,clicks:r.inline_link_clicks,visits:actionValue(r,'landing_page_view'),checkouts:actionValue(r,'offsite_conversion.fb_pixel_initiate_checkout'),purchases:actionValue(r,'offsite_conversion.fb_pixel_purchase'),revenue:actionValue(r,'offsite_conversion.fb_pixel_purchase','action_values')}}
try{
 const legacyFile=dir+'/state.json';
 if(!setting('legacy_migrated')&&fs.existsSync(legacyFile)){
  const legacy=JSON.parse(fs.readFileSync(legacyFile,'utf8'));
  for(const snap of legacy.snapshots||[])ingest({id:'legacy-'+snap.at,at:snap.at,source:'legacy',rows:(snap.rows||[]).map(metaRow)});
  setSetting('legacy_migrated','yes');
 }
 const bootstrap=JSON.parse(process.env.INTEL_BOOTSTRAP_JSON||'[]');for(const p of bootstrap){const imported=ingest(p);console.info('INTEL_IMPORT '+JSON.stringify({id:p.id,source:p.source,at:p.at,count:imported.count,duplicate:imported.duplicate}))}
 const known=[['120253370674280064','[CR-01]'],['120253370708770064','[CR-02]'],['120253370708780064','[CR-03]']];
 if(original==='120253370674300064'){
  for(const [id,name] of known){adStmt.run(id,original,'120253370674350064',name,now());db.prepare('INSERT OR IGNORE INTO profiles(ad_id,format,voice,visual) VALUES(?,?,?,?)').run(id,'Vídeo','Feminina, sem rosto','Mesmo vídeo demonstrativo da plataforma')}
  db.prepare("UPDATE campaigns SET budget_mode=COALESCE(budget_mode,'ABO'),daily_budget=COALESCE(daily_budget,35.22) WHERE id=?").run(original);
 }
}catch(e){console.error('Falha na importação inicial:',e.message);runStmt.run('bootstrap-error-'+now(),now(),'manual','bootstrap','failed',0,clean(e.message,200))}
const metaVersion=()=>process.env.META_GRAPH_VERSION||'v25.0';
const directMetaEnabled=()=>process.env.INTEL_META_DIRECT_ENABLED==='true';
const ready=()=>directMetaEnabled()&&/^act_\d+$/.test(process.env.META_AD_ACCOUNT_ID||'')&&/^v\d+\.\d+$/.test(metaVersion())&&!!process.env.META_ACCESS_TOKEN;
let busy=false,lastAttempt=0;
const metaRoot='https://graph.facebook.com';
function metaUrl(path,params={}){
 if(!['','campaigns','adsets','ads','insights'].includes(path))throw Error('Recurso Meta não permitido');
 const u=new URL(metaRoot+'/'+metaVersion()+'/'+process.env.META_AD_ACCOUNT_ID+(path?'/'+path:''));
 u.search=new URLSearchParams(params).toString();return u;
}
async function metaGet(u){
 const url=new URL(u);if(url.origin!==metaRoot||url.username||url.password)throw Error('Origem Meta inesperada');
 url.searchParams.delete('access_token');
 const res=await fetch(url,{method:'GET',redirect:'error',headers:{Authorization:'Bearer '+process.env.META_ACCESS_TOKEN},signal:AbortSignal.timeout(30000)});
 let data;try{data=await res.json()}catch{throw Error('Resposta Meta inválida (HTTP '+res.status+')')}
 if(!res.ok||data.error){
  const code=Number(data.error?.code||0),sub=Number(data.error?.error_subcode||0);
  const diagnosis=code===190?'token inválido ou expirado':code===10||code===200?'permissão insuficiente':code===4||code===17||code===32||code===613||res.status===429?'limite temporário de chamadas':'falha na consulta';
  throw Error('Meta HTTP '+res.status+' · código '+code+(sub?' / '+sub:'')+' · '+diagnosis);
 }
 return data;
}
async function graph(path,params){
 const base=metaUrl(path,{...params,limit:'100'});let next=base.toString(),rows=[];
 const seen=new Set();
 for(let i=0;next&&i<200;i++){
  const url=new URL(next);
  if(url.origin!==metaRoot||url.pathname!==base.pathname)throw Error('Paginação Meta inesperada');
  url.searchParams.delete('access_token');if(seen.has(url.href))throw Error('Paginação Meta repetida');seen.add(url.href);
  const data=await metaGet(url);if(!Array.isArray(data.data))throw Error('Resposta Meta inválida');
  rows.push(...data.data);next=data.paging?.next;
 }
 if(next)throw Error('Paginação Meta incompleta');return rows;
}
async function checkMeta(){
 let a;try{a=await metaGet(metaUrl('',{fields:'id,account_id,name,currency,timezone_name,account_status'}))}catch(e){throw Error('Conta de anúncios: '+e.message)}
 if(a.id!==process.env.META_AD_ACCOUNT_ID&&'act_'+a.account_id!==process.env.META_AD_ACCOUNT_ID)throw Error('Conta Meta inesperada');
 if(a.currency!=='BRL')throw Error('Moeda da conta diferente de BRL');
 if(a.timezone_name!=='America/Sao_Paulo')throw Error('Fuso da conta diferente de America/Sao_Paulo: '+clean(a.timezone_name,60));
 const d=today();
 let test;try{test=await metaGet(metaUrl('insights',{fields:'ad_id,spend,impressions',level:'ad',time_range:JSON.stringify({since:d,until:d}),limit:'1'}))}catch(e){throw Error('Permissão de Insights: '+e.message)}
 if(!Array.isArray(test.data))throw Error('Acesso a Insights não confirmado');
 console.info('META_CHECK_OK '+JSON.stringify({account:process.env.META_AD_ACCOUNT_ID,at:now()}));setSetting('meta_account_name',clean(a.name));setSetting('meta_checked_at',now());setSetting('meta_check_result','ok');setSetting('meta_check_error','');
 return a;
}
async function discover(){
 const [campaigns,sets,ads]=await Promise.all([graph('campaigns',{fields:'id,name,effective_status,objective,daily_budget,lifetime_budget'}),graph('adsets',{fields:'id,campaign_id,name,effective_status,daily_budget,lifetime_budget'}),graph('ads',{fields:'id,campaign_id,adset_id,name,effective_status,creative{id}'})]);
 const stamp=now();
 tx(()=>{
  for(const c of campaigns){if(!validID(c.id))continue;campStmt.run(c.id,clean(c.name),excluded.has(c.id)?'excluded':'tracked',stamp);const cb=(num(c.daily_budget)||0)>0||(num(c.lifetime_budget)||0)>0;const ab=sets.some(s=>s.campaign_id===c.id&&((num(s.daily_budget)||0)>0||(num(s.lifetime_budget)||0)>0));const activeSets=sets.filter(s=>s.campaign_id===c.id&&s.effective_status==='ACTIVE');const budget=(k)=>{const vals=activeSets.map(s=>num(s[k])).filter(v=>v!==null&&v>0);return vals.length?vals.reduce((a,b)=>a+b,0)/100:null};db.prepare('UPDATE campaigns SET status=?,objective=?,budget_mode=?,daily_budget=?,lifetime_budget=? WHERE id=?').run(c.effective_status||null,c.objective||null,cb?'CBO':ab?'ABO':null,cb?(num(c.daily_budget)||0)/100:ab?budget('daily_budget'):null,cb?(num(c.lifetime_budget)||0)/100:ab?budget('lifetime_budget'):null,c.id)}
  for(const s of sets){if(!validID(s.id)||!validID(s.campaign_id))continue;setStmt.run(s.id,s.campaign_id,clean(s.name),stamp);db.prepare('UPDATE adsets SET status=?,daily_budget=?,lifetime_budget=? WHERE id=?').run(s.effective_status||null,num(s.daily_budget)===null?null:Number(s.daily_budget)/100,num(s.lifetime_budget)===null?null:Number(s.lifetime_budget)/100,s.id)}
  for(const a of ads){if(!validID(a.id)||!validID(a.campaign_id))continue;adStmt.run(a.id,a.campaign_id,validID(a.adset_id)?a.adset_id:null,clean(a.name),stamp);db.prepare('UPDATE ads SET status=?,creative_id=? WHERE id=?').run(a.effective_status||null,a.creative?.id||null,a.id)}
  runStmt.run('discover-'+stamp,stamp,'meta','discovery','success',campaigns.length+sets.length+ads.length,null);setSetting('discovery_at',stamp);
 });
}
async function insights(since,until,kind){
 const rows=await graph('insights',{level:'ad',fields:'campaign_id,campaign_name,adset_id,adset_name,ad_id,ad_name,account_currency,spend,impressions,inline_link_clicks,actions,action_values,date_start,date_stop',time_increment:'1',time_range:JSON.stringify({since,until})});
 const stamp=now();if(!rows.length){console.info('META_INSIGHTS_EMPTY '+JSON.stringify({kind,since,until,at:stamp}));return {count:0,at:stamp}}const result=ingest({id:'meta-'+kind+'-'+since+'-'+stamp,at:stamp,source:'meta',rows:rows.map(metaRow)});console.info('META_INSIGHTS_OK '+JSON.stringify({kind,since,until,at:stamp,count:result.count}));return {count:result.count,at:stamp};
}
const elapsed=(k,minutes)=>!setting(k)||Date.now()-Date.parse(setting(k))>=minutes*60000;
function metaConnectionLabel(){
 if(!directMetaEnabled())return 'Desativada · fonte Supermetrics';
 if(!ready())return 'Aguardando token';
 if(setting('meta_check_result')==='error')return 'Acesso recusado ou falhou';
 if(setting('meta_check_result')!=='ok')return 'Aguardando teste';
 if(setting('meta_sync_result')==='error')return 'Falha na sincronização';
 if(setting('meta_sync_result')==='partial')return 'Sincronização parcial';
 if(setting('meta_hourly_result')==='empty')return 'Consulta sem linhas';
 if(!setting('meta_data_at'))return 'Acesso validado; sem importação comprovada';
 return elapsed('meta_data_at',240)?'Coleta direta desatualizada':'Coleta direta confirmada';
}
async function sync(force=false){
 if(!ready()||busy||(!force&&Date.now()-lastAttempt<5*60000))return {ok:false,reason:busy?'busy':'unavailable'};
 if(!force&&setting('meta_check_result')==='error'&&!elapsed('meta_checked_at',30))return {ok:false,reason:'permission_backoff'};
 busy=true;lastAttempt=Date.now();
 let discoveryFailed=false;
 try{
  if(force||elapsed('meta_checked_at',60)||setting('meta_check_result')!=='ok'){try{await checkMeta()}catch(e){setSetting('meta_checked_at',now());setSetting('meta_check_result','error');setSetting('meta_check_error',clean(e.message,200));throw e}}
  if(force||elapsed('discovery_at',30))try{await discover();setSetting('meta_discovery_error','')}catch(e){discoveryFailed=true;setSetting('meta_discovery_error',clean(e.message,200));console.warn('META_DISCOVERY_ERROR '+JSON.stringify({at:now(),error:clean(e.message,200)}));runStmt.run('discovery-error-'+now(),now(),'meta','discovery','failed',0,clean(e.message,200))}
  if(force||elapsed('hourly_at',60)){
   const d=today(),result=await insights(d,d,'hourly');setSetting('hourly_at',result.at);
   setSetting('meta_hourly_result',result.count>0?'imported':'empty');
   if(result.count>0)setSetting('meta_data_at',result.at);
  }
  if(elapsed('reconcile_at',1440)){
   const d=today(),configured=process.env.INTEL_START_DATE,lower=dayShift(d,-28);
   const first=dateOK(configured)?(!setting('reconcile_at')?configured:(configured>lower?configured:lower)):lower;
   for(let from=first;from<d;from=dayShift(from,14)){const to=dayShift(from,13)<d?dayShift(from,13):dayShift(d,-1);await insights(from,to,'reconcile')}
   setSetting('reconcile_at',now());
  }
  const partial=discoveryFailed||!!setting('meta_discovery_error');
  setSetting('meta_sync_result',partial?'partial':'ok');setSetting('meta_sync_error','');return {ok:!partial};
 }catch(e){console.warn('META_SYNC_ERROR '+JSON.stringify({at:now(),error:clean(e.message,200)}));setSetting('meta_sync_result','error');setSetting('meta_sync_error',clean(e.message,200));runStmt.run('sync-error-'+now(),now(),'meta','insights','failed',0,clean(e.message,200));return {ok:false}}finally{busy=false}
}
const esc=s=>String(s??'—').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const money=n=>n===null||n===undefined?'—':Number(n).toLocaleString('pt-BR',{style:'currency',currency:'BRL'});
const integer=n=>n===null||n===undefined?'—':Number(n).toLocaleString('pt-BR',{maximumFractionDigits:1});
const pct=n=>n===null?'—':(100*n).toLocaleString('pt-BR',{maximumFractionDigits:2,minimumFractionDigits:2})+'%';
const ratio=(n,d)=>n===null||d===null||d===0?null:n/d;
const total=(rows,k)=>{const v=rows.map(r=>r[k]).filter(x=>x!==null&&x!==undefined);return {value:v.length?v.reduce((a,b)=>a+Number(b),0):null,complete:!!rows.length&&v.length===rows.length}};
function metrics(rows){const t=Object.fromEntries(metricKeys.map(k=>[k,total(rows,k)]));const full=(a,b)=>t[a].complete&&t[b].complete?ratio(t[a].value,t[b].value):null;const currencyOK=rows.length>0&&rows.every(r=>r.currency==='BRL');return {...t,currencyOK,ctr:full('clicks','impressions'),cpc:currencyOK?full('spend','clicks'):null,cpm:currencyOK&&full('spend','impressions')!==null?1000*full('spend','impressions'):null,cpa:currencyOK?full('spend','purchases'):null,roas:currencyOK?full('revenue','spend'):null}}
const display=(t,format=integer)=>t.value===null?'—':format(t.value)+(t.complete?'':' · parcial');
const displayMoney=(m,k)=>m.currencyOK?display(m[k],money):'—';
const costPer=(m,k)=>m.currencyOK&&m.spend.complete&&m[k].complete?ratio(m.spend.value,m[k].value):null;
const roasText=m=>m.roas===null?'—':m.roas.toFixed(2)+'x';
const spendShare=(m,base)=>m.currencyOK&&base.currencyOK&&m.spend.complete&&base.spend.complete?pct(ratio(m.spend.value,base.spend.value)):'—';
const campaigns=()=>db.prepare('SELECT * FROM campaigns ORDER BY scope DESC,seen_at DESC,name').all();
const allAds=()=>db.prepare('SELECT a.*,p.format,p.angle,p.hook,p.voice,p.visual,p.audience,p.duration,p.transcript,c.name campaign_name,c.scope FROM ads a LEFT JOIN profiles p ON p.ad_id=a.id LEFT JOIN campaigns c ON c.id=a.campaign_id ORDER BY c.name,a.name,a.id').all();
const names=Object.freeze({overview:'Visão geral',campaigns:'Campanhas',creatives:'Criativos',funnel:'Funil de conversão',builder:'Construtor de funis',tests:'Experimentos avançados',insights:'Gestor inteligente',decisions:'Histórico de decisões',learning:'Memória e aprendizado',seo:'SEO & tráfego orgânico',atlas:'Atlas Gratuito',enem:'ENEM Gratuito',finance:'Financeiro',studio:'Estúdio de Conteúdo',settings:'Integrações'});
const mainNav=Object.entries(names).filter(([v])=>!['tests','decisions'].includes(v));
function table(head,rows){return '<div class="scroll"><table><thead><tr>'+head.map(x=>'<th>'+esc(x)+'</th>').join('')+'</tr></thead><tbody>'+(rows.length?rows.map(row=>'<tr>'+row.map((v,i)=>'<td data-label="'+esc(head[i])+'"><div class="cellvalue">'+v+'</div></td>').join('')+'</tr>').join(''):'<tr><td colspan="'+head.length+'" class="muted empty">Sem dados para este filtro.</td></tr>')+'</tbody></table></div>'}
const cells=xs=>xs.map(esc);
const input=(name,label,value='',type='text',extra='')=>'<label>'+esc(label)+'<input name="'+name+'" type="'+type+'" value="'+esc(value??'')+'" '+extra+'></label>';
const area=(name,label,value='')=>'<label>'+esc(label)+'<textarea name="'+name+'" rows="3" maxlength="2000">'+esc(value??'')+'</textarea></label>';
const select=(name,label,options,value)=>'<label>'+esc(label)+'<select name="'+name+'">'+options.map(([id,n])=>'<option value="'+esc(id)+'"'+(id===value?' selected':'')+'>'+esc(n)+'</option>').join('')+'</select></label>';
const card=(k,v)=>'<div class="metric"><small>'+esc(k)+'</small><b>'+esc(v)+'</b></div>';
const block=(title,body)=>'<section><h2>'+esc(title)+'</h2>'+body+'</section>';
const note=s=>'<p class="muted">'+esc(s)+'</p>';
const timeFmt=s=>s?new Date(s).toLocaleString('pt-BR',{timeZone:'America/Sao_Paulo'}):'—';
const latest=()=>db.prepare("SELECT * FROM runs WHERE kind='insights' AND status='success' ORDER BY at DESC LIMIT 1").get();

function timelineChart(points,label,format){
 const valid=points.filter(p=>Number.isFinite(p.value));
 if(!valid.length)return note('Sem dados completos para este gráfico.');
 const w=480,h=190,l=62,r=24,t=15,b=33,max=Math.max(1,...valid.map(p=>p.value)),x=i=>l+(w-l-r)*(points.length===1?.5:i/(points.length-1)),y=v=>h-b-(h-b-t)*v/max;
 let out='<svg class="trendchart" viewBox="0 0 '+w+' '+h+'" role="img" aria-label="'+esc(label)+'"><title>'+esc(label)+'</title>';
 for(let i=0;i<=4;i++){const v=max*i/4;out+='<line x1="'+l+'" y1="'+y(v)+'" x2="'+(w-r)+'" y2="'+y(v)+'" stroke="#433353" stroke-dasharray="3 5"/><text x="'+(l-8)+'" y="'+(y(v)+4)+'" text-anchor="end" fill="#b0a5c5" font-size="11">'+esc(format(v))+'</text>'}
 let last=null;points.forEach((p,i)=>{if(!Number.isFinite(p.value)){last=null;return}if(last!==null)out+='<line x1="'+x(last)+'" y1="'+y(points[last].value)+'" x2="'+x(i)+'" y2="'+y(p.value)+'" stroke="#b48aff" stroke-width="2.5"/>';out+='<circle cx="'+x(i)+'" cy="'+y(p.value)+'" r="4" fill="#c4a4ff"><title>'+esc(p.label+' · '+format(p.value))+'</title></circle>';last=i});
 const step=Math.max(1,Math.ceil(points.length/5));points.forEach((p,i)=>{if(i%step===0||i===points.length-1)out+='<text x="'+x(i)+'" y="'+(h-13)+'" text-anchor="middle" fill="#b0a5c5" font-size="11">'+esc(p.label)+'</text>'});
 return out+'</svg>';
}
function dailySeries(rows,from,to){
 const groups=new Map();for(const row of rows){if(!groups.has(row.date))groups.set(row.date,[]);groups.get(row.date).push(row)}
 const points=[];for(let d=from;d<=to&&points.length<366;d=dayShift(d,1)){const q=metrics(groups.get(d)||[]);points.push({label:d.slice(8,10)+'/'+d.slice(5,7)+(d===today()?'*':''),spend:q.currencyOK&&q.spend.complete?q.spend.value:null,clicks:q.clicks.complete?q.clicks.value:null,purchases:q.purchases.complete?q.purchases.value:null})}return points;
}
function intradaySeries(date,filter){
 const runs=db.prepare("SELECT * FROM runs WHERE kind='insights' AND status='success' ORDER BY at DESC LIMIT 200").all().reverse();
 const result=[];for(const run of runs){const rs=db.prepare('SELECT o.*,c.scope FROM observations o JOIN campaigns c ON c.id=o.campaign_id WHERE run_id=? AND date=?').all(run.id,date).filter(filter);if(!rs.length)continue;const q=metrics(rs);result.push({label:new Date(run.at).toLocaleTimeString('pt-BR',{timeZone:'America/Sao_Paulo',hour:'2-digit',minute:'2-digit'}),spend:q.currencyOK&&q.spend.complete?q.spend.value:null,clicks:q.clicks.complete?q.clicks.value:null})}return result;
}
function compareTable(current,previous,previousFrom,previousTo){
 const vals=[['Investimento',current.currencyOK&&current.spend.complete?current.spend.value:null,previous.currencyOK&&previous.spend.complete?previous.spend.value:null,money],['Impressões',current.impressions.complete?current.impressions.value:null,previous.impressions.complete?previous.impressions.value:null,integer],['Cliques',current.clicks.complete?current.clicks.value:null,previous.clicks.complete?previous.clicks.value:null,integer],['CTR',current.ctr,previous.ctr,pct],['CPC',current.cpc,previous.cpc,money],['CPA',current.cpa,previous.cpa,money]];
 return note('Período anterior: '+previousFrom+' a '+previousTo+'. O dia atual pode estar incompleto.')+'<div class="compare-grid"><div class="compare-row compare-head"><span>Indicador</span><span>Atual</span><span>Anterior</span><span>Var.</span></div>'+vals.map(([k,a,b,f])=>'<div class="compare-row">'+[k,a===null?'—':f(a),b===null?'—':f(b),a===null||b===null||b===0?'—':pct((a-b)/b)].map(v=>'<span>'+esc(v)+'</span>').join('')+'</div>').join('')+'</div>';
}

function compactMetrics(items){return '<div class="mini-grid">'+items.map(([label,value])=>'<div><small>'+esc(label)+'</small><strong>'+esc(value)+'</strong></div>').join('')+'</div>'}
function fold(title,body,cls=''){return '<details class="fold '+cls+'"><summary>'+esc(title)+'<span aria-hidden="true">+</span></summary><div class="fold-body">'+body+'</div></details>'}
function funnelSummary(from,to,campaign,list){
 const records=db.prepare('SELECT event_id,at,date,kind,session_hash,campaign_id,ad_id FROM funnel_events WHERE date BETWEEN ? AND ? ORDER BY at,event_id').all(from,to);
 const groups=new Map();
 for(const e of records){if(!groups.has(e.session_hash))groups.set(e.session_hash,[]);groups.get(e.session_hash).push(e)}
 const excludedIds=new Set(list.filter(c=>c.scope==='excluded').map(c=>c.id));
 let sessions=0,views=0,engaged=0,cta=0,checkout=0,unknown=0,orphan=0;
 const match=id=>campaign==='all'?(!id||!excludedIds.has(id)):campaign==='excluded'?excludedIds.has(id):id===campaign;
 for(const es of groups.values()){
  const first=es.find(e=>e.kind==='landing_view');
  if(!first){if(match(es[0].campaign_id))orphan++;continue}
  const id=first.campaign_id;
  if(!match(id))continue;
  sessions++;if(!id||!list.some(c=>c.id===id))unknown++;
  const subsequent=es.filter(e=>e.at>=first.at);
  views+=subsequent.filter(e=>e.kind==='landing_view').length;
  if(subsequent.some(e=>e.kind==='engaged'))engaged++;
  if(subsequent.some(e=>e.kind==='cta_click'))cta++;
  if(subsequent.some(e=>e.kind==='checkout_redirect'))checkout++;
 }
 return {sessions,views,engaged,cta,checkout,unknown,orphan};
}
function funnelGraphic(stages,mode='previous'){
 const n=stages.length;
 return '<div class="funnel-graphic" role="list" aria-label="Funil esquemático">'+stages.map(([label,v],i)=>{
  const prev=mode==='base'?stages[0]?.[1]:stages[i-1]?.[1];
  const rate=i>0&&prev?.complete&&v.complete?ratio(v.value,prev.value):null;
  const width=100-(n>1?i/(n-1)*45:0);
  const info=i===0?'Base de observação':rate===null?'Taxa indisponível':pct(rate)+(mode==='base'?' das sessões':' da etapa anterior');
  return '<div role="listitem" class="funnel-step'+(v.value===null?' funnel-unknown':'')+'" style="--fw:'+width.toFixed(1)+'%;--fi:'+i+'"><div class="funnel-shape"><span>'+esc(label)+'</span><strong>'+esc(display(v))+'</strong><small>'+esc(info)+'</small></div></div>';
 }).join('')+'</div>'+note('Larguras esquemáticas para leitura; não proporcionais ao volume. Taxas somente com dados completos. — representa ausência de dado.');
}
function ownFunnel(from,to,campaign,list){
 const q=funnelSummary(from,to,campaign,list),last=setting('funnel_last_at'),hasEvents=!!last;
 const value=n=>q.sessions||q.orphan?integer(n):'—';
 const stageValue=n=>({value:q.sessions?n:null,complete:!!q.sessions});
 return block('Funil próprio · landing page',note(!hasEvents?'Aguardando conexão com a landing page. Não há dados próprios recebidos.':q.sessions?'Sessões observadas no período; não representa todos os visitantes.':'Nenhuma sessão com visualização de landing registrada no filtro.')+'<div class="grid">'+card('Sessões observadas',value(q.sessions))+card('Visualizações',value(q.views))+card('Sem campanha identificada',value(q.unknown))+'</div>'+funnelGraphic([['Sessões observadas',stageValue(q.sessions)],['Engajamento',stageValue(q.engaged)],['Clique no CTA',stageValue(q.cta)],['Saída para checkout',stageValue(q.checkout)]],'base')+note('Saída para checkout não significa checkout iniciado nem pagamento. Sessões são agrupadas pela primeira visualização registrada no período; cada etapa conta uma vez por sessão. Eventos sem visualização no filtro: '+integer(q.orphan)+'. Atribuição ausente fica separada da campanha original.')+note('Último evento recebido: '+timeFmt(last)));
}
function kiwifyConfigs(){
 const products=[['estudante',process.env.KIWIFY_PRODUCT_ID_ESTUDANTE,process.env.KIWIFY_WEBHOOK_TOKEN_ESTUDANTE],['professor',process.env.KIWIFY_PRODUCT_ID_PROFESSOR,process.env.KIWIFY_WEBHOOK_TOKEN_PROFESSOR]];
 const valid=products.filter(([plan,id,secret])=>typeof id==='string'&&/^[a-f0-9-]{36}$/i.test(id)&&typeof secret==='string'&&secret.length>=8).map(([plan,id,secret])=>({plan,id:id.toLowerCase(),secret}));
 if(new Set(valid.map(p=>p.secret)).size!==valid.length||new Set(valid.map(p=>p.id)).size!==valid.length)return [];
 return valid;
}
function kiwifyProducts(){return new Set(kiwifyConfigs().map(p=>p.id))}
function kiwifyReady(){return kiwifyConfigs().length>0}
function kiwifyAuth(raw,signature,configs){
 const matches=configs.filter(p=>kiwifyVerify(raw,signature,p.secret));
 return matches.length===1?matches[0]:null;
}
function pixEvidence(from,to){
 const rows=db.prepare("SELECT p.*,o.approved_day,o.terminal_status FROM kiwify_pix p LEFT JOIN kiwify_orders o ON o.order_id=p.order_id AND o.product_id=p.product_id WHERE p.created_day BETWEEN ? AND ?").all(from,to);
 const pending=rows.filter(x=>!x.approved_day&&!x.terminal_status),paid=rows.filter(x=>!!x.approved_day),terminal=rows.filter(x=>!x.approved_day&&x.terminal_status);
 const last=setting('kiwify_pix_last_at')||null;
 return {generated:last?rows.length:null,unconfirmed:last?pending.length:null,paid:last?paid.length:null,terminal:last?terminal.length:null,amount:pending.length&&pending.every(x=>x.amount_cents!==null)?pending.reduce((n,x)=>n+x.amount_cents,0)/100:null,last};
}
function pixPanel(from,to){
 const p=pixEvidence(from,to);
 return block('Pix e recuperação de pagamentos',compactMetrics([['Pix gerados recebidos',integer(p.generated)],['Sem aprovação recebida',integer(p.unconfirmed)],['Pix com aprovação recebida',integer(p.paid)],['Encerrados sem aprovação',integer(p.terminal)],['Valor sem aprovação recebida',money(p.amount)],['Último evento Pix',timeFmt(p.last)],['Carrinhos abandonados','Não integrado']])+note('Pedidos únicos gerados no período, cruzados com aprovações recebidas até agora. Sem aprovação recebida não significa Pix ainda válido ou comprovadamente não pago. Não é faturamento, nem histórico completo. Dados da operação, sem atribuição à campanha.')+note(!p.last?'Aguardando primeiro evento Pix real autenticado. Habilite Pix gerado no webhook interno de cada produto após teste isolado.':'Conferir pedidos diretamente na Kiwify; não enviamos mensagens nem alteramos pedidos.'));
}
function kiwifySummary(from,to,campaign){
 const last=setting('kiwify_last_at');
 const sales=db.prepare('SELECT * FROM kiwify_orders WHERE approved_day BETWEEN ? AND ?').all(from,to);
 const returns=db.prepare("SELECT * FROM kiwify_orders WHERE terminal_day BETWEEN ? AND ?").all(from,to);
 const active=sales.filter(r=>!r.terminal_status);
 const cents=(rs,k)=>{if(!rs.length)return last?0:null;return rs.every(r=>r[k]!=null)?rs.reduce((sum,r)=>sum+r[k],0)/100:null};
 const count=rs=>last?integer(rs.length):'—';
 return block('Vendas confirmadas · Kiwify',note(!kiwifyReady()?'Aguardando token do webhook e IDs de produtos autorizados.':!last?'Recebimento habilitado; aguardando primeiro evento real.':'Último evento real: '+timeFmt(last))+(campaign!=='all'?note('Totais da operação no período, não atribuídos ao filtro de campanha.'):'')+'<div class="grid">'+card('Pagamentos aprovados',count(sales))+card('Vendas sem estorno registrado',count(active))+card('Valor aprovado',money(cents(sales,'gross_cents')))+card('Ticket médio bruto observado',money(sales.length&&cents(sales,'gross_cents')!==null?cents(sales,'gross_cents')/sales.length:null))+card('Taxas informadas',money(cents(sales,'fee_cents')))+card('Comissão informada',money(cents(sales,'commission_cents')))+card('Reembolsos / chargebacks',count(returns))+'</div>'+note('Datas de aprovação conforme o dia informado pela Kiwify; estornos pelo dia informado, ou recebimento quando ausente. Valores em BRL; comissão informada não equivale a lucro nem saldo disponível. Cobertura começa nos eventos recebidos; não é histórico completo. Não somar com receitas atribuídas da Meta ou registros manuais.'));
}
const simulationFields=[['price','Ticket médio bruto (R$)',49.90,0.01,100000],['feePct','Taxas de pagamento (%)',0,0,100],['feeFixed','Taxa fixa por venda (R$)',0,0,100000],['taxPct','Impostos sobre receita retida (%)',0,0,100],['refundPct','Reembolsos previstos (%)',0,0,100],['variableCost','Custo variável por venda (R$)',0,0,100000],['fixedCost','Outros custos no período (R$)',0,0,10000000],['budget','Investimento diário em mídia (R$)',35.22,0,1000000],['days','Dias projetados',7,1,365],['cpa','CPA projetado (R$)',25,0.01,1000000],['marginPct','Margem desejada sobre receita retida (%)',20,0,100]];
function simulationInputs(params){
 const v={};for(const [k,label,initial,min,max] of simulationFields){const raw=params.get(k);const n=raw===null?initial:Number(raw);if(raw===''||!Number.isFinite(n)||n<min||n>max||(k==='days'&&!Number.isInteger(n)))throw Error('Valor inválido: '+label);v[k]=n}return v;
}
function calculateSimulation(v){
 const retained=v.price*(1-v.refundPct/100);
 const fees=v.price*v.feePct/100+v.feeFixed;
 const tax=retained*v.taxPct/100;
 const contribution=retained-fees-tax-v.variableCost;
 const spend=v.budget*v.days;
 const orders=spend/v.cpa;
 const gross=orders*v.price;
 const netRevenue=orders*retained;
 const profit=orders*contribution-spend-v.fixedCost;
 const margin=netRevenue>0?profit/netRevenue:null;
 const maxCpa=contribution>0?contribution*spend/(spend+v.fixedCost||1):null;
 const targetContribution=contribution-retained*v.marginPct/100;
 const targetCpa=targetContribution>0&&spend>0?targetContribution*spend/(spend+v.fixedCost):null;
 const breakEvenCpa=spend>0?maxCpa:null;
 const roas=spend>0?gross/spend:null;
 return {retained,fees,tax,contribution,spend,orders,gross,netRevenue,profit,margin,breakEvenCpa,targetCpa,breakEvenRoas:breakEvenCpa>0?v.price/breakEvenCpa:null,targetRoas:targetCpa>0?v.price/targetCpa:null,roas};
}
function reconciledFinance(from,to){
 const rows=db.prepare('SELECT * FROM finance WHERE date BETWEEN ? AND ? ORDER BY date').all(from,to);
 const adRows=db.prepare('SELECT * FROM daily WHERE date BETWEEN ? AND ?').all(from,to),q=metrics(adRows);
 const expected=Math.round((Date.parse(to+'T12:00:00Z')-Date.parse(from+'T12:00:00Z'))/86400000)+1;
 const keys=['gross','fees','refunds','taxes','infra','other'];
 const complete=rows.length===expected&&rows.every(r=>keys.every(k=>r[k]!==null&&Number.isFinite(r[k])));
 const mediaComplete=q.currencyOK&&q.spend.complete&&new Set(adRows.map(x=>x.date)).size===expected&&new Set(adRows.map(x=>x.source)).size===1&&to<today();
 const sums=Object.fromEntries(keys.map(k=>[k,complete?rows.reduce((n,x)=>n+x[k],0):null]));
 const media=mediaComplete?q.spend.value:null,retained=complete?sums.gross-sums.refunds:null;
 const profit=complete&&media!==null?retained-sums.fees-sums.taxes-sums.infra-sums.other-media:null;
 return {days:rows.length,expected,complete,mediaComplete,media,retained,profit,margin:profit!==null&&retained>0?profit/retained:null,gross:sums.gross};
}
function reconciledFinancePanel(from,to){
 const x=reconciledFinance(from,to);
 return block('Resultado financeiro conciliado · operação',compactMetrics([['Dias informados',x.days+'/'+x.expected],['Receita bruta declarada',money(x.gross)],['Receita após reembolsos',money(x.retained)],['Mídia da conta (inclusive cópia)',money(x.media)],['Resultado líquido registrado',money(x.profit)],['Margem líquida registrada',pct(x.margin)]])+note('Usa exclusivamente os registros financeiros manuais da operação, sem somar eventos da Kiwify ou receita Meta. Inclui a mídia de todas as campanhas da conta, inclusive a cópia acidental, somente nesta visão operacional. Não atribui lucro a uma campanha.')+note(!x.complete?'Preencha receita e todos os custos por dia, incluindo zero apenas quando confirmado.':!x.mediaComplete?'Aguarde o fechamento do período e a cobertura diária de mídia.':'Resultado condicionado à exatidão dos registros e à completude da mídia recebida.'));
}
function simulationPanel(p,campaign,from,to,m,saveForm){
 let v,error='';try{v=simulationInputs(p)}catch(e){error=e.message;v=simulationInputs(new URLSearchParams())}
 const q=calculateSimulation(v);
 const multiple=n=>n===null?'—':n.toFixed(2)+'x';
 const formFields=simulationFields.map(([k,label,initial,min,max])=>input(k,label,v[k],'number','required min="'+min+'" max="'+max+'" step="'+(k==='days'?'1':'0.01')+'"')).join('');
 const form='<form class="editor" method="get" action="/"><input type="hidden" name="view" value="finance"><input type="hidden" name="campaign" value="'+esc(campaign)+'"><input type="hidden" name="from" value="'+esc(from)+'"><input type="hidden" name="to" value="'+esc(to)+'"><div class="fields">'+formFields+'</div><button type="submit">Calcular projeção</button></form>';
 const scenarios=[.8,1,1.25,1.5,2].map(f=>{const x=calculateSimulation({...v,budget:v.budget*f});return cells([Math.round(f*100)+'%',money(v.budget*f),money(x.spend),integer(x.orders),money(x.gross),money(x.profit),x.margin===null?'—':pct(x.margin)])});
 const sensitivity=[.8,1,1.2,1.5].map(f=>{const x=calculateSimulation({...v,cpa:v.cpa*f});return cells([money(v.cpa*f),integer(x.orders),money(x.profit),x.margin===null?'—':pct(x.margin),multiple(x.roas)])});
 const saveTarget=saveForm&&/^\d+$/.test(campaign)&&q.targetCpa>0&&!error?saveForm('finance_target','<input type="hidden" name="id" value="'+esc(campaign)+'">'+simulationFields.map(([k])=>'<input type="hidden" name="'+k+'" value="'+esc(v[k])+'">').join('')+'<label><input style="width:auto" type="checkbox" name="confirm" value="yes" required> Confirmo que as premissas acima representam meus custos e margem desejada, inclusive os zeros.</label>'+note('Salvar CPA alvo calculado: '+money(Math.floor(q.targetCpa*100)/100)),'finance','Validar CPA alvo para o Gestor'):'';
 const result='<div class="grid">'+card('CPA máximo de equilíbrio',money(q.breakEvenCpa))+card('CPA máximo para margem alvo',money(q.targetCpa))+card('ROAS bruto de equilíbrio',multiple(q.breakEvenRoas))+card('ROAS bruto para margem alvo',multiple(q.targetRoas))+card('Contribuição por venda antes da mídia',money(q.contribution))+card('Lucro projetado',money(q.profit))+card('Margem projetada',q.margin===null?'—':pct(q.margin))+card('Vendas esperadas',integer(q.orders))+card('Investimento projetado',money(q.spend))+card('Receita bruta projetada',money(q.gross))+card('Receita retida projetada',money(q.netRevenue))+card('ROAS bruto projetado',multiple(q.roas))+'</div>';
 return block('Simulador de lucratividade e escala',note('Projeção hipotética, não resultado real. Ticket inicial de R$ 49,90 e orçamento de R$ 35,22 são exemplos editáveis. Preencha as taxas, reembolsos, custos, ticket médio (incluindo bump quando aplicável) e CPA estimado. Nenhuma taxa real é presumida.')+(error?'<div class="notice">'+esc(error)+'</div>':'')+note('CPA atribuído no filtro Meta: '+money(m.cpa)+' · use apenas se houver amostra representativa.')+form+result+saveTarget+note(q.contribution<=0?'A contribuição antes da mídia é negativa ou nula: não existe CPA positivo rentável nestas condições.':q.targetCpa===null?'Não existe CPA positivo para a margem alvo com estas premissas, ou o orçamento é zero.':'CPA máximo inclui os custos fixos do período projetado.')+note('Modelo conservador: taxas e custos variáveis são cobrados sobre todas as vendas aprovadas, inclusive reembolsadas; impostos sobre receita retida. Margem = lucro / receita após reembolsos. ROAS = receita bruta / mídia. Vendas esperadas são estimativas fracionárias, não promessas.'))+block('Cenários de orçamento',table(['Orçamento','Diário','Mídia total','Vendas esperadas','Receita bruta','Lucro','Margem'],scenarios)+note('Mantém o CPA constante para comparar cenários. A escala real pode elevar o CPA; não altera campanhas.'))+block('Sensibilidade à piora ou melhora do CPA',table(['CPA','Vendas esperadas','Lucro','Margem','ROAS bruto'],sensitivity)+note('Mesmo orçamento; CPA varia de 80% a 150% da premissa. Use esta tabela antes de decidir uma escala.'));
}
// Conservative screening rules, not a trained predictive model.
function diagnoseCampaign(q,context){
 const alerts=[],add=(level,title,why,next)=>alerts.push({level,title,why,next});
 if(!context.rowCount){add('neutral','Sem observações','Não há linhas de anúncio no filtro.','Aguardar coleta válida.');return alerts}
 if(context.stale)add('warning','Coleta desatualizada','A última observação do filtro é antiga para o dia atual.','Verificar integrações antes de interpretar desempenho.');
 if(!q.purchases.complete||!q.clicks.complete||!q.spend.complete||!q.impressions.complete||!q.currencyOK)add('warning','Cobertura incompleta','Métricas ausentes ou moeda não validada impedem conclusões financeiras.','Conferir origem e rastreamento; não converter ausências em zero.');
 if(!q.clicks.complete||q.clicks.value<100)add('neutral','Fase de observação','Menos de 100 cliques completos, ou cobertura desconhecida.','Manter coleta e não declarar vencedor por CTR isolado.');
 if(q.clicks.complete&&q.visits.complete&&q.clicks.value>=30&&ratio(q.visits.value,q.clicks.value)<.6)add('warning','Possível gargalo entre clique e página','Menos de 60% dos cliques aparecem como visitas atribuídas.','Testar carregamento, consentimento e rastreamento; não assumir causalidade.');
 if(q.visits.complete&&q.checkouts.complete&&q.visits.value>=50&&ratio(q.checkouts.value,q.visits.value)<.05)add('warning','Investigar oferta ou CTA','Menos de 5% das visitas aparecem como checkouts atribuídos.','Auditar clareza da oferta, botão e passagem ao checkout.');
 if(q.checkouts.complete&&q.purchases.complete&&q.checkouts.value>=20&&ratio(q.purchases.value,q.checkouts.value)<.2)add('warning','Investigar checkout','Menos de 20% dos checkouts aparecem como compras atribuídas.','Verificar pagamentos, preço e atribuição com a Kiwify.');
 if(q.purchases.complete&&q.spend.complete&&q.currencyOK&&q.purchases.value===0&&context.target>0&&q.spend.value>=3*context.target)add('warning','Investimento sem conversão atribuída','Gasto atingiu três vezes o CPA alvo informado e a fonte retornou zero compras.','Confirmar eventos e vendas reais; revisar manualmente o teste.');
 const stable=context.closedDays>=3&&context.closedPurchases>=10&&context.closedComplete&&context.closedCpa!==null&&context.target>0&&context.closedCpa<=context.target*.85;
 if(q.purchases.complete&&q.purchases.value>=10&&q.cpa!==null){
  if(!context.target)add('neutral','Definir CPA alvo','Há compras atribuídas, mas não existe meta financeira validada.','Calcular a margem e registrar o CPA alvo no painel.');
  else if(q.cpa>context.target)add('warning','CPA acima do alvo','CPA atribuído supera a meta financeira informada.','Conferir vendas reais e investigar criativos e funil antes de ampliar orçamento.');
  else if(stable&&!context.stale&&q.clicks.complete&&q.clicks.value>=100&&q.cpa<=context.target*.85)add('positive','Elegível para estudar escala','CPA atribuído com folga de 15% e ao menos três dias encerrados com dez compras completas.','Conciliar receita real e estabilidade diária; simular piora do CPA antes de decidir.');
  else add('neutral','Conversões observadas','Existe sinal de conversão, mas ainda falta maturidade ou folga financeira para estudar escala.','Acompanhar dias completos e validar pagamentos.');
 }
 if(!alerts.length)add('neutral','Monitoramento ativo','Não houve disparo das regras nesta seleção.','Continuar monitorando sem alteração automática.');
 return alerts;
}
function diagnoseContext(rows,target){
 const closed=rows.filter(r=>r.date<today()),cq=metrics(closed),lastAt=rows.reduce((a,r)=>r.at&&r.at>a?r.at:a,'');
 return {rowCount:rows.length,target,stale:rows.some(r=>r.date===today())&&(!lastAt||Date.now()-Date.parse(lastAt)>4*3600000),closedDays:new Set(closed.map(r=>r.date)).size,closedPurchases:cq.purchases.complete?cq.purchases.value:0,closedComplete:cq.purchases.complete&&cq.spend.complete&&cq.currencyOK,closedCpa:cq.cpa};
}
function diagnosticPanel(rows,byAd,adBy,byCampaign,list,campaign,m,form){
 const exact=list.some(c=>c.id===campaign),target=exact?num(setting('target_cpa:'+campaign)):null;
 const targetForm=exact?form('target_cpa','<input type="hidden" name="id" value="'+esc(campaign)+'">'+input('target_cpa','CPA alvo validado (R$)',target??'','number','min="0.01" max="1000000" step="0.01"')+note('Deixe vazio para remover a meta. Use o simulador financeiro com seus custos reais antes de definir.')):note('Selecione uma campanha específica para configurar sua meta financeira.');
 const render=alerts=>alerts.map(a=>'<article class="signal"><small>'+esc(a.level==='warning'?'ATENÇÃO':a.level==='positive'?'EVIDÊNCIA PARA REVISÃO':'OBSERVAÇÃO')+'</small><b>'+esc(a.title)+'</b>'+note(a.why)+note('Próximo passo: '+a.next)+'</article>').join('');
 const campaignsHtml=exact?'':list.filter(c=>byCampaign.has(c.id)&&(campaign==='excluded'?c.scope==='excluded':c.scope!=='excluded')).map(c=>{const rs=byCampaign.get(c.id),q=metrics(rs),t=num(setting('target_cpa:'+c.id));return fold(c.name||c.id,render(diagnoseCampaign(q,diagnoseContext(rs,t))))}).join('');
 const ads=[...byAd].map(([id,rs])=>{const q=metrics(rs);const evidence=!q.impressions.complete||!q.clicks.complete?'Dados incompletos':q.clicks.value<30||q.impressions.value<1000?'Amostra inicial':!q.purchases.complete?'Conversão incompleta':q.purchases.value<5?'Poucas compras atribuídas':'Sinal exploratório, não vencedor';return cells([adBy.get(id)?.name||id,rs[0].campaign_name,displayMoney(q,'spend'),display(q.clicks),pct(q.ctr),money(q.cpc),display(q.purchases),money(q.cpa),evidence])});
 const alerts=diagnoseCampaign(m,diagnoseContext(rows,target));
 return block('Diagnóstico assistido · regras v1',note('Regras conservadoras de triagem; limites são hipóteses operacionais, não benchmarks universais. Não inferem causalidade nem são machine learning treinado.')+render(alerts)+targetForm)+(!exact&&campaignsHtml?block('Diagnóstico por campanha',campaignsHtml):'')+block('Evidência por criativo',table(['Criativo','Campanha','Gasto','Cliques','CTR','CPC','Compras','CPA','Maturidade'],ads)+note('Não classificar vencedores entre campanhas com públicos, objetivos ou ofertas diferentes. Compras da Meta são atribuídas, não pagamentos confirmados.'));
}
const learningVersion='rules-v1';
function evidenceSnapshot(rows,from,to){
 const q=metrics(rows),span=Math.round((Date.parse(to+'T12:00:00Z')-Date.parse(from+'T12:00:00Z'))/86400000)+1;
 const days=new Set(rows.map(r=>r.date)).size;
 return {days,expectedDays:span,spend:q.spend.complete&&q.currencyOK?q.spend.value:null,purchases:q.purchases.complete?q.purchases.value:null,clicks:q.clicks.complete?q.clicks.value:null,cpa:q.cpa,complete:days===span&&q.spend.complete&&q.purchases.complete&&q.currencyOK};
}
const learningRows=(id,from,to)=>db.prepare('SELECT * FROM daily WHERE campaign_id=? AND date BETWEEN ? AND ? ORDER BY date,ad_id').all(id,from,to);
function evaluateTrial(snapshot,target){
 if(!snapshot.complete||snapshot.spend===null||snapshot.purchases===null)return 'inconclusive';
 if(snapshot.purchases===0&&snapshot.spend>=3*target)return 'target_missed';
 if(snapshot.purchases<10||snapshot.cpa===null)return 'inconclusive';
 return snapshot.cpa<=target?'target_met':'target_missed';
}
function refreshLearning(){
 // Only observed campaign data; no extrapolation of missing dates or missing conversions.
 const d=today(),closed=dayShift(d,-1),from=dayShift(closed,-6);
 const list=campaigns().filter(c=>c.scope==='tracked');
 tx(()=>{
 for(const c of list){
  const rs=learningRows(c.id,from,closed);if(!rs.length)continue;
  const q=metrics(rs),target=num(setting('target_cpa:'+c.id));
  const evidence=evidenceSnapshot(rs,from,closed);
  const alerts=diagnoseCampaign(q,diagnoseContext(rs,target));
  db.prepare('INSERT OR IGNORE INTO learning_daily VALUES(?,?,?,?,?,?)').run(c.id,closed,now(),learningVersion,JSON.stringify({...evidence,from,to:closed,target}),JSON.stringify(alerts));
 }
 // Wait two complete calendar days after the evaluation window for reporting lag.
 const cutoff=dayShift(d,-3);
 const pending=db.prepare("SELECT * FROM learning_trials WHERE status='pending' AND eval_to<=?").all(cutoff);
 for(const t of pending){
  const c=list.find(x=>x.id===t.campaign_id);if(!c)continue;
  const snapshot=evidenceSnapshot(learningRows(t.campaign_id,t.eval_from,t.eval_to),t.eval_from,t.eval_to);
  // Missing data can arrive later. Keep pending until seven additional days, then mark inconclusive.
  if(!snapshot.complete&&t.eval_to>dayShift(d,-10))continue;
  const status=evaluateTrial(snapshot,t.target_cpa);
  db.prepare('UPDATE learning_trials SET status=?,result_json=?,evaluated_at=? WHERE id=? AND status=?').run(status,JSON.stringify(snapshot),now(),t.id,'pending');
 }
 });
}
function learningPanel(campaign,list,form,options){
 const allowedIds=new Set(list.filter(c=>campaign==='all'?c.scope==='tracked':campaign==='excluded'?c.scope==='excluded':c.id===campaign).map(c=>c.id));
 const trials=db.prepare('SELECT * FROM learning_trials ORDER BY id DESC LIMIT 300').all().filter(t=>allowedIds.has(t.campaign_id));
 const snapshots=db.prepare('SELECT * FROM learning_daily ORDER BY date DESC,campaign_id LIMIT 500').all().filter(t=>allowedIds.has(t.campaign_id));
 const tracked=list.filter(c=>c.scope==='tracked'),trackedOptions=tracked.map(c=>[c.id,c.name||c.id]);
 const states={pending:'Aguardando janela',target_met:'Meta observada atingida',target_missed:'Meta observada não atingida',inconclusive:'Inconclusivo'};
 const eligible=trials.filter(t=>['target_met','target_missed'].includes(t.status)),met=eligible.filter(t=>t.status==='target_met').length;
 const current=tracked.find(c=>c.id===campaign)||tracked[0];
 const create=tracked.length?form('learning_trial',select('campaign_id','Campanha',trackedOptions,current?.id)+select('rule','Tipo de hipótese',[['observe','Manter / observar'],['creative','Teste de criativo'],['offer','Teste de oferta / funil'],['budget','Teste de orçamento']],'observe')+area('hypothesis','Hipótese e mudança planejada')+input('trial_target','CPA alvo observado (R$)',current?setting('target_cpa:'+current.id)||'':'','number','required min="0.01" max="1000000" step="0.01"')+input('trial_days','Dias completos de avaliação',7,'number','required min="3" max="30" step="1"')+note('A linha de base usa os sete dias completos anteriores. Avaliação inicia amanhã, com janela fixa e espera de dois dias completos para atribuição. Não altera anúncios.')):note('Nenhuma campanha monitorada disponível.');
 const items=trials.map(t=>{
  const base=JSON.parse(t.baseline_json),result=t.result_json?JSON.parse(t.result_json):null;
  return '<details><summary>'+esc(states[t.status]||t.status)+' · '+esc(list.find(c=>c.id===t.campaign_id)?.name||t.campaign_id)+'<small>'+esc(t.eval_from+' a '+t.eval_to+' · CPA alvo '+money(t.target_cpa))+'</small></summary>'+note(t.hypothesis)+compactMetrics([['CPA anterior',money(base.cpa)],['Compras anteriores',integer(base.purchases)],['Cobertura anterior',base.days+'/'+base.expectedDays+' dias'],['CPA observado',money(result?.cpa)],['Compras observadas',integer(result?.purchases)],['Cobertura observada',result?result.days+'/'+result.expectedDays+' dias':'—']])+note('O resultado indica cumprimento da meta atribuída, não prova efeito da intervenção.')+(t.status==='pending'?note('A avaliação será automática após o prazo e a disponibilidade de dados.'):form('learning_review','<input type="hidden" name="id" value="'+t.id+'">'+area('review','Revisão humana / contexto / alterações realmente aplicadas',t.review||'')))+'</details>';
 }).join('');
 const evidence=snapshots.slice(0,30).map(t=>{const q=JSON.parse(t.metrics_json),alerts=JSON.parse(t.alerts_json);return cells([t.date,list.find(c=>c.id===t.campaign_id)?.name||t.campaign_id,money(q.spend),integer(q.purchases),money(q.cpa),q.days+'/'+q.expectedDays,alerts.map(a=>a.title).join(' · ')])});
 return block('Memória estratégica · validação prospectiva','<div class="grid">'+card('Hipóteses registradas',integer(trials.length))+card('Aguardando avaliação',integer(trials.filter(t=>t.status==='pending').length))+card('Resultados avaliáveis',integer(eligible.length))+card('Metas observadas atingidas',eligible.length?pct(met/eligible.length):'—')+'</div>'+note('A taxa mede metas atingidas entre avaliações conclusivas, não precisão de uma IA nem efeito causal. Sem pagamentos conciliados, CPA é o atribuído pela Meta.'))+block('Novas hipóteses',note('Registre novos experimentos no Laboratório de testes. Os registros anteriores permanecem abaixo.'))+block('Histórico de hipóteses',items||note('Ainda não há hipóteses registradas.'))+block('Memória automática das campanhas',note('Uma fotografia imutável por campanha e dia encerrado, com janela retrospectiva de sete dias. Não soma coletas acumuladas.')+table(['Dia de referência','Campanha','Gasto','Compras','CPA','Dias cobertos','Diagnósticos'],evidence));
}
// Statistical estimates are conditional on the observed reporting source and spend.
function closedEvidence(rows){
 const q=metrics(rows),days=new Set(rows.map(r=>r.date)).size,sources=[...new Set(rows.map(r=>r.source))];
 const valid=rows.length>0&&q.currencyOK&&q.spend.complete&&q.purchases.complete&&q.spend.value>0&&sources.length===1&&typeof sources[0]==='string';
 return {days,source:sources.length===1?sources[0]:null,spend:valid?q.spend.value:null,purchases:valid?q.purchases.value:null,valid};
}
function rateEstimate(e,minDays=3,minEvents=20){
 if(!e.valid||e.days<minDays||e.purchases<minEvents)return null;
 const rate=e.purchases/e.spend,cpa=1/rate,delta=1.96/Math.sqrt(e.purchases);
 return {rate,cpa,low:cpa*Math.exp(-delta),high:cpa*Math.exp(delta)};
}
function historicalModel(own,hold,peers){
 if(!own.valid||own.days<14||own.purchases<30||!hold.valid||hold.days!==7||own.source!==hold.source)return null;
 const base=own.purchases/own.spend,eligible=peers.filter(e=>e.valid&&e.days>=7&&e.purchases>=10&&e.source===own.source);
 const sum=eligible.reduce((a,e)=>({spend:a.spend+e.spend,purchases:a.purchases+e.purchases}),{spend:0,purchases:0});
 // Limit borrowed evidence to 20% of own observed spend, never more.
 const borrowed=eligible.length>=2&&sum.purchases>=30?Math.min(own.spend*.2,sum.spend):0;
 const transferred=borrowed>0?(own.purchases+borrowed*(sum.purchases/sum.spend))/(own.spend+borrowed):null;
 const predicted=base*hold.spend,peerPredicted=transferred===null?null:transferred*hold.spend;
 return {base,transferred,predicted,peerPredicted,actual:hold.purchases,error:Math.abs(predicted-hold.purchases),peerError:peerPredicted===null?null:Math.abs(peerPredicted-hold.purchases),peerCount:eligible.length,borrowed};
}
function statisticalPanel(campaign,list,adBy,form){
 const eligible=list.filter(c=>c.scope==='tracked');
 const end=dayShift(today(),-3),holdStart=dayShift(end,-6),trainEnd=dayShift(holdStart,-1),trainStart=dayShift(trainEnd,-27);
 const current=eligible.find(c=>c.id===campaign);
 const cohort=c=>clean(setting('learning_cohort:'+c.id),80).trim().toLowerCase();
 const trainRows=db.prepare("SELECT d.* FROM daily d JOIN campaigns c ON c.id=d.campaign_id WHERE c.scope='tracked' AND d.date BETWEEN ? AND ? ORDER BY d.date,d.ad_id").all(trainStart,trainEnd);
 const testRows=db.prepare("SELECT d.* FROM daily d JOIN campaigns c ON c.id=d.campaign_id WHERE c.scope='tracked' AND d.date BETWEEN ? AND ? ORDER BY d.date,d.ad_id").all(holdStart,end);
 const selected=eligible.filter(c=>campaign==='all'||c.id===campaign);
 const evalRows=[],readiness=[];
 for(const c of selected){
  const own=closedEvidence(trainRows.filter(r=>r.campaign_id===c.id)),hold=closedEvidence(testRows.filter(r=>r.campaign_id===c.id));
  const peerCandidates=cohort(c)&&c.objective?eligible.filter(p=>p.id!==c.id&&cohort(p)===cohort(c)&&p.objective===c.objective):[];
  const peers=peerCandidates.map(p=>closedEvidence(trainRows.filter(r=>r.campaign_id===p.id)));
  const x=historicalModel(own,hold,peers);
  readiness.push(cells([c.name,own.days+'/28',integer(own.purchases),hold.days+'/7',own.source||'—',x?'Avaliação disponível':'Dados insuficientes ou incompatíveis']));
  if(x)evalRows.push(cells([c.name,integer(x.actual),integer(x.predicted),integer(x.error),integer(x.peerPredicted),integer(x.peerError),x.borrowed>0?x.peerCount+' pares; '+money(x.borrowed)+' de peso':'Não habilitada']));
 }
 const adGroups=new Map();
 for(const row of [...trainRows,...testRows]){if(!selected.some(c=>c.id===row.campaign_id))continue;if(!adGroups.has(row.ad_id))adGroups.set(row.ad_id,[]);adGroups.get(row.ad_id).push(row)}
 const ads=[...adGroups].map(([id,rs])=>{
  const e=closedEvidence(rs),q=metrics(rs),x=rateEstimate(e),ad=adBy.get(id);
  return cells([ad?.name||id,ad?.campaign_name||rs[0].campaign_id,e.days,display(q.impressions),pct(q.ctr),display(q.purchases),money(q.cpa),x?money(x.low)+' – '+money(x.high):'—',x?'Estimativa exploratória':'Amostra insuficiente']);
 });
 const cohortForm=current?form('learning_cohort','<input type="hidden" name="id" value="'+esc(current.id)+'">'+input('cohort','Grupo de campanhas comparáveis',setting('learning_cohort:'+current.id)||'','text','maxlength="80"')+note('Use o mesmo grupo apenas para campanhas com produto, preço, público, posicionamentos e atribuição comparáveis. Objetivo Meta e fonte de métricas também devem coincidir. Deixe vazio para desativar transferência.')):note('Selecione uma campanha monitorada para classificar seu grupo.');
 return block('Motor estatístico · beta',note('Janela de treinamento: '+trainStart+' a '+trainEnd+'; janela de teste temporal: '+holdStart+' a '+end+'. Os dois dias completos mais recentes são excluídos por atraso de atribuição.')+note('Modelo inicial: taxa histórica de compras atribuídas por real investido, ajustada apenas quando há pares explicitamente comparáveis. Não utiliza dados da janela de teste para estimar a taxa. Requer pelo menos 14 dias com observações, 30 compras no treino e sete dias cobertos no teste; não comprova cobertura de todos os anúncios.')+table(['Campanha','Dias treino','Compras treino','Dias teste','Fonte','Maturidade'],readiness)+cohortForm)+block('Validação temporal fora do treino',table(['Campanha','Compras observadas','Estimativa própria','Erro absoluto','Com transferência','Erro com transferência','Pares / peso'],evalRows)+note('Usa o gasto efetivamente observado na janela de teste. É uma avaliação retrospectiva condicional ao gasto, não previsão de vendas futuras. Um único período não demonstra superioridade. A transferência exige dois pares com pelo menos dez compras cada e 30 no total, com peso limitado a 20% do gasto próprio. Não altera anúncios.'))+block('Incerteza por criativo',table(['Criativo','Campanha','Dias','Impressões','CTR','Compras','CPA observado','Intervalo CPA 95% aprox.','Evidência'],ads)+note('Intervalo aproximado no modelo de Poisson com taxa estável, pelo menos 20 compras completas, três dias e uma única fonte. Não incorpora mudanças de público, atribuição ou leilão; não é garantia de confiança nem teste causal entre criativos.'));
}
const strategyVersion='strategy-v3';
function experimentEvent(id,kind,detail){db.prepare('INSERT INTO experiment_events(experiment_id,at,kind,detail) VALUES(?,?,?,?)').run(id,now(),kind,clean(detail,2000));}
function expRef(id){return 'EXP-'+String(id).padStart(3,'0')}
function expLink(id){return db.prepare('SELECT recommendation_id FROM experiment_links WHERE experiment_id=?').get(id)?.recommendation_id??null}
function workflowNav(view,campaign){return '<div class="workflow-nav">'+[['insights','Gestor inteligente'],['learning','Memória e aprendizado']].map(([v,l])=>'<a class="'+(v===view?'current':'')+'" href="?'+esc(new URLSearchParams({view:v,campaign}).toString())+'">'+esc(l)+'</a>').join('')+'</div>'}
function workflowContext(c){
 const active=db.prepare("SELECT id,title,status,eval_from,eval_to FROM experiments WHERE campaign_id=? AND status='running' ORDER BY id DESC").all(c);
 const prior=db.prepare("SELECT id,title,category,metric,target,status,result_json,review,reviewed_at FROM experiments WHERE campaign_id=? AND status IN ('target_met','target_missed','inconclusive') ORDER BY evaluated_at DESC,id DESC LIMIT 5").all(c);
 return {active,prior};
}
function proposalFor(action){
 const props={observe:['strategy','Manter campanha em observação','Verificar se a campanha atinge uma meta de eficiência sem alterar suas configurações.','Observar sem alterar campanha, criativos ou orçamento.'],hold:['strategy','Consolidar evidências da campanha','Verificar se os resultados permanecem compatíveis com a meta definida.','Manter configuração atual durante a janela.'],funnel:['landing','Investigar gargalo do funil','Uma alteração isolada na etapa indicada pode melhorar a métrica selecionada.','Definir uma única mudança manual e confirmar a execução no laboratório.'],review_zero:['offer','Investigar ausência de conversões','Uma revisão isolada de oferta ou checkout pode melhorar conversões após validação do rastreamento.','Validar pagamentos e escolher uma única intervenção manual.'],review_cpa:['strategy','Revisar eficiência de aquisição','Uma intervenção isolada pode aproximar o CPA da meta financeira.','Definir uma única mudança manual depois da conciliação.'],study_scale:['budget','Avaliar hipótese de escala','Uma mudança de investimento previamente aprovada pode manter o CPA dentro da meta.','Simular custos e aprovar manualmente antes de alterar qualquer orçamento.']};
 return props[action]||null;
}
function strategyDecision(e){
 const make=(action,title,priority,maturity,risk,why,next,gate)=>({action,title,priority,maturity,risk,why,next,gate});
 if(!e.rows||!e.todayRows||!e.fresh)return make('data','Verificar atualização dos dados','Alta','Insuficiente','Indeterminado','Não existe coleta recente e uniforme do dia para esta campanha.','Confirmar a origem e atualizar a coleta.','Dados atuais com horário verificável.');
 if(!e.complete||!e.oneSource)return make('tracking','Validar rastreamento e cobertura','Alta','Insuficiente','Alto','Compras, gastos ou cliques incompletos, moeda inválida ou fontes misturadas.','Conciliar Meta, landing page e pagamentos antes de decidir.','Métricas completas e fonte comparável.');
 if(e.workflow?.active?.length)return make('experiment_active','Acompanhar experimento em andamento','Normal','Em avaliação','Alto para mudanças paralelas','Existe uma avaliação ativa nesta campanha. Evite intervenções conflitantes.','Acompanhar a janela e registrar ocorrências no laboratório.','Concluir ou cancelar justificadamente o experimento antes de propor outra intervenção.');
 if(e.funnelIssue)return make('funnel','Investigar gargalo de conversão','Alta','Exploratória','Moderado',e.funnelIssue,'Testar a etapa indicada e registrar a hipótese.','Confirmar rastreamento e mudança em teste controlado.');
 if(!e.target)return make('target','Definir CPA alvo rentável','Média','Financeira pendente','Alto','Ainda não há meta financeira registrada para a campanha.','Preencher custos reais no simulador e salvar CPA alvo.','CPA alvo validado pelo responsável.');
 if(e.purchases===0&&e.spend>=3*e.target)return make('review_zero','Revisar investimento sem conversões','Alta','Sinal operacional','Alto','Gasto observado de pelo menos três CPAs alvo e zero compras explicitamente retornadas.','Confirmar vendas e atribuição; revisar oferta e criativos manualmente.','Conciliação financeira e hipótese registrada.');
 if(e.closedDays<3||e.clicks<100||e.closedPurchases<10)return make('observe','Manter em observação','Normal','Inicial','Alto para escalar','A janela não atingiu os requisitos mínimos de volume e dias encerrados.','Aguardar novas coletas sem declarar vencedor.','100 cliques, três dias encerrados e dez compras atribuídas, no mínimo.');
 if(e.cpa!==null&&e.cpa>e.target)return make('review_cpa','Revisar CPA acima da meta','Alta','Exploratória','Alto','CPA atribuído da janela recente supera a meta registrada.','Avaliar funil e criativos; verificar receita efetiva.','CPA compatível com margem e pagamentos conciliados.');
 if(e.closedDays>=7&&e.closedPurchases>=20&&e.intervalHigh!==null&&e.intervalHigh<=e.target&&e.cpa!==null&&e.cpa<=e.target*.85&&e.dailyStable)return make('study_scale','Estudar cenário de escala','Média','Estatística exploratória','Moderado a alto','CPA com folga de 15%, limite superior aproximado abaixo da meta e estabilidade nos dias observados.','Simular piora do CPA e avaliar manualmente a margem antes de qualquer ajuste.','Conciliar vendas reais; aprovar cenário e teste manual. Não é autorização para aumentar orçamento.');
 return make('hold','Manter e consolidar evidências','Normal','Exploratória','Moderado','Há observações, mas não há evidência suficiente para estudar escala com segurança.','Acompanhar dias encerrados e revisar dispersão do CPA.','Sete dias maduros, 20 compras, intervalo e estabilidade compatíveis com a meta.');
}
function strategyEvidence(c){
 const d=today(),from=dayShift(d,-6),end=dayShift(d,-3),matureFrom=dayShift(end,-6);
 const rs=learningRows(c.id,from,d),closed=learningRows(c.id,matureFrom,end),q=metrics(rs),cq=metrics(closed);
 const target=num(setting('target_cpa:'+c.id)),tr=rs.filter(r=>r.date===d),stamp=tr.reduce((a,r)=>r.at&&r.at>a?r.at:a,'');
 const sources=new Set([...rs,...closed].map(r=>r.source));
 const coherentToday=tr.length>0&&tr.every(x=>x.at===stamp&&x.source===tr[0].source);
 const e=closedEvidence(closed),interval=rateEstimate(e,7,20);
 const grouped=new Map();for(const row of closed){if(!grouped.has(row.date))grouped.set(row.date,[]);grouped.get(row.date).push(row)}
 const dailyStable=grouped.size===7&&target>0&&[...grouped.values()].every(g=>{const x=metrics(g);return x.cpa!==null&&x.cpa<=target*1.25});
 let funnelIssue=null;
 if(q.clicks.complete&&q.visits.complete&&q.clicks.value>=30&&q.visits.value/q.clicks.value<.6)funnelIssue='Menos de 60% dos cliques aparecem como visitas atribuídas.';
 else if(q.visits.complete&&q.checkouts.complete&&q.visits.value>=50&&q.checkouts.value/q.visits.value<.05)funnelIssue='Menos de 5% das visitas aparecem como checkouts atribuídos.';
 else if(q.checkouts.complete&&q.purchases.complete&&q.checkouts.value>=20&&q.purchases.value/q.checkouts.value<.2)funnelIssue='Menos de 20% dos checkouts aparecem como compras atribuídas.';
 return {from,to:d,matureFrom,matureTo:end,rows:rs.length,todayRows:tr.length,fresh:coherentToday&&!!stamp&&Date.now()-Date.parse(stamp)<=4*3600000,stamp:stamp||null,complete:q.currencyOK&&q.spend.complete&&q.purchases.complete&&q.clicks.complete&&q.impressions.complete,oneSource:sources.size===1&&![undefined,null].includes([...sources][0]),source:sources.size===1?[...sources][0]:null,target,spend:q.spend.complete&&q.currencyOK?q.spend.value:null,purchases:q.purchases.complete?q.purchases.value:null,clicks:q.clicks.complete?q.clicks.value:null,cpa:q.cpa,closedDays:e.days,closedPurchases:e.valid?e.purchases:null,intervalHigh:interval?.high??null,dailyStable,funnelIssue,workflow:workflowContext(c.id)};
}
function refreshStrategy(){
 const d=today();
 for(const c of campaigns().filter(x=>x.scope==='tracked')){
  const e=strategyEvidence(c),r=strategyDecision(e);
  db.prepare('INSERT OR IGNORE INTO strategy_recommendations(campaign_id,day,created_at,version,action,evidence_json,recommendation_json) VALUES(?,?,?,?,?,?,?)').run(c.id,d,now(),strategyVersion,r.action,JSON.stringify(e),JSON.stringify(r));
 }
}
function strategyPanel(campaign,list,form){
 const selected=list.filter(c=>c.scope==='tracked'&&(campaign==='all'||campaign===c.id));
 const ids=new Set(selected.map(c=>c.id)),history=db.prepare('SELECT * FROM strategy_recommendations ORDER BY id DESC LIMIT 500').all().filter(r=>ids.has(r.campaign_id));
 const reviews=history.filter(r=>['helpful','incorrect','inconclusive'].includes(r.review_status));
 const labels={unreviewed:'Não revisada',helpful:'Útil / adequada',incorrect:'Inadequada',inconclusive:'Inconclusiva'};
 const render=selected.map(c=>{
  const e=strategyEvidence(c),r=strategyDecision(e),wf=e.workflow;
  const rec=history.find(t=>t.campaign_id===c.id&&t.day===today()&&t.version===strategyVersion&&t.action===r.action);
  const linked=rec?db.prepare('SELECT experiment_id FROM experiment_links WHERE recommendation_id=?').get(rec.id):null;
  const proposal=proposalFor(r.action);
  const controls=linked?note('Experimento vinculado: '+expRef(linked.experiment_id)+' · consulte o Laboratório.'):proposal&&rec&&!wf.active.length?'<details><summary>Criar experimento a partir desta recomendação</summary>'+form('experiment_from_recommendation','<input type="hidden" name="id" value="'+rec.id+'">'+input('title','Nome do experimento',proposal[1],'text','required maxlength="120"')+select('category','Categoria',Object.entries(experimentCategories),proposal[0])+area('hypothesis','Hipótese',proposal[2])+area('planned_action','Ação planejada',proposal[3])+select('metric','Métrica principal',Object.entries(experimentMetrics),'cpa')+input('target','Meta numérica (confirme unidade)',e.target??'','number','required min="0.01" max="1000000" step="0.01"')+select('days','Dias completos',[3,5,7,14,30].map(n=>[String(n),n+' dias']),'7')+note('Cria apenas um plano vinculado à recomendação; não executa nem inicia o teste. Confirme a meta.'))+'</details>':r.action==='data'||r.action==='tracking'?note('Prioridade técnica: valide a coleta e o rastreamento antes de criar um teste de desempenho.'):r.action==='target'?note('Valide o CPA alvo no Financeiro antes de propor um teste de rentabilidade.'):'';
  const context=(wf.active.length?note('Teste ativo: '+wf.active.map(x=>expRef(x.id)+' · '+x.title+' · '+expState(x)).join(' | ')):'')+(wf.prior.length?table(['Experimento anterior','Métrica','Resultado observado','Revisão humana'],wf.prior.map(x=>cells([expRef(x.id)+' · '+x.title,experimentMetrics[x.metric]||x.metric,experimentStates[x.status],x.review||'Pendente']))):note('Ainda não há resultados de experimentos anteriores para esta campanha.'));
  return '<article class="signal"><small>'+esc(c.name||c.id)+' · Prioridade '+esc(r.priority)+'</small><h3>'+esc(r.title)+'</h3>'+compactMetrics([['Maturidade',r.maturity],['Risco da decisão',r.risk],['CPA observado',money(e.cpa)],['CPA alvo',money(e.target)],['Gasto recente',money(e.spend)],['Compras atribuídas',integer(e.purchases)],['Dias maduros',e.closedDays+'/7'],['Limite superior CPA',money(e.intervalHigh)]])+note(r.why)+note('Próximo passo: '+r.next)+note('Condição: '+r.gate)+note('Coleta do dia: '+timeFmt(e.stamp)+' · '+(e.source||'fonte não uniforme'))+context+controls+'</article>';
 }).join('');
 const items=history.slice(0,40).map(t=>{
  const r=JSON.parse(t.recommendation_json),e=JSON.parse(t.evidence_json);
  return '<details><summary>'+esc(r.title)+' · '+esc(labels[t.review_status]||t.review_status)+'<small>'+esc((list.find(c=>c.id===t.campaign_id)?.name||t.campaign_id)+' · '+timeFmt(t.created_at))+'</small></summary>'+note(r.why)+note(r.next)+compactMetrics([['CPA observado',money(e.cpa)],['CPA alvo registrado',money(e.target)],['Compras',integer(e.purchases)],['Gasto',money(e.spend)]])+form('strategy_review','<input type="hidden" name="id" value="'+t.id+'">'+select('review_status','Avaliação humana',Object.entries(labels),t.review_status)+area('review_note','Justificativa e resultado observado',t.review_note||''))+'</details>';
 }).join('');
 return block('Recomendação estratégica atual',note('Calculada independentemente do filtro de datas: últimos sete dias até hoje e sete dias maduros encerrados há pelo menos dois dias completos. Risco e prioridade são classificações qualitativas, não probabilidades. Nenhuma alteração na Meta.')+(render||note('Selecione uma campanha monitorada. Campanhas excluídas não recebem recomendações.')))+block('Memória das recomendações','<div class="grid">'+card('Registros recentes',integer(history.length))+card('Revisões humanas',integer(reviews.length))+card('Consideradas úteis',integer(reviews.filter(x=>x.review_status==='helpful').length))+card('Consideradas inadequadas',integer(reviews.filter(x=>x.review_status==='incorrect').length))+'</div>'+note('Fotografia automática da primeira ocorrência de cada ação por campanha e dia. A recomendação atual é recalculada ao abrir a página. Avaliação humana não equivale a acurácia preditiva. Use Aprendizado para avaliar hipóteses prospectivas.')+(items||note('Aguardando primeiro registro automático.')));
}
const experimentCategories=Object.freeze({creative:'Criativos',audience:'Público',budget:'Orçamento',landing:'Landing page',offer:'Oferta e checkout',strategy:'Estratégia'});
const experimentMetrics=Object.freeze({cpa:'CPA Meta (R$) ≤',roas:'ROAS Meta (x) ≥',ctr:'CTR de link (%) ≥',cpc:'CPC de link (R$) ≤',purchases:'Compras atribuídas ≥',checkouts:'Checkouts Meta ≥',conversion:'Compras / visitas (%) ≥'});
const experimentMetricKeys=Object.freeze({cpa:['spend','purchases'],roas:['spend','revenue','purchases'],ctr:['clicks','impressions'],cpc:['spend','clicks'],purchases:['purchases'],checkouts:['checkouts'],conversion:['purchases','visits']});
const experimentStates=Object.freeze({planned:'Planejado',running:'Em andamento',target_met:'Meta atingida',target_missed:'Meta não atingida',inconclusive:'Inconclusivo',cancelled:'Cancelado'});
const expFmt=(k,v)=>v===null||v===undefined?'—':['cpa','cpc'].includes(k)?money(v):k==='roas'?v.toFixed(2)+'x':['ctr','conversion'].includes(k)?pct(v/100):integer(v);
function expEvidence(c,from,to,metric){
 const rs=learningRows(c,from,to),q=metrics(rs),days=new Set(rs.map(r=>r.date)).size,expected=Math.round((Date.parse(to+'T12:00:00Z')-Date.parse(from+'T12:00:00Z'))/86400000)+1;
 const sources=[...new Set(rs.map(r=>r.source))],source=sources.length===1?sources[0]:null;
 const known=k=>q[k].complete?q[k].value:null;
 const required=experimentMetricKeys[metric]||[];
 const coverage=days===expected&&!!source&&required.length>0&&required.every(k=>q[k].complete)&&(!required.some(k=>k==='spend'||k==='revenue')||q.currencyOK);
 const raw={cpa:q.cpa,roas:q.roas,ctr:q.ctr===null?null:100*q.ctr,cpc:q.cpc,purchases:known('purchases'),checkouts:known('checkouts'),conversion:q.purchases.complete&&q.visits.complete&&q.visits.value>0?100*q.purchases.value/q.visits.value:null};
 return {from,to,days,expected,source,coverage,value:coverage?raw[metric]:null,spend:q.currencyOK?known('spend'):null,impressions:known('impressions'),clicks:known('clicks'),visits:known('visits'),purchases:known('purchases'),checkouts:known('checkouts'),cpa:q.cpa,roas:q.roas,ctr:raw.ctr,cpc:q.cpc};
}
function expOutcome(e,metric,target){
 if(!e.coverage)return {status:'inconclusive',reason:'Cobertura incompleta ou fontes diferentes na janela.'};
 if(metric==='cpa'&&e.purchases===0&&e.spend>=3*target)return {status:'target_missed',reason:'Zero compras explicitamente retornadas e gasto de pelo menos três vezes o CPA alvo.'};
 if(e.value===null)return {status:'inconclusive',reason:'Métrica não calculável.'};
 if((['cpa','roas'].includes(metric)&&!(e.purchases>=10))||(metric==='ctr'&&!(e.impressions>=1000))||(metric==='cpc'&&!(e.clicks>=30))||(metric==='conversion'&&!(e.visits>=100&&e.purchases>=10)))return {status:'inconclusive',reason:'Amostra abaixo do mínimo operacional definido para a métrica.'};
 return {status:(['cpa','cpc'].includes(metric)?e.value<=target:e.value>=target)?'target_met':'target_missed',reason:'Meta observada comparada à janela fixa. Não demonstra causalidade.'};
}
function refreshExperiments(){
 const d=today(),cutoff=dayShift(d,-3);
 tx(()=>{for(const e of db.prepare("SELECT e.* FROM experiments e JOIN campaigns c ON c.id=e.campaign_id WHERE e.status='running' AND e.eval_to<=? AND c.scope='tracked'").all(cutoff)){
  const result=expEvidence(e.campaign_id,e.eval_from,e.eval_to,e.metric);
  if(!result.coverage&&e.eval_to>dayShift(d,-10))continue;
  const outcome=expOutcome(result,e.metric,e.target);
  db.prepare("UPDATE experiments SET status=?,result_json=?,evaluated_at=? WHERE id=? AND status='running'").run(outcome.status,JSON.stringify({...result,reason:outcome.reason}),now(),e.id);experimentEvent(e.id,'evaluated',experimentStates[outcome.status]+' · '+outcome.reason);
 }});
}
function expState(e){return e.status==='running'?(today()<e.eval_from?'Agendado':today()>e.eval_to?'Em avaliação':'Em andamento'):experimentStates[e.status]||e.status}
function experimentRows(campaign,list){
 const allowed=new Set(list.filter(c=>campaign==='all'?c.scope==='tracked':campaign==='excluded'?c.scope==='excluded':c.id===campaign).map(c=>c.id));
 return db.prepare('SELECT * FROM experiments ORDER BY id DESC').all().filter(e=>allowed.has(e.campaign_id));
}
function experimentPanel(campaign,list,form,readOnly=false){
 const rows=experimentRows(campaign,list),tracked=list.filter(c=>c.scope==='tracked'),eligible=rows.filter(e=>['target_met','target_missed'].includes(e.status)),met=eligible.filter(e=>e.status==='target_met').length;
 const options=tracked.map(c=>[c.id,c.name||c.id]),current=tracked.find(c=>c.id===campaign)||tracked[0];
 const active=rows.filter(e=>e.status==='running'),finished=rows.filter(e=>['target_met','target_missed','inconclusive'].includes(e.status));
 const stats='<div class="grid">'+[['Experimentos',rows.length],['Planejados',rows.filter(e=>e.status==='planned').length],['Em andamento',active.filter(e=>today()<=e.eval_to).length],['Em avaliação',active.filter(e=>today()>e.eval_to).length],['Meta atingida',met],['Meta não atingida',eligible.length-met],['Inconclusivos',rows.filter(e=>e.status==='inconclusive').length],['Taxa de metas atingidas',eligible.length?pct(met/eligible.length):'—']].map(([k,v])=>card(k,v)).join('')+'</div>';
 const categories='<div class="experiment-categories">'+Object.entries(experimentCategories).map(([k,v])=>'<div><b>'+esc(v)+'</b><small>'+esc({creative:'Gancho, formato, narração',audience:'Segmentação e público',budget:'Investimento e distribuição',landing:'Copy, CTA e experiência',offer:'Preço, bônus e checkout',strategy:'Manutenção e observação'}[k])+'</small></div>').join('')+'</div>';
 const create=tracked.length?form('experiment_create',input('title','Nome do experimento','','text','required maxlength="120"')+'<div class="fields">'+select('campaign_id','Campanha',options,current?.id)+select('category','Categoria',Object.entries(experimentCategories),'strategy')+'</div>'+area('hypothesis','Hipótese verificável')+area('planned_action','Ação planejada (uma variável ou observação)')+'<div class="fields">'+select('metric','Métrica principal',Object.entries(experimentMetrics),'cpa')+input('target','Meta numérica','','number','required min="0.01" max="1000000" step="0.01"')+select('days','Dias completos de avaliação',[3,5,7,14,30].map(n=>[String(n),n+' dias']),'7')+'</div>'+note('CPA e CPC: limite máximo em reais. CTR e conversão: percentual (ex.: 2 significa 2%). ROAS: múltiplo. Compras e checkouts: quantidade inteira na janela. Salvar cria um plano, não altera a Meta.')):note('Nenhuma campanha monitorada disponível.');
 const items=rows.filter(e=>!readOnly||finished.includes(e)).map(e=>{
  const b=e.baseline_json?JSON.parse(e.baseline_json):null,r=e.result_json?JSON.parse(e.result_json):null;
  const same=b?.coverage&&r?.coverage&&b.source===r.source&&b.expected===r.expected&&b.value!==null&&r.value!==null;
  const compare=same?expFmt(e.metric,r.value-b.value):'—';
  const actions=readOnly?'':e.status==='planned'?form('experiment_start','<input type="hidden" name="id" value="'+e.id+'">'+area('actual_action','Confirme a ação realmente executada ou que iniciou apenas observação')+note('A avaliação inicia amanhã. A linha de base são os mesmos dias de duração, terminando há três dias.')):'';
  const cancel=!readOnly&&['planned','running'].includes(e.status)?form('experiment_cancel','<input type="hidden" name="id" value="'+e.id+'">'+area('review','Justificativa do cancelamento')+note('Cancela apenas o registro interno.')):'';
  const review=!readOnly&&finished.includes(e)?form('experiment_review','<input type="hidden" name="id" value="'+e.id+'">'+area('review','Revisão humana, contexto e aprendizado',e.review||'')):'';
  return '<details class="experiment-item"><summary><span>EXP-'+String(e.id).padStart(3,'0')+' · '+esc(e.title)+'</span><small>'+esc(expState(e))+'</small></summary>'+note((list.find(c=>c.id===e.campaign_id)?.name||e.campaign_id)+' · '+experimentCategories[e.category]+' · '+experimentMetrics[e.metric]+' '+expFmt(e.metric,e.target))+(expLink(e.id)!==null?note('Origem: recomendação #'+expLink(e.id)):'')+note('Hipótese: '+e.hypothesis)+note('Plano: '+e.planned_action)+(e.actual_action?note('Execução informada: '+e.actual_action):'')+note(e.eval_from?'Avaliação: '+e.eval_from+' a '+e.eval_to:'Ainda não iniciado.')+compactMetrics([['Linha de base',expFmt(e.metric,b?.value)],['Resultado',expFmt(e.metric,r?.value)],['Diferença (mesma duração/fonte)',compare],['Cobertura anterior',b?b.days+'/'+b.expected:'—'],['Cobertura observada',r?r.days+'/'+r.expected:'—'],['Fonte observada',r?.source||'—']])+table(['Indicador','Antes','Depois'],[['Investimento',money(b?.spend),money(r?.spend)],['Impressões',integer(b?.impressions),integer(r?.impressions)],['CTR',expFmt('ctr',b?.ctr),expFmt('ctr',r?.ctr)],['CPC',money(b?.cpc),money(r?.cpc)],['Checkouts',integer(b?.checkouts),integer(r?.checkouts)],['Compras',integer(b?.purchases),integer(r?.purchases)],['CPA',money(b?.cpa),money(r?.cpa)],['ROAS',expFmt('roas',b?.roas),expFmt('roas',r?.roas)]].map(cells))+(r?note(r.reason):'')+(e.review?note('Revisão: '+e.review):'')+actions+cancel+review+'</details>';
 }).join('');
 if(readOnly)return block('Aprendizado · experimentos concluídos',note('Resultados provenientes do Laboratório de testes, sem duplicar registros. Metas atingidas não são prova de causalidade.')+items+(items?'':note('Nenhum experimento concluído.')));
 return block('Painel de experimentos',stats+note('Contadores do histórico da campanha selecionada; a janela de avaliação de cada experimento é independente do filtro de datas.'))+block('Categorias de teste',categories)+block('Novo experimento',create)+block('Experimentos e resultados',items||note('Nenhum experimento registrado.'));
}
function workflowHistory(campaign,list){
 const rows=experimentRows(campaign,list);
 const events=rows.flatMap(e=>{
  const saved=db.prepare('SELECT * FROM experiment_events WHERE experiment_id=? ORDER BY at,id').all(e.id);
  const inferred=[];
  if(!saved.some(x=>x.kind==='created'))inferred.push({at:e.created_at,kind:'created',detail:e.planned_action});
  if(e.started_at&&!saved.some(x=>x.kind==='started'))inferred.push({at:e.started_at,kind:'started',detail:e.actual_action});
  if(e.evaluated_at&&!saved.some(x=>x.kind==='evaluated'))inferred.push({at:e.evaluated_at,kind:'evaluated',detail:experimentStates[e.status]});
  if(e.reviewed_at&&!saved.some(x=>x.kind==='reviewed'||x.kind==='cancelled'))inferred.push({at:e.reviewed_at,kind:e.status==='cancelled'?'cancelled':'reviewed',detail:e.review});
  return [...saved,...inferred].map(x=>({...x,exp:e}));
 }).sort((a,b)=>String(b.at).localeCompare(String(a.at)));
 const labels={created:'Plano registrado',started:'Execução informada',evaluated:'Avaliação automática',reviewed:'Revisão humana',cancelled:'Cancelado'};
 return block('Linha do tempo automática dos experimentos',note('Histórico integral da campanha selecionada. Eventos do laboratório aparecem aqui automaticamente; decisões avulsas continuam abaixo.')+table(['Horário Brasília','Campanha','Experimento','Evento','Registro'],events.slice(0,300).map(x=>cells([timeFmt(x.at),list.find(c=>c.id===x.exp.campaign_id)?.name||x.exp.campaign_id,expRef(x.exp.id)+' · '+x.exp.title,labels[x.kind]||x.kind,x.detail]))));
}
const managerStatus={proposed:'Aguardando aprovação',approved:'Aprovada · acompanhamento',awaiting_execution:'Aprovada · execução manual pendente',monitoring:'Em acompanhamento',resolved:'Concluída',declined:'Solicitada revisão',superseded:'Substituída por análise mais recente'};
const managerActions={data:'Manter sem alterações · atualizar dados',tracking:'Manter sem alterações · validar rastreamento',experiment_active:'Manter experimento em acompanhamento',target:'Manter · definir CPA rentável',observe:'Manter em observação',hold:'Manter e consolidar',funnel:'Investigar gargalo',review_zero:'Revisar ausência de conversões',review_cpa:'Revisar eficiência',study_scale:'Estudar escala'};
function managerEvent(id,kind,detail){db.prepare('INSERT INTO manager_events(decision_id,at,kind,detail) VALUES(?,?,?,?)').run(id,now(),kind,clean(detail,2000))}
function managerProposal(e,r){
 const p=proposalFor(r.action);if(!p||!e.target||e.workflow.active.length)return null;
 const previous=e.workflow.prior.find(x=>x.category===p[0]&&x.metric==='cpa'&&x.status==='target_missed');
 return {category:p[0],title:p[1],hypothesis:p[2],action:p[3],metric:'cpa',target:e.target,days:7,observation:['observe','hold'].includes(r.action),caution:previous?'Meta anterior não atingida em '+expRef(previous.id)+'. Revise a hipótese antes de repetir uma intervenção.':null};
}
function managerSnapshots(c,date=today()){
 const rs=db.prepare("SELECT r.id,r.at,r.source FROM runs r WHERE r.kind='insights' AND r.status='success' AND r.source='supermetrics' AND EXISTS(SELECT 1 FROM observations o WHERE o.run_id=r.id AND o.campaign_id=? AND o.date=?) ORDER BY r.at DESC LIMIT 12").all(c,date);
 const seen=new Set(),out=[];
 for(const r of rs){if(seen.has(r.at))continue;seen.add(r.at);if(new Intl.DateTimeFormat('sv-SE',{timeZone:'America/Sao_Paulo'}).format(new Date(r.at))!==date)continue;
  out.push({...r,rows:db.prepare('SELECT * FROM observations WHERE run_id=? AND campaign_id=? AND date=? ORDER BY ad_id').all(r.id,c,date)});if(out.length===3)break;
 }return out.reverse();
}
function managerInterval(a,b,ad=null){
 if(!a||!b||a.source!==b.source||Date.parse(b.at)<=Date.parse(a.at))return null;
 const pick=x=>x.rows.filter(r=>!ad||r.ad_id===ad),ar=pick(a),br=pick(b);
 if(!ar.length||ar.length!==br.length||ar.some((r,i)=>r.ad_id!==br[i].ad_id||r.currency!=='BRL'||br[i].currency!=='BRL'))return null;
 const delta=br.map((r,i)=>{const v={currency:'BRL'};for(const k of metricKeys){const x=ar[i][k],y=r[k];v[k]=Number.isFinite(x)&&Number.isFinite(y)&&y>=x?y-x:null}return v});
 const q=metrics(delta);return {from:a.at,to:b.at,minutes:(Date.parse(b.at)-Date.parse(a.at))/60000,q};
}
function managerTrend(snapshots,ad=null){
 const last=managerInterval(snapshots.at(-2),snapshots.at(-1),ad),prev=managerInterval(snapshots.at(-3),snapshots.at(-2),ad);
 if(!last||!prev)return {last,prev,label:'Aguardando três coletas comparáveis do dia',ctr:null,cpc:null};
 const a=prev.q,b=last.q;
 const ctr=a.impressions.complete&&b.impressions.complete&&a.impressions.value>=100&&b.impressions.value>=100&&a.ctr>0&&b.ctr!==null?(b.ctr-a.ctr)/a.ctr:null;
 const cpc=a.clicks.complete&&b.clicks.complete&&a.clicks.value>=10&&b.clicks.value>=10&&a.cpc>0&&b.cpc!==null?(b.cpc-a.cpc)/a.cpc:null;
 let label='Sem amostra suficiente para tendência';
 if(ctr!==null||cpc!==null){const worse=(ctr!==null&&ctr<=-.25)||(cpc!==null&&cpc>=.25),better=(ctr!==null&&ctr>=.25)||(cpc!==null&&cpc<=-.25);label=worse&&better?'Sinais mistos de tráfego':worse?'Piora exploratória de tráfego':better?'Melhora exploratória de tráfego':'Sem variação relevante observada'}
 return {last,prev,label,ctr,cpc};
}
function managerTrendPanel(snapshots){
 const t=managerTrend(snapshots),format=(x)=>x?timeFmt(x.from)+' → '+timeFmt(x.to):'—';
 const rows=[['Investimento',x=>displayMoney(x.q,'spend')],['Impressões',x=>display(x.q.impressions)],['Cliques',x=>display(x.q.clicks)],['CTR',x=>pct(x.q.ctr)],['CPC',x=>money(x.q.cpc)],['Checkouts',x=>display(x.q.checkouts)],['Compras',x=>display(x.q.purchases)]];
 return block('Evolução entre coletas',note(t.label)+table(['Indicador','Intervalo anterior','Último intervalo'],[['Horário',format(t.prev),format(t.last)],...rows.map(([k,f])=>[k,t.prev?f(t.prev):'—',t.last?f(t.last):'—'])].map(cells))+compactMetrics([['Variação relativa CTR',pct(t.ctr)],['Variação relativa CPC',pct(t.cpc)]])+note('Diferenças de acumulados do mesmo dia e fonte, com mesmos anúncios observados. Valores ausentes ou revisões negativas não viram zero. Conversões incrementais podem refletir atraso de atribuição. Tendências de tráfego são exploratórias: não autorizam pausa ou escala.'));
}
function managerPeerContext(c){
 const cohort=clean(setting('learning_cohort:'+c.id),80).trim().toLowerCase();
 if(!cohort)return {rows:[],note:'Sem grupo de campanhas comparáveis definido. Não transferimos conclusões entre ofertas ou públicos diferentes.'};
 const peers=campaigns().filter(x=>x.scope==='tracked'&&x.id!==c.id&&clean(setting('learning_cohort:'+x.id),80).trim().toLowerCase()===cohort&&c.objective&&x.objective===c.objective);
 const end=dayShift(today(),-3),start=dayShift(end,-27),own=closedEvidence(learningRows(c.id,start,end));
 const rows=peers.flatMap(x=>{const q=closedEvidence(learningRows(x.id,start,end));if(!q.valid||q.source!==own.source||q.days<7||q.purchases<10)return [];const ex=db.prepare("SELECT id,title,category,metric,target,status FROM experiments WHERE campaign_id=? AND status IN ('target_met','target_missed') AND reviewed_at IS NOT NULL ORDER BY evaluated_at DESC LIMIT 5").all(x.id);return ex.map(z=>({...z,campaign:x.name||x.id}))});
 return {rows,note:rows.length?'Resultados revisados de pares explicitamente comparáveis, usados apenas como contexto; não demonstram causalidade nem liberam escala.':'Ainda não há pares com evidência madura, fonte e objetivo compatíveis e experimentos revisados.'};
}
function conversionEvidence(c,e,q){
 const list=campaigns(),own=funnelSummary(e.from,e.to,c.id,list),all=funnelSummary(e.from,e.to,'all',list);
 const lastFunnel=setting('funnel_last_at')||null,lastPayment=setting('kiwify_last_at')||null,pix=pixEvidence(e.from,e.to);
 const sales=db.prepare('SELECT * FROM kiwify_orders WHERE approved_day BETWEEN ? AND ?').all(e.from,e.to);
 const active=sales.filter(x=>!x.terminal_status);
 const gross=sales.length&&sales.every(x=>x.gross_cents!=null)?sales.reduce((n,x)=>n+x.gross_cents,0)/100:null;
 const coverage=Object.fromEntries(metricKeys.map(k=>[k,{known:q[k].value,complete:q[k].complete}]));
 return {coverage,pix,own:{...own,unattributed:all.unknown,last:lastFunnel},payments:{configured:kiwifyReady(),last:lastPayment,approved:sales.length,active:active.length,gross},currencyOK:q.currencyOK,oneSource:e.oneSource,fresh:e.fresh};
}
function managerConversionPanel(e,q,v){
 const fraction=(n,d)=>q[n].complete&&q[d].complete&&q[d].value>0?ratio(q[n].value,q[d].value):null;
 const stages=[['Clique → visita','visits','clicks',30,.6,'Verificar carregamento, destino e evento de visualização.'],['Visita → checkout','checkouts','visits',50,.05,'Revisar proposta, CTA e disparo de InitiateCheckout.'],['Checkout → compra','purchases','checkouts',20,.2,'Verificar pagamentos aprovados e atribuição.']];
 const checks=[];
 if(!e.fresh)checks.push('Atualizar a coleta antes de interpretar o desempenho.');
 if(!q.currencyOK||!e.oneSource)checks.push('Validar moeda e uniformidade da fonte.');
 if(!q.purchases.complete)checks.push('Compras Meta não retornadas integralmente: consultar pagamentos e verificar o evento Purchase; ausência pode ser legítima em uma campanha sem conversões.');
 if(!q.revenue.complete)checks.push('Receita atribuída incompleta: não interpretar ROAS ausente como zero.');
 if(!v.own.sessions)checks.push(v.own.unattributed?'Há sessões sem campanha identificada. Verificar parâmetros de campanha e atribuição da landing.':'Nenhuma sessão própria atribuída à campanha na janela. Verificar envio dos eventos e parâmetros de campanha.');
 if(!v.payments.configured)checks.push('Recebimento Kiwify não configurado.');
 else if(!v.payments.last)checks.push('Kiwify configurada, mas ainda sem evento real recebido. Conferir vendas e Pix diretamente no checkout; testes autenticados não comprovam recebimento real.');
 else if(!v.payments.approved)checks.push('Nenhum pagamento aprovado recebido nesta janela; a cobertura do webhook não é comprovadamente completa.');
 if(v.pix.unconfirmed>0)checks.push(integer(v.pix.unconfirmed)+' Pix sem aprovação recebida na operação. Conferir situação na Kiwify; não atribuir à campanha nem contar como venda.');
 const coverageRows=Object.entries(v.coverage).map(([k,x])=>cells([({spend:'Investimento',impressions:'Impressões',clicks:'Cliques',visits:'Visitas',checkouts:'Checkouts',purchases:'Compras',revenue:'Receita'})[k],x.known===null?'Não retornado':x.complete?'Completo nas linhas recebidas':'Parcial',x.known===null?'—':(['spend','revenue'].includes(k)?(v.currencyOK?money(x.known):'Moeda não validada'):integer(x.known))]));
 const stageRows=stages.map(([label,n,d,min,threshold,action])=>{
  const rate=fraction(n,d),enough=rate!==null&&q[d].value>=min;
  const status=rate===null?'Cobertura insuficiente':!enough?'Amostra inicial':rate<threshold?'Possível gargalo':'Sem alerta neste critério';
  return cells([label,pct(rate),status,enough&&rate<threshold?action:rate===null?'Validar dados antes de interpretar.':'Acompanhar novas coletas.']);
 });
 return block('Diagnóstico de conversão e qualidade dos dados',note('Janela de decisão: '+e.from+' a '+e.to+'. Meta, landing e Kiwify são fontes distintas. Não somar nem atribuir pagamentos a campanhas sem vínculo verificável.')+
 compactMetrics([['Visitas Meta',display(q.visits)],['Checkouts Meta',display(q.checkouts)],['Compras Meta',display(q.purchases)],['Sessões próprias atribuídas',v.own.sessions?integer(v.own.sessions):'—'],['Saídas próprias para checkout',v.own.sessions?integer(v.own.checkout):'—'],['Pagamentos recebidos (operação)',v.payments.approved?integer(v.payments.approved):'Nenhum registro'],['Receita aprovada recebida (operação)',money(v.payments.gross)],['Último evento Kiwify',timeFmt(v.payments.last)],['Pix gerados recebidos (operação)',integer(v.pix.generated)],['Pix sem aprovação recebida',integer(v.pix.unconfirmed)]])+
 table(['Etapa Meta','Taxa','Diagnóstico','Próxima verificação'],stageRows)+note('Limites de triagem: 60%, 5% e 20%, com denominadores mínimos de 30, 50 e 20. São critérios operacionais, não benchmarks nem causalidade.')+
 (checks.length?'<h3>Verificações prioritárias</h3>'+checks.map(x=>note('• '+x)).join(''):note('Sem alertas de cobertura nos critérios avaliados.'))+
 fold('Cobertura de cada indicador',table(['Indicador','Cobertura','Valor conhecido'],coverageRows)+note('Completo significa que o campo foi retornado para todas as linhas observadas; não prova cobertura de todos os anúncios ou pagamentos.')));
}
function managerAnalysis(c){
 const e=strategyEvidence(c),r=strategyDecision(e),proposal=managerProposal(e,r);
 const q=metrics(learningRows(c.id,e.from,e.to));
 const missing=[['spend','investimento'],['impressions','impressões'],['clicks','cliques'],['visits','visitas'],['checkouts','checkouts'],['purchases','compras'],['revenue','receita']].filter(([k])=>!q[k].complete).map(([,label])=>label);
 if(r.action==='tracking')r.why='Cobertura incompleta: '+(missing.join(', ')||'nenhum campo identificado')+(!q.currencyOK?' · moeda não validada':'')+(!e.oneSource?' · fontes não uniformes':'')+'. Ausência de dados não comprova ausência de vendas.';
 const conversion=conversionEvidence(c,e,q);
 const peer=managerPeerContext(c);if(proposal&&peer.rows.length)proposal.peerContext=peer.rows.map(x=>x.campaign+' · '+expRef(x.id)+' · '+experimentStates[x.status]).join(' | ');
 const fingerprint=createHash('sha256').update(JSON.stringify([c.id,e.stamp,e.target,r.action,e.workflow.active.map(x=>x.id),e.workflow.prior.map(x=>[x.id,x.status,x.reviewed_at]),e.complete,e.oneSource,e.fresh,q.spend.value,q.clicks.value,q.visits.value,q.checkouts.value,q.purchases.value,q.revenue.value])).digest('hex');
 return {e,r,proposal,q,fingerprint,peer,conversion};
}
function managerEnsure(c){
 const {e,r,proposal,fingerprint,conversion}=managerAnalysis(c);
 return tx(()=>{
  let row=db.prepare('SELECT * FROM manager_decisions WHERE fingerprint=?').get(fingerprint);
  const ongoing=db.prepare("SELECT * FROM manager_decisions WHERE campaign_id=? AND action=? AND status='approved' ORDER BY id DESC LIMIT 1").get(c.id,r.action);
  if(ongoing&&['data','tracking','target','experiment_active'].includes(r.action))row=ongoing;
  const older=db.prepare("SELECT * FROM manager_decisions WHERE campaign_id=? AND fingerprint<>? AND status IN ('proposed','approved','awaiting_execution')").all(c.id,fingerprint);
  for(const old of older){
   if(old.id===row?.id)continue;
   if(old.status==='awaiting_execution'&&old.action===r.action&&e.fresh&&e.complete&&e.oneSource&&proposal&&JSON.parse(old.proposal_json||'null')?.target===proposal.target)continue;
   const technical=['data','tracking','target'].includes(old.action);
   const newObservation=!!e.stamp&&e.fresh&&Date.parse(e.stamp)>Date.parse(old.approved_at||old.created_at);
   const fixed=old.action==='data'?newObservation:old.action==='tracking'?newObservation&&e.complete&&e.oneSource:old.action==='target'?!!e.target:false;
   if(old.status==='approved'&&technical&&!fixed)continue;
   const status=old.status==='approved'&&technical&&fixed?'resolved':'superseded';
   if(status==='resolved'&&e.stamp)db.prepare('INSERT OR IGNORE INTO manager_checks(decision_id,stamp,checked_at,result,evidence_json) VALUES(?,?,?,?,?)').run(old.id,e.stamp,now(),'Condição técnica atendida',JSON.stringify({...e,conversion}));
   db.prepare('UPDATE manager_decisions SET status=?,updated_at=? WHERE id=?').run(status,now(),old.id);
   managerEvent(old.id,status,status==='resolved'?'Condição técnica confirmada pela nova análise.':'Análise atualizada; proposta anterior preservada no histórico.');
  }
  if(!row){const result=db.prepare('INSERT INTO manager_decisions(campaign_id,fingerprint,created_at,action,evidence_json,decision_json,proposal_json,updated_at) VALUES(?,?,?,?,?,?,?,?)').run(c.id,fingerprint,now(),r.action,JSON.stringify(e),JSON.stringify(r),proposal?JSON.stringify(proposal):null,now());const id=Number(result.lastInsertRowid);managerEvent(id,'generated',r.title);row=db.prepare('SELECT * FROM manager_decisions WHERE id=?').get(id);}
  const tracked=db.prepare("SELECT * FROM manager_decisions WHERE campaign_id=? AND status IN ('approved','awaiting_execution','monitoring')").all(c.id);
  for(const d of tracked){if(!e.stamp||!e.fresh||Date.parse(e.stamp)<Date.parse(d.approved_at||d.created_at))continue;
   const result=d.action==='data'?(e.fresh?'Coleta atualizada':'Aguardando coleta'):d.action==='tracking'?(e.complete&&e.oneSource?'Cobertura mínima confirmada':'Cobertura ainda incompleta'):d.action==='target'?(e.target?'CPA alvo definido':'CPA alvo pendente'):'Acompanhamento em andamento';
   db.prepare('INSERT OR IGNORE INTO manager_checks(decision_id,stamp,checked_at,result,evidence_json) VALUES(?,?,?,?,?)').run(d.id,e.stamp,now(),result,JSON.stringify({...e,conversion}));
  }
  return row;
 });
}
function refreshManager(){
 for(const c of campaigns().filter(x=>x.scope==='tracked'))managerEnsure(c);
 tx(()=>{for(const d of db.prepare("SELECT d.id,e.status,e.result_json FROM manager_decisions d JOIN experiments e ON e.id=d.experiment_id WHERE d.status='monitoring' AND e.status IN ('target_met','target_missed','inconclusive','cancelled')").all()){
  db.prepare("UPDATE manager_decisions SET status='resolved',updated_at=? WHERE id=?").run(now(),d.id);managerEvent(d.id,'resolved',experimentStates[d.status]||d.status);
 }});
}
function startManagerExperiment(d,p,actual){
 const c=d.campaign_id,day=today(),from=dayShift(day,1),to=dayShift(day,p.days),baseTo=dayShift(day,-3),baseFrom=dayShift(baseTo,1-p.days);
 if(db.prepare("SELECT 1 FROM experiments WHERE campaign_id=? AND status='running'").get(c)||db.prepare("SELECT 1 FROM learning_trials WHERE campaign_id=? AND status='pending' AND eval_from<=? AND eval_to>=?").get(c,to,from))throw Error('Já existe avaliação ativa. Nenhum experimento duplicado foi criado.');
 const base=expEvidence(c,baseFrom,baseTo,p.metric);
 const result=db.prepare("INSERT INTO experiments(campaign_id,title,category,hypothesis,planned_action,metric,target,days,status,created_at,started_at,actual_action,base_from,base_to,baseline_json,eval_from,eval_to) VALUES(?,?,?,?,?,?,?,?,'running',?,?,?,?,?,?,?,?)").run(c,p.title,p.category,p.hypothesis,p.action,p.metric,p.target,p.days,now(),now(),actual,baseFrom,baseTo,JSON.stringify(base),from,to);
 const id=Number(result.lastInsertRowid);experimentEvent(id,'created','Gerado automaticamente pela decisão #'+d.id);experimentEvent(id,'started',actual);
 db.prepare("UPDATE manager_decisions SET status='monitoring',experiment_id=?,updated_at=? WHERE id=?").run(id,now(),d.id);managerEvent(d.id,'monitoring',expRef(id)+' · '+from+' a '+to);
}
function managerManage(a,f,id){
 if(!/^\d+$/.test(id||''))throw Error('Decisão inválida.');
 const d=db.prepare('SELECT * FROM manager_decisions WHERE id=?').get(Number(id)),c=d&&campaigns().find(x=>x.id===d.campaign_id&&x.scope==='tracked');
 if(!d||!c)throw Error('Decisão indisponível.');
 const {e,r,proposal,fingerprint}=managerAnalysis(c);
 const comment=clean(f.get('comment'),2000).trim();
 if(a==='manager_review'){
  if(d.status!=='proposed'||d.fingerprint!==fingerprint||!comment)throw Error('Atualize a decisão e informe o motivo da revisão.');
  tx(()=>{db.prepare("UPDATE manager_decisions SET status='declined',review_note=?,updated_at=? WHERE id=?").run(comment,now(),d.id);managerEvent(d.id,'declined',comment)});return;
 }
 if(a==='manager_approve'){
  if(d.status!=='proposed'||d.fingerprint!==fingerprint)throw Error('A decisão mudou. Atualize antes de aprovar.');
  tx(()=>{db.prepare("UPDATE manager_decisions SET status=?,approved_at=?,updated_at=? WHERE id=?").run(proposal&&!proposal.observation?'awaiting_execution':'approved',now(),now(),d.id);managerEvent(d.id,'approved','Decisão aprovada pelo responsável. Nenhuma alteração enviada à Meta.');
   if(proposal?.observation)startManagerExperiment(d,proposal,'Observação aprovada; nenhuma alteração externa solicitada.');
  });return;
 }
 if(a==='manager_confirm'){
  const p=JSON.parse(d.proposal_json||'null');
  if(d.status!=='awaiting_execution'||!comment||!p||!proposal||p.target!==proposal.target||r.action!==d.action||!e.fresh||!e.complete||!e.oneSource)throw Error('Execução não confirmável: verifique dados, meta e recomendação atuais.');
  tx(()=>{managerEvent(d.id,'execution_confirmed',comment);startManagerExperiment(d,p,comment)});return;
 }
 throw Error('Operação inválida.');
}
function managerCreativeRows(c,e,snapshots){
 const current=learningRows(c.id,e.from,e.to),mature=learningRows(c.id,e.matureFrom,e.matureTo),groups=new Map();
 for(const x of current){if(!groups.has(x.ad_id))groups.set(x.ad_id,[]);groups.get(x.ad_id).push(x)}
 const ads=new Map(allAds().map(x=>[x.id,x])),base=metrics(current);
 return [...groups].map(([id,rs])=>{const q=metrics(rs),old=mature.filter(x=>x.ad_id===id),evidence=closedEvidence(old),est=rateEstimate(evidence,3,20);
 let action='Manter · amostra inicial',reason='Sem evidência comercial suficiente para classificar vencedor.';
 if(!e.fresh){action='Aguardar coleta';reason='Dados desatualizados.'}
 else if(!e.complete||!e.oneSource||!q.purchases.complete){action='Manter · validar conversões';reason='Cobertura incompleta; cliques não comprovam vendas.'}
 else if(e.workflow.active.length){action='Manter durante teste';reason='Evitar interferência no experimento ativo.'}
 else if(e.target&&evidence.valid&&evidence.days>=3&&evidence.purchases===0&&evidence.spend>=3*e.target){action='Revisar possível pausa';reason='Zero compras explicitamente informadas e gasto maduro ≥ 3 CPAs alvo. Confirmar pagamentos antes de agir.'}
 else if(e.target&&est&&est.low>e.target){action='Revisar substituição ou pausa';reason='Intervalo aproximado de CPA acima da meta em dados maduros. Exige revisão humana.'}
 else if(e.target&&est&&est.high<=e.target){action='Manter · eficiência favorável';reason='CPA maduro compatível com a meta; não prova superioridade nem autoriza escala.'}
 const traffic=[];
 if(base.clicks.complete&&base.clicks.value>0&&q.clicks.complete)traffic.push('Participação nos cliques: '+pct(q.clicks.value/base.clicks.value));
 if(q.impressions.complete&&q.impressions.value>=100&&q.ctr!==null&&base.ctr!==null&&base.ctr>0)traffic.push(q.ctr>=base.ctr*1.25?'CTR acima da média da campanha':q.ctr<=base.ctr*.75?'CTR abaixo da média da campanha':'CTR próximo da média da campanha');
 if(q.clicks.complete&&q.clicks.value>=5&&q.cpc!==null&&base.cpc!==null&&base.cpc>0)traffic.push(q.cpc>=base.cpc*1.5?'CPC elevado frente à média':q.cpc<=base.cpc*.75?'CPC abaixo da média':'CPC próximo da média');
 if(q.checkouts.value!==null&&q.checkouts.value>0)traffic.push(integer(q.checkouts.value)+' checkouts'+(q.checkouts.complete?'':' retornados (parcial)'));else if(!q.checkouts.complete)traffic.push('Checkouts sem cobertura completa');
 const t=managerTrend(snapshots,id);
 return cells([ads.get(id)?.name||id,displayMoney(q,'spend'),pct(q.ctr),money(q.cpc),display(q.checkouts),display(q.purchases),money(q.cpa),t.label,action,reason+(traffic.length?' '+traffic.join(' · ')+'.':'')]);
 });
}
function managerForecast(c,e){
 const base=closedEvidence(learningRows(c.id,e.matureFrom,e.matureTo));
 const est=rateEstimate(base,7,20);
 const trainEnd=dayShift(e.matureFrom,-1),trainStart=dayShift(trainEnd,-27);
 const train=closedEvidence(learningRows(c.id,trainStart,trainEnd));
 const validation=historicalModel(train,base,[]);
 if(!e.fresh||!e.complete||!e.oneSource||!est||base.source!==e.source)return {ready:false,label:'Dados insuficientes para projeção',days:base.days,purchases:base.purchases,validation:null};
 const budget=base.spend/7;
 const scenarios=[1,1.1,1.2].map(f=>{const spend=budget*7*f;return {factor:f,budget:budget*f,spend,low:spend/est.high,central:spend/est.cpa,high:spend/est.low,stressCpa:est.cpa*1.25}});
 return {ready:true,label:'Cenários condicionais de 7 dias',days:base.days,purchases:base.purchases,est,scenarios,validation};
}
function managerForecastPanel(c,e){
 const p=managerForecast(c,e);
 if(!p.ready)return note(p.label+'. Requer 7 dias maduros, 20 compras atribuídas, coleta recente e cobertura suficiente. Não é recomendação de escala.')+compactMetrics([['Dias maduros observados',p.days+'/7'],['Compras maduras',integer(p.purchases)]]);
 const fmt=x=>x.toLocaleString('pt-BR',{maximumFractionDigits:1});
 return note(p.label+'. Hipótese de taxa de conversão constante; não prevê o efeito causal de aumentar orçamento.')+table(['Cenário','Mídia/dia equivalente','Mídia 7 dias','Compras estimadas','Faixa exploratória','CPA com piora de 25%'],p.scenarios.map(x=>cells([Math.round(x.factor*100)+'%',money(x.budget),money(x.spend),fmt(x.central),fmt(x.low)+' – '+fmt(x.high),money(x.stressCpa)])))+note(p.validation?'Validação retrospectiva fora do treino: '+fmt(p.validation.predicted)+' compras estimadas vs '+integer(p.validation.actual)+' observadas; erro absoluto '+fmt(p.validation.error)+'. Uma janela não comprova capacidade preditiva.':'Validação temporal ainda indisponível (treino mínimo de 14 dias e 30 compras, teste de 7 dias).')+note('Valores são estimativas de compras atribuídas, não pagamentos. Orçamento de referência é o gasto médio observado, não a configuração Meta. Não executar escala automaticamente.');
}
function managerExecutive(c,e,r,q,conversion,snapshots){
 const t=managerTrend(snapshots);
 const commercial=!e.fresh?'Coleta indisponível ou desatualizada':!q.purchases.complete?'Compras sem cobertura integral':q.purchases.value===0?'Zero compras atribuídas retornadas':integer(q.purchases.value)+' compras atribuídas retornadas';
 const payment=conversion.payments.last?integer(conversion.payments.approved)+' aprovações recebidas na operação':'Aguardando evento real Kiwify';
 return '<div class="executive-summary">'+compactMetrics([['Investimento',displayMoney(q,'spend')],['CTR',pct(q.ctr)],['CPC',money(q.cpc)],['Checkouts',display(q.checkouts)],['Compras atribuídas',display(q.purchases)],['CPA',money(q.cpa)]])+'<div class="executive-line"><strong>Por que?</strong>'+note(r.why)+'</div><div class="executive-line"><strong>O que fazer agora?</strong>'+note(r.next)+'</div><div class="executive-line"><strong>Quando mudar de estratégia?</strong>'+note(r.gate)+'</div>'+compactMetrics([['Sinal comercial',commercial],['Pagamentos · operação',payment],['Tendência de tráfego',t.label],['Risco da decisão',r.risk],['Maturidade',r.maturity],['CPA alvo',money(e.target)]])+'</div>';
}
function managerPanel(campaign,list,form){
 const selected=list.filter(c=>c.scope==='tracked'&&(campaign==='all'||campaign===c.id));
 return block('Decisões estratégicas automáticas',note('Análise por campanha após novas coletas e a cada 15 minutos. A inteligência decide o que recomendar; alterações externas continuam exclusivamente manuais.')+selected.map(c=>{
  const {e,r,proposal,q,fingerprint,peer,conversion}=managerAnalysis(c),snapshots=managerSnapshots(c.id),d=managerEnsure(c),id='<input type="hidden" name="id" value="'+d.id+'">';
  const pending=db.prepare("SELECT * FROM manager_decisions WHERE campaign_id=? AND status='awaiting_execution' ORDER BY id DESC").all(c.id);
  const active=db.prepare("SELECT * FROM experiments WHERE campaign_id=? AND status='running' ORDER BY id DESC").all(c.id);
  const controls=d.status==='proposed'?form('manager_approve',id,'insights','Aprovar decisão')+fold('Solicitar revisão',form('manager_review',id+area('comment','Motivo da revisão'),'insights','Registrar revisão')):note(managerStatus[d.status]||d.status);
  const pendingHtml=pending.map(x=>fold('Execução manual pendente · decisão #'+x.id,form('manager_confirm','<input type="hidden" name="id" value="'+x.id+'">'+area('comment','Descreva a única ação realmente executada'),'insights','Confirmar execução e iniciar acompanhamento'))).join('');
  const previous=e.workflow.prior.length?table(['Experimento','Resultado','Revisão'],e.workflow.prior.map(x=>cells([expRef(x.id)+' · '+x.title,experimentStates[x.status],x.review||'—']))):note('Ainda não há experimentos concluídos.');
  return '<article class="signal manager-card"><small>'+esc(c.name||c.id)+' · decisão #'+d.id+' · prioridade '+esc(r.priority)+'</small><h2>'+esc(managerActions[r.action]||r.title)+'</h2>'+managerExecutive(c,e,r,q,conversion,snapshots)+note('Última coleta: '+timeFmt(e.stamp)+' · '+(e.source||'fonte indisponível')+' · '+(managerStatus[d.status]||d.status))+controls+pendingHtml+fold('Criativos · desempenho e recomendações',table(['Criativo','Gasto','CTR','CPC','Checkouts','Compras','CPA','Tendência','Decisão','Motivo'],managerCreativeRows(c,e,snapshots)))+fold('Conversão · Meta, landing e Kiwify',managerConversionPanel(e,q,conversion))+fold('Tendência entre coletas',managerTrendPanel(snapshots))+fold('Projeção de desempenho e cenário de escala',managerForecastPanel(c,e))+fold('Acompanhamento e aprendizado',note(proposal?'Hipótese: '+proposal.hypothesis+' · CPA alvo '+money(proposal.target)+' · '+proposal.days+' dias.':'Sem nova hipótese automática.')+(proposal?.caution?note(proposal.caution):'')+block('Avaliações ativas',active.length?active.map(x=>note(expRef(x.id)+' · '+x.title+' · '+expState(x)+' · '+x.eval_from+' a '+x.eval_to+' · '+experimentMetrics[x.metric]+' '+expFmt(x.metric,x.target))).join(''):note('Nenhuma avaliação ativa.'))+block('Experimentos anteriores',previous)+block('Campanhas comparáveis',note(peer.note)+table(['Campanha','Experimento','Meta','Resultado'],peer.rows.map(x=>cells([x.campaign,expRef(x.id)+' · '+x.title,expFmt(x.metric,x.target),experimentStates[x.status]])))))+'</article>';
 }).join('')+(selected.length?'':note('Selecione uma campanha monitorada. Campanhas excluídas não recebem decisões.')));
}
function managerMemory(campaign,list){
 const ids=new Set(list.filter(c=>c.scope==='tracked'&&(campaign==='all'||campaign===c.id)).map(c=>c.id));
 const rows=db.prepare('SELECT * FROM manager_decisions ORDER BY id DESC LIMIT 500').all().filter(d=>ids.has(d.campaign_id)),events=db.prepare('SELECT * FROM manager_events ORDER BY id DESC LIMIT 1000').all(),allowed=new Set(rows.map(x=>x.id));
 const details=rows.slice(0,40).map(d=>{const r=JSON.parse(d.decision_json),e=JSON.parse(d.evidence_json),p=JSON.parse(d.proposal_json||'null');return fold('#'+d.id+' · '+(managerActions[d.action]||r.title)+' · '+(managerStatus[d.status]||d.status),note(r.why)+note('Coleta: '+timeFmt(e.stamp))+note(p?'Hipótese: '+p.hypothesis:'Sem hipótese experimental necessária.')+(d.review_note?note('Revisão: '+d.review_note):'')+(d.experiment_id?note('Experimento: '+expRef(d.experiment_id)):'')+table(['Coleta reavaliada','Resultado'],db.prepare('SELECT stamp,result FROM manager_checks WHERE decision_id=? ORDER BY stamp DESC LIMIT 10').all(d.id).map(x=>cells([timeFmt(x.stamp),x.result])))+note('Campanha: '+(list.find(c=>c.id===d.campaign_id)?.name||d.campaign_id))) }).join('');
 return block('Memória de decisões automáticas','<div class="grid">'+card('Decisões registradas',integer(rows.length))+card('Aprovações humanas',integer(rows.filter(x=>x.approved_at).length))+card('Decisões técnicas em acompanhamento',integer(rows.filter(x=>x.status==='approved').length))+card('Execução manual pendente',integer(rows.filter(x=>x.status==='awaiting_execution').length))+card('Experimentos vinculados em avaliação',integer(rows.filter(x=>x.status==='monitoring').length))+card('Concluídas',integer(rows.filter(x=>x.status==='resolved').length))+'</div>'+details+note('Conclusão de uma decisão técnica não equivale a venda ou hipótese validada.'))+block('Linha do tempo das decisões',table(['Horário','Decisão','Evento','Registro'],events.filter(x=>allowed.has(x.decision_id)).slice(0,100).map(x=>cells([timeFmt(x.at),'#'+x.decision_id,({generated:'Gerada',approved:'Aprovada',declined:'Revisão solicitada',superseded:'Substituída',resolved:'Concluída',monitoring:'Acompanhamento',execution_confirmed:'Execução confirmada'})[x.kind]||x.kind,x.detail]))));
}

const builderTypes={meta:'Meta Ads',instagram:'Instagram',google:'Google / SEO',blog:'Blog',tool:'Ferramenta gratuita',landing:'Landing page',whatsapp:'WhatsApp',checkout:'Checkout',sale:'Venda',remarketing:'Remarketing',lead:'Lead',email:'E-mail',decision:'Decisão',custom:'Personalizado'};
function validatePlan(p){
 const id=x=>typeof x==='string'&&/^[a-zA-Z0-9_-]{1,70}$/.test(x),str=(x,n)=>typeof x==='string'&&x.length<=n;
 if(!p||!id(p.id)||!str(p.name,120)||!p.name.trim()||!Number.isInteger(p.revision)||p.revision<0||!Array.isArray(p.nodes)||p.nodes.length>100||!Array.isArray(p.edges)||p.edges.length>250)throw Error('Fluxograma inválido.');
 const ids=new Set(),pairs=new Set();
 const nodes=p.nodes.map(n=>{if(!n||!id(n.id)||ids.has(n.id)||!Object.hasOwn(builderTypes,n.type)||!str(n.title,100)||!n.title.trim()||!str(n.notes,500)||!Number.isInteger(n.x)||!Number.isInteger(n.y)||n.x<0||n.x>1800||n.y<0||n.y>1400)throw Error('Etapa inválida.');ids.add(n.id);return {id:n.id,type:n.type,title:n.title,notes:n.notes,x:n.x,y:n.y}});
 const edges=p.edges.map(e=>{if(!e||!ids.has(e.from)||!ids.has(e.to)||e.from===e.to||!str(e.label,70)||pairs.has(e.from+'>'+e.to))throw Error('Conexão inválida.');pairs.add(e.from+'>'+e.to);return {from:e.from,to:e.to,label:e.label}});
 return {id:p.id,name:p.name.trim(),revision:p.revision,nodes,edges};
}

const navIcons={studio:'M3 4h18v16H3zM3 16l5-5 4 4 4-6 5 7M8 8h.01',atlas:'M12 3v18M3 12h18M5 5l14 14M19 5L5 19',enem:'M4 4h16v16H4zM8 8h8M8 12h8M8 16h5',overview:'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',campaigns:'M3 12h4l12-5v10L7 12M7 12l2 7H6l-2-7',creatives:'M3 5h18v14H3zM10 9l5 3-5 3z',funnel:'M3 4h18l-7 8v6l-4 2v-8z',builder:'M3 3h7v6H3zM14 15h7v6h-7zM14 3h7v6h-7zM6.5 9v9H14M10 6h4',insights:'M12 2l2.5 6.5L21 11l-6.5 2.5L12 20l-2.5-6.5L3 11l6.5-2.5z',learning:'M4 5h6a2 2 0 0 1 2 2v13a3 3 0 0 0-3-2H4zM20 5h-6a2 2 0 0 0-2 2v13a3 3 0 0 1 3-2h5z',seo:'M3 18l6-6 4 4 7-10M15 6h5v5',finance:'M12 2v20M17 6H9a3 3 0 0 0 0 6h6a3 3 0 0 1 0 6H7',settings:'M4 7h16M4 17h16M8 4v6M16 14v6'};
function intelNav(view,csrf,urlFor=v=>'/?view='+encodeURIComponent(v)){
 const links=mainNav.map(([v,n])=>'<a '+(view===v?'class="active" aria-current="page" ':'')+'href="'+esc(v==='atlas'?'/atlas-cadastros':v==='enem'?'/enem-cadastros':urlFor(v))+'"><svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+navIcons[v]+'"/></svg><span>'+esc(n)+'</span></a>').join('');
 return '<div class="intel-top"><header class="intel-header"><a class="intel-brand" href="'+esc(urlFor('overview'))+'"><span class="intel-logo"><svg viewBox="0 0 24 24" width="23" height="23" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 4v16h16M8 15l4-5 4 3 4-7m-5 0h5v5"/></svg></span><span><strong>Eduverso <em>Intelligence</em></strong><small>Central de inteligência comercial</small></span></a><div class="intel-account"><span class="intel-private">● Ambiente interno</span><form method="post" action="/logout"><input type="hidden" name="csrf" value="'+esc(csrf)+'"><button type="submit">Sair</button></form></div></header><nav class="intel-desktop" aria-label="Menu principal">'+links+'</nav><details class="intel-mobile"><summary><span>☰ &nbsp; Menu</span><strong>'+esc(names[view])+'</strong></summary><nav aria-label="Menu principal mobile">'+links+'</nav></details></div>';
}
const intelUI=`
:root{--bg:#0b0b14;--panel:#151522;--edge:#302940;--accent:#ad91f7;--muted:#b3a8c7}html{color-scheme:dark}body{background:radial-gradient(ellipse at 94% 0,#211732 0,transparent 38rem),var(--bg);font:14px system-ui,-apple-system,BlinkMacSystemFont,sans-serif;color:#f4effa;line-height:1.5;overflow-x:hidden}.intel-top{position:sticky;top:0;z-index:30;background:#11101b;border-bottom:1px solid #332b43;box-shadow:0 5px 22px #0003}.intel-header{position:static;display:flex;align-items:center;justify-content:space-between;gap:12px;padding:13px 26px;background:transparent;border:0}.intel-brand{display:flex;align-items:center;gap:11px;text-decoration:none;color:#fff;min-width:0}.intel-logo{display:grid;place-items:center;width:38px;height:38px;flex:none;border-radius:11px;background:linear-gradient(145deg,#a476f0,#6440b7);box-shadow:0 3px 10px #7148bd40;color:#fff}.intel-brand strong{font-size:17px;letter-spacing:-.4px;display:block;line-height:1.2}.intel-brand em{color:#bfa7ff;font-style:normal}.intel-brand small{font-size:10px;color:#a99bbc;display:block;margin-top:3px;letter-spacing:0}.intel-account{display:flex;align-items:center;gap:14px}.intel-private{color:#b6a7cd;font-size:11px;white-space:nowrap}.intel-account form{margin:0}.intel-account button{background:#211b32;border:1px solid #433354;color:#e4d7fb;font-size:12px;font-weight:650;padding:8px 13px;border-radius:8px}.intel-desktop{display:flex;align-items:center;gap:4px;padding:0 20px 10px;background:transparent;border:0;flex-wrap:wrap}.intel-desktop a,.intel-mobile nav a{display:flex;align-items:center;gap:7px;padding:9px 10px;border-radius:8px;color:#bdb2cf;text-decoration:none;font-size:12px;font-weight:550;white-space:nowrap;transition:background .15s,color .15s}.intel-desktop a svg,.intel-mobile nav a svg{flex:none}.intel-desktop a:hover,.intel-mobile nav a:hover{background:#241b35;color:white}.intel-desktop a.active,.intel-mobile nav a.active{background:#39265c;color:#e4d5ff;box-shadow:inset 0 0 0 1px #62468d}.intel-mobile{display:none}.intel-top a:focus-visible,.intel-top button:focus-visible{outline:2px solid #c3a7ff;outline-offset:2px}
main{max-width:1440px;padding:24px 26px 44px;margin:0 auto;min-width:0}.page-heading{display:flex;align-items:center;justify-content:space-between;margin-bottom:15px;gap:12px}.page-heading h1,h1{font-size:29px;letter-spacing:-.7px;line-height:1.25;margin:5px 0 0}.tag{font-size:10px;letter-spacing:1.8px;color:#bd9dfb}.page-heading .refresh-link{background:#1b1729;border-color:#49385e;color:#e4d3ff;border-radius:10px;padding:9px 13px;font-weight:600}.statusbar{background:#151321;border-color:#332b43;padding:12px 15px;border-radius:11px}.statusbar small{color:#b0a4c3}.filters{background:#151321;border:1px solid #332b43;border-radius:12px;padding:12px;margin:12px 0 18px;grid-template-columns:minmax(190px,1.5fr) minmax(130px,1fr) minmax(130px,1fr) minmax(90px,.6fr);gap:10px}.filters button{align-self:end;min-height:40px}section,.metric,.fold{background:#151522;border:1px solid #332d44;border-radius:14px;box-shadow:0 3px 12px #00000012}section{padding:20px;margin-bottom:15px}h2{font-size:18px;letter-spacing:-.2px;color:#f4edff}.metric,.overview-kpis .metric{background:linear-gradient(145deg,#201b30,#151522);border-color:#3b314c;padding:16px}.metric b{font-size:25px;font-weight:720;letter-spacing:-.5px}.metric small{color:#bcb0ce}.overview-kpis .grid{gap:10px}.charts article{background:#10101c;border-color:#342b45;padding:14px}.mini-grid>div{background:#11111d;border-color:#322a43;padding:10px}.mini-grid strong{font-size:14px}.fold summary{padding:15px 17px}.fold-body{padding:0 16px 16px}.creative-card,.timeline-item{border-color:#332b45}.creative-card summary{padding:14px}.manager-card{background:#141222;border-color:#3e3155}.executive-line{background:#1d162d;border-radius:9px;padding:12px 14px}.notice,.signal{border-color:#423354;border-radius:10px}.muted{font-size:12px;color:#b8accb;line-height:1.6}input,select,textarea{background:#100f1b;border-color:#463956;border-radius:9px;color:#f2edf9}button{background:#8050cf;border-radius:9px}input:focus-visible,select:focus-visible,textarea:focus-visible,button:focus-visible,a:focus-visible{outline:2px solid #bc9dff;outline-offset:2px}table{font-size:13px}th{background:#1e192b;color:#c3b4da;font-size:11px;letter-spacing:.25px}th,td{padding:12px 10px;border-color:#30283e}tbody tr:hover{background:#211a302e}.scroll{border:1px solid #2e273d;border-radius:9px}details:not(.intel-mobile) summary{outline-offset:3px}.builder-main{max-width:1700px}.builder-main .toolbar{background:#151522;border:1px solid #352b48;border-radius:13px;padding:12px;gap:10px}.builder-main .toolbar label,.builder-main .actions{margin-bottom:0}.builder-main .layout{grid-template-columns:175px minmax(0,1fr) 225px;align-items:stretch;gap:12px}.builder-main aside{padding:14px;background:#151522;border-color:#352b48;border-radius:13px}.builder-main .workspace{border-color:#423454;border-radius:13px}.builder-main .canvasbar{background:#1d192b;padding:9px 11px;gap:8px;flex-wrap:wrap}.builder-main .canvasbar div{display:flex;gap:5px;align-items:center}.builder-main #scroll{height:clamp(390px,62vh,850px)}.builder-main #palette button{background:#211b31;padding:9px 10px;font-weight:550}.builder-main #palette button:hover{background:#392859}.builder-main .node{border-radius:12px;box-shadow:0 5px 18px #0006}.builder-main .node .handle{background:#35284c}.builder-main #status{margin:9px 0;font-size:12px}.builder-main .builder-heading{display:flex;justify-content:space-between;align-items:flex-start;gap:12px;margin-bottom:16px}.builder-main .builder-heading p{margin:6px 0 0}.builder-main .builder-label{font-size:10px;letter-spacing:1.7px;color:#c3a7ff}.builder-main .builder-heading a{font-size:12px;padding:8px 11px;border:1px solid #443258;border-radius:9px;white-space:nowrap}.builder-main #zoom-label{min-width:40px;text-align:center;color:#d8c7ef;font-size:12px}.builder-main .canvasbar button{padding:7px 9px}
@media(max-width:1080px){.intel-desktop{display:none}.intel-mobile{display:block;margin:0;padding:0;border:0;background:transparent;border-radius:0}.intel-mobile summary{display:flex;justify-content:space-between;align-items:center;gap:12px;list-style:none;padding:9px 20px;border-top:1px solid #2d263c;font-size:12px;color:#d0bdf4;cursor:pointer}.intel-mobile summary::-webkit-details-marker{display:none}.intel-mobile nav{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:4px;padding:8px 14px 12px;border:0;background:transparent}.intel-mobile:not([open]) nav{display:none}.intel-mobile nav a{white-space:normal}.builder-main .layout{grid-template-columns:150px minmax(0,1fr)}.builder-main .layout aside:last-child{grid-column:1/-1}.overview-kpis .grid{grid-template-columns:repeat(3,minmax(0,1fr))}}
@media(max-width:650px){.intel-header{padding:11px 13px}.intel-logo{width:32px;height:32px;border-radius:9px}.intel-brand{gap:7px}.intel-brand strong{font-size:14px}.intel-brand small{font-size:9px}.intel-private{display:none}.intel-mobile summary{padding:9px 14px}.intel-mobile nav{grid-template-columns:repeat(2,minmax(0,1fr))}.intel-mobile nav a{font-size:12px;padding:10px 7px}.intel-mobile nav a svg{width:15px;height:15px}main{padding:15px 13px 32px}.page-heading h1,h1{font-size:24px}.filters{grid-template-columns:repeat(2,minmax(0,1fr));padding:10px;gap:8px}.filters label:nth-child(2),.filters button{grid-column:1/-1}.overview-kpis .grid{grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}.metric,.overview-kpis .metric{padding:11px}.metric b{font-size:21px}section{padding:13px;margin-bottom:11px}h2{font-size:16px}.mini-grid>div{padding:8px}.fold summary{padding:12px}.fold-body{padding:0 12px 12px}.scroll{border:0}.builder-main .layout{grid-template-columns:1fr;gap:9px}.builder-main .layout aside:last-child{grid-column:auto}.builder-main .toolbar label{min-width:100%}.builder-main .actions{width:100%;flex-wrap:wrap}.builder-main .builder-heading{flex-direction:column}.builder-main #scroll{height:420px}.builder-main #palette{display:flex;flex-wrap:wrap}.builder-main #palette button{padding:7px 9px}}
`;

function builderPage(csrf){
 return '<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Construtor de funis | Eduverso Intelligence</title><link rel="icon" href="/favicon.svg"><style>'+builderCSS+intelUI+'</style></head><body>'+intelNav('builder',csrf)+'<main class="builder-main"><div class="builder-heading"><div><small class="builder-label">PLANEJAMENTO ESTRATÉGICO</small><h1>Construtor de funis</h1><p>Desenhe a jornada do cliente e organize sua estratégia. Nenhuma alteração é enviada às campanhas.</p></div><a href="/?view=funnel">Ver métricas reais ↗</a></div><div id="fb" data-csrf="'+esc(csrf)+'"><div class="toolbar"><label>Fluxogramas salvos<select id="plans"><option value="">Novo fluxograma</option></select></label><label>Nome do funil<input id="name" maxlength="120" value="Meu funil"></label><div class="actions"><button id="new">Novo</button><button id="template">Modelo Eduverso</button><button id="save" class="primary">Salvar funil</button><button id="delete">Excluir</button></div></div><p id="status" role="status" aria-live="polite">Carregando editor…</p><div class="layout"><aside><h2>Etapas</h2><div id="palette"></div><h2>Conectar</h2><p>Selecione a origem, clique em Conectar e selecione o destino.</p><button id="connect">Conectar blocos</button><button id="cancel" hidden>Cancelar conexão</button><p>Arraste pelo cabeçalho do bloco ou use as setas do teclado.</p></aside><div class="workspace"><div class="canvasbar"><span>Área de trabalho</span><div><button id="zoom-out" aria-label="Reduzir zoom">−</button><span id="zoom-label">100%</span><button id="zoom-in" aria-label="Aumentar zoom">+</button><button id="fit">Enquadrar</button><button id="home">Início</button></div></div><div id="scroll"><div id="board"><svg id="lines" width="2000" height="1560" viewBox="0 0 2000 1560" aria-hidden="true"></svg><div id="nodes"></div></div></div></div><aside><h2>Editar etapa</h2><p id="empty">Selecione um bloco para editar.</p><div id="fields" hidden><label>Título<input id="title" maxlength="100"></label><label>Anotações<textarea id="notes" maxlength="500" rows="4"></textarea></label><button id="remove">Excluir etapa</button><h2>Conexões</h2><div id="edges"></div></div></aside></div></div><noscript>Ative o JavaScript para usar o editor.</noscript></main><script src="/assets/funnel-builder.js?v=3" defer></script></body></html>';
}
const builderCSS=`
*{box-sizing:border-box}html{color-scheme:dark}body{margin:0;background:#0c0b14;color:#f4eeff;font:14px system-ui,sans-serif}header{display:flex;justify-content:space-between;gap:15px;flex-wrap:wrap;padding:16px 24px;background:#151120;border-bottom:1px solid #352943}a{color:#d2baff;text-decoration:none}main{max-width:1550px;margin:auto;padding:22px}h1{font-size:28px;margin:5px 0}h2{font-size:14px;margin:0 0 12px}p{color:#bdb2d0;line-height:1.5}small{color:#bfa8e7;font-size:11px;letter-spacing:.4px}.toolbar{display:flex;gap:10px;align-items:end;flex-wrap:wrap}.toolbar label{flex:1;min-width:160px}label{display:grid;gap:5px;font-size:12px;color:#d8c9ec;margin-bottom:8px}input,select,textarea,button{font:inherit;color:#f5edff;border:1px solid #4d3c65;background:#1b1629;border-radius:8px;padding:9px;min-width:0}button{cursor:pointer;font-size:12px;background:#302344}button:disabled{opacity:.5;cursor:default}button:focus-visible,input:focus-visible{outline:2px solid #c8a8ff}.primary{background:#8050d0;border-color:#a78bfa}.actions{display:flex;gap:5px;flex-wrap:wrap;margin-bottom:8px}.layout{display:grid;grid-template-columns:150px minmax(0,1fr) 210px;gap:10px}aside{background:#151222;border:1px solid #342a49;padding:12px;border-radius:10px;min-width:0}aside p{font-size:12px}#palette{display:grid;gap:5px;margin-bottom:20px}#palette button{border-left:3px solid var(--color);text-align:left}.workspace{min-width:0;overflow:hidden;border:1px solid #403253;border-radius:12px}.canvasbar{display:flex;justify-content:space-between;align-items:center;padding:8px;background:#20182d}#scroll{height:590px;overflow:auto;overscroll-behavior:contain}#board{position:relative;width:2000px;height:1560px;background-color:#100e1b;background-image:radial-gradient(#514264 1px,transparent 1px);background-size:22px 22px}#lines{position:absolute;inset:0;pointer-events:none} .node{position:absolute;width:184px;height:96px;border:1px solid #51426a;border-left:4px solid var(--color);background:#21192e;border-radius:10px;overflow:hidden;box-shadow:0 4px 14px #0005}.node.selected{outline:2px solid #c9b3ff}.node.connecting{outline:2px dashed #facc15}.node .handle{touch-action:none;cursor:grab;display:block;width:100%;border:0;border-radius:0;text-align:left;background:#332745;color:var(--color);font-size:11px;padding:7px 9px}.node .body{padding:7px 9px;cursor:pointer}.node strong,.node small{display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.node small{margin-top:5px;letter-spacing:0}.edge{border-top:1px solid #443651;padding:8px 0;display:grid;gap:5px}#status{min-height:22px;color:#c8b4ff;font-size:12px} [hidden]{display:none!important}@media(max-width:900px){.layout{grid-template-columns:1fr}#palette{display:flex;flex-wrap:wrap;margin-bottom:8px}#scroll{height:470px}main{padding:15px}}
`;
function builderClient(){
 const $=id=>document.getElementById(id),root=$('fb'),types={meta:'Meta Ads',instagram:'Instagram',google:'Google / SEO',blog:'Blog',tool:'Ferramenta gratuita',landing:'Landing page',whatsapp:'WhatsApp',checkout:'Checkout',sale:'Venda',remarketing:'Remarketing',lead:'Lead',email:'E-mail',decision:'Decisão',custom:'Personalizado'},colors={meta:'#60a5fa',instagram:'#f472b6',google:'#fbbf24',blog:'#c4b5fd',tool:'#a78bfa',landing:'#818cf8',whatsapp:'#34d399',checkout:'#fb923c',sale:'#4ade80',remarketing:'#f87171',lead:'#38bdf8',email:'#67e8f9',decision:'#facc15',custom:'#a3a3a3'};
 const uid=()=>typeof crypto.randomUUID==='function'?crypto.randomUUID():Array.from(crypto.getRandomValues(new Uint8Array(16)),x=>x.toString(16).padStart(2,'0')).join(''),blank=()=>({id:uid(),name:'Meu funil',revision:0,nodes:[],edges:[]});let p=blank(),list=[],selected=null,connect=null,dirty=false,busy=false,drag=null,zoom=1;
 const status=x=>$('status').textContent=x,mark=()=>{dirty=true;status('Alterações não salvas.')},by=id=>p.nodes.find(n=>n.id===id),clamp=(v,m)=>Math.max(0,Math.min(m,Math.round(v))),el=(t,v,c)=>{const e=document.createElement(t);if(v!==undefined)e.textContent=v;if(c)e.className=c;return e},btn=(v,fn)=>{const b=el('button',v);b.type='button';b.onclick=fn;return b},svg=(t,a)=>{const e=document.createElementNS('http://www.w3.org/2000/svg',t);for(const [k,v] of Object.entries(a))e.setAttribute(k,String(v));return e};
 function lines(){const l=$('lines');l.replaceChildren();const d=svg('defs',{}),m=svg('marker',{id:'arrow',markerWidth:9,markerHeight:9,refX:8,refY:4.5,orient:'auto',markerUnits:'userSpaceOnUse'});m.append(svg('path',{d:'M0 0L9 4.5L0 9Z',fill:'#c5b2ee'}));d.append(m);l.append(d);for(const e of p.edges){const a=by(e.from),b=by(e.to);if(!a||!b)continue;let sx=a.x+92,sy=a.y+96,ex=b.x+92,ey=b.y,cx=sx,cy=sy+50,dx=ex,dy=ey-50;if(b.x>a.x+100){sx=a.x+184;sy=a.y+48;ex=b.x;ey=b.y+48;cx=sx+55;cy=sy;dx=ex-55;dy=ey}else if(b.x<a.x-100){sx=a.x;sy=a.y+48;ex=b.x+184;ey=b.y+48;cx=sx-55;cy=sy;dx=ex+55;dy=ey}else if(b.y<a.y){sy=a.y;ey=b.y+96;cy=sy-50;dy=ey+50}l.append(svg('path',{d:'M'+sx+' '+sy+' C'+cx+' '+cy+' '+dx+' '+dy+' '+ex+' '+ey,fill:'none',stroke:'#c5b2ee','stroke-width':2,'marker-end':'url(#arrow)'}));if(e.label){const t=svg('text',{x:(sx+ex)/2,y:(sy+ey)/2-8,fill:'#fff','font-size':12,'text-anchor':'middle',stroke:'#100e1b','stroke-width':5,'paint-order':'stroke'});t.textContent=e.label;l.append(t)}}}
 function pick(id){if(connect){if(id===connect){status('Escolha outro bloco.');return}if(p.edges.some(e=>e.from===connect&&e.to===id)||p.edges.length>=250){status('Conexão existente ou limite atingido.');return}p.edges.push({from:connect,to:id,label:''});connect=null;mark()}selected=id;render()}
 function inspector(){const n=by(selected);$('fields').hidden=!n;$('empty').hidden=!!n;$('connect').disabled=!n;$('cancel').hidden=!connect;if(!n)return;$('title').value=n.title;$('notes').value=n.notes;$('edges').replaceChildren();for(const e of p.edges.filter(e=>e.from===n.id||e.to===n.id)){const row=el('div',undefined,'edge'),input=el('input');input.value=e.label;input.maxLength=70;input.placeholder='Rótulo: Sim / Não';input.setAttribute('aria-label','Rótulo da conexão');input.oninput=()=>{e.label=input.value;lines();mark()};row.append(el('small',by(e.from).title+' → '+by(e.to).title),input,btn('Remover conexão',()=>{p.edges=p.edges.filter(x=>x!==e);mark();render()}));$('edges').append(row)}}
 function render(){const area=$('nodes');area.replaceChildren();for(const n of p.nodes){const card=el('div',undefined,'node'+(selected===n.id?' selected':'')+(connect===n.id?' connecting':'')),top=btn(types[n.type]+' · ⋮⋮',()=>pick(n.id)),body=el('div',undefined,'body');card.dataset.id=n.id;card.style.left=n.x+'px';card.style.top=n.y+'px';card.style.setProperty('--color',colors[n.type]);top.className='handle';top.setAttribute('aria-label','Selecionar ou mover '+n.title);body.append(el('strong',n.title),el('small',n.notes||'Sem anotações'));body.onclick=()=>pick(n.id);card.append(top,body);area.append(card);
 top.onpointerdown=e=>{if(e.button!==0||connect)return;drag={id:n.id,x:e.clientX,y:e.clientY,ox:n.x,oy:n.y,moved:false};top.setPointerCapture(e.pointerId)};
 top.onpointermove=e=>{if(!drag||drag.id!==n.id)return;const dx=(e.clientX-drag.x)/zoom,dy=(e.clientY-drag.y)/zoom;if(Math.abs(dx)+Math.abs(dy)>4)drag.moved=true;if(!drag.moved)return;n.x=clamp(drag.ox+dx,1800);n.y=clamp(drag.oy+dy,1400);card.style.left=n.x+'px';card.style.top=n.y+'px';lines()};
 const end=()=>{if(!drag||drag.id!==n.id)return;const moved=drag.moved;drag=null;if(moved){selected=n.id;mark();render()}};top.onpointerup=end;top.onpointercancel=end;top.onkeydown=e=>{if(!['ArrowLeft','ArrowRight','ArrowUp','ArrowDown'].includes(e.key))return;e.preventDefault();n.x=clamp(n.x+(e.key==='ArrowLeft'?-10:e.key==='ArrowRight'?10:0),1800);n.y=clamp(n.y+(e.key==='ArrowUp'?-10:e.key==='ArrowDown'?10:0),1400);card.style.left=n.x+'px';card.style.top=n.y+'px';lines();mark()}}
 lines();inspector()}
 function add(type){if(p.nodes.length>=100){status('Limite de 100 etapas.');return}const sc=$('scroll'),n={id:uid(),type,title:types[type],notes:'',x:clamp(sc.scrollLeft/zoom+30+p.nodes.length%3*35,1800),y:clamp(sc.scrollTop/zoom+30+p.nodes.length%5*30,1400)};p.nodes.push(n);selected=n.id;connect=null;mark();render()}
 for(const [k,v] of Object.entries(types)){const b=btn(v,()=>add(k));b.style.setProperty('--color',colors[k]);$('palette').append(b)}
 function updateList(){const sel=$('plans');sel.replaceChildren(new Option('Novo fluxograma',''));for(const x of list)sel.append(new Option(x.name,x.id));sel.value=list.some(x=>x.id===p.id)?p.id:''}
 function reset(x){p=x;selected=null;connect=null;dirty=false;$('name').value=p.name;$('scroll').scrollTo(0,0);render();updateList();status(p.revision?'Fluxograma carregado.':'Novo fluxograma.')}
 const discard=()=>!dirty||confirm('Descartar alterações não salvas?');
 async function api(action,payload){const res=await fetch('/api/funnel-plans',{method:'POST',headers:{'Content-Type':'application/x-www-form-urlencoded'},body:new URLSearchParams({csrf:root.dataset.csrf,action,payload:JSON.stringify(payload)})});const data=await res.json();if(!res.ok||!data.ok)throw Error(data.error||'Falha na operação.');return data}
 $('name').oninput=()=>{p.name=$('name').value;mark()};$('title').oninput=()=>{const n=by(selected);if(n){n.title=$('title').value;const c=$('nodes').querySelector('[data-id="'+n.id+'"]');if(c)c.querySelector('strong').textContent=n.title;mark()}};$('notes').oninput=()=>{const n=by(selected);if(n){n.notes=$('notes').value;const c=$('nodes').querySelector('[data-id="'+n.id+'"]');if(c)c.querySelector('.body small').textContent=n.notes||'Sem anotações';mark()}};
 $('connect').onclick=()=>{if(selected){connect=selected;render();status('Selecione o bloco de destino.')}};$('cancel').onclick=()=>{connect=null;render();status(dirty?'Alterações não salvas.':'Conexão cancelada.')};$('remove').onclick=()=>{p.nodes=p.nodes.filter(n=>n.id!==selected);p.edges=p.edges.filter(e=>e.from!==selected&&e.to!==selected);selected=null;connect=null;mark();render()};$('home').onclick=()=>$('scroll').scrollTo({left:0,top:0,behavior:'smooth'});function setZoom(v){zoom=Math.max(.3,Math.min(1.5,v));$('board').style.zoom=String(zoom);$('zoom-label').textContent=Math.round(zoom*100)+'%'}function fit(){const sc=$('scroll');if(!p.nodes.length){setZoom(1);sc.scrollTo(0,0);return}const minX=Math.min(...p.nodes.map(n=>n.x)),minY=Math.min(...p.nodes.map(n=>n.y)),maxX=Math.max(...p.nodes.map(n=>n.x+184)),maxY=Math.max(...p.nodes.map(n=>n.y+96));setZoom(Math.min(1,(sc.clientWidth-36)/(maxX-minX+20),(sc.clientHeight-36)/(maxY-minY+20)));sc.scrollTo(Math.max(0,minX*zoom-12),Math.max(0,minY*zoom-12))}$('zoom-out').onclick=()=>setZoom(zoom-.1);$('zoom-in').onclick=()=>setZoom(zoom+.1);$('fit').onclick=fit;
 $('new').onclick=()=>{if(!busy&&discard())reset(blank())};$('plans').onchange=()=>{const id=$('plans').value;if(busy||!discard()){updateList();return}const x=list.find(n=>n.id===id);reset(x?JSON.parse(JSON.stringify(x)):blank())};
 $('template').onclick=()=>{if(busy||!discard())return;const x=blank();x.name='Eduverso · Aquisição e vendas';x.nodes=[['meta','Meta Ads',25,30],['instagram','Instagram orgânico',25,175],['google','Pesquisa Google',25,320],['blog','Eduverso Blog',255,320],['tool','Ferramenta gratuita',485,320],['landing','Landing page',715,160],['checkout','Checkout Kiwify',945,160],['sale','Compra aprovada',1175,160],['remarketing','Remarketing',945,320]].map(([type,title,x,y])=>({id:uid(),type,title,x,y,notes:''}));x.edges=[[0,5,''],[1,5,''],[2,3,''],[3,4,''],[4,5,''],[5,6,''],[6,7,'Pagamento'],[6,8,'Sem compra'],[8,5,'Retorno']].map(([a,b,label])=>({from:x.nodes[a].id,to:x.nodes[b].id,label}));reset(x);fit();mark()};
 $('save').onclick=async()=>{if(busy)return;if(!p.name.trim()||p.nodes.some(n=>!n.title.trim())){status('Preencha o nome do funil e os títulos.');return}busy=true;$('save').disabled=true;const snapshot=JSON.stringify(p);try{const data=await api('save',p),i=list.findIndex(x=>x.id===data.plan.id);if(i<0)list.unshift(data.plan);else list[i]=data.plan;const same=JSON.stringify(p)===snapshot;p.revision=data.plan.revision;if(same){dirty=false;status('Fluxograma salvo no servidor.')}else mark();updateList()}catch(e){status(e.message)}finally{busy=false;$('save').disabled=false}};
 $('delete').onclick=async()=>{if(busy||!p.revision||!confirm('Excluir permanentemente este fluxograma?'))return;busy=true;try{await api('delete',{id:p.id,revision:p.revision});list=list.filter(x=>x.id!==p.id);reset(blank());status('Fluxograma excluído.')}catch(e){status(e.message)}finally{busy=false}};
 window.addEventListener('beforeunload',e=>{if(dirty){e.preventDefault();e.returnValue=''}});render();fetch('/api/funnel-plans').then(r=>{if(!r.ok)throw Error('Sessão ou conexão indisponível.');return r.json()}).then(d=>{list=d.plans;if(list.length&&!dirty&&!p.revision)reset(JSON.parse(JSON.stringify(list[0])));else{updateList();if(!dirty)status('Pronto para criar.')}}).catch(e=>status(e.message));
}


const eduSeoReports=Object.freeze({
 ga_daily:{source:'GAWA',account:'565809893',fields:['date','activeUsers','sessions','engagedSessions','screenPageViews'],label:'GA4 · Visitas diárias'},
 ga_channel:{source:'GAWA',account:'565809893',fields:['date','sessionDefaultChannelGrouping','sessions','engagedSessions'],label:'GA4 · Canais'},
 ga_pages:{source:'GAWA',account:'565809893',fields:['date','pagePath','screenPageViews'],label:'GA4 · Páginas'},
 ga_events:{source:'GAWA',account:'565809893',fields:['date','eventName','pagePath','eventCount'],label:'GA4 · Eventos'},
 gsc_daily:{source:'GW',account:'sc-domain:eduversoai.com.br',fields:['Date','clicks','impressions','position'],label:'Search Console · Busca'},
 gsc_pages:{source:'GW',account:'sc-domain:eduversoai.com.br',fields:['Date','pagepath','clicks','impressions','position'],label:'Search Console · Páginas'},
 gsc_queries:{source:'GW',account:'sc-domain:eduversoai.com.br',fields:['Date','query','clicks','impressions','position'],label:'Search Console · Consultas'}
});
const seoReports=Object.freeze({...eduSeoReports,...Object.fromEntries(Object.entries(eduSeoReports).map(([key,cfg])=>['rota40_'+key,{...cfg,account:cfg.source==='GAWA'?'566025008':'sc-domain:rota40ai.com.br'}]))});
db.exec('CREATE TABLE IF NOT EXISTS seo_snapshots(report TEXT NOT NULL, id TEXT NOT NULL, at TEXT NOT NULL, date_from TEXT NOT NULL,date_to TEXT NOT NULL, rows_json TEXT NOT NULL, PRIMARY KEY(report,id)); CREATE INDEX IF NOT EXISTS seo_latest ON seo_snapshots(report,at DESC)');
function seoIngest(p){
 const cfg=seoReports[p?.report];if(!cfg||p.source!==cfg.source||p.account!==cfg.account||p.cache_used!==false||p.status!=='completed'||!Array.isArray(p.fields)||JSON.stringify(p.fields)!==JSON.stringify(cfg.fields)||!Array.isArray(p.rows)||p.rows.length>2000||typeof p.id!=='string'||!/^[a-zA-Z0-9_-]{8,200}$/.test(p.id)||!dateOK(p.from)||!dateOK(p.to)||p.from>p.to||p.to>today()||typeof p.at!=='string'||!Number.isFinite(Date.parse(p.at)))throw Error('Snapshot SEO inválido');
 const dimensions=cfg.fields.map((f,i)=>i===0||['sessionDefaultChannelGrouping','pagePath','eventName','pagepath','query'].includes(f));
 const rows=[];
 for(const row of p.rows){
  if(!Array.isArray(row)||row.length!==cfg.fields.length||!dateOK(row[0])||row[0]<p.from||row[0]>p.to)throw Error('Linha SEO inválida');
  const cleanRow=row.map((v,i)=>dimensions[i]?typeof v==='string'?v.slice(0,250):'':v===null||v===''?null:typeof v==='number'&&Number.isFinite(v)&&v>=0?v:null);
  const pathIndex=cfg.fields.findIndex(f=>f==='pagePath'||f==='pagepath');if(pathIndex>=0&&!/^\/(?:blog(?:\/[a-z0-9-]+)?|ferramentas(?:\/[a-z0-9-]+)?)?\/?$/.test(cleanRow[pathIndex]))continue;
  if(p.report.replace(/^rota40_/,'')==='ga_events'&&!['tool_used','checkout_click','plans_click','article_tool_click','content_scroll_90'].includes(cleanRow[1]))continue;
  if(p.report.replace(/^rota40_/,'')==='gsc_queries'&&(!cleanRow[1]||/@|\d{6,}|https?:|[<>]/i.test(cleanRow[1])||!(cleanRow[3]>=5)))continue;
  rows.push(cleanRow);
 }
 const result=db.prepare('INSERT OR IGNORE INTO seo_snapshots VALUES(?,?,?,?,?,?)').run(p.report,p.id,new Date(p.at).toISOString(),p.from,p.to,JSON.stringify(rows));
 console.info('SEO_IMPORT '+JSON.stringify({report:p.report,id:p.id,count:rows.length,duplicate:!result.changes}));return rows.length;
}
function seoBootstrap(){try{const raw=process.env.SEO_BOOTSTRAP_JSON;if(!raw)return;const data=JSON.parse(raw);if(!Array.isArray(data)||data.length>14)throw Error('Pacote SEO inválido');for(const p of data){try{seoIngest(p)}catch(e){console.warn('SEO_IMPORT_ERROR',String(e.message).slice(0,120))}}}catch(e){console.warn('SEO_BOOTSTRAP_ERROR',String(e.message).slice(0,120))}}
function seoPanel(from,to,brand='eduverso'){
 const prefix=brand==='rota40'?'rota40_':'';
 const all=Object.keys(eduSeoReports).map(key=>{const cfg=seoReports[prefix+key];
  const x=db.prepare('SELECT * FROM seo_snapshots WHERE report=? AND date_from<=? AND date_to>=? ORDER BY at DESC LIMIT 1').get(prefix+key,from,to)||db.prepare('SELECT * FROM seo_snapshots WHERE report=? AND date_from<=? AND date_to>=? ORDER BY at DESC LIMIT 1').get(prefix+key,to,from);
  return [key,{cfg,x,rows:x?JSON.parse(x.rows_json).filter(r=>r[0]>=from&&r[0]<=to):[]}];
 });
 const by=Object.fromEntries(all),n=v=>v==null?'—':Number(v).toLocaleString('pt-BR',{maximumFractionDigits:2});
 const sum=(rows,i)=>rows.length&&rows.every(r=>r[i]!=null)?rows.reduce((a,r)=>a+r[i],0):null;
 const g=by.ga_daily.rows,c=by.gsc_daily.rows,click=sum(c,1),imp=sum(c,2),pos=imp>0&&c.every(r=>r[3]!=null&&r[2]!=null)?c.reduce((a,r)=>a+r[2]*r[3],0)/imp:null;
 const active=from===to?sum(g,1):null;
 const cards=(xs)=>'<div class="grid">'+xs.map(([k,v])=>card(k,v)).join('')+'</div>';
 const reportTable=(key,head)=>{const x=by[key];return table(head,x.rows.slice(0,100).map(r=>cells(r.map((v,i)=>i===0||typeof v==='string'?v:n(v)))))+note(x.x?'Consulta em '+timeFmt(x.x.at)+' · período de origem '+x.x.date_from+' a '+x.x.date_to+(x.rows.length?'':' · sem linhas no filtro.'):'Aguardando primeira coleta.')};
 const rec=[];
 if(!g.length||!c.length)rec.push('Aguardar os relatórios processados pelo Google. Não interpretar ausência de linhas como zero nem tomar decisões de escala com essa amostra.');
 if(imp>=100&&click!==null&&click/imp<.02)rec.push('Revisar títulos e descrições das páginas com impressões e poucos cliques; considerar a posição e a intenção de busca antes de alterar.');
 if(g.length&&sum(g,2)>=50&&!by.ga_events.rows.some(r=>r[1]==='checkout_click'))rec.push('Verificar a instrumentação de checkout e testar CTAs em páginas públicas. Ausência de evento não prova ausência de vendas.');
 if(!rec.length)rec.push('Acompanhar mais dias comparáveis antes de recomendar alterações.');
 return block(brand==='rota40'?'ROTA 40 · Escopo orgânico':'EDUVERSO · Escopo do site',note('GA4 inclui todos os canais; consulte a tabela de canais para identificar tráfego orgânico.'))+block('Aquisição · Google Analytics 4',cards([['Usuários ativos (dia)',n(active)],['Sessões',n(sum(g,2))],['Sessões engajadas',n(sum(g,3))],['Visualizações',n(sum(g,4))]])+note('Usuários ativos de vários dias não são somados, pois podem se repetir. Sessões e visualizações consideram somente linhas disponíveis.'))+
 block('Desempenho na busca · Search Console',cards([['Cliques orgânicos',n(click)],['Impressões',n(imp)],['CTR orgânico',imp>0&&click!==null?n(click/imp*100)+'%':'—'],['Posição média ponderada',n(pos)]])+note('Cliques do Google não equivalem a sessões GA4. Dados recentes podem estar incompletos.'))+
 block('Diagnóstico estratégico',rec.map(x=>note(x)).join(''))+
 block('Evolução diária · GA4',reportTable('ga_daily',['Data','Usuários ativos','Sessões','Engajadas','Visualizações']))+
 block('Evolução diária · Search Console',reportTable('gsc_daily',['Data','Cliques','Impressões','Posição']))+
 block('Canais de aquisição',reportTable('ga_channel',['Data','Canal','Sessões','Engajadas']))+
 block('Páginas públicas mais acessadas',reportTable('ga_pages',['Data','Página','Visualizações']))+
 block('Uso de ferramentas e intenção de compra',reportTable('ga_events',['Data','Evento','Página','Quantidade'])+note('Cliques para checkout não são pagamentos aprovados.'))+
 block('Páginas na busca',reportTable('gsc_pages',['Data','Página','Cliques','Impressões','Posição']))+
 block('Consultas de pesquisa',reportTable('gsc_queries',['Data','Termo','Cliques','Impressões','Posição'])+note('Somente termos agregados com pelo menos 5 impressões e filtragem de identificadores evidentes.'))+
 block('Conexões e atualização',table(['Fonte','Status da coleta','Última consulta'],all.map(([k,{cfg,x,rows}])=>cells([cfg.label,x?(rows.length?'Dados disponíveis':'Sem linhas'):'Aguardando coleta',x?timeFmt(x.at):'—'])))+note('Coleta externa somente leitura, separada da Meta. O painel não consulta o Google ao atualizar a página.'));
}

function page(csrf,url){
 const p=url.searchParams,view=Object.hasOwn(names,p.get('view'))?p.get('view'):'overview',list=campaigns(),ids=new Set(list.map(c=>c.id));
 const brand=p.get('brand')==='rota40'?'rota40':'eduverso';
 const chosen=p.get('campaign'),campaign=view==='seo'?'all':chosen==='all'||chosen==='excluded'||ids.has(chosen)?chosen:(ids.has(original)?original:'all');
 let from=dateOK(p.get('from'))?p.get('from'):(view==='seo'?dayShift(today(),-6):today()),to=dateOK(p.get('to'))?p.get('to'):today();if(to>today())to=today();if(from>to)from=to;if(from<dayShift(to,-365))from=dayShift(to,-365);
 const all=db.prepare('SELECT d.*,c.scope,c.name campaign_name,a.name ad_name FROM daily d JOIN campaigns c ON c.id=d.campaign_id LEFT JOIN ads a ON a.id=d.ad_id WHERE d.date BETWEEN ? AND ? ORDER BY d.date,d.ad_id').all(from,to);
 const filter=r=>campaign==='all'?r.scope!=='excluded':campaign==='excluded'?r.scope==='excluded':r.campaign_id===campaign;
 const rows=all.filter(filter),m=metrics(rows),adList=allAds(),adBy=new Map(adList.map(a=>[a.id,a]));
 const span=Math.round((Date.parse(to+'T12:00:00Z')-Date.parse(from+'T12:00:00Z'))/86400000)+1, prevTo=dayShift(from,-1),prevFrom=dayShift(from,-span);
 const prevRows=db.prepare('SELECT d.*,c.scope FROM daily d JOIN campaigns c ON c.id=d.campaign_id WHERE date BETWEEN ? AND ?').all(prevFrom,prevTo).filter(filter), prev=metrics(prevRows);
 const trends=from===to?intradaySeries(from,filter):dailySeries(rows,from,to);
 const byAd=new Map();for(const row of rows){if(!byAd.has(row.ad_id))byAd.set(row.ad_id,[]);byAd.get(row.ad_id).push(row)}
 const byCampaign=new Map();for(const row of all){if(!byCampaign.has(row.campaign_id))byCampaign.set(row.campaign_id,[]);byCampaign.get(row.campaign_id).push(row)}
 const urlFor=(v,extra={})=>'?'+new URLSearchParams(v==='seo'&&view!=='seo'?{view:v,brand,...extra}:{view:v,...(v==='seo'?{brand}:{campaign}),from,to,...extra});
 const hidden='<input type="hidden" name="csrf" value="'+esc(csrf)+'">';
 const form=(action,body,back=view,label='Salvar')=>'<form class="editor" method="post" action="/manage">'+hidden+'<input type="hidden" name="filter_campaign" value="'+esc(campaign)+'"><input type="hidden" name="filter_from" value="'+esc(from)+'"><input type="hidden" name="filter_to" value="'+esc(to)+'">'+'<input type="hidden" name="action" value="'+action+'"><input type="hidden" name="back" value="'+esc(back)+'">'+body+'<button type="submit">'+esc(label)+'</button></form>';
 const options=list.map(c=>[c.id,c.name||c.id]);
 const last=latest(),error=db.prepare("SELECT * FROM runs WHERE status='failed' ORDER BY at DESC LIMIT 1").get();
 const kpis=[['Investimento',displayMoney(m,'spend')],['Impressões',display(m.impressions)],['CPM',money(m.cpm)],['Cliques no link',display(m.clicks)],['CTR de link',pct(m.ctr)],['CPC de link',money(m.cpc)],['Visitas à página',display(m.visits)],['Checkouts Meta',display(m.checkouts)],['Compras Meta',display(m.purchases)],['CPA Meta',money(m.cpa)],['Receita Meta',displayMoney(m,'revenue')],['ROAS Meta',m.roas===null?'—':m.roas.toFixed(2)+'x']];
 const adTable=()=>table(['Criativo','Campanha','Investimento','% do gasto','Impressões','CPM','Cliques','CTR','CPC','Visitas','Custo por visita','Checkouts','Custo por checkout','Compras','CPA','ROAS'],[...byAd].map(([id,rs])=>{const q=metrics(rs);return cells([adBy.get(id)?.name||id,rs[0].campaign_name,displayMoney(q,'spend'),spendShare(q,m),display(q.impressions),money(q.cpm),display(q.clicks),pct(q.ctr),money(q.cpc),display(q.visits),money(costPer(q,'visits')),display(q.checkouts),money(costPer(q,'checkouts')),display(q.purchases),money(q.cpa),roasText(q)])}));
 const creativeCards=()=>'<div class="creative-grid">'+[...byAd].map(([id,rs])=>{const q=metrics(rs);return '<details class="creative-card"><summary><div class="creative-name"><span class="creative-icon" aria-hidden="true">▶</span><div><b>'+esc(adBy.get(id)?.name||id)+'</b><small>'+esc(rs[0].campaign_name)+'</small></div></div><div class="creative-primary"><strong>'+esc(displayMoney(q,'spend'))+'</strong><small>'+esc(display(q.clicks))+' cliques</small></div><span class="chevron" aria-hidden="true">+</span></summary>'+compactMetrics([['Impressões',display(q.impressions)],['CPM',money(q.cpm)],['% do gasto',spendShare(q,m)],['CTR',pct(q.ctr)],['CPC',money(q.cpc)],['Visitas',display(q.visits)],['Custo por visita',money(costPer(q,'visits'))],['Checkouts',display(q.checkouts)],['Custo por checkout',money(costPer(q,'checkouts'))],['Compras',display(q.purchases)],['CPA',money(q.cpa)],['ROAS',roasText(q)]])+'</details>'}).join('')+(!byAd.size?note('Nenhum anúncio no período.'):'')+'</div>';
 const dailyTable=()=>{const d=new Map();for(const r of rows){if(!d.has(r.date))d.set(r.date,[]);d.get(r.date).push(r)}return table(['Dia','Gasto','Impressões','Cliques','Compras','CPA'],[...d].reverse().map(([date,rs])=>{const q=metrics(rs);return cells([date,displayMoney(q,'spend'),display(q.impressions),display(q.clicks),display(q.purchases),money(q.cpa)])}))};
 const completeness=note('— significa não retornado ou não calculável; parcial = soma somente dos valores conhecidos. Taxas só são calculadas com cobertura completa. Valores Meta atribuídos não são vendas confirmadas.');
 let content='';
 if(view==='overview'){
  content='<div class="overview-kpis"><div class="grid">'+[0,1,3,4,5,6].map(i=>card(...kpis[i])).join('')+'</div>'+fold('Mais indicadores',compactMetrics([2,7,8,9,10,11].map(i=>kpis[i])),'secondary-kpis')+'</div>'+block(from===to?'Evolução das coletas no dia':'Evolução no período',note(from===to?'Fotografias acumuladas do dia escolhido; nunca somar coletas.':'Valores diários consolidados. * Dia atual em andamento; não interprete como queda frente ao dia fechado. Lacunas indicam dados ausentes. Gráfico limitado aos primeiros 366 dias.')+'<div class="charts"><article><h3>Investimento</h3>'+timelineChart(trends.map(p=>({label:p.label,value:p.spend})),'Investimento',money)+'</article><article><h3>Cliques</h3>'+timelineChart(trends.map(p=>({label:p.label,value:p.clicks})),'Cliques',integer)+'</article></div>')+block('Desempenho por anúncio',creativeCards()+note('Toque no criativo para ver todos os indicadores. — indica dado ausente ou não calculável.'))+fold('Comparação com período anterior',compareTable(m,prev,prevFrom,prevTo),'comparison')+fold('Evolução diária',dailyTable())+block('Coletas recentes',collectionTable(campaign,from,to,filter));
 }else if(view==='campaigns'){
  content=block('Campanhas descobertas',note('Cada campanha é identificada pelo ID da Meta. Excluir da análise não apaga histórico nem altera os anúncios.')+table(['Campanha','Estrutura','Status Meta','Conjuntos','Anúncios','Gasto no período','Escopo'],list.map(c=>{const q=metrics(byCampaign.get(c.id)||[]);return ['<a href="'+esc(urlFor('overview',{campaign:c.id}))+'">'+esc(c.name||c.id)+'</a><small>'+esc(c.id)+'</small>',...cells([c.budget_mode,c.status,db.prepare('SELECT COUNT(*) n FROM adsets WHERE campaign_id=?').get(c.id).n,db.prepare('SELECT COUNT(*) n FROM ads WHERE campaign_id=?').get(c.id).n,displayMoney(q,'spend')]),form('scope','<input type="hidden" name="id" value="'+esc(c.id)+'">'+select('scope','Análise',[['tracked','Monitorada'],['excluded','Excluída']],c.scope))]})))+block('Conjuntos de anúncios',table(['Campanha','Conjunto','Status','Orçamento diário (centavos Meta normalizados)'],db.prepare('SELECT s.*,c.name campaign_name FROM adsets s LEFT JOIN campaigns c ON c.id=s.campaign_id').all().filter(s=>campaign==='all'?list.find(c=>c.id===s.campaign_id)?.scope!=='excluded':campaign==='excluded'?list.find(c=>c.id===s.campaign_id)?.scope==='excluded':s.campaign_id===campaign).map(s=>cells([s.campaign_name,s.name,s.status,money(s.daily_budget)]))));
 }else if(view==='creatives'){
  const creatives=adList.filter(a=>filter(a));
  content=block('Biblioteca de criativos',note('Os IDs são a referência permanente. Classifique o conteúdo e a hipótese do anúncio para comparar formatos sem confundir correlação e causa.')+creatives.map(a=>'<details><summary>'+esc(a.name||a.id)+' · '+esc(a.campaign_name||'')+'<small>'+esc(a.id)+'</small></summary>'+form('profile','<input type="hidden" name="id" value="'+esc(a.id)+'"><div class="fields">'+input('format','Formato',a.format)+input('angle','Argumento',a.angle)+input('hook','Gancho',a.hook)+input('voice','Narração',a.voice)+input('visual','Visual',a.visual)+input('audience','Público / segmento',a.audience)+input('duration','Duração',a.duration)+'</div>'+area('transcript','Transcrição ou descrição',a.transcript))+'</details>').join('')+(creatives.length?'':note('Nenhum anúncio encontrado para este filtro.')))+block('Desempenho',adTable());
 }else if(view==='funnel'){
  const stages=[['Impressões',m.impressions],['Cliques',m.clicks],['Visitas',m.visits],['Checkouts',m.checkouts],['Compras atribuídas',m.purchases]];
  content=block('Funil observado na Meta',funnelGraphic(stages)+compactMetrics([['Investimento',displayMoney(m,'spend')],['CPM',money(m.cpm)],['CPC',money(m.cpc)],['Custo por visita',money(costPer(m,'visits'))],['Custo por checkout',money(costPer(m,'checkouts'))],['CPA',money(m.cpa)]])+completeness)+ownFunnel(from,to,campaign,list)+block('Pagamento · cobertura Kiwify',note('Os pagamentos são dados da operação, não etapas atribuídas à campanha. Pix e pagamentos são registrados separadamente; carrinho abandonado ainda não integrado.')+pixPanel(from,to))+kiwifySummary(from,to,campaign);
 }else if(view==='tests'){
  content=workflowNav(view,campaign)+experimentPanel(campaign,list,form);
 }else if(view==='decisions'){
  const decisions=db.prepare('SELECT d.*,c.name campaign_name FROM decisions d LEFT JOIN campaigns c ON c.id=d.campaign_id ORDER BY d.id DESC').all().filter(filterDecision);
  function filterDecision(d){return campaign==='all'?list.find(c=>c.id===d.campaign_id)?.scope!=='excluded':campaign==='excluded'?list.find(c=>c.id===d.campaign_id)?.scope==='excluded':d.campaign_id===campaign}
  content=workflowNav(view,campaign)+workflowHistory(campaign,list)+block('Registrar decisão avulsa',form('decision',select('campaign_id','Campanha',options,ids.has(campaign)?campaign:options[0]?.[0])+area('hypothesis','Hipótese / motivo')+area('decision_action','Decisão / alteração planejada'))+note('Nenhuma ação é enviada à Meta. O registro serve para lembrar a hipótese e verificar o resultado.'))+block('Decisões e resultados',decisions.map(d=>'<details><summary>'+esc(d.action)+' · '+esc(d.status)+'<small>'+esc(d.campaign_name)+' · '+esc(timeFmt(d.at))+'</small></summary>'+note(d.hypothesis)+form('outcome','<input type="hidden" name="id" value="'+d.id+'">'+select('status','Status',[['planned','Planejado'],['applied','Aplicado manualmente'],['validated','Validado'],['rejected','Reprovado'],['inconclusive','Inconclusivo']],d.status)+area('outcome','Resultado observado',d.outcome))+'</details>').join('')+(decisions.length?'':note('Nenhuma decisão registrada.')));
 }else if(view==='insights'){
  content=managerPanel(campaign,list,form)+fold('Diagnóstico técnico e configuração do CPA',diagnosticPanel(rows,byAd,adBy,byCampaign,list,campaign,m,form))+fold('Histórico técnico de recomendações',strategyPanel(campaign,list,form))+fold('Experimentos avançados · registros existentes',experimentPanel(campaign,list,form));
 }else if(view==='learning'){
  const historical=db.prepare("SELECT d.*,c.scope FROM daily d JOIN campaigns c ON c.id=d.campaign_id WHERE c.scope='tracked' ORDER BY date").all();
  const summary=[];for(const key of ['format','angle','voice','visual','audience','duration']){const groups=new Map();for(const row of historical){const label=adBy.get(row.ad_id)?.[key];if(!label)continue;if(!groups.has(label))groups.set(label,[]);groups.get(label).push(row)}for(const [label,rs] of groups){const q=metrics(rs),n=new Set(rs.map(r=>r.campaign_id)).size;summary.push(cells([({format:'Formato',angle:'Argumento',voice:'Narração',visual:'Visual',audience:'Público',duration:'Duração'})[key]||key,label,n,new Set(rs.map(r=>r.ad_id)).size,displayMoney(q,'spend'),display(q.purchases),money(q.cpa),n>=2&&q.purchases.complete&&q.purchases.value>=10?'Comparação exploratória':'Amostra insuficiente']))}}
  content=managerMemory(campaign,list)+workflowHistory(campaign,list)+experimentPanel(campaign,list,form,true)+fold('Motor estatístico e memória técnica',statisticalPanel(campaign,list,adBy,form)+learningPanel(campaign,list,form,options))+block('Memória comparativa entre campanhas',note('O histórico considera campanhas monitoradas e os atributos preenchidos na biblioteca. Um grupo precisa de pelo menos duas campanhas e dez compras registradas com cobertura completa para iniciar uma comparação exploratória. Isso não demonstra causalidade.')+table(['Atributo','Valor','Campanhas','Criativos','Gasto','Compras','CPA','Evidência'],summary))+block('Maturidade do aprendizado',note('Estágio atual: memória automática, hipóteses prospectivas e estimador estatístico de taxa de compras com avaliação temporal. Estimativas ficam indisponíveis quando os dados não atendem aos critérios. Não há modelo preditivo complexo treinado nem decisões automáticas.'));
 }else if(view==='seo'){
  content=seoPanel(from,to,brand);
 }else if(view==='finance'){
  const financial=db.prepare('SELECT * FROM finance WHERE date BETWEEN ? AND ? ORDER BY date DESC').all(from,to), excludedM=metrics(all.filter(r=>r.scope==='excluded'));
  content=block('Investimento e atribuição Meta','<div class="grid">'+[['Gasto selecionado',displayMoney(m,'spend')],['Gasto excluído da análise (conta)',displayMoney(excludedM,'spend')],['Receita atribuída Meta',displayMoney(m,'revenue')],['ROAS Meta',m.roas===null?'—':m.roas.toFixed(2)+'x']].map(([k,v])=>card(k,v)).join('')+'</div>'+note('A receita atribuída não comprova pagamento. Os registros financeiros manuais abaixo são totais da operação por dia, não atribuídos à campanha.'))+kiwifySummary(from,to,campaign)+pixPanel(from,to)+reconciledFinancePanel(from,to)+simulationPanel(p,campaign,from,to,m,form)+block('Conciliação financeira manual',form('finance',input('date','Dia',today(),'date','required')+'<div class="fields">'+[['gross','Receita confirmada'],['fees','Taxas'],['refunds','Reembolsos'],['taxes','Impostos'],['infra','Infraestrutura'],['other','Outros custos']].map(([k,v])=>input(k,v,'','number','min="0" step="0.01"')).join('')+'</div>')+table(['Dia','Receita','Taxas','Reembolsos','Impostos','Infra','Outros'],financial.map(f=>cells([f.date,money(f.gross),money(f.fees),money(f.refunds),money(f.taxes),money(f.infra),money(f.other)])))+note('Valores em branco permanecem desconhecidos. A margem conciliada é calculada acima somente com cobertura suficiente. Não duplique registros manuais com os da Kiwify.'));
 }else{
  content=block('Fonte de dados · Supermetrics', '<div class="grid">'+card('Fonte principal','Supermetrics · C01')+card('Última coleta importada',timeFmt(last?.at))+card('Origem da última coleta',last?.source)+card('Meta direta',metaConnectionLabel())+'</div>'+note('Importações externas de métricas da conta C01. O histórico técnico preserva falhas anteriores. A integração direta só é habilitada por configuração explícita; o Pixel e a Kiwify não são afetados.')+(directMetaEnabled()?'<form method="post" action="/sync">'+hidden+'<button '+(ready()?'':'disabled')+'>Sincronizar Meta direta</button></form>':'')+note('Atualizar a página não executa consulta ao Supermetrics. A próxima coleta depende do fluxo externo.'))+block('Recebimento sem reinício',note('API de entrada: '+(ingestKeyHash()?'credencial ativa':'aguardando gerar credencial')+'. O envio autenticado grava diretamente no banco, sem deploy.')+note('Última requisição de coleta aceita: '+timeFmt(setting('ingest_http_at')))+note('POST /api/ingest · JSON · Bearer. A origem permitida é Supermetrics, conta C01; dados sem cache e com horário explícito.')+'<details><summary>Gerenciar credencial</summary>'+note('Gerar uma nova chave revoga imediatamente a anterior. Guarde-a em local seguro; nunca coloque no GitHub.')+'<form method="post" action="/ingest-token">'+hidden+'<button>'+ (ingestKeyHash()?'Rotacionar credencial':'Gerar credencial de coleta')+'</button></form></details>')+block('Rastreamento da landing page',note('Conexão: '+(setting('funnel_last_at')?'eventos recebidos':funnelTokenHash()?'credencial ativa; aguardando eventos':'aguardando ativação'))+note('Último evento: '+timeFmt(setting('funnel_last_at')))+note('POST /api/funnel/events · JSON · Bearer. Somente servidor a servidor. Eventos: landing_view, engaged, cta_click, checkout_redirect. Não enviar nome, e-mail, telefone, IP ou URL completa. Usar identificador aleatório por sessão e respeitar as preferências de privacidade.')+'<details><summary>Credencial da landing page</summary>'+note('Esta chave deve ficar no backend da landing page, nunca no JavaScript público. Gerar uma nova revoga a anterior.')+'<form method="post" action="/funnel-token">'+hidden+'<button>'+(setting('funnel_token_hash')?'Rotacionar credencial':'Gerar credencial de rastreamento')+'</button></form></details>')+block('Kiwify · pagamentos',note('Recebimento: '+(kiwifyReady()?'habilitado':'aguardando configuração')+' · '+kiwifyProducts().size+' produtos autorizados.')+note('Último teste autenticado: '+timeFmt(setting('kiwify_test_at')))+note('Último evento real: '+timeFmt(setting('kiwify_last_at')))+note('Teste Pix Estudante: '+timeFmt(setting('kiwify_pix_test_at:estudante'))+' · produto: '+(setting('kiwify_pix_test_product_match:estudante')==='yes'?'compatível':setting('kiwify_pix_test_product_match:estudante')==='no'?'divergente no exemplo':'não verificado'))+note('Teste Pix Professor: '+timeFmt(setting('kiwify_pix_test_at:professor'))+' · produto: '+(setting('kiwify_pix_test_product_match:professor')==='yes'?'compatível':setting('kiwify_pix_test_product_match:professor')==='no'?'divergente no exemplo':'não verificado'))+note('Estudante: '+(kiwifyConfigs().some(p=>p.plan==='estudante')?'credencial configurada':'pendente')+' · teste: '+timeFmt(setting('kiwify_test_at:estudante')))+note('Professor: '+(kiwifyConfigs().some(p=>p.plan==='professor')?'credencial configurada':'pendente')+' · teste: '+timeFmt(setting('kiwify_test_at:professor')))+note('Configure KIWIFY_WEBHOOK_TOKEN_ESTUDANTE e KIWIFY_WEBHOOK_TOKEN_PROFESSOR separadamente, com os IDs dos respectivos produtos. Mantenha aprovação, reembolso e chargeback. Pix gerado é suportado pelo painel interno após teste isolado; carrinho abandonado ainda não integrado. Não altere os webhooks da plataforma principal.')+note('Produção: https://eduverso-intelligence-production.up.railway.app/api/kiwify/webhook')+note('Teste isolado: https://eduverso-intelligence-production.up.railway.app/api/kiwify/test')+note('Use primeiro o endereço de teste; ele não grava pedidos ou valores. Depois de validar, altere o endereço para produção. Não execute testes de venda na URL de produção. Nenhuma credencial de comprador será armazenada.'))+block('Importar coleta externa',note('Importação de JSON autenticada, sem modificar anúncios. Use id, at, source e rows com data, IDs e métricas. Importações repetidas com o mesmo ID são ignoradas.')+form('import','<label>JSON da coleta<textarea name="payload" rows="7" maxlength="500000" required></textarea></label>'))+block('Histórico técnico',table(['Horário Brasília','Fonte','Tipo','Resultado','Linhas','Erro'],db.prepare('SELECT * FROM runs ORDER BY at DESC LIMIT 100').all().map(r=>cells([timeFmt(r.at),r.source,r.kind,r.status,r.count,r.error])))+'<p><a href="/api/history">Exportar dados históricos (JSON)</a></p>');
 }
 const seoLast=view==='seo'?db.prepare("SELECT MAX(at) at FROM seo_snapshots WHERE report LIKE ?").get(brand==='rota40'?'rota40_%':'ga_%')?.at:null;
 const premiumStyles="\n.manager-card{padding:20px;margin:12px 0}.manager-card>h2{font-size:23px;color:#e8dbff;margin:10px 0}.executive-summary{display:grid;gap:9px}.executive-line{background:#171124;border-left:3px solid #a78bfa;border-radius:7px;padding:10px 13px}.executive-line strong{font-size:12px;color:#dac6ff}.executive-line p{margin:4px 0 0;color:#eee7f8}.executive-summary .mini-grid{margin:4px 0}.manager-card>.editor{margin:10px 0}.manager-card section{margin-top:12px}.manager-card>.editor button{width:auto}.manager-card .mini-grid{margin:14px 0}\n.workflow-nav{display:grid;grid-template-columns:repeat(auto-fit,minmax(155px,1fr));gap:7px;margin-bottom:8px}.workflow-nav a{padding:10px;border:1px solid #3b2b53;background:#171124;border-radius:8px;text-decoration:none;font-size:12px}.workflow-nav a.current{background:#39255b;color:#fff}\n.experiment-categories{display:grid;grid-template-columns:repeat(auto-fit,minmax(145px,1fr));gap:10px}.experiment-categories>div{padding:14px;border:1px solid #392c50;border-radius:11px;background:#1b152b}.experiment-categories b{display:block;margin-bottom:6px;color:#e4d6ff}.experiment-item summary{display:flex;justify-content:space-between;gap:10px;flex-wrap:wrap}.experiment-item summary small{color:#c6a6ff}.experiment-item .editor{border-top:1px solid #392c50;padding-top:12px}\n.funnel-graphic{display:flex;flex-direction:column;gap:5px;align-items:center;max-width:640px;margin:18px auto}.funnel-step{width:var(--fw);min-width:150px;position:relative}.funnel-shape{clip-path:polygon(0 0,100% 0,94% 100%,6% 100%);background:linear-gradient(110deg,#7850c9,#452577);padding:14px 18px;text-align:center;display:flex;flex-direction:column;gap:3px;color:#fff}.funnel-step:nth-child(2) .funnel-shape{background:linear-gradient(110deg,#7043b6,#462876)}.funnel-step:nth-child(3) .funnel-shape{background:linear-gradient(110deg,#603b99,#3e2567)}.funnel-step:nth-child(4) .funnel-shape{background:linear-gradient(110deg,#51307e,#352052)}.funnel-step:nth-child(n+5) .funnel-shape{background:#39264e}.funnel-step.funnel-unknown .funnel-shape{background:#30273c;color:#e4dbee}.funnel-shape span{font-size:13px;font-weight:650}.funnel-shape strong{font-size:24px;line-height:1.1}.funnel-shape small{color:#f0e6ff;font-size:11px}.funnel-unknown small{color:#c4b7d3}@media(max-width:650px){.funnel-step{min-width:140px}.funnel-shape{padding:11px 13px}.funnel-shape strong{font-size:20px}}\n:root{--panel:#151323;--edge:#2c2840;--accent:#a78bfa;--muted:#a49ab8}\nbody{background:#0c0b14;font-variant-numeric:tabular-nums}\nheader{position:sticky;top:0;z-index:5;background:#100e1b;border-color:var(--edge);padding:12px 24px}\nheader button{background:#211b32;border:1px solid #3b2e53;padding:8px 13px;color:#d9caf9}\n.desktop-nav{background:#100e1b;border-color:var(--edge)}.navshell{display:none}\nmain{max-width:1280px;padding:22px}section{background:var(--panel);border-color:var(--edge);padding:17px;border-radius:13px;margin-bottom:12px}\nh1{font-size:27px;letter-spacing:-.6px;margin:4px 0 0}h2{font-size:17px;letter-spacing:-.2px;margin:0 0 12px}\n.page-heading{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:12px}\n.refresh-link{border:1px solid var(--edge);border-radius:9px;padding:8px 10px;text-decoration:none;font-size:12px;white-space:nowrap}\n.statusbar{display:flex;align-items:center;gap:10px;border:1px solid var(--edge);border-radius:10px;padding:10px 12px;background:#141121}\n.statusdot{width:8px;height:8px;border-radius:50%;background:#a78bfa;flex:none;box-shadow:0 0 0 4px #a78bfa19}\n.statusbar b{font-size:12px;font-weight:600}.statusbar small{font-size:11px;line-height:1.4}\n.filters{margin:12px 0 15px;gap:8px}.filters label{gap:4px}.filters input,.filters select{padding:9px 10px;min-width:0}.filters button{padding:10px 14px}\n.overview-kpis .grid{grid-template-columns:repeat(3,minmax(0,1fr));gap:9px;margin:0 0 8px}.overview-kpis .metric{margin:0;background:linear-gradient(145deg,#1b172a,#151323);border-color:var(--edge);padding:13px;border-radius:12px}\n.metric small{font-size:12px;line-height:1.25}.metric b{font-size:23px;margin-top:6px;letter-spacing:-.4px}\n.fold{background:var(--panel);border:1px solid var(--edge);padding:0;margin:0 0 12px;border-radius:12px}.fold summary,.creative-card summary,.timeline-item summary{list-style:none;display:flex;align-items:center;justify-content:space-between;gap:10px;cursor:pointer}.fold summary::-webkit-details-marker,.creative-card summary::-webkit-details-marker,.timeline-item summary::-webkit-details-marker{display:none}\n.fold summary{padding:13px 15px;font-size:14px}.fold summary span,.chevron{color:var(--accent);font-size:18px;font-weight:400}.fold[open]>summary span,.creative-card[open]>summary .chevron,.timeline-item[open]>summary .chevron{transform:rotate(45deg)}.fold-body{padding:0 14px 14px}\n.mini-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px}.mini-grid>div{padding:8px;background:#100e1b;border:1px solid #28243b;border-radius:8px;min-width:0}.mini-grid small{font-size:11px;line-height:1.35}.mini-grid strong{display:block;margin-top:3px;font-size:14px;overflow-wrap:anywhere}\n.creative-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(280px,1fr));gap:8px}.creative-card,.timeline-item{background:#110f1d;border:1px solid var(--edge);padding:0;margin:0;border-radius:10px;min-width:0}.creative-card summary,.timeline-item summary{padding:12px}.creative-name{display:flex;align-items:center;gap:9px;min-width:0;flex:1}.creative-name>div{min-width:0}.creative-name small{font-size:10px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.creative-icon{display:grid;place-items:center;width:30px;height:30px;background:#2c2145;color:#c3a4ff;border-radius:8px;flex:none;font-size:12px}.creative-primary,.timeline-amount{text-align:right;white-space:nowrap}.creative-primary strong,.timeline-amount strong{font-size:15px}.creative-primary small,.timeline-amount small{font-size:11px}.creative-card>.mini-grid,.timeline-item>.mini-grid{padding:0 10px 10px}\n.compare-grid{display:grid;gap:0}.compare-row{display:grid;grid-template-columns:1.15fr 1fr 1fr .7fr;gap:5px;padding:9px 0;border-bottom:1px solid var(--edge);font-size:12px;align-items:center}.compare-row span{min-width:0;overflow-wrap:anywhere;text-align:right}.compare-row span:first-child{text-align:left}.compare-head{color:var(--muted);font-size:11px;font-weight:600}\n.timeline{display:grid;gap:7px}.timeline-item{border:0;border-bottom:1px solid var(--edge);border-radius:0;background:transparent}.timeline-item summary{justify-content:flex-start;padding:9px 1px}.timeline-item summary>div:nth-child(2){flex:1}.timeline-dot{width:7px;height:7px;background:#a78bfa;border-radius:50%;flex:none}.timeline-item small{font-size:11px}.charts article{border-color:var(--edge);background:#100e1a}.muted{font-size:12px;line-height:1.5;margin:8px 0 4px}\n@media(min-width:651px){.overview-kpis .grid{grid-template-columns:repeat(6,minmax(0,1fr))}}\n@media(max-width:650px){header{padding:10px 14px}header b{font-size:16px}.desktop-nav{display:none}.navshell{display:block;border-bottom:1px solid var(--edge);background:#100e1b}.navtoggle{display:flex;align-items:center;gap:9px;list-style:none;padding:10px 14px;font-size:13px}.navtoggle::-webkit-details-marker{display:none}.navcurrent{margin-left:auto;color:var(--muted);font-size:11px}.navshell nav{padding:4px 10px 10px}.navshell nav a{padding:10px}main{padding:12px}.page-heading{margin-bottom:9px}h1{font-size:24px}.tag{font-size:10px;letter-spacing:1px}.filters{margin:10px 0 12px}.filters input,.filters select{font-size:14px;min-height:39px}.filters label{font-size:11px}.filters button{font-size:13px}.overview-kpis .grid{grid-template-columns:repeat(2,minmax(0,1fr));gap:7px}.overview-kpis .metric{padding:10px 11px}.metric b{font-size:21px}.metric small{font-size:11px}section{padding:12px;margin-bottom:10px}h2{font-size:16px;margin-bottom:9px}.charts{gap:7px}.charts article{padding:8px}.charts h3{font-size:13px}.creative-grid{grid-template-columns:1fr}.mini-grid{grid-template-columns:repeat(2,minmax(0,1fr))}.compare-row{font-size:11px;gap:4px}.compare-head{font-size:10px}.fold summary{padding:11px 12px}.fold-body{padding:0 12px 12px}}\n";
 const styles='.navshell{margin:0;border:0;padding:0;border-radius:0;background:#120e20}.navtoggle{display:none}@media(max-width:650px){.navtoggle{display:block;padding:12px 16px;color:#c5a6ff}}*{box-sizing:border-box}html{color-scheme:dark}body{margin:0;background:#0d0b17;color:#f5f1ff;font:14px system-ui,-apple-system,sans-serif}header{background:#171124;border-bottom:1px solid #33264b;padding:15px 22px;display:flex;align-items:center;justify-content:space-between;gap:12px}header b{font-size:19px;letter-spacing:-.5px}header b span{color:#b490ff}header form{margin:0}nav{display:flex;gap:7px;flex-wrap:wrap;padding:12px 20px;border-bottom:1px solid #2b213d;background:#120e20}nav a{padding:9px 11px;border-radius:8px;color:#bdb3d1;text-decoration:none;font-size:13px}nav a.active{background:#39255b;color:#e2d3ff}main{max-width:1400px;margin:auto;padding:24px}h1{font-size:29px;margin:0 0 8px}h2{font-size:18px;margin:0 0 14px}section,.metric{background:#191427;border:1px solid #35294a;border-radius:15px;padding:16px;margin:0 0 15px;min-width:0}.grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(165px,1fr));gap:12px}.grid .metric{margin:0 0 12px}.metric b{font-size:24px;display:block;margin-top:8px;overflow-wrap:anywhere}.muted,small{color:#b0a5c5;line-height:1.6}small{display:block;font-size:12px}p{margin:8px 0 12px}a{color:#c3a4ff}button{border:0;background:#8853df;color:white;font:inherit;font-weight:650;border-radius:9px;padding:11px 14px;cursor:pointer}button:disabled{opacity:.45;cursor:not-allowed}.filters,.fields{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:12px;align-items:end}.filters{margin:15px 0}.editor{display:grid;gap:10px;margin:10px 0}.editor button{justify-self:start}label{display:grid;gap:6px;color:#d6cce7;font-size:12px}input,select,textarea{width:100%;border:1px solid #433353;background:#100c1d;border-radius:9px;color:#f4f0fc;padding:10px;font:inherit;font-size:14px}textarea{resize:vertical}table{border-collapse:collapse;width:100%;min-width:620px}th,td{padding:12px 9px;text-align:left;border-bottom:1px solid #382d49;vertical-align:top}th{font-size:12px;color:#b6aacb}td small{overflow-wrap:anywhere}.scroll{overflow:auto}details,.signal,.stage{background:#130f21;padding:14px;border-radius:10px;margin:9px 0;border:1px solid #30243f}summary{cursor:pointer;font-weight:650}.stage{display:grid;grid-template-columns:1fr 1fr 1fr;gap:8px;align-items:center}.stage strong{color:#c5a6ff}.tag{font-size:11px;color:#b897ff;letter-spacing:1.5px;text-transform:uppercase}.notice{padding:10px 13px;border-radius:9px;background:#251b38;color:#d7c9f0;margin:10px 0;line-height:1.6}@media(max-width:650px){header{padding:12px 14px}header b{font-size:16px}nav{padding:8px 12px;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:4px;white-space:normal}nav a{padding:9px 8px;font-size:12px}main{padding:14px}h1{font-size:25px}.grid{grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}.metric{padding:12px}.metric b{font-size:19px}.filters{grid-template-columns:repeat(2,minmax(0,1fr))}.filters label:nth-child(2),.filters button{grid-column:1/-1}.stage{grid-template-columns:1fr 1fr}.stage small{grid-column:1/-1}input,select,textarea{font-size:16px}.scroll{overflow:visible}table,tbody,tr,td{display:block;width:100%;min-width:0}thead{display:none}tbody tr{border:1px solid #382d49;border-radius:11px;padding:9px 12px;margin:10px 0;background:#130f21}td{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.1fr);gap:10px;align-items:start;padding:8px 0;border-bottom:1px solid #2a213a;overflow-wrap:anywhere}td:before{content:attr(data-label);color:#b0a5c5;font-size:12px;font-weight:600}td:first-child{font-weight:700}td:last-child{border-bottom:0}td.empty{display:block}td.empty:before{display:none}.cellvalue{min-width:0;text-align:right}.cellvalue form{text-align:left}.cellvalue small{white-space:normal}.grid .metric{margin:0}.grid{margin-bottom:15px}}';
 return '<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="theme-color" content="#0d0b17"><title>Eduverso Intelligence</title><link rel="icon" type="image/svg+xml" href="/favicon.svg?v=1"><style>'+styles+'.charts{display:grid;grid-template-columns:repeat(auto-fit,minmax(270px,1fr));gap:12px}.charts article{min-width:0;background:#130f21;border:1px solid #35294a;border-radius:12px;padding:12px}.charts h3{font-size:14px;margin:0 0 8px}.trendchart{display:block;width:100%;height:auto}@media(max-width:650px){.charts{grid-template-columns:1fr}.charts article{padding:8px}}'+premiumStyles+intelUI+'</style></head><body>'+intelNav(view,csrf,urlFor)+'<main><div class="page-heading"><div><div class="tag">Inteligência comercial</div><h1>'+esc(names[view])+'</h1></div><a class="refresh-link" href="'+esc(urlFor(view))+'" aria-label="Recarregar painel">↻ Atualizar</a></div><div class="statusbar"><span class="statusdot"></span><div><b>'+esc(view==='seo'?(seoLast?'Última consulta SEO: '+timeFmt(seoLast):'Aguardando coleta SEO'):last?'Última coleta: '+timeFmt(last.at):'Aguardando coleta')+'</b><small>'+(view==='seo'?'GA4 + Search Console · Supermetrics · dados de todo o site':esc(last?.source||'Sem fonte')+' · '+list.length+' campanhas · '+esc('Meta direta: '+metaConnectionLabel()))+'</small></div></div><form class="filters" method="get" action="/"><input type="hidden" name="view" value="'+esc(view)+'">'+(view==='seo'?select('brand','Marca',[['eduverso','EDUVERSO'],['rota40','ROTA 40']],brand):select('campaign','Campanha',[['all','Todas monitoradas'],['excluded','Excluídas (histórico)'],...options],campaign))+input('from','De',from,'date','required')+input('to','Até',to,'date','required')+'<button>Filtrar</button></form>'+content+'</main></body></html>';
}
function collectionTable(campaign,from,to,filter){
 const runs=db.prepare("SELECT * FROM runs WHERE kind='insights' AND status='success' ORDER BY at DESC LIMIT 100").all();
 const result=[];for(const run of runs){const rs=db.prepare('SELECT o.*,c.scope FROM observations o LEFT JOIN campaigns c ON c.id=o.campaign_id WHERE run_id=? AND date BETWEEN ? AND ?').all(run.id,from,to).filter(filter);if(!rs.length)continue;const q=metrics(rs);result.push('<details class="timeline-item"><summary><span class="timeline-dot" aria-hidden="true"></span><div><b>'+esc(new Date(run.at).toLocaleTimeString('pt-BR',{timeZone:'America/Sao_Paulo',hour:'2-digit',minute:'2-digit'}))+'</b><small>'+esc(timeFmt(run.at).split(',')[0])+' · '+esc(run.source)+'</small></div><div class="timeline-amount"><strong>'+esc(displayMoney(q,'spend'))+'</strong><small>'+esc(display(q.clicks))+' cliques</small></div><span class="chevron" aria-hidden="true">+</span></summary>'+compactMetrics([['Impressões',display(q.impressions)],['Compras',display(q.purchases)],['Horário completo',timeFmt(run.at)]])+'</details>')}
 return (result.length?'<div class="timeline">'+result.join('')+'</div>':note('Nenhuma coleta no período.'))+note('Valores acumulados por coleta; não somar fotografias.');
}
function manage(f){
 const a=f.get('action'),id=f.get('id'),txt=(k,n=2000)=>clean(f.get(k),n).trim();
 if(a==='scope'){if(!validID(id)||!['tracked','excluded'].includes(f.get('scope')))throw Error('Escopo inválido');db.prepare('UPDATE campaigns SET scope=? WHERE id=?').run(f.get('scope'),id)}
 else if(a==='profile'){if(!validID(id)||!db.prepare('SELECT 1 FROM ads WHERE id=?').get(id))throw Error('Criativo inexistente');const keys=['format','angle','hook','voice','visual','audience','duration','transcript'];db.prepare('INSERT INTO profiles VALUES(?,?,?,?,?,?,?,?,?) ON CONFLICT(ad_id) DO UPDATE SET format=excluded.format,angle=excluded.angle,hook=excluded.hook,voice=excluded.voice,visual=excluded.visual,audience=excluded.audience,duration=excluded.duration,transcript=excluded.transcript').run(id,...keys.map(k=>txt(k)))}
 else if(a==='decision'){const c=f.get('campaign_id'),h=txt('hypothesis'),d=txt('decision_action');if(!validID(c)||!h||!d||!db.prepare('SELECT 1 FROM campaigns WHERE id=?').get(c))throw Error('Preencha campanha, hipótese e decisão');db.prepare('INSERT INTO decisions(at,campaign_id,hypothesis,action,updated_at) VALUES(?,?,?,?,?)').run(now(),c,h,d,now())}
 else if(a==='outcome'){const status=f.get('status');if(!/^\d+$/.test(id||'')||!['planned','applied','validated','rejected','inconclusive'].includes(status))throw Error('Status inválido');db.prepare('UPDATE decisions SET status=?,outcome=?,updated_at=? WHERE id=?').run(status,txt('outcome'),now(),Number(id))}
 else if(['manager_approve','manager_review','manager_confirm'].includes(a)){managerManage(a,f,id)}
 else if(a==='experiment_create'||a==='experiment_from_recommendation'){
 const rec=a==='experiment_from_recommendation'&&/^\d+$/.test(id||'')?db.prepare('SELECT * FROM strategy_recommendations WHERE id=?').get(Number(id)):null;
 if(a==='experiment_from_recommendation'&&(!rec||rec.day!==today()||rec.version!==strategyVersion||!proposalFor(rec.action)))throw Error('Recomendação desatualizada ou indisponível. Atualize a página.');
 const c=rec?rec.campaign_id:f.get('campaign_id'),title=txt('title',120),category=f.get('category'),metric=f.get('metric'),hypothesis=txt('hypothesis'),action=txt('planned_action'),target=Number(f.get('target')),days=Number(f.get('days'));
 if(!validID(c)||!db.prepare("SELECT 1 FROM campaigns WHERE id=? AND scope='tracked'").get(c)||!title||!hypothesis||!action||!Object.hasOwn(experimentCategories,category)||!Object.hasOwn(experimentMetrics,metric)||!Number.isFinite(target)||target<=0||target>1000000||(['ctr','conversion'].includes(metric)&&target>100)||(['purchases','checkouts'].includes(metric)&&!Number.isInteger(target))||![3,5,7,14,30].includes(days))throw Error('Preencha todos os campos e uma meta válida para a métrica.');
 tx(()=>{if(rec){const current=campaigns().find(x=>x.id===c);if(!current||strategyDecision(strategyEvidence(current)).action!==rec.action||db.prepare("SELECT 1 FROM experiments WHERE campaign_id=? AND status='running'").get(c))throw Error('A recomendação mudou ou existe um teste ativo. Atualize a página.');if(db.prepare('SELECT 1 FROM experiment_links WHERE recommendation_id=?').get(rec.id))throw Error('Já existe um experimento vinculado a esta recomendação.');}
 const result=db.prepare('INSERT INTO experiments(campaign_id,title,category,hypothesis,planned_action,metric,target,days,created_at) VALUES(?,?,?,?,?,?,?,?,?)').run(c,title,category,hypothesis,action,metric,target,days,now()),eid=Number(result.lastInsertRowid);
 if(rec)db.prepare('INSERT INTO experiment_links(experiment_id,recommendation_id) VALUES(?,?)').run(eid,rec.id);
 experimentEvent(eid,'created',(rec?'Recomendação #'+rec.id+' · ':'')+action);});
 }
 else if(a==='experiment_start'){
 const actual=txt('actual_action');if(!/^\d+$/.test(id||'')||!actual)throw Error('Confirme a ação executada.');
 tx(()=>{const e=db.prepare("SELECT e.* FROM experiments e JOIN campaigns c ON c.id=e.campaign_id WHERE e.id=? AND e.status='planned' AND c.scope='tracked'").get(Number(id));if(!e)throw Error('Experimento não disponível para iniciar.');
 const d=today(),evalFrom=dayShift(d,1),evalTo=dayShift(d,e.days),baseTo=dayShift(d,-3),baseFrom=dayShift(baseTo,1-e.days);
 const overlap=db.prepare("SELECT 1 FROM experiments WHERE campaign_id=? AND status='running' AND eval_from<=? AND eval_to>=?").get(e.campaign_id,evalTo,evalFrom)||db.prepare("SELECT 1 FROM learning_trials WHERE campaign_id=? AND status='pending' AND eval_from<=? AND eval_to>=?").get(e.campaign_id,evalTo,evalFrom);
 if(overlap)throw Error('Já existe avaliação sobreposta nesta campanha. Evite misturar intervenções.');
 const base=expEvidence(e.campaign_id,baseFrom,baseTo,e.metric);
 db.prepare("UPDATE experiments SET status='running',started_at=?,actual_action=?,base_from=?,base_to=?,baseline_json=?,eval_from=?,eval_to=? WHERE id=? AND status='planned'").run(now(),actual,baseFrom,baseTo,JSON.stringify(base),evalFrom,evalTo,e.id);experimentEvent(e.id,'started',actual);});
 }
 else if(a==='experiment_cancel'||a==='experiment_review'){
 const review=txt('review');if(!/^\d+$/.test(id||'')||!review)throw Error('Informe uma justificativa.');
 tx(()=>{const result=a==='experiment_cancel'?db.prepare("UPDATE experiments SET status='cancelled',review=?,reviewed_at=? WHERE id=? AND status IN ('planned','running')").run(review,now(),Number(id)):db.prepare("UPDATE experiments SET review=?,reviewed_at=? WHERE id=? AND status IN ('target_met','target_missed','inconclusive')").run(review,now(),Number(id));
 if(!result.changes)throw Error('Experimento ou estado inválido.');experimentEvent(Number(id),a==='experiment_cancel'?'cancelled':'reviewed',review);});
 }
 else if(a==='strategy_review'){
 const status=f.get('review_status'),noteText=txt('review_note');
 if(!/^\d+$/.test(id||'')||!['unreviewed','helpful','incorrect','inconclusive'].includes(status)||!db.prepare('SELECT 1 FROM strategy_recommendations WHERE id=?').get(Number(id)))throw Error('Recomendação ou avaliação inválida');
 if(status!=='unreviewed'&&!noteText)throw Error('Informe uma justificativa para avaliar a recomendação.');
 db.prepare('UPDATE strategy_recommendations SET review_status=?,review_note=?,reviewed_at=? WHERE id=?').run(status,noteText,now(),Number(id));
 }
 else if(a==='learning_cohort'){if(!validID(id)||!db.prepare("SELECT 1 FROM campaigns WHERE id=? AND scope='tracked'").get(id))throw Error('Campanha inválida');const value=txt('cohort',80);if(value)setSetting('learning_cohort:'+id,value);else db.prepare('DELETE FROM settings WHERE key=?').run('learning_cohort:'+id)}
 else if(a==='learning_trial'){
 const c=f.get('campaign_id'),rule=f.get('rule'),h=txt('hypothesis'),target=Number(f.get('trial_target')),days=Number(f.get('trial_days'));
 if(!validID(c)||!db.prepare("SELECT 1 FROM campaigns WHERE id=? AND scope='tracked'").get(c)||!['observe','creative','offer','budget'].includes(rule)||!h||!Number.isFinite(target)||target<.01||target>1000000||!Number.isInteger(days)||days<3||days>30)throw Error('Hipótese ou meta inválida');
 const d=today(),baseTo=dayShift(d,-1),baseFrom=dayShift(d,-7),evalFrom=dayShift(d,1),evalTo=dayShift(d,days);
 const baseline=evidenceSnapshot(learningRows(c,baseFrom,baseTo),baseFrom,baseTo);
 const overlap=db.prepare("SELECT 1 FROM learning_trials WHERE campaign_id=? AND status='pending' AND eval_from<=? AND eval_to>=?").get(c,evalTo,evalFrom);
 if(overlap||db.prepare("SELECT 1 FROM experiments WHERE campaign_id=? AND status='running' AND eval_from<=? AND eval_to>=?").get(c,evalTo,evalFrom))throw Error('Já existe uma hipótese pendente com janela sobreposta nesta campanha.');
 db.prepare('INSERT INTO learning_trials(campaign_id,created_at,rule,hypothesis,baseline_from,baseline_to,baseline_json,eval_from,eval_to,target_cpa) VALUES(?,?,?,?,?,?,?,?,?,?)').run(c,now(),rule,h,baseFrom,baseTo,JSON.stringify(baseline),evalFrom,evalTo,target);
 }
 else if(a==='learning_review'){if(!/^\d+$/.test(id||'')||!db.prepare("SELECT 1 FROM learning_trials WHERE id=? AND status<>'pending'").get(Number(id)))throw Error('Avaliação inexistente ou pendente');db.prepare('UPDATE learning_trials SET review=?,reviewed_at=? WHERE id=?').run(txt('review'),now(),Number(id))}
 else if(a==='target_cpa'){if(!validID(id)||!db.prepare('SELECT 1 FROM campaigns WHERE id=?').get(id))throw Error('Campanha inválida');const raw=f.get('target_cpa');if(raw===null||raw===''){db.prepare('DELETE FROM settings WHERE key=?').run('target_cpa:'+id)}else{const v=Number(raw);if(!Number.isFinite(v)||v<.01||v>1000000)throw Error('CPA alvo inválido');setSetting('target_cpa:'+id,v)}}
 else if(a==='finance_target'){if(!validID(id)||!db.prepare("SELECT 1 FROM campaigns WHERE id=? AND scope='tracked'").get(id)||f.get('confirm')!=='yes'||simulationFields.some(([k])=>!f.has(k)))throw Error('Confirme os custos reais e selecione uma campanha monitorada.');const v=simulationInputs(f),q=calculateSimulation(v),target=Math.floor((q.targetCpa??0)*100)/100;if(target<=0)throw Error('Não existe CPA positivo rentável com essas premissas.');tx(()=>{setSetting('target_cpa:'+id,String(target));setSetting('finance_assumptions:'+id,JSON.stringify({at:now(),inputs:v,target}));});}
 else if(a==='finance'){const d=f.get('date');if(!dateOK(d)||d>today())throw Error('Data inválida');const keys=['gross','fees','refunds','taxes','infra','other'];const vals=keys.map(k=>{const v=f.get(k);if(v!==null&&v!==''&&num(v)===null)throw Error('Valor financeiro inválido');return num(v)});db.prepare('INSERT INTO finance VALUES(?,?,?,?,?,?,?,?) ON CONFLICT(date) DO UPDATE SET gross=excluded.gross,fees=excluded.fees,refunds=excluded.refunds,taxes=excluded.taxes,infra=excluded.infra,other=excluded.other,updated_at=excluded.updated_at').run(d,...vals,now())}
 else if(a==='import'){const p=JSON.parse(f.get('payload')||'');for(const v of Array.isArray(p)?p:[p])ingest(v)}
 else throw Error('Operação inválida');
}
function history(){return {campaigns:campaigns(),ads:allAds(),daily:db.prepare('SELECT * FROM daily ORDER BY date,ad_id').all(),runs:db.prepare('SELECT * FROM runs ORDER BY at').all(),observations:db.prepare('SELECT * FROM observations ORDER BY run_id,date,ad_id').all(),decisions:db.prepare('SELECT * FROM decisions').all(),finance:db.prepare('SELECT * FROM finance').all(),experiments:db.prepare('SELECT * FROM experiments').all(),experiment_links:db.prepare('SELECT * FROM experiment_links').all(),experiment_events:db.prepare('SELECT * FROM experiment_events').all(),manager_decisions:db.prepare('SELECT * FROM manager_decisions').all(),manager_events:db.prepare('SELECT * FROM manager_events').all(),manager_checks:db.prepare('SELECT * FROM manager_checks').all(),learning_trials:db.prepare('SELECT * FROM learning_trials').all(),learning_daily:db.prepare('SELECT * FROM learning_daily').all(),strategy_recommendations:db.prepare('SELECT * FROM strategy_recommendations').all()}}
db.exec('CREATE TABLE IF NOT EXISTS dashboard_sessions(token_hash TEXT PRIMARY KEY,expires_at INTEGER NOT NULL); CREATE INDEX IF NOT EXISTS dashboard_sessions_expiry ON dashboard_sessions(expires_at)');
const TTL=30*24*60*60*1000;
const hash=x=>createHash('sha256').update(x).digest();
const eq=(a,b)=>timingSafeEqual(hash(String(a)),hash(String(b)));
const sid=req=>(req.headers.cookie||'').match(/(?:^|;\s*)eduverso_session=([a-f0-9]{64})(?:;|$)/)?.[1];
const sessionKey=token=>createHash('sha256').update(JSON.stringify([token,process.env.DASHBOARD_USERNAME||'admin',process.env.DASHBOARD_PASSWORD||''])).digest('hex');
const revoke=token=>{if(token)db.prepare('DELETE FROM dashboard_sessions WHERE token_hash=?').run(sessionKey(token))};
function allowed(req){const token=sid(req);if(!token)return false;const key=sessionKey(token),row=db.prepare('SELECT expires_at FROM dashboard_sessions WHERE token_hash=?').get(key);if(!row||row.expires_at<=Date.now()){if(row)revoke(token);return false}return true}
const cookie=(value,age)=>'eduverso_session='+value+'; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age='+age;
let failures=0, windowEnd=0;
function canAttempt(){if(Date.now()>=windowEnd){failures=0;windowEnd=Date.now()+60000}return failures<12}
function loginPage(error='',csrf=''){
 return '<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="theme-color" content="#0c0918"><title>Eduverso Intelligence | Acesso interno</title><link rel="icon" type="image/svg+xml" href="/favicon.svg?v=1"><style>*{box-sizing:border-box}html{color-scheme:dark}body{margin:0;min-height:100vh;min-height:100svh;display:grid;place-items:center;background:radial-gradient(ellipse at 15% 10%,#30174d 0,transparent 48%),radial-gradient(ellipse at 100% 100%,#20163d 0,transparent 50%),#0c0918;color:#f7f4ff;font:15px system-ui,-apple-system,BlinkMacSystemFont,sans-serif;padding:24px}.shell{width:min(100%,960px);display:grid;grid-template-columns:1.1fr 1fr;border:1px solid #35294d;border-radius:26px;overflow:hidden;background:#151023;box-shadow:0 30px 100px #0007}.intro{padding:48px 38px;background:linear-gradient(150deg,#25173d,#171126);display:flex;flex-direction:column;justify-content:space-between;gap:30px}.brand{display:flex;align-items:center;gap:12px;font-size:22px;font-weight:760;letter-spacing:-.6px}.mark{width:42px;height:42px;border-radius:13px;display:grid;place-items:center;background:linear-gradient(135deg,#ad7aff,#7042dc);box-shadow:0 8px 24px #8850ff45}.mark svg{width:26px;height:26px}.eyebrow{font-size:11px;font-weight:700;letter-spacing:2.1px;color:#c2a7ff;text-transform:uppercase}.intro h1{font-size:clamp(34px,4vw,48px);line-height:1.07;letter-spacing:-1.8px;margin:14px 0}.accent{color:#bb9aff}p{color:#b9afca;line-height:1.65;margin:0}.features{display:grid;gap:12px;color:#ddd1f3;font-size:14px}.features span{display:flex;gap:9px;align-items:center}.dot{width:7px;height:7px;background:#a477ff;border-radius:50%;box-shadow:0 0 12px #b48aff}.formside{padding:48px 36px;display:flex;flex-direction:column;justify-content:center}.formside h2{font-size:29px;margin:12px 0 8px;letter-spacing:-.8px}.formside form{display:grid;gap:16px;margin-top:28px}label{font-weight:600;font-size:13px;color:#e8e0f5;display:block;margin-bottom:8px}input{width:100%;background:#100d1c;border:1px solid #403451;border-radius:12px;padding:14px 15px;color:#fff;font:inherit;font-size:16px;outline:none}input:focus{border-color:#aa80ff;box-shadow:0 0 0 3px #9463ff25}button{min-height:48px;border:0;border-radius:12px;background:linear-gradient(105deg,#8957ec,#a575ff);color:white;font:inherit;font-weight:750;cursor:pointer;box-shadow:0 8px 25px #8253e52c}button:hover{filter:brightness(1.09)}.error{background:#481d36;border:1px solid #81415c;color:#ffd0df;border-radius:10px;padding:12px;font-size:13px}.foot{border-top:1px solid #322743;margin-top:28px;padding-top:18px;color:#a89db9;font-size:12px;display:flex;align-items:center;gap:8px}.foot svg{width:15px;height:15px;flex:none}@media(max-width:700px){body{padding:16px}.shell{grid-template-columns:1fr;border-radius:22px}.intro{padding:24px;gap:18px}.intro h1{font-size:30px;margin:9px 0}.intro p{font-size:13px}.features{display:none}.formside{padding:26px 24px 30px}.formside h2{font-size:26px}.formside form{margin-top:22px}.brand{font-size:20px}.mark{width:36px;height:36px}.foot{margin-top:22px}}</style></head><body><main class="shell"><section class="intro"><div class="brand"><span class="mark"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 19V5m0 14h18M7 15l4-4 3 3 6-7m-5 0h5v5"/></svg></span>Eduverso<span class="accent">Intelligence</span></div><div><div class="eyebrow">Central de inteligência comercial</div><h1>Dados que orientam <span class="accent">decisões.</span></h1><p>Monitoramento de campanhas, desempenho dos criativos e evolução comercial em um só lugar.</p></div><div class="features"><span><i class="dot"></i> Monitoramento de Meta Ads</span><span><i class="dot"></i> Histórico de desempenho</span><span><i class="dot"></i> Gestão de testes de criativos</span></div></section><section class="formside"><div class="eyebrow">Área administrativa</div><h2>Bem-vindo de volta</h2><p>Entre com suas credenciais para acessar o painel interno.</p><form method="post" action="/login"><input type="hidden" name="csrf" value="'+esc(csrf)+'">'+(error?'<div class="error" role="alert">'+esc(error)+'</div>':'')+'<div><label for="username">Usuário</label><input id="username" name="username" autocomplete="username" placeholder="Seu usuário" required maxlength="100"></div><div><label for="password">Senha</label><input id="password" name="password" type="password" autocomplete="current-password" placeholder="Sua senha" required maxlength="256"></div><button type="submit">Acessar painel &rarr;</button></form><div class="foot"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><rect x="5" y="10" width="14" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/></svg>Acesso restrito · Eduverso Intelligence</div></section></main></body></html>';
}
// Dedicated ingestion credential; independent of the dashboard login and Meta token.
const ingestKeyHash=()=>setting('ingest_token_hash');
const tokenDigest=value=>createHash('sha256').update(value).digest('hex');
function ingestAuthorized(req){
 const expected=ingestKeyHash(),provided=(req.headers.authorization||'').match(/^Bearer (ei_[a-f0-9]{64})$/)?.[1];
 return !!expected&&!!provided&&eq(tokenDigest(provided),expected);
}
function issueIngestToken(){
 const token='ei_'+randomBytes(32).toString('hex');setSetting('ingest_token_hash',tokenDigest(token));setSetting('ingest_token_rotated_at',now());return token;
}
function json(res,status,obj){res.writeHead(status,{'Content-Type':'application/json; charset=utf-8'});res.end(JSON.stringify(obj))}
async function readJson(req){
 const length=Number(req.headers['content-length']||0);if(length>1024*1024){const e=Error('Payload acima de 1 MiB');e.status=413;throw e}
 let size=0;const chunks=[];for await(const chunk of req){size+=chunk.length;if(size>1024*1024){const e=Error('Payload acima de 1 MiB');e.status=413;throw e}chunks.push(chunk)}
 try{return JSON.parse(Buffer.concat(chunks).toString('utf8'))}catch{const e=Error('JSON inválido');e.status=400;throw e}
}
function validateExternal(p){
 if(!p||typeof p!=='object'||Array.isArray(p)||p.source!=='supermetrics'||p.account_id!==process.env.META_AD_ACCOUNT_ID||!/^act_\d+$/.test(p.account_id||''))throw Error('Fonte ou conta de anúncios inválida');
 if(typeof p.id!=='string'||!p.id.trim()||p.id.length>120||typeof p.at!=='string'||!/(?:Z|[+-]\d{2}:\d{2})$/.test(p.at)||!Number.isFinite(Date.parse(p.at)))throw Error('ID ou horário da coleta inválido');
 if(p.cache_used!==false)throw Error('A coleta precisa ser confirmada sem cache');
 if(!Array.isArray(p.rows)||!p.rows.length||p.rows.length>20000)throw Error('Quantidade de linhas inválida');
 const stamp=new Date(p.at).toISOString();if(Date.parse(stamp)>Date.now()+5*60000)throw Error('Horário futuro inválido');
 const dateOfCollection=new Intl.DateTimeFormat('sv-SE',{timeZone:'America/Sao_Paulo'}).format(new Date(stamp));
 const rows=p.rows.map(r=>{
  if(!r||!dateOK(r.date)||r.date>dateOfCollection||!validID(r.campaign_id)||!validID(r.adset_id)||!validID(r.ad_id)||!['BRL'].includes(r.currency))throw Error('Data, moeda ou identificador inválido');
  for(const k of ['campaign_name','adset_name','ad_name'])if(typeof r[k]!=='string'||!r[k].trim()||r[k].length>300)throw Error('Nome de entidade inválido');
  for(const k of metricKeys)if(!Object.hasOwn(r,k)||(r[k]!==null&&(typeof r[k]!=='number'||!Number.isFinite(r[k])||r[k]<0)))throw Error('Métrica inválida ou ausente: '+k);
  return {date:r.date,campaign_id:r.campaign_id,campaign_name:r.campaign_name,adset_id:r.adset_id,adset_name:r.adset_name,ad_id:r.ad_id,ad_name:r.ad_name,currency:r.currency,...Object.fromEntries(metricKeys.map(k=>[k,r[k]]))};
 }).sort((a,b)=>(a.date+'|'+a.ad_id).localeCompare(b.date+'|'+b.ad_id));
 return {id:p.id,at:stamp,source:p.source,rows};
}
async function handleIngest(req,res){
 if(!ingestKeyHash()){json(res,503,{ok:false,error:'Integração ainda não habilitada'});return}
 if(!ingestAuthorized(req)){json(res,401,{ok:false,error:'Credencial de coleta inválida'});return}
 if(req.method==='GET'&&req.url==='/api/ingest/status'){
  const last=db.prepare("SELECT at,count,source FROM runs WHERE source='supermetrics' AND kind='insights' AND status='success' ORDER BY at DESC LIMIT 1").get();
  json(res,200,{ok:true,account_id:process.env.META_AD_ACCOUNT_ID,last_import:last||null,last_transport_at:setting('ingest_http_at')||null});return
 }
 if(req.method!=='POST'||req.url!=='/api/ingest'){json(res,405,{ok:false,error:'Método inválido'});return}
 if(!/^application\/json(?:\s*;|$)/i.test(req.headers['content-type']||'')){json(res,415,{ok:false,error:'Use application/json'});return}
 try{
  const p=validateExternal(await readJson(req));const result=ingest(p);
  setSetting('ingest_http_at',now());console.info('INTEL_HTTP_IMPORT '+JSON.stringify({id:p.id,at:p.at,count:result.count,duplicate:result.duplicate}));
  json(res,result.duplicate?200:201,{ok:true,id:p.id,at:p.at,...result});
 }catch(e){const status=e.status||(/SQLITE|database|constraint/i.test(String(e.message))?500:400);if(status===500)console.error('INTEL_HTTP_ERROR',e.message);if(!res.destroyed)json(res,status,{ok:false,error:status===500?'Falha interna de armazenamento':clean(e.message,200)})}
}
const funnelKinds=new Set(['landing_view','engaged','cta_click','checkout_redirect']);
function validateFunnel(p){
 if(!p||typeof p!=='object'||Array.isArray(p))throw Error('Evento inválido');
 if(Object.keys(p).some(k=>!['event_id','session_id','at','kind','campaign_id','ad_id'].includes(k)))throw Error('Campos não permitidos no evento');
 const randomId=x=>typeof x==='string'&&/^[a-f0-9]{8}-[a-f0-9]{4}-4[a-f0-9]{3}-[89ab][a-f0-9]{3}-[a-f0-9]{12}$/i.test(x);
 if(!randomId(p.event_id)||!randomId(p.session_id)||!funnelKinds.has(p.kind))throw Error('Identificador aleatório ou evento inválido');
 if(typeof p.at!=='string'||!/(?:Z|[+-]\d{2}:\d{2})$/.test(p.at)||!Number.isFinite(Date.parse(p.at)))throw Error('Horário inválido');
 const ms=Date.parse(p.at);if(ms>Date.now()+5*60000||ms<Date.now()-7*86400000)throw Error('Horário fora da janela de recebimento');
 for(const k of ['campaign_id','ad_id'])if(p[k]!=null&&!validID(p[k]))throw Error('Identificador de anúncio inválido');
 return {event_id:p.event_id.toLowerCase(),session_id:p.session_id.toLowerCase(),kind:p.kind,at:new Date(ms).toISOString(),date:new Intl.DateTimeFormat('sv-SE',{timeZone:'America/Sao_Paulo'}).format(new Date(ms)),campaign_id:p.campaign_id||null,ad_id:p.ad_id||null};
}
function recordFunnel(p){
 // Store keyed pseudonymous session identifiers; the original browser ID is never persisted.
 let salt=setting('funnel_session_salt');if(!salt){salt=randomBytes(32).toString('hex');setSetting('funnel_session_salt',salt)}
 const sessionHash=createHash('sha256').update(salt+':'+p.session_id).digest('hex');
 let campaignId=p.campaign_id,adId=p.ad_id;
 if(adId){const ad=db.prepare('SELECT campaign_id FROM ads WHERE id=?').get(adId);if(ad&&campaignId&&ad.campaign_id!==campaignId)throw Error('Anúncio não pertence à campanha');if(ad&&!campaignId)campaignId=ad.campaign_id}
 const result=db.prepare('INSERT OR IGNORE INTO funnel_events VALUES(?,?,?,?,?,?,?)').run(p.event_id,p.at,p.date,p.kind,sessionHash,campaignId,adId);
 if(result.changes){setSetting('funnel_last_at',now())}
 return {duplicate:!result.changes};
}
function funnelTokenHash(){const stored=setting('funnel_token_hash');if(stored)return stored;const initial=process.env.FUNNEL_INITIAL_TOKEN_HASH;return typeof initial==='string'&&/^[a-f0-9]{64}$/.test(initial)?initial:null}
async function handleFunnel(req,res){
 const expected=funnelTokenHash(),provided=(req.headers.authorization||'').match(/^Bearer (ef_[a-f0-9]{64})$/)?.[1];
 if(!expected){json(res,503,{ok:false,error:'Rastreamento ainda não habilitado'});return}
 if(!provided||!eq(tokenDigest(provided),expected)){json(res,401,{ok:false,error:'Credencial inválida'});return}
 if(req.method!=='POST'){json(res,405,{ok:false,error:'Método inválido'});return}
 if(!/^application\/json(?:\s*;|$)/i.test(req.headers['content-type']||'')){json(res,415,{ok:false,error:'Use application/json'});return}
 if(Number(req.headers['content-length']||0)>4096){json(res,413,{ok:false,error:'Evento muito grande'});return}
 try{const p=validateFunnel(await readJson(req));const result=recordFunnel(p);json(res,result.duplicate?200:201,{ok:true,...result})}catch(e){const status=e.status||(/SQLITE|database/i.test(e.message)?500:400);if(!res.destroyed)json(res,status,{ok:false,error:status===500?'Erro de armazenamento':clean(e.message,160)})}
}
const kiwifyKinds=new Map([['pix_created','pix_pending'],['order_approved','paid'],['subscription_renewed','paid'],['order_refunded','refunded'],['chargeback','chargedback'],['order_chargeback','chargedback']]);
function kiwifyVerify(raw,signature,secret){
 if(!secret||typeof signature!=='string'||!/^[a-f0-9]{40}$/i.test(signature))return false;
 const expected=createHmac('sha1',secret).update(raw).digest('hex');
 return eq(expected,signature.toLowerCase());
}
function kiwifyNormalize(p,received){
 const kind=p?.webhook_event_type,status=kiwifyKinds.get(kind);
 if(!status)return null;
 const uuid=x=>typeof x==='string'&&/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/i.test(x);
 if(!uuid(p.order_id)||!uuid(p.Product?.product_id))throw Error('Pedido ou produto inválido');
 const accepted=status==='pix_pending'?['waiting_payment']:status==='chargedback'?['chargedback','chargeback']: [status];
 if(!accepted.includes(p.order_status))throw Error('Estado do pedido incompatível com evento');
 const c=p.Commissions||{},cents=x=>Number.isSafeInteger(x)&&x>=0?x:null;
 const date=x=>typeof x==='string'&&dateOK(x.slice(0,10))?x.slice(0,10):null;
 if(status==='pix_pending'){if(p.payment_method!=='pix')throw Error('Método de pagamento incompatível');return {order:p.order_id.toLowerCase(),product:p.Product.product_id.toLowerCase(),status,createdDay:date(p.created_at)||new Intl.DateTimeFormat('sv-SE',{timeZone:'America/Sao_Paulo'}).format(new Date(received)),gross:c.currency==='BRL'?cents(c.charge_amount):null,received};}
 const approval=date(p.approved_date);
 if(status==='paid'&&!approval)throw Error('Data de aprovação ausente');
 return {order:p.order_id.toLowerCase(),product:p.Product.product_id.toLowerCase(),name:clean(p.Product.product_name,160),status,approval,terminalDay:status==='paid'?null:date(p.refunded_at)||date(p.updated_at)||new Intl.DateTimeFormat('sv-SE',{timeZone:'America/Sao_Paulo'}).format(new Date(received)),gross:c.currency==='BRL'?cents(c.charge_amount):null,fee:c.kiwify_fee_currency==='BRL'?cents(c.kiwify_fee):null,commission:c.product_base_price_currency==='BRL'&&c.currency==='BRL'?cents(c.my_commission):null,received};
}
function saveKiwify(p){
 return tx(()=>{
 if(p.status==='pix_pending'){const prior=db.prepare('SELECT * FROM kiwify_pix WHERE order_id=?').get(p.order),sale=db.prepare('SELECT product_id FROM kiwify_orders WHERE order_id=?').get(p.order);if((prior&&prior.product_id!==p.product)||(sale&&sale.product_id!==p.product))throw Error('Produto divergente no mesmo pedido');if(prior)return {duplicate:true};db.prepare('INSERT INTO kiwify_pix VALUES(?,?,?,?,?)').run(p.order,p.product,p.createdDay,p.gross,p.received);setSetting('kiwify_pix_last_at',p.received);return {duplicate:false};}
 const pix=db.prepare('SELECT product_id FROM kiwify_pix WHERE order_id=?').get(p.order);if(pix&&pix.product_id!==p.product)throw Error('Produto divergente no mesmo pedido');
 const prior=db.prepare('SELECT * FROM kiwify_orders WHERE order_id=?').get(p.order);
 if(prior&&prior.product_id!==p.product)throw Error('Produto divergente no mesmo pedido');
 const terminal=prior?.terminal_status||(p.status==='paid'?null:p.status);
 const day=prior?.terminal_day||p.terminalDay;
 const approved=prior?.approved_day||p.approval;
 const gross=prior?.gross_cents??p.gross,fee=prior?.fee_cents??p.fee,commission=prior?.commission_cents??p.commission;
 if(prior&&prior.terminal_status===terminal&&prior.terminal_day===day&&prior.approved_day===approved&&prior.gross_cents===gross&&prior.fee_cents===fee&&prior.commission_cents===commission)return {duplicate:true};
 db.prepare('INSERT INTO kiwify_orders VALUES(?,?,?,?,?,?,?,?,?,?) ON CONFLICT(order_id) DO UPDATE SET approved_day=excluded.approved_day,terminal_status=excluded.terminal_status,terminal_day=excluded.terminal_day,gross_cents=excluded.gross_cents,fee_cents=excluded.fee_cents,commission_cents=excluded.commission_cents,received_at=excluded.received_at').run(p.order,p.product,p.name,approved,terminal,day,gross,fee,commission,p.received);
 setSetting('kiwify_last_at',p.received);return {duplicate:false};
 });
}
async function handleKiwify(req,res,url){
 const test=url.pathname==='/api/kiwify/test',configs=kiwifyConfigs();
 if(!configs.length){json(res,503,{ok:false,error:'Integração não configurada'});return}
 if(req.method!=='POST'){json(res,405,{ok:false,error:'Método inválido'});return}
 if(!/^application\/json(?:\s*;|$)/i.test(req.headers['content-type']||'')){json(res,415,{ok:false,error:'Use application/json'});return}
 try{
  const chunks=[];let size=0;for await(const chunk of req){size+=chunk.length;if(size>512*1024){json(res,413,{ok:false,error:'Payload muito grande'});return}chunks.push(chunk)}
  const raw=Buffer.concat(chunks);
  const authenticated=kiwifyAuth(raw,url.searchParams.get('signature'),configs);if(!authenticated){json(res,401,{ok:false,error:'Assinatura inválida'});return}
  let payload;try{payload=JSON.parse(raw.toString('utf8'))}catch{json(res,400,{ok:false,error:'JSON inválido'});return}
  const normalized=kiwifyNormalize(payload,now());
  if(test){if(!normalized){json(res,400,{ok:false,error:'Evento não suportado'});return}if(normalized.status==='pix_pending'){const productMatches=normalized.product===authenticated.id;setSetting('kiwify_pix_test_at:'+authenticated.plan,now());setSetting('kiwify_pix_test_product_match:'+authenticated.plan,productMatches?'yes':'no');console.info('KIWIFY_PIX_TEST '+JSON.stringify({plan:authenticated.plan,productMatches}));if(!productMatches){json(res,200,{ok:true,test:true,plan:authenticated.plan,event:'pix_created',productMatches:false,warning:'Payload demonstrativo: produto não corresponde ao autorizado. Produção continua bloqueando divergências.'});return}}setSetting('kiwify_test_at',now());setSetting('kiwify_test_at:'+authenticated.plan,now());console.info('KIWIFY_TEST_OK '+JSON.stringify({plan:authenticated.plan}));json(res,200,{ok:true,test:true,plan:authenticated.plan});return}
  if(!normalized){json(res,200,{ok:true,ignored:true});return}
  if(normalized.product!==authenticated.id){json(res,403,{ok:false,error:'Produto não autorizado'});return}
  const result=saveKiwify(normalized);console.info('KIWIFY_EVENT '+JSON.stringify({plan:authenticated.plan,status:normalized.status,duplicate:result.duplicate}));json(res,200,{ok:true,...result});
 }catch(e){if(!res.destroyed)json(res,/SQLITE|database/i.test(e.message)?500:400,{ok:false,error:'Não foi possível validar ou armazenar o evento'});}
}
function html(res,status,body){res.writeHead(status,{'Content-Type':'text/html; charset=utf-8'});res.end(body)}
const loginNonce=req=>(req.headers.cookie||'').match(/(?:^|;\s*)eduverso_login=([a-f0-9]{64})(?:;|$)/)?.[1]||'';
const sessionCsrf=req=>createHash('sha256').update('dashboard-csrf:'+sid(req)).digest('hex');
function showLogin(res,status=200,error=''){const nonce=randomBytes(32).toString('hex');res.setHeader('Set-Cookie','eduverso_login='+nonce+'; Path=/login; HttpOnly; Secure; SameSite=Lax; Max-Age=900');html(res,status,loginPage(error,nonce))}
function redirect(res,path){res.writeHead(303,{Location:path});res.end()}
async function formBody(req){let size=0;const chunks=[];for await(const chunk of req){size+=chunk.length;if(size>1024*1024)throw Error('Payload too large');chunks.push(chunk)}return new URLSearchParams(Buffer.concat(chunks).toString())}
const dashboardFavicon="<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 64 64\"><defs><linearGradient id=\"g\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop stop-color=\"#ad7aff\"/><stop offset=\"1\" stop-color=\"#7042dc\"/></linearGradient></defs><rect width=\"64\" height=\"64\" rx=\"15\" fill=\"url(#g)\"/><path d=\"M15 14v35h35M23 39l10-10 8 7 11-16m-10 0h10v10\" fill=\"none\" stroke=\"#fff\" stroke-width=\"5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/></svg>";

const studioBrands={eduverso:'Eduverso',rota40:'Rota 40',sofia:'Sofia'};
const studioFamousCatalog=JSON.parse(fs.readFileSync(new URL('./studio-famous-catalog.json',import.meta.url),'utf8')).people;
const studioCats={motivacional:'Motivacional',quiz:'Quiz',plataforma:'Explicação da plataforma',famosos:'Frases de famosos'};
const studioModel=()=>process.env.OPENAI_IMAGE_MODEL||'gpt-image-2.6-flare';
const studioQuality=()=>process.env.OPENAI_IMAGE_QUALITY||'low';
db.exec("CREATE TABLE IF NOT EXISTS studio_refs (brand TEXT NOT NULL,category TEXT NOT NULL,image BLOB NOT NULL,updated_at TEXT NOT NULL,PRIMARY KEY(brand,category)); CREATE TABLE IF NOT EXISTS studio_posts(id TEXT PRIMARY KEY,brand TEXT NOT NULL,category TEXT NOT NULL,at TEXT NOT NULL,topic TEXT NOT NULL,model TEXT NOT NULL,quality TEXT NOT NULL,usage TEXT,image BLOB NOT NULL);");
let studioBusy=false;
const studioSelect=(items,value)=>Object.entries(items).map(([k,v])=>'<option value="'+k+'"'+(k===value?' selected':'')+'>'+esc(v)+'</option>').join('');
function studioPage(csrf,url){
 const b=Object.hasOwn(studioBrands,url.searchParams.get('brand'))?url.searchParams.get('brand'):'eduverso',c=Object.hasOwn(studioCats,url.searchParams.get('category'))?url.searchParams.get('category'):'motivacional';
 const ref=db.prepare('SELECT updated_at FROM studio_refs WHERE brand=? AND category=?').get(b,c);
 const rows=db.prepare('SELECT id,at,topic,model,quality FROM studio_posts WHERE brand=? AND category=? ORDER BY at DESC LIMIT 20').all(b,c);
 const history=rows.map(x=>'<article><img loading="lazy" src="/studio/image?id='+x.id+'" alt="Imagem gerada"><div><strong>'+esc(x.topic||studioCats[c])+'</strong><p class="muted">'+esc(x.at.slice(0,10))+' · '+esc(x.model)+' / '+esc(x.quality)+'</p><button type="button" class="studio-download" data-id="'+x.id+'">Baixar 1080 × 1920</button></div></article>').join('');
 return '<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Estúdio de Conteúdo | Eduverso Intelligence</title><style>'+intelUI+'*{box-sizing:border-box}body{margin:0}a{color:#c5adff}.studio-grid{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:16px}.studio-grid section{min-width:0;padding:16px}.studio-grid h2{margin:0 0 12px}.studio-grid h2:not(:first-child){margin-top:22px}.studio-grid p.muted{margin:8px 0 12px}.studio-grid textarea{resize:vertical;min-height:76px}.studio-grid input[type=file]{max-width:100%;font-size:13px}.studio-grid label{display:block;margin:12px 0 5px}.studio-grid select,.studio-grid input,.studio-grid textarea{width:100%;padding:10px;border:1px solid #463956;font:inherit}.studio-grid button,.studio-download{border:0;padding:11px 16px;color:#fff;cursor:pointer;margin-top:10px;font:inherit}.studio-grid button:disabled{opacity:.5;cursor:not-allowed}.studio-ref{display:block;width:100%;max-width:150px;max-height:235px;object-fit:contain;border-radius:10px;border:1px solid #463956;margin:10px auto}.studio-preview{position:relative;width:min(100%,320px);aspect-ratio:9/16;background:#0a0911;border:1px solid #463956;border-radius:12px;margin:auto;display:grid;place-items:center;overflow:hidden}.studio-preview img{width:100%;height:100%;object-fit:contain}.studio-preview:after{content:"";position:absolute;inset:15% 14% 24% 12%;border:1px dashed #ffffff70;pointer-events:none}.studio-preview span{padding:20px;text-align:center;color:#b3a8c7}.studio-history{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:12px}.studio-history article{border:1px solid #3b314c;border-radius:10px;overflow:hidden;background:#100f1b}.studio-history img{width:100%;aspect-ratio:9/16;object-fit:contain}.studio-history article div{padding:10px}.studio-history article strong{display:block;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.studio-history article p{font-size:11px;overflow-wrap:anywhere;margin:5px 0}.studio-history article[hidden],#studioMore[hidden],#studioEmpty[hidden]{display:none!important}#studioMore{margin-top:12px}.studio-safe-label{font-size:12px;text-align:center;margin:8px 0;color:#b3a8c7}#studioPreviewSection{scroll-margin-top:110px}.studio-download{font-size:12px;width:100%}.studio-msg{color:#d6c4ff;min-height:0;margin:8px 0 0}.studio-msg:empty{display:none}.studio-msg[data-state=error]{color:#ffb4b4}.studio-msg[data-state=success]{color:#b4e9c4}.studio-grid p{overflow-wrap:anywhere}@media(max-width:700px){.studio-grid{grid-template-columns:1fr;gap:12px}.studio-grid section{padding:14px}.studio-grid button{width:100%}.studio-grid h2{font-size:18px}.studio-grid label{margin:9px 0 4px}.studio-grid select,.studio-grid textarea{padding:9px}.studio-history{grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}}</style></head><body>'+intelNav('studio',csrf)+'<main id="studio" data-csrf="'+esc(csrf)+'" data-brand="'+b+'" data-category="'+c+'" data-model="'+esc(studioModel())+'" data-quality="'+esc(studioQuality())+'" data-category-label="'+esc(studioCats[c])+'"><span class="tag">CRIAÇÃO INTERNA · INSTAGRAM</span><h1>Estúdio de Conteúdo</h1><p class="muted">Uma imagem por vez. Referências independentes por marca e categoria. Nenhuma publicação automática.</p><p class="muted">OpenAI: '+(process.env.OPENAI_API_KEY?'chave configurada':'aguardando OPENAI_API_KEY')+' · '+esc(studioModel())+' · '+esc(studioQuality())+'</p><div class="studio-grid"><section><h2>1. Marca e categoria</h2><form id="studioSelection" method="get" action="/"><input type="hidden" name="view" value="studio"><label for="brand">Marca</label><select name="brand" id="brand">'+studioSelect(studioBrands,b)+'</select><label for="category">Categoria</label><select name="category" id="category">'+studioSelect(studioCats,c)+'</select><button type="submit">Selecionar</button></form><p class="muted">Categoria ativa: '+esc(studioBrands[b])+' · '+esc(studioCats[c])+'</p><h2>2. Referência visual</h2>'+(ref?'<p class="studio-safe-label">Referência atual</p><img class="studio-ref" src="/studio/reference?brand='+b+'&category='+c+'" alt="Referência atual"><p class="muted">Referência salva para esta marca e categoria.</p>':'<p class="muted">Nenhuma referência cadastrada para esta combinação.</p>')+'<label for="reference">Print aprovado (PNG, JPG ou WebP)</label><input id="reference" type="file" accept="image/png,image/jpeg,image/webp"><button id="saveRef" type="button">Salvar referência</button><h2>3. Gerar imagem</h2><label for="topic">'+(c==='famosos'?'Tema da mensagem (opcional)':'Tema opcional')+'</label><textarea id="topic" maxlength="500" rows="2" placeholder="Deixe vazio para variar o conteúdo"></textarea><p class="muted">'+(c==='famosos'&&b==='eduverso'?'Catálogo de '+studioFamousCatalog.length+' personalidades. A cada geração, muda o retrato e a mensagem; o modelo visual permanece.':'Deixe vazio para gerar novo conteúdo, mantendo a logo e a identidade visual.')+'</p><button id="generate" type="button" '+(!ref||!process.env.OPENAI_API_KEY?'disabled':'')+'>Gerar 1 imagem</button>'+(!ref?'<p class="muted">Salve uma referência visual antes de gerar.</p>':'')+'<p role="status" aria-live="polite" id="studioStatus" class="studio-msg"></p></section><section id="studioPreviewSection"><h2>Prévia para Reels</h2><div class="studio-preview" id="preview">'+(rows.length?'<img src="/studio/image?id='+rows[0].id+'" alt="Última imagem gerada">':'<span>A imagem aparecerá aqui. O contorno indica a área central de segurança.</span>')+'</div><p class="studio-safe-label">Área segura para Reels · 9:16</p><button id="latestDownload" type="button" '+(!rows.length?'disabled':'')+' data-id="'+(rows[0]?.id||'')+'">Baixar imagem 1080 × 1920</button><p class="muted">O contorno não aparece na imagem baixada.</p></section></div><section><h2>Histórico desta categoria</h2><p class="muted">Últimas 20 imagens. Os arquivos e referências ficam no armazenamento persistente do Intelligence.</p><div class="studio-history" id="studioHistory">'+history+'</div><p id="studioEmpty" class="muted" '+(rows.length?'hidden':'')+'>Nenhuma geração ainda.</p><button type="button" id="studioMore" '+(rows.length>6?'':'hidden')+' aria-expanded="false">Ver mais</button></section></main><script src="/assets/studio.js" defer></script></body></html>';
}
function studioClient(){
 const root=document.getElementById('studio'),status=document.getElementById('studioStatus'),ref=document.getElementById('reference'),gen=document.getElementById('generate'),save=document.getElementById('saveRef'),latest=document.getElementById('latestDownload');
 const base={brand:root.dataset.brand,category:root.dataset.category};
 const selection=document.getElementById('studioSelection'),brandSelect=document.getElementById('brand'),categorySelect=document.getElementById('category');
 const selectionChanged=()=>{if(brandSelect.value!==base.brand||categorySelect.value!==base.category)selection.requestSubmit()};brandSelect.addEventListener('change',selectionChanged);categorySelect.addEventListener('change',selectionChanged);
 function lockSelection(locked){brandSelect.disabled=locked;categorySelect.disabled=locked;selection.querySelector('button[type=submit]').disabled=locked}
 const msg=(t,state='')=>{status.textContent=t;status.dataset.state=state};
 const history=document.getElementById('studioHistory'),more=document.getElementById('studioMore'),empty=document.getElementById('studioEmpty');let expanded=false;
 function renderHistory(){const cards=[...history.querySelectorAll('article')];cards.forEach((card,i)=>card.hidden=!expanded&&i>=6);more.hidden=cards.length<=6;more.textContent=expanded?'Ver menos':'Ver mais';more.setAttribute('aria-expanded',String(expanded));empty.hidden=cards.length>0}
 more.onclick=()=>{expanded=!expanded;renderHistory()};renderHistory();
 function prependHistory(id,topic){const article=document.createElement('article'),img=document.createElement('img'),info=document.createElement('div'),title=document.createElement('strong'),meta=document.createElement('p'),btn=document.createElement('button');img.loading='lazy';img.src='/studio/image?id='+id;img.alt='Imagem gerada';title.textContent=topic||root.dataset.categoryLabel;meta.className='muted';meta.textContent=new Date().toISOString().slice(0,10)+' · '+root.dataset.model+' / '+root.dataset.quality;btn.type='button';btn.className='studio-download';btn.dataset.id=id;btn.textContent='Baixar 1080 × 1920';btn.onclick=()=>download(id);info.append(title,meta,btn);article.append(img,info);history.prepend(article);while(history.children.length>20)history.lastElementChild.remove();renderHistory()}
 async function post(action,extra){const resp=await fetch('/studio/'+action,{method:'POST',headers:{'Content-Type':'application/json','X-Studio-CSRF':root.dataset.csrf},body:JSON.stringify({...base,...extra})});const data=await resp.json();if(!resp.ok)throw Error(data.error||'Não foi possível concluir.');return data}
 function loadImage(src){return new Promise((resolve,reject)=>{const img=new Image();img.onload=()=>resolve(img);img.onerror=()=>reject(Error('Imagem inválida.'));img.src=src})}
 save.onclick=async()=>{if(!ref.files[0]){msg('Selecione um print aprovado.');return}save.disabled=true;lockSelection(true);let objectUrl;try{objectUrl=URL.createObjectURL(ref.files[0]);const img=await loadImage(objectUrl),scale=Math.min(1,1280/Math.max(img.width,img.height)),canvas=document.createElement('canvas');canvas.width=Math.max(1,Math.round(img.width*scale));canvas.height=Math.max(1,Math.round(img.height*scale));const ctx=canvas.getContext('2d');ctx.fillStyle='#fff';ctx.fillRect(0,0,canvas.width,canvas.height);ctx.drawImage(img,0,0,canvas.width,canvas.height);await post('reference',{image:canvas.toDataURL('image/jpeg',.9).split(',')[1]});location.reload()}catch(e){msg(e.message)}finally{if(objectUrl)URL.revokeObjectURL(objectUrl);save.disabled=false;lockSelection(false)}};
 gen.onclick=async()=>{if(gen.disabled)return;const topic=document.getElementById('topic').value.trim();gen.disabled=true;lockSelection(true);gen.textContent='Gerando imagem…';gen.setAttribute('aria-busy','true');msg('Criando uma nova imagem…');try{const data=await post('generate',{topic});const img=document.createElement('img');img.src='/studio/image?id='+data.id;img.alt='Imagem gerada';document.getElementById('preview').replaceChildren(img);latest.dataset.id=data.id;latest.disabled=false;prependHistory(data.id,data.topic||topic);msg('Imagem gerada com sucesso. Confira a prévia.','success');document.getElementById('studioPreviewSection').scrollIntoView({behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth',block:'start'})}catch(e){msg(e.message||'Não foi possível gerar a imagem.','error')}finally{gen.disabled=false;gen.textContent='Gerar 1 imagem';gen.removeAttribute('aria-busy');lockSelection(false)}};
 async function download(id){try{const img=await loadImage('/studio/image?id='+id),canvas=document.createElement('canvas');canvas.width=1080;canvas.height=1920;const ctx=canvas.getContext('2d');ctx.fillStyle='#0a0911';ctx.fillRect(0,0,1080,1920);const scale=Math.min(1080/img.width,1920/img.height),w=img.width*scale,h=img.height*scale;ctx.drawImage(img,(1080-w)/2,(1920-h)/2,w,h);const a=document.createElement('a');a.download=base.brand+'-'+base.category+'-'+id+'.png';a.href=canvas.toDataURL('image/png');a.click()}catch(e){msg(e.message)}}
 latest.onclick=()=>download(latest.dataset.id);document.querySelectorAll('.studio-download').forEach(btn=>btn.onclick=()=>download(btn.dataset.id));
}
async function studioRequest(req,res,url){
 const p=url.pathname;
 if(req.method==='GET'&&p==='/assets/studio.js'){res.setHeader('Content-Type','application/javascript; charset=utf-8');res.end('('+studioClient.toString()+')()');return}
 if(req.method==='GET'&&p==='/studio/reference'){const row=db.prepare('SELECT image FROM studio_refs WHERE brand=? AND category=?').get(url.searchParams.get('brand')||'',url.searchParams.get('category')||'');if(!row){res.writeHead(404);res.end();return}res.setHeader('Content-Type','image/jpeg');res.end(Buffer.from(row.image));return}
 if(req.method==='GET'&&p==='/studio/image'){const row=db.prepare('SELECT image FROM studio_posts WHERE id=?').get(url.searchParams.get('id')||'');if(!row){res.writeHead(404);res.end();return}res.setHeader('Content-Type','image/png');res.end(Buffer.from(row.image));return}
 if(req.method!=='POST'||!['/studio/reference','/studio/generate'].includes(p)){json(res,404,{error:'Operação não encontrada.'});return}
 if(!eq(req.headers['x-studio-csrf']||'',sessionCsrf(req))){json(res,403,{error:'Sessão inválida.'});return}
 try{
  let size=0;const parts=[];for await(const chunk of req){size+=chunk.length;if(size>4*1024*1024){json(res,413,{error:'Arquivo acima de 4 MiB.'});return}parts.push(chunk)}
  const data=JSON.parse(Buffer.concat(parts).toString('utf8')),b=data.brand,c=data.category;
  if(!Object.hasOwn(studioBrands,b)||!Object.hasOwn(studioCats,c))throw Error('Marca ou categoria inválida.');
  if(p==='/studio/reference'){const image=Buffer.from(typeof data.image==='string'?data.image:'','base64');if(image.length<10||image.length>3*1024*1024||image[0]!==255||image[1]!==216)throw Error('Referência JPEG inválida.');db.prepare('INSERT INTO studio_refs VALUES(?,?,?,?) ON CONFLICT(brand,category) DO UPDATE SET image=excluded.image,updated_at=excluded.updated_at').run(b,c,image,now());json(res,200,{ok:true});return}
  const key=process.env.OPENAI_API_KEY;if(!key){json(res,503,{error:'Configure OPENAI_API_KEY na Railway.'});return}
  const reference=db.prepare('SELECT image FROM studio_refs WHERE brand=? AND category=?').get(b,c);if(!reference)throw Error('Cadastre uma referência visual antes de gerar.');
  const topic=clean(data.topic,500).trim();
  if(studioBusy){json(res,409,{error:'Já existe uma geração em andamento.'});return}
  const categoryRules={motivacional:'Crie uma frase original, curta e motivacional sobre estudo. A frase central é o destaque principal. Não transforme a arte em anúncio, não adicione chamadas comerciais nem texto secundário desnecessário. Não invente atribuições.',quiz:'Crie uma pergunta inédita, curta e quatro alternativas objetivas, apenas uma correta. Todas as opções devem ter exatamente o mesmo tratamento visual. Não mostre gabarito, pistas, símbolos, legendas ou ilustrações que revelem a resposta.',plataforma:'Explique um benefício real e genérico de organização e estudo; não invente preços, funcionalidades, garantias ou resultados.',famosos:'Escolha uma personalidade real pertinente ao tema e crie uma mensagem editorial inédita e breve inspirada em sua trajetória. Identifique explicitamente como Inspiração: nome da pessoa, sem aspas ou atribuição de frase literal, sem simular endosso ou depoimento. Varie também o retrato e a personalidade, salvo se o tema indicar uma pessoa específica.'};
  const audience={eduverso:'estudantes brasileiros, incluindo ENEM e medicina',rota40:'candidatos brasileiros ao Exame da OAB',sofia:'público da marca Sofia conforme a referência'};
  const sequence=Number(db.prepare('SELECT COUNT(*) AS n FROM studio_posts WHERE brand=? AND category=?').get(b,c).n);
  const backgrounds=['mesa com caderno aberto, lápis e luminária','biblioteca com estante desfocada, óculos e fichas de revisão','ambiente abstrato com ondas luminosas e formas geométricas','mesa minimalista com tablet, planta e caneta','espaço de estudos com quadro, relógio e folhas soltas','escritório com janela, agenda e fones de ouvido','cenário abstrato com linhas de luz e ícones discretos','bancada de estudo com fichário e marcadores coloridos','ambiente universitário com mochila, banco e caderno fechado','mesa escura com caneca, bloco de notas e luz lateral','fundo limpo em degradê com partículas sutis, sem objetos físicos'];
  const angles={
   motivacional:['começar mesmo sem motivação','aprender com os erros','respeitar o próprio ritmo','superar a procrastinação','concentrar-se no presente','revisar com paciência','persistir diante de dificuldades','valorizar pequenos avanços','trocar comparação por progresso','ter coragem de recomeçar','transformar dúvidas em aprendizado','celebrar o esforço'],
   quiz:b==='rota40'?['ética profissional','direito constitucional','direito civil','direito penal','direito administrativo','direito do trabalho','direitos humanos','direito processual civil','direito processual penal','direito do consumidor','interpretação jurídica','conceitos jurídicos fundamentais']:['matemática e raciocínio lógico','língua portuguesa','biologia','história','física','geografia','química','inglês','interpretação de texto','astronomia básica','matemática financeira','ecologia'],
   plataforma:['organização da rotina','aprendizado visual','prática de exercícios','revisão ativa','planejamento de estudo','autonomia do estudante','preparação para avaliações','clareza dos conteúdos','hábitos de estudo','gestão do tempo','estudo por objetivos','aprendizado contínuo'],
   famosos:b==='rota40'?['Rui Barbosa','Sobral Pinto','Lélia Gonzalez','Machado de Assis','Nísia Floresta','Paulo Freire','Antonieta de Barros','Bertha Lutz','Ayrton Senna','Milton Santos','Cora Coralina','Katherine Johnson']:['Marie Curie','Katherine Johnson','Milton Santos','Nísia Floresta','Leonardo da Vinci','Ada Lovelace','Paulo Freire','Jane Goodall','Carl Sagan','Cora Coralina','Nikola Tesla','Santos Dumont']
  };
  const motivationalCompositions=[
   'Arte tipográfica minimalista, somente a frase centralizada, fundo abstrato escuro com luzes da marca. PROIBIDO incluir pessoas, rostos, mãos, silhuetas ou retratos.',
   'Natureza-morta com materiais de estudo, caderno e luminária, sem pessoas. PROIBIDO incluir pessoas, rostos, mãos, silhuetas ou retratos.',
   'Um único estudante adulto masculino, com aparência distinta da referência, estudando em ambiente novo. Não incluir personagem feminina nem outras pessoas.',
   'Paisagem inspiradora com horizonte, montanhas ou caminho iluminado pelas cores da marca, sem pessoas. PROIBIDO incluir pessoas, rostos, mãos, silhuetas ou retratos.',
   'Composição abstrata com geometria luminosa e bastante espaço negativo, sem objetos humanos. PROIBIDO incluir pessoas, rostos, mãos, silhuetas ou retratos.',
   'Uma única estudante adulta feminina, com aparência, cabelo, roupa e pose novos. Não copiar a personagem da referência e não repetir a composição de mesa com fones.',
   'Uma silhueta humana distante e anônima, de costas, diante de um caminho ou horizonte inspirador. Sem rosto visível e sem retrato de estudante.',
   'Objetos educacionais em composição editorial minimalista, como uma pilha de livros e fichas de revisão. PROIBIDO incluir pessoas, rostos, mãos, silhuetas ou retratos.'
  ];
  const rotateMotivational=c==='motivacional'&&b!=='sofia';
  const motivationalComposition=rotateMotivational?motivationalCompositions[sequence%motivationalCompositions.length]:'';
  const background=rotateMotivational?motivationalComposition:backgrounds[sequence%backgrounds.length],angle=angles[c][sequence%angles[c].length];
  const fixedFamous=c==='famosos'&&b==='eduverso';
  const famousPerson=fixedFamous?studioFamousCatalog[sequence%studioFamousCatalog.length]:null;
  const fixedFamousPrompt=fixedFamous?'Crie UMA arte 9:16 em português brasileiro da série Frases de famosos do EDUVERSO AI. Use a referência anexada como MODELO FIXO DE COMPOSIÇÃO, não como inspiração para outro layout. Preserve a logo, a paleta, o fundo roxo escuro/neon, a moldura, a tipografia, o tamanho e a organização visual da referência. Altere SOMENTE o retrato e o conteúdo textual editorial: substitua a pessoa anterior por um retrato reconhecível e respeitoso de '+famousPerson.name+' (ocupação para contexto: '+famousPerson.occupation+'), centralizado na moldura. Escreva uma frase editorial inédita de incentivo ao conhecimento, estudo ou perseverança, com no máximo 16 palavras, inspirada no tema da trajetória da personalidade, sem afirmar que ela pronunciou a frase. Identifique de maneira legível "Inspiração: '+famousPerson.name+'" abaixo da mensagem; sem aspas, sem depoimento, sem endosso à marca, sem citações atribuídas. Use exatamente essa personalidade, nunca substitua por estudante anônimo ou por outra pessoa. Não inclua laptop, mesa de estudos, CTA, produtos, pessoas adicionais ou elementos decorativos novos. Logo completa com margem superior de pelo menos 15%, retrato e texto no centro, margem inferior de 24%, laterais livres de 12% e 14%. Ajuste o tamanho dos elementos se necessário para a área segura, preservando o arranjo. '+(topic?'Tema editorial opcional: '+topic+'. Não troque a personalidade selecionada. ':'')+'Apenas o retrato, a frase e a identificação mudam. Não inclua a interface do Instagram.':'';
  const prompt=fixedFamous?fixedFamousPrompt:'Crie UMA nova arte estática vertical 9:16 para Reels do Instagram em português brasileiro. Marca '+studioBrands[b]+', público: '+audience[b]+'. Categoria: '+studioCats[c]+'. Use a imagem anexada SOMENTE como referência de identidade de marca: preserve fielmente a logo (símbolo, nome, cores e proporções), paleta, estilo gráfico e linguagem tipográfica. NÃO trate a referência como imagem a retocar. Crie uma composição inteiramente nova do zero. Substitua todo o conteúdo textual (frase, título, palavras de destaque, pergunta, alternativas e demais textos editoriais), todos os objetos e elementos decorativos, o cenário e a composição. Não copie frases, perguntas, pessoas, objetos, livros, cadernos, globo, capelo, iluminação ou arranjo da referência. Mantenha somente a identidade visual e a logo. Não reproduza a interface do Instagram. A imagem deve parecer uma nova publicação da mesma marca, não uma versão quase idêntica da referência. '+categoryRules[c]+' Todo texto deve ser curto, legível, centralizado na área central. '+(rotateMotivational?'A composição motivacional indicada é obrigatória, inclusive as restrições de presença humana. Não acrescente personagens por iniciativa própria. ':'Pessoas e elementos principais centralizados. ')+'Reserve 15% de margem no topo, 24% embaixo, 12% à esquerda e 14% à direita. Logo superior centralizada abaixo da margem de 15%, nunca junto da borda. Não use bordas brancas. Não corte nenhum elemento. Direção inédita para esta geração: '+angle+'. Cenário novo obrigatório: '+background+'. Não use objetos que revelem a resposta de um quiz; nesse caso substitua-os por elementos neutros. '+(topic?'Tema indicado pelo usuário: '+topic+'. Use apenas como orientação temática, sem repetir a mensagem da referência; crie uma abordagem nova.'+(rotateMotivational?' Respeite obrigatoriamente a composição e as restrições de personagens indicadas.':'')+' ':'')+'Variação número '+(sequence+1)+'; identificador criativo '+randomBytes(4).toString('hex')+'.';
  studioBusy=true;
  try{
   const body=new FormData();body.append('model',studioModel());body.append('image[]',new Blob([Buffer.from(reference.image)],{type:'image/jpeg'}),'reference.jpg');body.append('prompt',prompt);body.append('n','1');body.append('size','720x1280');body.append('quality',studioQuality());body.append('output_format','png');
   const response=await fetch('https://api.openai.com/v1/images/edits',{method:'POST',headers:{Authorization:'Bearer '+key},body,signal:AbortSignal.timeout(180000)});
   if(!response.ok){console.warn('STUDIO_OPENAI_STATUS',response.status);json(res,502,{error:'OpenAI retornou erro '+response.status+'. Confira acesso ao modelo, crédito e limites.'});return}
   const result=await response.json(),encoded=result.data?.[0]?.b64_json;if(!encoded)throw Error('A API não retornou uma imagem.');
   const image=Buffer.from(encoded,'base64');if(image.length<8||image.length>20*1024*1024||image.subarray(0,8).toString('hex')!=='89504e470d0a1a0a')throw Error('A API retornou um formato inesperado.');
   const id=randomBytes(16).toString('hex');db.prepare('INSERT INTO studio_posts VALUES(?,?,?,?,?,?,?,?,?)').run(id,b,c,now(),famousPerson?famousPerson.name:topic,studioModel(),studioQuality(),JSON.stringify(result.usage||null),image);json(res,200,{id,topic:famousPerson?famousPerson.name:topic});
  }finally{studioBusy=false}
 }catch(e){json(res,400,{error:e.name==='TimeoutError'?'Tempo de geração excedido. Confira o consumo antes de tentar novamente.':clean(e.message,250)||'Não foi possível concluir.'})}
}

http.createServer(async(req,res)=>{
 res.setHeader('Cache-Control','no-store');res.setHeader('X-Content-Type-Options','nosniff');res.setHeader('X-Frame-Options','DENY');res.setHeader('Referrer-Policy','no-referrer');res.setHeader('Content-Security-Policy',"default-src 'none'; img-src 'self'; style-src 'unsafe-inline'; form-action 'self'; frame-ancestors 'none'; base-uri 'none'");
 if(['GET','HEAD'].includes(req.method)&&['/favicon.svg','/favicon.ico'].includes(new URL(req.url,'http://localhost').pathname)){res.setHeader('Cache-Control','public, max-age=86400');res.setHeader('Content-Type','image/svg+xml; charset=utf-8');res.end(req.method==='HEAD'?undefined:dashboardFavicon);return}
 if(req.url==='/health'){res.end('ok');return}
 const incomingUrl=new URL(req.url,'http://localhost');if(['/api/kiwify/webhook','/api/kiwify/test'].includes(incomingUrl.pathname)){await handleKiwify(req,res,incomingUrl);return}
 if(req.url==='/api/ingest'||req.url==='/api/ingest/status'){await handleIngest(req,res);return}
 if(req.url==='/api/funnel/events'){await handleFunnel(req,res);return}
 if(!process.env.DASHBOARD_PASSWORD){html(res,503,loginPage('Acesso administrativo ainda não configurado.'));return}
 if(req.method==='GET'&&req.url==='/login'){if(allowed(req)){redirect(res,'/');return}showLogin(res);return}
 if(req.method==='POST'&&req.url==='/login'){
  if(!canAttempt()){showLogin(res,429,'Muitas tentativas. Aguarde um minuto e tente novamente.');return}
  try{
   const f=await formBody(req);const nonce=loginNonce(req);if(!nonce||!eq(f.get('csrf')||'',nonce)){showLogin(res,403,'Sua sessão de login expirou. Tente novamente.');return}const validUser=eq(f.get('username')||'',process.env.DASHBOARD_USERNAME||'admin');const validPassword=eq(f.get('password')||'',process.env.DASHBOARD_PASSWORD);
   if(!validUser||!validPassword){failures++;showLogin(res,401,'Usuário ou senha incorretos.');return}
   db.prepare('DELETE FROM dashboard_sessions WHERE expires_at<=?').run(Date.now());
   revoke(sid(req));
   const token=randomBytes(32).toString('hex');db.prepare('INSERT INTO dashboard_sessions VALUES(?,?)').run(sessionKey(token),Date.now()+TTL);res.setHeader('Set-Cookie',[cookie(token,TTL/1000),'eduverso_login=; Path=/login; HttpOnly; Secure; SameSite=Lax; Max-Age=0']);redirect(res,'/');return
  }catch{if(!res.destroyed)showLogin(res,400,'Não foi possível processar o login.');return}
 }
 if(!allowed(req)){if(req.url.startsWith('/api/')){res.writeHead(401,{'Content-Type':'application/json'});res.end('{"error":"Acesso restrito"}');return}redirect(res,'/login');return}
 if(req.method==='GET'&&incomingUrl.pathname==='/'&&incomingUrl.searchParams.get('view')==='studio'){res.setHeader('Content-Security-Policy',"default-src 'none'; script-src 'self'; connect-src 'self'; img-src 'self' blob: data:; style-src 'unsafe-inline'; form-action 'self'; frame-ancestors 'none'; base-uri 'none'");html(res,200,studioPage(sessionCsrf(req),incomingUrl));return}
 if(incomingUrl.pathname.startsWith('/studio/')||incomingUrl.pathname==='/assets/studio.js'){await studioRequest(req,res,incomingUrl);return}
 let f;
 if(req.method==='POST'){try{f=await formBody(req);if(!eq(f.get('csrf')||'',sessionCsrf(req))){html(res,403,'Sessão de formulário inválida. <a href="/">Voltar ao painel</a>');return}}catch{html(res,400,'Formulário inválido.');return}}
 if(req.method==='GET'&&incomingUrl.pathname==='/atlas-cadastros'){
  try{
   const base=new URL(process.env.ATLAS_SUPABASE_URL||'');
   const key=process.env.ATLAS_SUPABASE_ADMIN_KEY;
   if(base.protocol!=='https:'||!base.hostname.endsWith('.supabase.co')||!key)throw Error('Configuração indisponível');
   const users=new Map();let complete=false;
   for(let page=1;page<=100;page++){
    const response=await fetch(base.origin+'/auth/v1/admin/users?page='+page+'&per_page=1000',{headers:{apikey:key,Authorization:'Bearer '+key},signal:AbortSignal.timeout(15000)});
    if(!response.ok)throw Error('Consulta indisponível');
    const data=await response.json();if(!Array.isArray(data.users))throw Error('Resposta inválida');
    for(const u of data.users)if(u.user_metadata?.app==='eduverso'&&u.user_metadata?.signup_source==='atlas_gratuito'&&typeof u.id==='string')users.set(u.id,u);
    if(data.users.length<1000){complete=true;break}
   }
   if(!complete)throw Error('Paginação incompleta');
   const rows=[...users.values()].sort((a,b)=>String(b.created_at).localeCompare(String(a.created_at)));
   const confirmed=rows.filter(u=>u.email_confirmed_at).length;
   html(res,200,'<!doctype html><html lang="pt-BR"><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Atlas gratuito | Intelligence</title><style>body{font:16px system-ui;background:#101525;color:#eee;margin:0;padding:24px}a{color:#b9a7ff}main{max-width:1200px;margin:auto}.stats{display:flex;gap:16px;flex-wrap:wrap}.stats article{background:#20283b;padding:20px;border-radius:12px;flex:1;min-width:140px}strong{display:block;font-size:30px}table{border-collapse:collapse;width:100%}td,th{padding:12px;text-align:left;border-bottom:1px solid #394155}.scroll{overflow:auto}</style><main><a href="/">← Intelligence</a><h1>Atlas gratuito · Aquisição</h1><p>Fonte: Supabase Auth. Origem declarada no cadastro; não equivale a compra nem a uso ativo.</p><div class="stats"><article>Total<strong>'+rows.length+'</strong></article><article>Confirmados<strong>'+confirmed+'</strong></article><article>Pendentes<strong>'+(rows.length-confirmed)+'</strong></article></div><p>Consulta atualizada em '+esc(new Date().toISOString())+'</p><div class="scroll"><table><thead><tr><th>Nome</th><th>E-mail</th><th>Cadastro</th><th>Confirmação</th><th>Último login</th></tr></thead><tbody>'+rows.map(u=>'<tr>'+[u.user_metadata?.full_name,u.email,u.created_at,u.email_confirmed_at?'Confirmado':'Pendente',u.last_sign_in_at||'—'].map(v=>'<td>'+esc(String(v||'—'))+'</td>').join('')+'</tr>').join('')+'</tbody></table></div></main></html>');return;
  }catch{html(res,503,'<h1>Cadastros indisponíveis</h1><p>Não foi possível consultar a fonte. Nenhum total estimado foi apresentado.</p><a href="/">Voltar</a>');return}
 }
 if(req.method==='GET'&&incomingUrl.pathname==='/enem-cadastros'){
  try{
   const base=new URL(process.env.ATLAS_SUPABASE_URL||'');
   const key=process.env.ATLAS_SUPABASE_ADMIN_KEY;
   if(base.protocol!=='https:'||!base.hostname.endsWith('.supabase.co')||!key)throw Error('Configuração indisponível');
   const users=new Map();let complete=false;
   for(let page=1;page<=100;page++){
    const response=await fetch(base.origin+'/auth/v1/admin/users?page='+page+'&per_page=1000',{headers:{apikey:key,Authorization:'Bearer '+key},signal:AbortSignal.timeout(15000)});
    if(!response.ok)throw Error('Consulta indisponível');
    const data=await response.json();if(!Array.isArray(data.users))throw Error('Resposta inválida');
    for(const u of data.users)if(u.user_metadata?.app==='eduverso'&&u.user_metadata?.signup_source==='enem_gratuito'&&typeof u.id==='string')users.set(u.id,u);
    if(data.users.length<1000){complete=true;break}
   }
   if(!complete)throw Error('Paginação incompleta');
   const rows=[...users.values()].sort((a,b)=>String(b.created_at).localeCompare(String(a.created_at)));
   const confirmed=rows.filter(u=>u.email_confirmed_at).length;
   html(res,200,'<!doctype html><html lang="pt-BR"><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>ENEM gratuito | Intelligence</title><style>body{font:16px system-ui;background:#101525;color:#eee;margin:0;padding:24px}a{color:#b9a7ff}main{max-width:1200px;margin:auto}.stats{display:flex;gap:16px;flex-wrap:wrap}.stats article{background:#20283b;padding:20px;border-radius:12px;flex:1;min-width:140px}strong{display:block;font-size:30px}table{border-collapse:collapse;width:100%}td,th{padding:12px;text-align:left;border-bottom:1px solid #394155}.scroll{overflow:auto}</style><main><a href="/">← Intelligence</a><h1>ENEM gratuito · Aquisição</h1><p>Fonte: Supabase Auth. Origem declarada no cadastro; não equivale a compra nem a uso ativo.</p><div class="stats"><article>Total<strong>'+rows.length+'</strong></article><article>Confirmados<strong>'+confirmed+'</strong></article><article>Pendentes<strong>'+(rows.length-confirmed)+'</strong></article></div><p>Consulta atualizada em '+esc(new Date().toISOString())+'</p><div class="scroll"><table><thead><tr><th>Nome</th><th>E-mail</th><th>Cadastro</th><th>Confirmação</th><th>Último login</th></tr></thead><tbody>'+rows.map(u=>'<tr>'+[u.user_metadata?.full_name,u.email,u.created_at,u.email_confirmed_at?'Confirmado':'Pendente',u.last_sign_in_at||'—'].map(v=>'<td>'+esc(String(v||'—'))+'</td>').join('')+'</tr>').join('')+'</tbody></table></div></main></html>');return;
  }catch{html(res,503,'<h1>Cadastros indisponíveis</h1><p>Não foi possível consultar a fonte. Nenhum total estimado foi apresentado.</p><a href="/">Voltar</a>');return}
 }
 if(req.method==='GET'&&incomingUrl.pathname==='/'&&incomingUrl.searchParams.get('view')==='builder'){res.setHeader('Content-Security-Policy',"default-src 'none'; script-src 'self'; connect-src 'self'; img-src 'self'; style-src 'unsafe-inline'; form-action 'self'; frame-ancestors 'none'; base-uri 'none'");html(res,200,builderPage(sessionCsrf(req)));return}
 if(req.method==='GET'&&incomingUrl.pathname==='/assets/funnel-builder.js'){res.setHeader('Content-Type','application/javascript; charset=utf-8');res.end('try{('+builderClient.toString()+')()}catch(e){const s=document.getElementById("status");if(s)s.textContent="Falha ao iniciar o editor. Atualize a página.";console.error(e)}');return}
 if(req.method==='GET'&&incomingUrl.pathname==='/api/funnel-plans'){const plans=db.prepare('SELECT graph FROM funnel_plans ORDER BY updated_at DESC LIMIT 50').all().map(x=>JSON.parse(x.graph));json(res,200,{ok:true,plans});return}
 if(req.method==='POST'&&incomingUrl.pathname==='/api/funnel-plans'){try{const raw=JSON.parse(f.get('payload')||'');if(f.get('action')==='save'){const p=validatePlan(raw);tx(()=>{const existing=db.prepare('SELECT revision FROM funnel_plans WHERE id=?').get(p.id);if((existing?.revision||0)!==p.revision)throw Error('Versão desatualizada. Recarregue o funil.');if(!existing&&db.prepare('SELECT COUNT(*) n FROM funnel_plans').get().n>=50)throw Error('Limite de 50 fluxogramas.');p.revision++;db.prepare('INSERT INTO funnel_plans VALUES(?,?,?,?,?) ON CONFLICT(id) DO UPDATE SET name=excluded.name,graph=excluded.graph,revision=excluded.revision,updated_at=excluded.updated_at').run(p.id,p.name,JSON.stringify(p),p.revision,now())});json(res,200,{ok:true,plan:p})}else if(f.get('action')==='delete'){if(typeof raw.id!=='string'||!Number.isInteger(raw.revision)||raw.revision<1)throw Error('Identificador inválido.');const result=db.prepare('DELETE FROM funnel_plans WHERE id=? AND revision=?').run(raw.id,raw.revision);if(!result.changes)throw Error('Versão desatualizada. Recarregue o funil.');json(res,200,{ok:true})}else throw Error('Operação inválida.')}catch(e){json(res,400,{ok:false,error:e.message})}return}
 if(req.method==='POST'&&req.url==='/logout'){revoke(sid(req));res.setHeader('Set-Cookie',cookie('',0));redirect(res,'/login');return}
 if(req.method==='POST'&&req.url==='/funnel-token'){
  const token='ef_'+randomBytes(32).toString('hex');setSetting('funnel_token_hash',tokenDigest(token));html(res,200,'<!doctype html><html lang="pt-BR"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Credencial de rastreamento</title><style>body{background:#0c0b14;color:#f5f1ff;font:16px system-ui;padding:24px;max-width:640px;margin:auto}textarea{background:#191427;color:#f5f1ff;width:100%;box-sizing:border-box;padding:14px;border:1px solid #564070;border-radius:10px;font:14px monospace}a{color:#c5a6ff}</style><h1>Credencial de rastreamento</h1><p>Guarde no backend da landing page. Exibida apenas uma vez. A chave anterior foi revogada. Atualize EDUVERSO_INTELLIGENCE_FUNNEL_TOKEN no serviço da landing page.</p><textarea readonly rows="4">'+esc(token)+'</textarea><p>POST /api/funnel/events · Authorization: Bearer</p><p><a href="/?view=settings">Voltar às integrações</a></p></html>');return
 }
 if(req.method==='POST'&&req.url==='/ingest-token'){
  const token=issueIngestToken();html(res,200,'<!doctype html><html lang="pt-BR"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Credencial de coleta</title><style>body{background:#0c0b14;color:#f5f1ff;font:16px system-ui;padding:24px;max-width:640px;margin:auto}textarea{background:#191427;color:#f5f1ff;width:100%;box-sizing:border-box;padding:14px;border:1px solid #564070;border-radius:10px;font:14px monospace;overflow-wrap:anywhere}a{color:#c5a6ff}</style><h1>Credencial de coleta</h1><p>Copie e guarde a chave em um gerenciador de segredos. Ela é exibida somente agora. A credencial anterior foi revogada.</p><textarea readonly rows="4" aria-label="Credencial de coleta">'+esc(token)+'</textarea><p>Endpoint: POST /api/ingest · Authorization: Bearer · Content-Type: application/json</p><p><a href="/?view=settings">Voltar às integrações</a></p></html>');return
 }
 if(req.method==='POST'&&req.url==='/sync'){if(ready()&&!busy)void sync(true);redirect(res,'/?view=settings');return}
 if(req.method==='POST'&&req.url==='/manage'){try{manage(f);const back=Object.hasOwn(names,f.get('back'))?f.get('back'):'overview';redirect(res,'/?'+new URLSearchParams({view:back,campaign:f.get('filter_campaign')||'all',from:f.get('filter_from')||today(),to:f.get('filter_to')||today()}))}catch(e){html(res,400,'<p>'+esc(e.message)+'</p><a href="/">Voltar ao painel</a>')}return}
 if(req.method==='GET'&&req.url==='/api/history'){res.setHeader('Content-Type','application/json');res.end(JSON.stringify(history()));return}
 if(req.method==='GET'&&new URL(req.url,'http://localhost').pathname==='/'){try{html(res,200,page(sessionCsrf(req),new URL(req.url,'http://localhost')))}catch(e){console.error('Dashboard:',e.message);html(res,500,'<p>Falha ao carregar o painel.</p><a href="/">Tentar novamente</a>')}return}
 res.writeHead(404);res.end('Not found');
}).listen(Number(process.env.PORT||3000),'0.0.0.0');
if(ready()){sync();setInterval(sync,60*1000).unref()}
function learningTick(){try{refreshLearning()}catch(e){console.warn('LEARNING_ERROR',clean(e.message,200))}try{refreshExperiments()}catch(e){console.warn('EXPERIMENT_ERROR',clean(e.message,200))}}
seoBootstrap();
learningTick();setInterval(learningTick,15*60*1000).unref();
function strategyTick(){try{refreshStrategy()}catch(e){console.warn('STRATEGY_ERROR',clean(e.message,200))}try{refreshManager()}catch(e){console.warn('MANAGER_ERROR',clean(e.message,200))}}
strategyTick();setInterval(strategyTick,15*60*1000).unref();

'use strict';
const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const {JSDOM}=require('jsdom');
const source=fs.readFileSync(require('node:path').join(__dirname,'index.html'),'utf8');
function create(t){
  const dom=new JSDOM(source,{runScripts:'outside-only',url:'https://atlas-preview.invalid/',pretendToBeVisual:true});
  const w=dom.window,d=w.document;
  t.after(()=>w.close());
  const observers=[];
  w.matchMedia=()=>({matches:false,addEventListener(){},removeEventListener(){}});
  w.IntersectionObserver=class{constructor(callback){this.callback=callback;this.targets=new Set();observers.push(this)}observe(target){this.targets.add(target)}unobserve(target){this.targets.delete(target)}disconnect(){this.targets.clear()}};
  w.ResizeObserver=class{constructor(callback){this.callback=callback}observe(){}disconnect(){}};
  d.getElementById('brain-model').model={materials:[]};
  for(const script of d.querySelectorAll('script:not([src])'))w.eval(script.textContent);
  return {w,d,$:id=>d.getElementById(id),show:id=>{const el=d.getElementById(id);for(const o of observers)if(o.targets.has(el))o.callback([{target:el,isIntersecting:true,intersectionRatio:1}])}};
}
test('actual inline JS: hero model state and fallback',t=>{
 const {w,$}=create(t);const model=$('brain-model'),stage=$('visual'),button=$('brain-motion');
 assert.equal(button.hidden,true);
 model.dispatchEvent(new w.Event('load'));assert.ok(stage.classList.contains('ready'));assert.equal(button.hidden,false);
 assert.equal(model.hasAttribute('auto-rotate'),true);button.click();assert.equal(model.hasAttribute('auto-rotate'),false);
 model.dispatchEvent(new w.Event('error'));assert.ok(stage.classList.contains('failed'));assert.equal(button.hidden,true);
});
test('actual inline JS: organs, views, pins, zoom and anatomy quiz',t=>{
 const {$}=create(t);assert.equal($('demo-organs').children.length,3);
 $('demo-organs').children[1].click();assert.match($('demo-title').textContent,/Rins/);
 $('demo-scenes').children[1].click();assert.match($('demo-image').getAttribute('src'),/kidney-hilum/);
 $('point-list').children[2].click();assert.match($('point-name').textContent,/Pelve renal/);
 assert.equal($('demo-pins').children[2].getAttribute('aria-pressed'),'true');
 for(let i=0;i<3;i++)$('zoom-in').click();
 assert.equal($('zoom-value').textContent,'160%');assert.equal($('zoom-in').disabled,true);
 $('zoom-reset').click();assert.equal($('zoom-value').textContent,'100%');
 $('quiz-answers').children[0].click();assert.match($('quiz-feedback').textContent,/Revise/);
 $('quiz-answers').children[1].click();assert.match($('quiz-feedback').textContent,/Correto/);
});
test('catalogue and carousel',t=>{
 const {d,$}=create(t);assert.equal(d.querySelectorAll('[data-atlas-system]').length,12);
 for(const card of d.querySelectorAll('[data-atlas-system]'))assert.equal(card.querySelectorAll('[data-atlas-topic]').length,8);
 $('lab-next').click();assert.equal($('lab-count').textContent,'02 / 04');
 $('lab-prev').click();$('lab-prev').click();assert.equal($('lab-count').textContent,'04 / 04');
 $('lab-play').click();assert.equal($('lab-play').getAttribute('aria-pressed'),'true');
 $('lab-play').click();assert.equal($('lab-play').getAttribute('aria-pressed'),'false');
});
test('clinical quiz, search, academic filtering and flashcards',t=>{
 const {w,$}=create(t);
 $('prep-answers').children[1].click();assert.match($('prep-feedback').textContent,/Correto/);
 $('prep-filters').children[1].click();assert.match($('prep-catalog').textContent,/Revalida/);
 $('prep-search').value='saude';$('prep-search').dispatchEvent(new w.Event('input'));assert.match($('prep-catalog').textContent,/Saúde e Enfermagem/);
 $('prep-search').value='__no_match__';$('prep-search').dispatchEvent(new w.Event('input'));assert.match($('prep-catalog').textContent,/Nenhum/);
 assert.equal($('acad-disciplines').children.length,18);
 for(const tab of [...$('acad-tabs').children].slice(1)){tab.click();assert.ok($('acad-disciplines').children.length>0&&$('acad-disciplines').children.length<18)}
 $('acad-tabs').children[0].click();assert.equal($('acad-disciplines').children.length,18);
 $('study-reveal').click();assert.match($('study-answer').textContent,/Septo interventricular/);
 $('study-next').click();assert.equal($('study-count').textContent,'02 / 03');assert.equal($('study-reveal').getAttribute('aria-expanded'),'false');
 $('study-reveal').click();assert.match($('study-answer').textContent,/Ureter/);
 $('study-prev').click();assert.equal($('study-count').textContent,'01 / 03');
});
test('privacy: opt-in, event allowlist, offer deduplication and clear',t=>{
 const {w,d,$,show}=create(t);const offer=d.querySelector('[data-commercial-action="offer_click"]');
 const output=$('preview-measure-events');assert.equal(output.hidden,true);
 offer.click();assert.equal(output.textContent,'');
 $('preview-measure-enable').click();
 show('offer-title');show('offer-title');offer.click();$('demo-organs').children[0].click();
 const faq=d.querySelector('.trust-faq details');faq.open=true;faq.dispatchEvent(new w.Event('toggle'));
 const events=JSON.parse(output.textContent);
 for(const name of ['page_view','offer_view','offer_click','demo_interaction','faq_open'])assert.ok(events.some(x=>x.event===name),name);
 assert.equal(events.filter(x=>x.event==='offer_view').length,1);
 for(const e of events)assert.deepEqual(Object.keys(e).sort(),['environment','event','placement','product']);
 $('preview-measure-disable').click();assert.equal(output.hidden,true);assert.equal(output.textContent,'');
});

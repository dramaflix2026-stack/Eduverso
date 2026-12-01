'use strict';
const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
const {once}=require('node:events');
const {createServer}=require('./server');
test('preview HTML, assets, cache, access controls and script syntax',async t=>{
  const server=createServer();server.listen(0,'127.0.0.1');await once(server,'listening');
  t.after(()=>new Promise(resolve=>{server.close(resolve);server.closeAllConnections()}));
  const base='http://127.0.0.1:'+server.address().port;
  const page=await fetch(base+'/');assert.equal(page.status,200);assert.equal(page.headers.get('cache-control'),'no-store');assert.equal(page.headers.get('x-robots-tag'),'noindex, nofollow');
  const html=await page.text();
  assert.equal(page.headers.get('x-frame-options'),'DENY');
  assert.equal(page.headers.get('referrer-policy'),'no-referrer');
  assert.match(page.headers.get('content-security-policy'),/frame-ancestors 'none'/);
  assert.match(page.headers.get('permissions-policy'),/geolocation=\(\)/);
  const identity=await fetch(base+'/',{headers:{'Accept-Encoding':'identity'}});
  const gzip=await fetch(base+'/',{headers:{'Accept-Encoding':'gzip'}});
  assert.equal(gzip.headers.get('content-encoding'),'gzip');
  assert.ok(Number(gzip.headers.get('content-length'))<Number(identity.headers.get('content-length')));
  assert.equal(await identity.text(),html);assert.equal(await gzip.text(),html);
  console.log('HTML bytes raw/gzip:',Buffer.byteLength(html),gzip.headers.get('content-length'));
  assert.equal([...html.matchAll(/<section\b[^>]*>/g)].length,12);
  assert.equal([...html.matchAll(/data-atlas-system="[^"]+"/g)].length,12);
  assert.equal([...html.matchAll(/<li data-atlas-topic>/g)].length,96);
  const ids=[...html.matchAll(/\sid="([^"]+)"/g)].map(x=>x[1]);assert.equal(new Set(ids).size,ids.length);
  for(const [,id] of html.matchAll(/href="#([^"]+)"/g))assert.ok(ids.includes(id),'Missing anchor: '+id);
  for(const [,code] of html.matchAll(/<script>([\s\S]*?)<\/script>/g))new vm.Script(code);
  assert.ok(html.includes('id="preview-measure-enable"'));
  assert.ok(html.includes('id="preview-measure-disable"'));
  assert.ok(html.includes('Medição local desativada.'));
  assert.equal([...html.matchAll(/data-commercial-action="support_click"/g)].length,2);
  assert.equal([...html.matchAll(/data-commercial-action="offer_click"/g)].length,5);
  assert.equal([...html.matchAll(/href="https:\/\/pay\.kiwify\.com\.br\/[^"]+"/g)].length,1);
  assert.ok(html.includes('data-commercial-action="checkout_click" data-commercial-placement="offer" href="https://pay.kiwify.com.br/pE7Jcf1"'));
  assert.ok(html.includes('<small>R$</small> 49,90'));
  assert.ok(!/<script[^>]+src="https?:\/\//.test(html),'External tracking script forbidden in preview');
  assert.ok(!/fbq\(|gtag\(|clarity\(/.test(html),'Live tracking forbidden in preview');
  assert.ok(html.includes('CNPJ: 65.879.205/0001-34'));
  const assets=[...new Set([...html.matchAll(/\/assets\/[a-zA-Z0-9_.-]+/g)].map(x=>x[0]))];
  for(const asset of assets){
    const response=await fetch(base+asset,{method:'HEAD'});
    assert.equal(response.status,200,asset);assert.ok(Number(response.headers.get('content-length'))>0,asset);
    assert.match(response.headers.get('cache-control'),/max-age=3600/);
    const etag=response.headers.get('etag');assert.ok(etag,asset);
    const fresh=await fetch(base+asset,{headers:{'If-None-Match':etag}});assert.equal(fresh.status,304,asset);await fresh.arrayBuffer();
  }
  for(const asset of ['/assets/muscular.webp','/assets/academic-physiology.webp','/assets/academic-histology.webp','/assets/academic-biochemistry.webp','/assets/brain-poster.webp']){
    const response=await fetch(base+asset);assert.equal(response.status,200,asset);assert.match(response.headers.get('content-type'),/^image\//);assert.ok((await response.arrayBuffer()).byteLength>0,asset);
  }
  assert.equal((await fetch(base+'/health')).status,200);
  assert.equal((await fetch(base+'/assets/not-real.webp')).status,404);
  assert.equal((await fetch(base+'/server.js')).status,404);
  assert.equal((await fetch(base+'/assets/%2e%2e/package.json')).status,404);
  assert.equal((await fetch(base+'/',{method:'POST'})).status,405);
  console.log('Verified asset routes:',assets.length,'; 12 sections; JS syntax; anchor integrity; caching and private file isolation.');
});

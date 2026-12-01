'use strict';
const assert=require('node:assert/strict');
const {once}=require('node:events');
const {chromium,webkit}=require('playwright');
const {createServer}=require('./server');
(async()=>{
 const server=createServer();server.listen(0,'127.0.0.1');await once(server,'listening');
 const url=process.env.ATLAS_TEST_URL||'http://127.0.0.1:'+server.address().port;
 const failures=[];
 try{
  for(const [engine,driver] of [['chromium',chromium],['webkit',webkit]]){
   const browser=await driver.launch({headless:true});
   try{
    for(const width of [320,375,390,768,1024,1440]){
     const page=await browser.newPage({viewport:{width,height:900},reducedMotion:'reduce'});
     const errors=[];
     page.on('pageerror',error=>errors.push(String(error)));
     await page.route('**/*',route=>{const target=new URL(route.request().url());return target.origin===new URL(url).origin||['data:','blob:'].includes(target.protocol)?route.continue():route.abort()});
     try{
      await page.goto(url,{waitUntil:'domcontentloaded'});
      await page.locator('#demo-organs button').first().waitFor();
      assert.equal(await page.locator('main>section').count(),12);
      assert.equal(await page.locator('[data-atlas-system]').count(),12);
      assert.equal(await page.locator('.acad-art').count(),4);
      assert.equal(await page.locator('.lab-art').count(),4);
      assert.match(await page.locator('link[rel=stylesheet]').first().getAttribute('href'),/atlas\.css\?v=[a-f0-9]{16}/);
      await page.locator('.offer-product').scrollIntoViewIfNeeded();
      assert.ok(await page.locator('.offer-product').evaluate(el=>{const r=el.getBoundingClientRect();return [...el.querySelectorAll('.offer-tablet,.offer-phone')].every(card=>{if(getComputedStyle(card).display==='none')return true;const b=card.getBoundingClientRect();return b.top>=r.top-2&&b.bottom<=r.bottom+2&&b.height<270})}),'decorative offer cards must stay within offer composition');
      if(width<=760){assert.equal(await page.locator('.offer-tablet').isVisible(),false);assert.equal(await page.locator('.offer-phone').isVisible(),false);assert.equal(await page.locator('#brain-model').getAttribute('src'),null);assert.equal(await page.locator('#brain-model').isVisible(),false);await page.locator('.brain-poster').evaluate(el=>el.decode());assert.ok(await page.locator('.brain-poster').isVisible());}
      await page.locator('.ending-art-v5').scrollIntoViewIfNeeded();
      for(const im of await page.locator('.ending-art-v5 img').all())await im.evaluate(el=>el.decode());
      assert.ok(await page.locator('.ending-art-v5').evaluate(el=>{const r=el.getBoundingClientRect();return el.scrollWidth<=el.clientWidth+2&&r.left>=-2&&r.right<=innerWidth+2&&[...el.children].every(x=>{const a=x.getBoundingClientRect();return a.width>0&&a.left>=r.left-2&&a.right<=r.right+2})}),'closing composition stays inside grid');
      for(const figure of await page.locator('.lab-slide').all()){
        assert.ok(await figure.evaluate(el=>{const f=el.querySelector('.lab-art'),caption=el.querySelector('figcaption'),im=f.querySelector('img');return getComputedStyle(el).display==='grid'&&f.clientHeight>0&&f.clientWidth>0&&caption.clientHeight>0&&im.offsetWidth<=f.clientWidth+1&&im.offsetHeight<=f.clientHeight+1}),'gallery frame and caption do not overlap');
      }
      assert.equal(await page.locator('main img:not([width]),main img:not([height])').count(),0);
      if(width<=760){
        await page.locator('.demo-device').evaluate(el=>{window.scrollTo(0,el.getBoundingClientRect().top+scrollY-120)});
        await page.waitForFunction(()=>document.getElementById('mobile-buy-bar').hidden);
        assert.equal(await page.locator('#mobile-buy-bar').isVisible(),false);
      }
      for(const im of await page.locator('.feature-float img').all()){
        await im.scrollIntoViewIfNeeded();await im.evaluate(el=>el.decode());
        assert.ok(await im.evaluate(el=>{const c=document.createElement('canvas');c.width=el.naturalWidth;c.height=el.naturalHeight;const ctx=c.getContext('2d');ctx.drawImage(el,0,0);const d=ctx.getImageData(0,0,c.width,c.height).data;let n=0;for(let j=3;j<d.length;j+=4)if(d[j]===0)n++;return n/(d.length/4)>.2;}),'real transparent pixels required');
      }
      for(const img of await page.locator('main img:visible').all()){
       await img.scrollIntoViewIfNeeded();
       await img.evaluate(el=>el.decode());
      }
      assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+2),'horizontal overflow');
      for(const sec of await page.locator('main>section').all()){
       await sec.scrollIntoViewIfNeeded();
       assert.ok(await sec.evaluate(el=>{const r=el.getBoundingClientRect();return r.left>=-2&&r.right<=innerWidth+2}),'section overflow');
      }
      await page.locator('#demo-organs button').nth(1).click();
      await page.locator('#demo-scenes button').nth(1).click();
      assert.match(await page.locator('#demo-title').innerText(),/Rins/);
      await page.locator('#zoom-in').click();await page.locator('#zoom-reset').click();
      assert.equal(await page.locator('#zoom-value').innerText(),'100%');
      await page.locator('#lab-next').click();assert.equal(await page.locator('#lab-count').innerText(),'02 / 04');
      await page.locator('.catalog-topics summary').first().click();assert.equal(await page.locator('.catalog-topics').first().getAttribute('open'),'');
      await page.locator('#prep-answers button').nth(1).click();assert.match(await page.locator('#prep-feedback').innerText(),/Correto/);
      await page.locator('#prep-search').fill('saude');assert.match(await page.locator('#prep-catalog').innerText(),/Saúde e Enfermagem/);
      if(width<=760){await page.locator('#prep-filters button').first().click();await page.locator('#prep-more').waitFor();assert.equal(await page.locator('.prep-goal:visible').count(),4);await page.locator('#prep-more').click();assert.equal(await page.locator('.prep-goal:visible').count(),7);await page.locator('#prep-more').click();assert.equal(await page.locator('.prep-goal:visible').count(),4);await page.locator('#acad-more').waitFor();assert.equal(await page.locator('.acad-disc:visible').count(),4);await page.locator('#acad-more').click();assert.equal(await page.locator('.acad-disc:visible').count(),18);await page.locator('#acad-more').click();}
      await page.locator('#acad-tabs button').nth(1).click();assert.ok(await page.locator('.acad-disc').count()>0);
      await page.locator('#study-reveal').click();assert.match(await page.locator('#study-answer').innerText(),/Septo interventricular/);
      await page.locator('.trust-faq details summary').first().click();assert.equal(await page.locator('.trust-faq details').first().getAttribute('open'),'');
      if(width<=760){await page.locator('.mobile-menu summary').click();assert.ok(await page.locator('.mobile-menu nav').isVisible());await page.keyboard.press('Escape');assert.ok(!await page.locator('.mobile-menu nav').isVisible())}
      assert.equal(await page.locator('a[data-commercial-action="support_click"]').count(),2);
      assert.equal(await page.locator('a[data-commercial-action="checkout_click"]').getAttribute('href'),'https://pay.kiwify.com.br/pE7Jcf1');
      await page.locator('#preview-privacy summary').click();await page.locator('#preview-measure-enable').click();assert.match(await page.locator('#preview-measure-events').innerText(),/page_view/);
      await page.locator('#preview-measure-disable').click();assert.equal(await page.locator('#preview-measure-events').textContent(),'');
      assert.deepEqual(errors,[],'JavaScript page errors');
      console.log('PASS',engine,width,'px',JSON.stringify(await page.evaluate(()=>{const nav=performance.getEntriesByType('navigation')[0];return {domReadyMs:Math.round(nav.domContentLoadedEventEnd),resources:performance.getEntriesByType('resource').length,transferBytes:performance.getEntriesByType('resource').reduce((n,r)=>n+r.transferSize,0)}})));
     }catch(e){failures.push(engine+' '+width+': '+e.message);console.error(failures.at(-1))}finally{await page.close()}
    }
   }finally{await browser.close()}
  }
 }finally{server.close();server.closeAllConnections()}
 assert.deepEqual(failures,[]);
})().catch(e=>{console.error(e);process.exitCode=1});

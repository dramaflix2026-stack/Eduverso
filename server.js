'use strict';
const http=require('node:http');
const fs=require('node:fs');
const path=require('node:path');
const crypto=require('node:crypto');
const {pipeline}=require('node:stream');
const root=__dirname;
const mime=Object.freeze({'.webp':'image/webp','.png':'image/png','.svg':'image/svg+xml','.glb':'model/gltf-binary','.css':'text/css; charset=utf-8'});
const htmlSource=fs.readFileSync(path.join(root,'index.html'),'utf8');
const routes=new Map();
function register(url,file,type){
  const full=path.join(root,file);
  const stat=fs.statSync(full);
  if(!stat.isFile())throw Error('Not a regular asset: '+file);
  const etag='"'+crypto.createHash('sha256').update(fs.readFileSync(full)).digest('hex')+'"';
  const isCutout=/^\/assets\/feature-(skull|alveoli)-transparent\.webp$/.test(url);
  const cssGzip=type.startsWith('text/css')?require('node:zlib').gzipSync(fs.readFileSync(full),{level:6}):null;
  routes.set(url,{full,type,size:stat.size,etag,isCutout,cssGzip});
}
for(const entry of fs.readdirSync(path.join(root,'assets'),{withFileTypes:true})){
  const ext=path.extname(entry.name);
  if(entry.isFile()&&/^[a-zA-Z0-9][a-zA-Z0-9_.-]*$/.test(entry.name)&&Object.hasOwn(mime,ext))
    register('/assets/'+entry.name,'assets/'+entry.name,mime[ext]);
}
register('/assets/model-viewer.min.js','node_modules/@google/model-viewer/dist/model-viewer.min.js','text/javascript; charset=utf-8');
// Originals remain intact; generated derivatives are preferred only when they exist.
for(const name of ["muscular","heart","visual-skull","visual-skeleton","visual-nervous","catalog-respiratorio","catalog-digestorio","catalog-urinario","catalog-endocrino","catalog-linfatico","catalog-reprodutor","catalog-tegumentar","catalog-sentidos","heart-anterior","heart-cut","kidney-bilateral","kidney-hilum","trachea-front","trachea-wall","academic-histology","academic-biochemistry"] ){const optimized=routes.get('/assets/'+name+'-optimized.webp');if(optimized)routes.set('/assets/'+name+'.webp',optimized);}
if(!routes.has('/assets/brain-poster.webp'))routes.set('/assets/brain-poster.webp',routes.get('/assets/brain.png'));
// Require verified transparent art; never serve the purple-backed originals in its place.
for(const name of ['feature-skull-transparent.webp','feature-alveoli-transparent.webp'])if(!routes.has('/assets/'+name))throw Error('Required transparent art missing: '+name);
const cssVersion=routes.get('/assets/atlas.css').etag.slice(1,17);
const versionedHtml=htmlSource.replace('href="/assets/atlas.css"','href="/assets/atlas.css?v='+cssVersion+'"');
const html=Buffer.from(require('./image-dimensions').enrichImages(versionedHtml,routes),'utf8');
const gzipHtml=require('node:zlib').gzipSync(html,{level:6});
function createServer(){
  return http.createServer((req,res)=>{
    res.setHeader('X-Robots-Tag','noindex, nofollow');
    res.setHeader('X-Content-Type-Options','nosniff');
    res.setHeader('X-Frame-Options','DENY');
    res.setHeader('Referrer-Policy','no-referrer');
    res.setHeader('Permissions-Policy','camera=(), microphone=(), geolocation=(), payment=()');
    res.setHeader('Content-Security-Policy',"frame-ancestors 'none'; base-uri 'none'; object-src 'none'; form-action 'none'");
    res.setHeader('Cache-Control','no-store');
    if(req.method!=='GET'&&req.method!=='HEAD'){res.writeHead(405,{Allow:'GET, HEAD'});return res.end()}
    let pathname;try{pathname=new URL(req.url,'http://localhost').pathname}catch{res.writeHead(400);return res.end()}
    if(pathname==='/health'){res.writeHead(200,{'Content-Type':'text/plain','Content-Length':2});return res.end(req.method==='HEAD'?undefined:'ok')}
    const asset=routes.get(pathname);
    if(asset){
      res.setHeader('Cache-Control','public, max-age=3600, must-revalidate');
      const compressed=asset.cssGzip&&String(req.headers['accept-encoding']||'').split(',').some(x=>/^\s*gzip(?:\s*;|\s*$)/i.test(x)&&!/;\s*q\s*=\s*0(?:\.0*)?\s*$/i.test(x));
      const etag=compressed?asset.etag.replace(/"$/,'-gzip"'):asset.etag;
      if(asset.cssGzip)res.setHeader('Vary','Accept-Encoding');
      if(compressed)res.setHeader('Content-Encoding','gzip');
      if(asset.isCutout)res.setHeader('X-Atlas-Cutout','alpha');
      res.setHeader('ETag',etag);
      res.setHeader('Content-Type',asset.type);
      const tags=String(req.headers['if-none-match']||'').split(',').map(t=>t.trim().replace(/^W\//,''));
      if(tags.includes(etag)||tags.includes('*')){res.writeHead(304);return res.end()}
      res.setHeader('Content-Length',compressed?asset.cssGzip.length:asset.size);
      if(req.method==='HEAD'){res.writeHead(200);return res.end()}
      if(compressed){res.writeHead(200);return res.end(asset.cssGzip)}
      const stream=fs.createReadStream(asset.full);
      stream.once('open',()=>{res.writeHead(200);pipeline(stream,res,err=>{if(err&&!res.destroyed)res.destroy(err)})});
      stream.once('error',()=>{if(!res.headersSent){res.removeHeader('Content-Length');res.removeHeader('ETag');res.setHeader('Cache-Control','no-store');res.writeHead(404);res.end()}});
      return;
    }
    if(pathname!=='/'){res.writeHead(404,{'Content-Type':'text/plain'});return res.end(req.method==='HEAD'?undefined:'Not found')}
    const accept=String(req.headers['accept-encoding']||'').split(',').map(x=>x.trim());
    const gzip=accept.some(x=>/^gzip(?:\s*;|$)/i.test(x)&&! /;\s*q\s*=\s*0(?:\.0*)?\s*$/i.test(x));
    const body=gzip?gzipHtml:html;
    res.setHeader('Vary','Accept-Encoding');
    if(gzip)res.setHeader('Content-Encoding','gzip');
    res.writeHead(200,{'Content-Type':'text/html; charset=utf-8','Content-Length':body.length});
    res.end(req.method==='HEAD'?undefined:body);
  });
}
if(require.main===module)createServer().listen(Number(process.env.PORT)||3000,'0.0.0.0');
module.exports={createServer};

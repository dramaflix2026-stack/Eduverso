'use strict';
// Conservative, connected-background matte. Originals are untouched. An uploaded transparent file takes precedence.
const fs=require('node:fs/promises'),path=require('node:path');
const root=path.join(__dirname,'assets');
async function cut(sharp,source,target){
 const output=path.join(root,target);
 try{await fs.access(output);return}catch{}
 const {data,info}=await sharp(path.join(root,source)).resize({width:1000,height:1000,fit:'inside',withoutEnlargement:true}).ensureAlpha().raw().toBuffer({resolveWithObject:true});
 const w=info.width,h=info.height,n=w*h,seen=new Uint8Array(n),queue=new Int32Array(n);let read=0,write=0;
 function bg(i){const p=i*4,r=data[p],g=data[p+1],b=data[p+2];return data[p+3]<10||Math.max(r,g,b)<38||(b>r*1.28&&r>g*1.18&&b>g*1.65&&r<105&&g<65)}
 function push(i){if(!seen[i]&&bg(i)){seen[i]=1;queue[write++]=i}}
 for(let x=0;x<w;x++){push(x);push((h-1)*w+x)}for(let y=0;y<h;y++){push(y*w);push(y*w+w-1)}
 while(read<write){const i=queue[read++],x=i%w,y=(i/w)|0;if(x)push(i-1);if(x<w-1)push(i+1);if(y)push(i-w);if(y<h-1)push(i+w)}
 const fraction=write/n;
 // Refuse an empty or aggressive matte; leave the existing server fallback in place.
 if(fraction<.12||fraction>.80){console.warn('Cutout rejected:',source,fraction.toFixed(3));return}
 for(let i=0;i<n;i++)if(seen[i])data[i*4+3]=0;
 const result=await sharp(data,{raw:{width:w,height:h,channels:4}}).webp({quality:88,alphaQuality:100,effort:5}).toBuffer();
 const check=await sharp(result).metadata();if(!check.hasAlpha)throw Error('Missing alpha channel');
 await fs.writeFile(output,result);console.log('Generated candidate cutout:',target,'background fraction',fraction.toFixed(3));
}
(async()=>{let sharp;try{sharp=require('sharp')}catch{console.warn('Cutouts unavailable: sharp missing');return}for(const [source,target] of [['visual-skull.webp','feature-skull-transparent.webp'],['alveoli.webp','feature-alveoli-transparent.webp']])try{await cut(sharp,source,target)}catch(e){console.warn('Cutout fallback:',source,e.message)}})().catch(e=>console.warn(e.message));

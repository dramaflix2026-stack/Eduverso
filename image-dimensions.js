'use strict';
const fs=require('node:fs');
function dimensions(buffer){
 if(buffer.length<16)return null;
 if(buffer[0]===137&&buffer.toString('ascii',1,4)==='PNG'&&buffer.length>=24)return [buffer.readUInt32BE(16),buffer.readUInt32BE(20)];
 if(buffer.toString('ascii',0,4)==='RIFF'&&buffer.toString('ascii',8,12)==='WEBP'){
  for(let i=12;i+8<=buffer.length;){
   const tag=buffer.toString('ascii',i,i+4),n=buffer.readUInt32LE(i+4),p=i+8;
   if(p+n>buffer.length)return null;
   if(tag==='VP8X'&&n>=10)return [buffer.readUIntLE(p+4,3)+1,buffer.readUIntLE(p+7,3)+1];
   if(tag==='VP8L'&&n>=5&&buffer[p]===47){const bits=buffer.readUInt32LE(p+1);return [(bits&16383)+1,((bits>>>14)&16383)+1]}
   if(tag==='VP8 '&&n>=10&&buffer[p+3]===157&&buffer[p+4]===1&&buffer[p+5]===42)return [buffer.readUInt16LE(p+6)&16383,buffer.readUInt16LE(p+8)&16383];
   i=p+n+(n&1);
  }
 }
 const svg=buffer.toString('utf8',0,Math.min(buffer.length,2048)).match(/<svg\b[^>]*>/i)?.[0];
 if(svg){const w=svg.match(/\bwidth=["'](\d+(?:\.\d+)?)(?:px)?["']/),h=svg.match(/\bheight=["'](\d+(?:\.\d+)?)(?:px)?["']/);if(w&&h)return [Math.round(Number(w[1])),Math.round(Number(h[1]))];const v=svg.match(/\bviewBox=["']([^"']+)["']/i)?.[1]?.trim().split(/[\s,]+/).map(Number);if(v?.length===4)return [Math.round(v[2]),Math.round(v[3])]}
 return null;
}
function enrichImages(html,routes){const cache=new Map();return html.replace(/<img\b[^>]*>/g,tag=>{
 const src=tag.match(/\bsrc="(\/assets\/[^"?#]+)(?:\?[^"]*)?"/)?.[1];if(!src)return tag;
 const asset=routes.get(src);if(!asset)return tag;
 if(!cache.has(src))cache.set(src,dimensions(fs.readFileSync(asset.full)));
 const size=cache.get(src);if(!size||size.some(n=>!Number.isInteger(n)||n<=0))throw Error('Cannot resolve image dimensions: '+src);
 // Explicit dimensions on authored artwork/brand marks are intentional; only fill absent or invalid pairs.
 if(/\bwidth="[1-9]\d*"/.test(tag)&&/\bheight="[1-9]\d*"/.test(tag))return tag;
 return tag.replace(/\s(?:width|height)="[^"]*"/g,'').replace(/>$/, ' width="'+size[0]+'" height="'+size[1]+'">');
})}
module.exports={dimensions,enrichImages};

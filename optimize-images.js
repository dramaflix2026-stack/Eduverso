'use strict';
const fs=require('node:fs/promises');
const path=require('node:path');
const dir=path.join(__dirname,'assets');
async function run(){
  let sharp;try{sharp=require('sharp')}catch(e){console.warn('Image optimization unavailable; original assets will be served:',e.message);return}
  for(const [source,target,limit,quality] of [['brain.png','brain-poster.webp',1408,86],['muscular.webp','muscular-optimized.webp',1400,85],['heart.webp','heart-optimized.webp',1200,84],['visual-skull.webp','visual-skull-optimized.webp',1200,85],['visual-skeleton.webp','visual-skeleton-optimized.webp',1200,85],['visual-nervous.webp','visual-nervous-optimized.webp',1200,85],["catalog-respiratorio.webp","catalog-respiratorio-optimized.webp",850,83],["catalog-digestorio.webp","catalog-digestorio-optimized.webp",850,83],["catalog-urinario.webp","catalog-urinario-optimized.webp",850,83],["catalog-endocrino.webp","catalog-endocrino-optimized.webp",850,83],["catalog-linfatico.webp","catalog-linfatico-optimized.webp",850,83],["catalog-reprodutor.webp","catalog-reprodutor-optimized.webp",850,83],["catalog-tegumentar.webp","catalog-tegumentar-optimized.webp",850,83],["catalog-sentidos.webp","catalog-sentidos-optimized.webp",850,83],["heart-anterior.webp","heart-anterior-optimized.webp",1000,86],["heart-cut.webp","heart-cut-optimized.webp",1000,86],["kidney-bilateral.webp","kidney-bilateral-optimized.webp",1000,86],["kidney-hilum.webp","kidney-hilum-optimized.webp",1000,86],["trachea-front.webp","trachea-front-optimized.webp",1000,86],["trachea-wall.webp","trachea-wall-optimized.webp",1000,86],["academic-histology.webp","academic-histology-optimized.webp",1000,86],["academic-biochemistry.webp","academic-biochemistry-optimized.webp",1000,86]]){
    const src=path.join(dir,source),out=path.join(dir,target);
    try{
      await fs.rm(out,{force:true});
      const original=await fs.stat(src);
      const buffer=await sharp(src).resize({width:limit,height:limit,fit:'inside',withoutEnlargement:true}).webp({quality,alphaQuality:100,effort:5}).toBuffer();
      if(buffer.length>=original.size){console.log('Image kept:',source,original.size,'bytes');continue}
      await fs.writeFile(out,buffer);
      console.log('Image optimized:',source,original.size,'->',buffer.length,'bytes');
    }catch(e){console.warn('Image optimization fallback:',source,e.message);await fs.rm(out,{force:true})}
  }
}
run().catch(e=>{console.warn('Image optimization fallback:',e.message)});

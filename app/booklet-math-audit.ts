import {mathTopics,getMathLessons} from "./math-curriculum";
import {getDeepChapter} from "./booklet-rich-content";
import {createOfflineBooklet} from "./booklet-offline";
/** Live editorial audit: catalog presence is not equivalent to validated depth. */
export function auditMathBooklets(){
 return mathTopics.map(topic=>{
  const lessons=getMathLessons(topic);
  const chapters=lessons.map((lesson,index)=>{
   const deep=getDeepChapter("Matemática",topic,lesson.title);
   const result=createOfflineBooklet({subject:"Matemática",topic,limit:1,lessons:[lesson],format:"teoria"});
   return {index,title:lesson.title,hasEditorialSupplement:Boolean(deep),structurallyReady:Boolean(result.document),reason:result.reason,theoryParagraphs:deep?.theory.length??0,workedExamples:deep?.worked.length??0,exercises:deep?.check.length??0};
  });
  const unique=new Map<string,typeof chapters[number]>();
  for(const chapter of chapters){const key=chapter.title.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLocaleLowerCase('pt-BR').trim();if(!unique.has(key))unique.set(key,chapter);}
  const distinct=[...unique.values()];
  return {topic,total:chapters.length,uniqueTotal:distinct.length,duplicateCount:chapters.length-distinct.length,editorialCovered:distinct.filter(c=>c.hasEditorialSupplement).length,missingEditorial:distinct.filter(c=>!c.hasEditorialSupplement).map(c=>c.title),ready:chapters.filter(c=>c.structurallyReady).length,chapters};
 });
}

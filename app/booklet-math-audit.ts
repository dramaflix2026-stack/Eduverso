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
   return {index,title:lesson.title,hasEditorialSupplement:Boolean(deep),structurallyReady:Boolean(result.document),reason:result.reason};
  });
  return {topic,total:chapters.length,ready:chapters.filter(c=>c.structurallyReady).length,chapters};
 });
}

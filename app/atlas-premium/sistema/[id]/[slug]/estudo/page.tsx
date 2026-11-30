import type {Metadata} from "next";
import {notFound} from "next/navigation";
import {expandedLabs} from "../../../../expanded-data";
import ExpandedStudy from "../../../../expanded-study-client";
export function generateStaticParams(){return Object.entries(expandedLabs).flatMap(([id,labs])=>Object.keys(labs).map(slug=>({id,slug})));}
export async function generateMetadata({params}:{params:Promise<{id:string;slug:string}>}):Promise<Metadata>{const {id,slug}=await params;return {title:(expandedLabs[id]?.[slug]?.title??"Atlas anatômico")+" | Atlas Premium Eduverso"};}
export default async function StudyPage({params}:{params:Promise<{id:string;slug:string}>}){const {id,slug}=await params;if(!Object.prototype.hasOwnProperty.call(expandedLabs,id)||!Object.prototype.hasOwnProperty.call(expandedLabs[id],slug))notFound();return <ExpandedStudy key={id+"/"+slug} system={id} slug={slug}/>;}

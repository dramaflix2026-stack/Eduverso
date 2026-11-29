import type {Metadata} from "next";
import {notFound} from "next/navigation";
import CardiovascularStudy from "../../../cardiovascular-study-client";
import {cardiovascularLabs} from "../../../cardiovascular-data";
export function generateStaticParams(){return Object.keys(cardiovascularLabs).map(slug=>({slug}));}
export async function generateMetadata({params}:{params:Promise<{slug:string}>}):Promise<Metadata>{const {slug}=await params;return {title:(cardiovascularLabs[slug]?.title??"Sistema Cardiovascular")+" | Atlas Premium Eduverso"};}
export default async function StudyPage({params}:{params:Promise<{slug:string}>}){const {slug}=await params;if(!Object.prototype.hasOwnProperty.call(cardiovascularLabs,slug))notFound();return <CardiovascularStudy slug={slug}/>;}

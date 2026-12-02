import {NextRequest} from "next/server";
import {serveLanding} from "../../../lib/medical-landing";
export const dynamic="force-dynamic";
export async function GET(request:NextRequest,context:{params:Promise<{asset:string}>}){return serveLanding(request,"atlas-gratuito",(await context.params).asset);}

import "server-only";
import {hasPaidAccess,type Session} from "./eduverso-auth";
export function isWritingPilot(session:Session){
 const ids=(process.env.EDUVERSO_REDACAO_PILOT_USER_IDS||"").split(",").map(x=>x.trim()).filter(Boolean);
 return process.env.EDUVERSO_REDACAO_PILOT_ENABLED==="true"&&process.env.EDUVERSO_REDACAO_AI_MODE!=="public"&&!!session.user.email_confirmed_at&&ids.includes(session.user.id);
}
export function hasFreeWritingAccess(session:Session){
 return process.env.EDUVERSO_REDACAO_FREE_ENABLED==="true"&&!!session.user.email_confirmed_at;
}
export async function hasWritingAccess(session:Session){
 return isWritingPilot(session)||hasFreeWritingAccess(session)||await hasPaidAccess(session);
}
export async function writingCorrectionTier(session:Session):Promise<"pilot"|"paid"|"free"|null>{
 if(isWritingPilot(session))return "pilot";
 if(process.env.EDUVERSO_REDACAO_AI_MODE!=="public"||process.env.EDUVERSO_REDACAO_AI_ENABLED!=="true")return null;
 if(await hasPaidAccess(session))return "paid";
 if(hasFreeWritingAccess(session))return "free";
 return null;
}
export async function canCorrectWriting(session:Session){return (await writingCorrectionTier(session))!==null}

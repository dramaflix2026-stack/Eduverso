import "server-only";
import {hasPaidAccess,type Session} from "./eduverso-auth";
export function isWritingPilot(session:Session){
 const ids=(process.env.EDUVERSO_REDACAO_PILOT_USER_IDS||"").split(",").map(x=>x.trim()).filter(Boolean);
 return process.env.EDUVERSO_REDACAO_PILOT_ENABLED==="true"&&process.env.EDUVERSO_REDACAO_AI_MODE!=="public"&&!!session.user.email_confirmed_at&&ids.includes(session.user.id);
}
export async function hasWritingAccess(session:Session){return isWritingPilot(session)||await hasPaidAccess(session)}
export async function canCorrectWriting(session:Session){
 if(process.env.EDUVERSO_REDACAO_AI_MODE==="public")return process.env.EDUVERSO_REDACAO_AI_ENABLED==="true"&&await hasPaidAccess(session);
 return isWritingPilot(session);
}

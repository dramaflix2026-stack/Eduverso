import { readFile, readdir, stat } from "node:fs/promises";
import { createHash } from "node:crypto";
import { resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { classifyCandidate } from "./replacement-preflight-core.mjs";

const root=resolve(fileURLToPath(new URL("..",import.meta.url)));
const input=resolve(root,"atlas-upload");
const queue=JSON.parse(await readFile(resolve(input,"replacement-queue.json"),"utf8"));
const manifest=JSON.parse(await readFile(resolve(input,"manifest.json"),"utf8"));
const pendingIds=new Set(queue.items.map(x=>x.id));
const specs=new Map(manifest.map(x=>[x.id,x]));
if (manifest.length!==276 || specs.size!==276 || pendingIds.size!==queue.items.length) throw Error("Inventário inconsistente");
for (const item of queue.items) {
  if (specs.get(item.id)?.destination!==item.destination) throw Error("Destino divergente para "+item.id);
  if (!item.destination.startsWith("public/atlas-premium/") || item.destination.includes("..")) throw Error("Destino inválido");
}
const hash=b=>createHash("sha256").update(b).digest("hex");
async function readImage(path) {
  const s=await stat(path);
  if (!s.isFile() || s.size>25*1024*1024 || s.size<12) throw Error("Arquivo inválido ou acima de 25 MiB");
  return readFile(path);
}
function dimensions(b) {
  if (b.toString("ascii",0,4)!=="RIFF" || b.toString("ascii",8,12)!=="WEBP" || b.readUInt32LE(4)+8!==b.length) return {};
  let pos=12, size=null;
  while (pos+8<=b.length) {
    const tag=b.toString("ascii",pos,pos+4),len=b.readUInt32LE(pos+4),p=pos+8,end=p+len;
    if (end>b.length || end+(len&1)>b.length) return {};
    if (tag==="VP8X" && len>=10) size={width:b.readUIntLE(p+4,3)+1,height:b.readUIntLE(p+7,3)+1};
    if (tag==="VP8 " && len>=10 && b[p+3]===157 && b[p+4]===1 && b[p+5]===42) {
      const w=b.readUInt16LE(p+6)&0x3fff,h=b.readUInt16LE(p+8)&0x3fff;
      if (size && (size.width!==w||size.height!==h)) return {};
      return {format:"WEBP",width:w,height:h};
    }
    if (tag==="VP8L" && len>=5 && b[p]===47) {
      const bits=b.readUInt32LE(p+1),w=(bits&0x3fff)+1,h=((bits>>>14)&0x3fff)+1;
      if (size && (size.width!==w||size.height!==h)) return {};
      return {format:"WEBP",width:w,height:h};
    }
    pos=end+(len&1);
  }
  return {};
}
const entries=await readdir(input,{withFileTypes:true});
const originals=entries.filter(x=>x.isFile()&&/^atlas_\d{3}_attempt_\d+\.webp$/.test(x.name));
const previousDigests=new Set();
for (const f of originals) previousDigests.add(hash(await readImage(resolve(input,f.name))));
for (const s of manifest) {
  if (!s.destination.startsWith("public/atlas-premium/") || s.destination.includes("..")) throw Error("Manifesto inválido");
  try { previousDigests.add(hash(await readImage(resolve(root,s.destination)))); }
  catch(e) { if(e.code!=="ENOENT") throw e; }
}
const candidates=[];
for (const f of entries.filter(x=>/^\d{3}\.webp$/.test(x.name))) {
  const id=Number(f.name.slice(0,3));
  try {
    if (!f.isFile()) throw Error("Não é um arquivo regular");
    const b=await readImage(resolve(input,f.name));
    candidates.push({id,file:f.name,digest:hash(b),...dimensions(b)});
  } catch(e) { candidates.push({id,file:f.name,error:e.message}); }
}
const results=candidates.map(c=>({...c,status:c.error?"invalid_file":classifyCandidate({...c,previousDigests,pendingIds,matchingIds:candidates.filter(x=>x.digest===c.digest).map(x=>x.id)}),destination:specs.get(c.id)?.destination??null}));
const expected=queue.items.filter(x=>!candidates.some(c=>c.id===x.id)).map(x=>x.upload_name);
const summary={expected:pendingIds.size,received:candidates.length,awaiting_anatomical_review:results.filter(x=>x.status==="awaiting_anatomical_review").length,invalid:results.filter(x=>x.status!=="awaiting_anatomical_review").length,not_received:expected.length};
console.log(JSON.stringify({summary,results,not_received:expected,notice:"Verificação de cabeçalhos e identidade binária, não decodificação integral ou aprovação anatômica. Nenhuma imagem publicada ou marcador alterado."},null,2));
if(summary.invalid) process.exitCode=1;

import {headers} from "next/headers";
import PlatformShell from "../plataforma/platform-shell";
export const dynamic="force-dynamic";
export default async function Layout({children}:{children:React.ReactNode}){
 const mode=(await headers()).get("x-eduverso-study-mode");
 return <PlatformShell section="Redação ENEM" initialEnemOnly={mode==="enem"}>{children}</PlatformShell>;
}

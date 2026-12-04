import {headers} from "next/headers";
import PlatformShell from "./platform-shell";
export const dynamic="force-dynamic";
export default async function Home(){
 const mode=(await headers()).get("x-eduverso-study-mode");
 return <PlatformShell initialEnemOnly={mode==="enem"}/>;
}

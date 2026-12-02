import PlatformShell from "../plataforma/platform-shell";
export default function Layout({children}:{children:React.ReactNode}){return <PlatformShell section="Redação ENEM" enemFreeEnabled={process.env.EDUVERSO_REDACAO_FREE_ENABLED==="true"}>{children}</PlatformShell>;}

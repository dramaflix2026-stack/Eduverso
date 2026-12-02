
import type {MetadataRoute} from "next";
import {site,articles,tools} from "./seo/catalog";
export default function sitemap():MetadataRoute.Sitemap{return ["/","/blog","/ferramentas",...(process.env.EDUVERSO_REDACAO_FREE_ENABLED==="true"?["/enem"]:[]),...articles.map(x=>"/blog/"+x.slug),...tools.map(x=>"/ferramentas/"+x.slug)].map(path=>({url:site+(path==="/"?"":path)}))}

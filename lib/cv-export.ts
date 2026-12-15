import type {CvData} from "./types";
import {cvBlocks} from "./cv-layout";
export function exportText(data:CvData):string {
 return cvBlocks(data).map(b=>[b.heading,...b.lines].filter(Boolean).join("\n")).join("\n\n");
}
export function escapeHtml(s:string){return s.replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]!));}
export function printDocument(data:CvData){
 return '<!doctype html><html lang="fr"><meta charset="utf-8"><title>CV</title><style>@page{size:A4;margin:15mm}body{font:11pt Arial;color:#182334;overflow-wrap:anywhere}h2{font-size:14pt;break-after:avoid}p{white-space:pre-wrap;orphans:2;widows:2}</style><body>'+cvBlocks(data).map(b=>'<section>'+(b.heading?'<h2>'+escapeHtml(b.heading)+'</h2>':'')+b.lines.map(l=>'<p>'+escapeHtml(l)+'</p>').join('')+'</section>').join('')+'</body></html>';
}
export type StudioVersion={id:string;createdAt:string;data:CvData;modelId:string;linear:boolean;ink:string;accent:string};
export function snapshotVersion(v:StudioVersion):StudioVersion{return JSON.parse(JSON.stringify(v));}

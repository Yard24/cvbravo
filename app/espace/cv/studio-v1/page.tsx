"use client";
import {useState,useEffect,useRef} from "react";
import type {CvData} from "@/lib/types";
import {catalogue} from "@/lib/cv-catalogue";
import {moveItem,A4,measureOverflow} from "@/lib/cv-editor";
import {exportText,printDocument,snapshotVersion,type StudioVersion} from "@/lib/cv-export";
import {createDocx} from "@/lib/cv-docx";
import CvCataloguePreview from "@/components/CvCataloguePreview";
export default function Studio(){
 const [data,setData]=useState<CvData>({});
 const [modelId,setModelId]=useState(catalogue[0].id);
 const [linear,setLinear]=useState(true);
 const [ink,setInk]=useState("");
 const [accent,setAccent]=useState("");
 const [overflow,setOverflow]=useState(measureOverflow(0,0));
 const [versions,setVersions]=useState<StudioVersion[]>([]);
 const [notice,setNotice]=useState("");
 const save=()=>setVersions(v=>[snapshotVersion({id:crypto.randomUUID(),createdAt:new Date().toISOString(),data,modelId,linear,ink,accent}),...v]);
 const downloadText=()=>{const url=URL.createObjectURL(new Blob([exportText(data)],{type:"text/plain;charset=utf-8"}));const a=document.createElement("a");a.href=url;a.download="cv.txt";a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);};
 const word=()=>{const bytes=createDocx(data);const url=URL.createObjectURL(new Blob([bytes.buffer as ArrayBuffer],{type:"application/vnd.openxmlformats-officedocument.wordprocessingml.document"}));const a=document.createElement("a");a.href=url;a.download="cv.docx";a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);};
 const print=()=>{const w=window.open("","_blank");if(!w){setNotice("Autorisez la fenêtre d’impression.");return;}w.opener=null;w.document.open();w.document.write(printDocument(data));w.document.close();w.focus();w.print();};
 const ref=useRef<HTMLDivElement>(null);
 const model=catalogue.find(m=>m.id===modelId)??catalogue[0];
 useEffect(()=>{const el=ref.current;if(!el)return;const update=()=>setOverflow(measureOverflow(el.scrollWidth,el.scrollHeight));const observer=new ResizeObserver(update);observer.observe(el);update();return()=>observer.disconnect();},[data,modelId,linear,ink,accent]);
 return <section className="space-y-4"><h1 className="text-2xl font-bold">Bravo Studio V1</h1><p>Éditeur expérimental : modifications en mémoire uniquement, non enregistrées. Aucun contenu ajouté automatiquement.</p>
 <div className="flex flex-wrap gap-2"><button className="btn btn-secondary" onClick={save}>Créer une version temporaire</button><button className="btn btn-secondary" onClick={print}>Imprimer / PDF ATS</button><button className="btn btn-secondary" onClick={word}>Word modifiable</button><button className="btn btn-secondary" onClick={downloadText}>Télécharger le texte</button></div><p role="status">{notice}</p><label className="label">Versions de cette session<select className="input" value="" onChange={e=>{const v=versions.find(x=>x.id===e.target.value);if(v){setData(snapshotVersion(v).data);setModelId(v.modelId);setLinear(v.linear);setInk(v.ink);setAccent(v.accent);}}}><option value="">Restaurer une version</option>{versions.map(v=><option key={v.id} value={v.id}>{v.createdAt}</option>)}</select></label><div className="grid gap-4 lg:grid-cols-2"><div className="space-y-4">
 {(["nom","titre","email","telephone","ville","profil"] as const).map(k=><label key={k} className="label block">{k}<textarea className="input" rows={k==="profil"?4:1} value={data[k]??""} onChange={e=>setData(d=>({...d,[k]:e.target.value}))}/></label>)}
 {(["experiences","formations"] as const).map(kind=><fieldset key={kind} className="space-y-2"><legend>{kind==="experiences"?"Expériences":"Formations"}</legend>{(data[kind]??[]).map((item,i)=><div key={i} className="card p-3 space-y-2">{(kind==="experiences"?["poste","entreprise","lieu","debut","fin","description"]:["diplome","etablissement","annee"]).map(k=><label key={k} className="label block">{k}<textarea className="input" value={(item as Record<string,string|undefined>)[k]??""} onChange={e=>{const value=e.target.value;setData(d=>({...d,[kind]:(d[kind]??[]).map((v,j)=>j===i?{...v,[k]:value}:v)}))}}/></label>)}<button type="button" disabled={i===0} onClick={()=>setData(d=>({...d,[kind]:(kind==='experiences'?moveItem(d.experiences??[],i,i-1):moveItem(d.formations??[],i,i-1))}))}>Monter</button> <button type="button" disabled={i===(data[kind]?.length??0)-1} onClick={()=>setData(d=>({...d,[kind]:(kind==='experiences'?moveItem(d.experiences??[],i,i+1):moveItem(d.formations??[],i,i+1))}))}>Descendre</button> <button type="button" onClick={()=>setData(d=>({...d,[kind]:(d[kind]??[]).filter((_,j)=>j!==i)}))}>Retirer</button></div>)}<button type="button" className="btn btn-secondary" onClick={()=>setData(d=>({...d,[kind]:[...(d[kind]??[]),{}]}))}>Ajouter</button></fieldset>)}
 {(["competences","langues","centres"] as const).map(k=><label key={k} className="label block">{k} — une entrée par ligne<textarea className="input" rows={4} value={(data[k]??[]).join("\n")} onChange={e=>setData(d=>({...d,[k]:e.target.value.split("\n")}))}/></label>)}
 <label className="label block">Modèle<select className="input" value={modelId} onChange={e=>{setModelId(e.target.value);setInk("");setAccent("")}}>{catalogue.map(m=><option key={m.id} value={m.id}>{m.name}</option>)}</select></label>
 <label>Couleur principale <input type="color" value={ink||model.ink} onChange={e=>setInk(e.target.value)}/></label> <label>Accent <input type="color" value={accent||model.accent} onChange={e=>setAccent(e.target.value)}/></label>
 <label className="block"><input type="checkbox" checked={linear} onChange={e=>setLinear(e.target.checked)}/> Mode linéaire ATS</label></div>
 <div className="min-w-0"><h2 className="font-bold">Aperçu A4 — 210 × 297 mm</h2><p role="status">{overflow.horizontal?"Débordement horizontal détecté. ":""}{overflow.vertical?"Contenu supérieur à une page A4 : pagination à vérifier.":"Hauteur compatible avec une page A4 (estimation)."}</p><div className="overflow-x-auto"><div ref={ref} style={{width:A4.width,minHeight:A4.height}}><CvCataloguePreview data={data} model={{...model,ink:(ink||model.ink) as typeof model.ink,accent:(accent||model.accent) as typeof model.accent}} linear={linear}/></div></div></div></div></section>;
}

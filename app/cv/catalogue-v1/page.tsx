"use client";
import {useState} from "react";
import {catalogue,families} from "@/lib/cv-catalogue";
import CvCataloguePreview from "@/components/CvCataloguePreview";
export default function Page(){
 const [family,setFamily]=useState<string>(families[0].id);
 const [index,setIndex]=useState(0);
 const [linear,setLinear]=useState(false);
 const models=catalogue.filter(m=>m.family===family);
 return <main className="mx-auto max-w-4xl p-4"><h1 className="text-2xl font-bold">Collection V1 — 180 variantes expérimentales</h1><p>Exemples fictifs, non certifiés ATS.</p><label>Famille <select value={family} onChange={e=>{setFamily(e.target.value);setIndex(0)}}>{families.map(f=><option key={f.id} value={f.id}>{f.name}</option>)}</select></label><label> Variante <select value={index} onChange={e=>setIndex(Number(e.target.value))}>{models.map((m,i)=><option key={m.id} value={i}>{m.name}</option>)}</select></label><label><input type="checkbox" checked={linear} onChange={e=>setLinear(e.target.checked)}/> Lecture linéaire ATS</label><div className="overflow-x-auto mt-4"><div style={{width:794}}><CvCataloguePreview model={models[index]} linear={linear} data={{nom:"Alex Exemple",titre:"Responsable de projets",ville:"Cotonou",profil:"Coordination de projets et suivi opérationnel.",experiences:[{poste:"Coordinateur",entreprise:"Entreprise fictive",debut:"2022",fin:"2025",description:"Organisation des activités et suivi des résultats."}],formations:[{diplome:"Master",etablissement:"Université fictive",annee:"2021"}],competences:["Gestion de projets","Planification","Communication"],langues:["Français : courant","Anglais : B2"],centres:["Lecture"]}}/></div></div></main>;
}

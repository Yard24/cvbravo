import type { Cv, CvData } from "./types";
export type Block = { id: string; heading: string; lines: string[] };
export type Layout = { version: 1; accent: string; font: string; columns: 1 | 2; photo: boolean; icons: boolean };
export const layouts: Record<Cv["template"],Layout> = {
 moderne:{version:1,accent:"#1E2A5A",font:"Arial, sans-serif",columns:2,photo:true,icons:true},
 classique:{version:1,accent:"#6E1E3A",font:"Georgia, serif",columns:1,photo:false,icons:false},
 compact:{version:1,accent:"#0B6E4F",font:"Arial, sans-serif",columns:2,photo:true,icons:true}
};
export function cvBlocks(d: CvData): Block[] {
 const blocks: Block[] = [];
 const add=(id:string,heading:string,values:(string|undefined)[])=>{
 const lines=values.filter((v):v is string=>typeof v==="string" && !!v.trim());
 if(lines.length) blocks.push({id,heading,lines});
 };
 add("identity","",[d.nom,d.titre,d.email,d.telephone,d.ville]);
 add("profile","Profil",[d.profil]);
 d.experiences?.forEach((e,i)=>add("experience-"+i,"Expérience",[e.poste,e.entreprise,e.lieu,e.debut,e.fin,e.description]));
 d.formations?.forEach((f,i)=>add("education-"+i,"Formation",[f.diplome,f.etablissement,f.annee]));
 add("skills","Compétences",d.competences??[]);
 add("languages","Langues",d.langues??[]);
 add("interests","Centres d’intérêt",d.centres??[]);
 return blocks;
}
export function safePhoto(value?:string): string | undefined {
 return value && /^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+/=]+$/.test(value) && value.length<=300000 ? value : undefined;
}

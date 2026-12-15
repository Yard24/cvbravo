import type {CvData} from "./types";
import {cvBlocks} from "./cv-layout";
const enc=new TextEncoder();
const xml=(s:string)=>s.replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/g,"").replace(/[&<>]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;"}[c]!));
function crc(b:Uint8Array){let c=0xffffffff;for(const x of b){c^=x;for(let i=0;i<8;i++)c=(c>>>1)^((c&1)?0xedb88320:0);}return (c^0xffffffff)>>>0;}
function zip(files:Record<string,string>){const chunks:Uint8Array[]=[];const central:Uint8Array[]=[];let offset=0,cs=0;
 for(const [name,value] of Object.entries(files)){const n=enc.encode(name),b=enc.encode(value),sum=crc(b);const h=new Uint8Array(30+n.length),v=new DataView(h.buffer);v.setUint32(0,0x04034b50,true);v.setUint16(4,20,true);v.setUint32(14,sum,true);v.setUint32(18,b.length,true);v.setUint32(22,b.length,true);v.setUint16(26,n.length,true);h.set(n,30);chunks.push(h,b);
 const d=new Uint8Array(46+n.length),w=new DataView(d.buffer);w.setUint32(0,0x02014b50,true);w.setUint16(4,20,true);w.setUint16(6,20,true);w.setUint32(16,sum,true);w.setUint32(20,b.length,true);w.setUint32(24,b.length,true);w.setUint16(28,n.length,true);w.setUint32(42,offset,true);d.set(n,46);central.push(d);cs+=d.length;offset+=h.length+b.length;}
 const end=new Uint8Array(22),e=new DataView(end.buffer);e.setUint32(0,0x06054b50,true);e.setUint16(8,central.length,true);e.setUint16(10,central.length,true);e.setUint32(12,cs,true);e.setUint32(16,offset,true);const out=new Uint8Array(offset+cs+22);let pos=0;for(const c of [...chunks,...central,end]){out.set(c,pos);pos+=c.length;}return out;
}
const ACCENTS: Record<string, string> = { moderne: "1E2A5A", classique: "6E1E3A", compact: "0B6E4F" };

type Run = { t: string; b?: boolean; i?: boolean; sz?: number; color?: string };
function run(r: Run) {
  const props = (r.b ? "<w:b/>" : "") + (r.i ? "<w:i/>" : "") + (r.color ? `<w:color w:val="${r.color}"/>` : "") + (r.sz ? `<w:sz w:val="${r.sz}"/><w:szCs w:val="${r.sz}"/>` : "");
  return "<w:r>" + (props ? `<w:rPr>${props}</w:rPr>` : "") + r.t.split(/\r?\n/).map((x) => `<w:t xml:space="preserve">${xml(x)}</w:t>`).join("<w:br/>") + "</w:r>";
}
function para(runs: Run[], o: { after?: number; before?: number; border?: string; indent?: boolean } = {}) {
  const pPr = `<w:pPr><w:spacing w:before="${o.before ?? 0}" w:after="${o.after ?? 60}"/>` + (o.indent ? '<w:ind w:left="284" w:hanging="200"/>' : "") + (o.border ? `<w:pBdr><w:bottom w:val="single" w:sz="8" w:space="2" w:color="${o.border}"/></w:pBdr>` : "") + "</w:pPr>";
  return "<w:p>" + pPr + runs.filter((r) => r.t).map(run).join("") + "</w:p>";
}
const plein = (s?: string) => !!s && !!s.trim();

/** CV au format Word (.docx), lisible par les logiciels de recrutement, aux couleurs du modèle choisi. */
export function createDocx(data: CvData, modele = "moderne") {
  const c = ACCENTS[modele] ?? ACCENTS.moderne;
  const gris = "4B5563";
  const out: string[] = [];
  const titre = (t: string) => out.push(para([{ t, b: true, sz: 24, color: c }], { before: 240, after: 100, border: c }));
  if (plein(data.nom)) out.push(para([{ t: data.nom!, b: true, sz: 40, color: c }], { after: 40 }));
  if (plein(data.titre)) out.push(para([{ t: data.titre!, sz: 26, color: gris }], { after: 80 }));
  const contacts = [data.telephone, data.email, data.ville].filter(plein).join("   |   ");
  if (contacts) out.push(para([{ t: contacts, sz: 19, color: gris }], { after: 120 }));
  if (plein(data.profil)) { titre("Profil"); out.push(para([{ t: data.profil!, sz: 21 }])); }
  const xps = (data.experiences ?? []).filter((e) => plein(e.poste) || plein(e.entreprise) || plein(e.description));
  if (xps.length) {
    titre("Expérience professionnelle");
    for (const e of xps) {
      const lieu = [e.entreprise, e.lieu].filter(plein).join(", ");
      out.push(para([{ t: e.poste ?? "", b: true, sz: 22 }, { t: lieu ? (plein(e.poste) ? ", " : "") + lieu : "", sz: 22 }], { before: 120, after: 20 }));
      const dates = [e.debut, e.fin].filter(plein).join(" – ");
      if (dates) out.push(para([{ t: dates, i: true, sz: 19, color: gris }], { after: 40 }));
      for (const l of (e.description ?? "").split("\n").map((x) => x.replace(/^[\s•·*–-]+/, "").trim()).filter(Boolean)) out.push(para([{ t: "•  " + l, sz: 21 }], { after: 20, indent: true }));
    }
  }
  const fos = (data.formations ?? []).filter((f) => plein(f.diplome) || plein(f.etablissement));
  if (fos.length) {
    titre("Formation");
    for (const f of fos) out.push(para([{ t: f.diplome ?? "", b: true, sz: 22 }, { t: [f.etablissement, f.annee].filter(plein).map((x, i) => (i === 0 && plein(f.diplome) ? ", " : i ? ", " : "") + x).join(""), sz: 22 }], { before: 80, after: 40 }));
  }
  const listes: [string, string[] | undefined][] = [["Compétences", data.competences], ["Langues", data.langues], ["Centres d’intérêt", data.centres]];
  for (const [t, xs] of listes) {
    const v = (xs ?? []).map((x) => x.trim()).filter(Boolean);
    if (v.length) { titre(t); out.push(para([{ t: v.join("  ·  "), sz: 21 }])); }
  }
  return zip({
    "[Content_Types].xml": '<?xml version="1.0" encoding="UTF-8"?><Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/></Types>',
    "_rels/.rels": '<?xml version="1.0" encoding="UTF-8"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/></Relationships>',
    "word/document.xml": '<?xml version="1.0" encoding="UTF-8"?><w:document xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main"><w:body>' + out.join("") + '<w:sectPr><w:pgSz w:w="11906" w:h="16838"/><w:pgMar w:top="1000" w:bottom="1000" w:left="1100" w:right="1100"/></w:sectPr></w:body></w:document>',
  });
}

/** Déclenche le téléchargement du CV en Word dans le navigateur. */
export function telechargerDocx(data: CvData, modele: string, nomFichier?: string) {
  const blob = new Blob([createDocx(data, modele)], { type: "application/vnd.openxmlformats-officedocument.wordprocessingml.document" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = (nomFichier || `CV ${data.nom ?? ""}`).trim().replace(/[\\/:*?"<>|]+/g, "") + ".docx";
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

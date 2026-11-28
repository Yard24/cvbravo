"use client";

import { useState } from "react";
import CvPreview from "@/components/CvPreview";
import { MODELES } from "@/lib/modeles";
import { CV_EXEMPLE } from "@/lib/exemple";
import type { Cv, CvData } from "@/lib/types";

function Champ({ label, value, onChange, type = "text", area = false }: { label: string; value?: string; onChange: (v: string) => void; type?: string; area?: boolean }) {
  return (
    <label className="block">
      <span className="label">{label}</span>
      {area ? (
        <textarea value={value ?? ""} onChange={(e) => onChange(e.target.value)} rows={4} className="input" />
      ) : (
        <input type={type} value={value ?? ""} onChange={(e) => onChange(e.target.value)} className="input" />
      )}
    </label>
  );
}

/** Nettoie les listes (une ligne = un élément) avant affichage ou enregistrement. */
export function cvPropre(d: CvData): CvData {
  const net = (xs?: string[]) => (xs ?? []).map((x) => x.trim()).filter(Boolean);
  return { ...d, competences: net(d.competences), langues: net(d.langues), centres: net(d.centres) };
}

export function ChoixModele({ value, onChange, titre = "Choisissez un modèle", nu = false }: { value: Cv["template"]; onChange: (t: Cv["template"]) => void; titre?: string; nu?: boolean }) {
  return (
    <fieldset className={nu ? "" : "card"}>
      <legend className={`float-left mb-3 w-full ${nu ? "text-lg font-bold" : "label"}`}>{titre}</legend>
      <div className="clear-both grid grid-cols-3 gap-3">
        {MODELES.map((m) => (
          <button key={m.code} type="button" onClick={() => onChange(m.code)} aria-pressed={value === m.code}
            className={`group rounded-xl border-2 p-1.5 text-left transition ${value === m.code ? "border-brand" : "border-line hover:border-muted"}`}>
            <span aria-hidden="true" className="block h-[120px] overflow-hidden rounded-lg bg-tile">
              <span className="pointer-events-none block w-[794px] origin-top-left scale-[0.15] select-none">
                <CvPreview template={m.code} data={CV_EXEMPLE} />
              </span>
            </span>
            <span className="mt-1.5 flex items-center justify-between px-1 text-sm font-semibold">
              {m.label}
              {value === m.code && <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" className="text-brand"><path d="M20 6 9 17l-5-5" /></svg>}
            </span>
          </button>
        ))}
      </div>
    </fieldset>
  );
}

/** Réduit la photo à 360 × 440 px dans le navigateur avant de l'enregistrer. */
async function reduirePhoto(fichier: File): Promise<string> {
  const url = URL.createObjectURL(fichier);
  try {
    const img = await new Promise<HTMLImageElement>((ok, ko) => {
      const i = new Image();
      i.onload = () => ok(i);
      i.onerror = ko;
      i.src = url;
    });
    const L = 360, H = 440;
    const ratio = Math.max(L / img.width, H / img.height);
    const w = img.width * ratio, h = img.height * ratio;
    const canvas = document.createElement("canvas");
    canvas.width = L;
    canvas.height = H;
    canvas.getContext("2d")!.drawImage(img, (L - w) / 2, (H - h) / 3, w, h);
    return canvas.toDataURL("image/jpeg", 0.82);
  } finally {
    URL.revokeObjectURL(url);
  }
}

function ChampPhoto({ photo, onChange }: { photo?: string; onChange: (p?: string) => void }) {
  const [erreur, setErreur] = useState("");
  return (
    <div className="flex items-center gap-4">
      <span className="grid h-20 w-16 shrink-0 place-items-center overflow-hidden rounded-xl bg-tile text-xs text-muted">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        {photo ? <img src={photo} alt="Votre photo" className="h-full w-full object-cover" /> : "Photo"}
      </span>
      <div className="min-w-0">
        <label className="btn-secondary !min-h-10 !px-4 !py-2 !text-sm cursor-pointer">
          {photo ? "Changer la photo" : "Ajouter une photo"}
          <input type="file" accept="image/*" className="sr-only" onChange={async (e) => {
            const f = e.target.files?.[0];
            e.target.value = "";
            if (!f) return;
            setErreur("");
            try { onChange(await reduirePhoto(f)); } catch { setErreur("Cette image n'a pas pu être lue. Essayez une photo JPG ou PNG."); }
          }} />
        </label>
        {photo && <button type="button" onClick={() => onChange(undefined)} className="ml-3 text-sm font-semibold text-danger-ink">Retirer</button>}
        <p className="mt-1.5 text-xs text-muted">{erreur || "Facultatif. Sans photo, vos initiales s'affichent."}</p>
      </div>
    </div>
  );
}

export default function CvForm({ data, onChange }: { data: CvData; onChange: (d: CvData) => void }) {
  const d = data ?? {};
  const maj = (patch: Partial<CvData>) => onChange({ ...d, ...patch });
  const majListe = (cle: "experiences" | "formations", i: number, patch: object) => {
    const liste = [...((d[cle] as object[]) ?? [])];
    liste[i] = { ...liste[i], ...patch };
    maj({ [cle]: liste } as Partial<CvData>);
  };
  const retirer = (cle: "experiences" | "formations", i: number) => maj({ [cle]: (d[cle] ?? []).filter((_, j) => j !== i) } as Partial<CvData>);

  return (
    <div className="space-y-5">
      <section className="card space-y-3">
        <h2 className="text-lg font-bold">Identité</h2>
        <ChampPhoto photo={d.photo} onChange={(p) => maj({ photo: p })} />
        <Champ label="Nom et prénoms" value={d.nom} onChange={(v) => maj({ nom: v })} />
        <Champ label="Titre du CV (poste visé)" value={d.titre} onChange={(v) => maj({ titre: v })} />
        <div className="grid gap-3 sm:grid-cols-2">
          <Champ label="Téléphone" type="tel" value={d.telephone} onChange={(v) => maj({ telephone: v })} />
          <Champ label="E-mail" type="email" value={d.email} onChange={(v) => maj({ email: v })} />
        </div>
        <Champ label="Ville" value={d.ville} onChange={(v) => maj({ ville: v })} />
        <Champ label="Profil (3 à 4 lignes)" area value={d.profil} onChange={(v) => maj({ profil: v })} />
      </section>

      <section className="card space-y-4">
        <h2 className="text-lg font-bold">Expérience professionnelle</h2>
        {(d.experiences ?? []).map((e, i) => (
          <div key={i} className="space-y-3 rounded-2xl bg-tile p-3">
            <Champ label="Poste" value={e.poste} onChange={(v) => majListe("experiences", i, { poste: v })} />
            <div className="grid gap-3 sm:grid-cols-2">
              <Champ label="Entreprise" value={e.entreprise} onChange={(v) => majListe("experiences", i, { entreprise: v })} />
              <Champ label="Lieu" value={e.lieu} onChange={(v) => majListe("experiences", i, { lieu: v })} />
              <Champ label="Début" value={e.debut} onChange={(v) => majListe("experiences", i, { debut: v })} />
              <Champ label="Fin" value={e.fin} onChange={(v) => majListe("experiences", i, { fin: v })} />
            </div>
            <Champ label="Missions et résultats" area value={e.description} onChange={(v) => majListe("experiences", i, { description: v })} />
            <button type="button" onClick={() => retirer("experiences", i)} className="text-sm font-semibold text-danger-ink">Retirer cette expérience</button>
          </div>
        ))}
        <button type="button" onClick={() => maj({ experiences: [...(d.experiences ?? []), {}] })} className="btn-ghost">+ Ajouter une expérience</button>
      </section>

      <section className="card space-y-4">
        <h2 className="text-lg font-bold">Formation</h2>
        {(d.formations ?? []).map((f, i) => (
          <div key={i} className="space-y-3 rounded-2xl bg-tile p-3">
            <Champ label="Diplôme" value={f.diplome} onChange={(v) => majListe("formations", i, { diplome: v })} />
            <div className="grid gap-3 sm:grid-cols-2">
              <Champ label="Établissement" value={f.etablissement} onChange={(v) => majListe("formations", i, { etablissement: v })} />
              <Champ label="Année" value={f.annee} onChange={(v) => majListe("formations", i, { annee: v })} />
            </div>
            <button type="button" onClick={() => retirer("formations", i)} className="text-sm font-semibold text-danger-ink">Retirer cette formation</button>
          </div>
        ))}
        <button type="button" onClick={() => maj({ formations: [...(d.formations ?? []), {}] })} className="btn-ghost">+ Ajouter une formation</button>
      </section>

      <section className="card space-y-3">
        <h2 className="text-lg font-bold">Compétences, langues, centres d&apos;intérêt</h2>
        <p className="text-sm text-muted">Un élément par ligne. Pour les langues, ajoutez le niveau entre parenthèses, par exemple « Anglais (intermédiaire) » : il s’affiche sous forme de jauge.</p>
        <Champ label="Compétences" area value={(d.competences ?? []).join("\n")} onChange={(v) => maj({ competences: v.split("\n") })} />
        <Champ label="Langues" area value={(d.langues ?? []).join("\n")} onChange={(v) => maj({ langues: v.split("\n") })} />
        <Champ label="Centres d'intérêt" area value={(d.centres ?? []).join("\n")} onChange={(v) => maj({ centres: v.split("\n") })} />
      </section>
    </div>
  );
}

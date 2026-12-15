"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import CvBlockPreview from "./CvBlockPreview";
import type { Cv, CvData } from "@/lib/types";

export { MODELES } from "@/lib/modeles";

const LARGEUR = 794;
const HAUTEUR = 1123;

/* ---------- Outils ---------- */

const plein = (s?: string) => Boolean(s && s.trim());
const liste = (xs?: string[]) => (xs ?? []).map((x) => x.trim()).filter(Boolean);
const remplies = <T extends object>(xs?: T[]) => (xs ?? []).filter((x) => Object.values(x).some((v) => typeof v === "string" && v.trim()));

/** Sépare prénoms et nom de famille : le mot écrit en capitales, sinon le dernier mot. */
function decouperNom(nom = ""): [string, string] {
  const mots = nom.trim().split(/\s+/).filter(Boolean);
  if (mots.length < 2) return ["", nom.trim()];
  const i = mots.findIndex((m) => m.length > 1 && m === m.toUpperCase() && /[A-ZÀ-Ý]/.test(m));
  if (i >= 0) return [mots.filter((_, j) => j !== i).join(" "), mots[i]];
  return [mots.slice(0, -1).join(" "), mots[mots.length - 1]];
}

function initiales(nom = "") {
  return nom.trim().split(/\s+/).filter(Boolean).slice(0, 2).map((m) => m[0]?.toUpperCase()).join("") || "CV";
}

/** Lit le niveau écrit par la personne (« Anglais (courant) », « Français : C2 ») ; rien n'est inventé. */
function langue(s: string): { nom: string; niveau: string; pct: number | null } {
  const m = s.match(/^(.*?)\s*(?:\((.*)\)|[:–-]\s*(.*))$/);
  const nom = (m ? m[1] : s).trim();
  const niveau = (m ? m[2] ?? m[3] ?? "" : "").trim();
  const t = (niveau || s).toLowerCase();
  const echelle: [RegExp, number][] = [
    [/matern|natif|native|bilingue/, 100],
    [/c2/, 95],
    [/courant|fluent|c1/, 85],
    [/avanc|b2/, 70],
    [/interm|b1/, 55],
    [/a2|[ée]l[ée]mentaire|scolaire/, 35],
    [/notion|d[ée]butant|a1/, 25],
  ];
  const trouve = echelle.find(([re]) => re.test(t));
  return { nom: nom || s, niveau, pct: trouve ? trouve[1] : null };
}

function lignes(texte = "") {
  return texte.split("\n").map((l) => l.replace(/^[\s•·*–-]+/, "").trim()).filter(Boolean);
}

function Description({ texte, couleur, puce }: { texte?: string; couleur: string; puce: string }) {
  const ls = lignes(texte);
  if (!ls.length) return null;
  if (ls.length === 1) return <p style={{ margin: 0, fontSize: 13, lineHeight: 1.6, color: couleur }}>{ls[0]}</p>;
  return (
    <ul style={{ margin: 0, padding: 0, listStyle: "none", display: "flex", flexDirection: "column", gap: 3 }}>
      {ls.map((l, i) => (
        <li key={i} style={{ display: "flex", gap: 8, fontSize: 13, lineHeight: 1.55, color: couleur }}>
          <span style={{ width: 5, height: 5, borderRadius: 3, background: puce, flex: "none", marginTop: 8 }} />
          <span>{l}</span>
        </li>
      ))}
    </ul>
  );
}

type NomIcone = "contact" | "eclair" | "globe" | "coeur" | "profil" | "valise" | "diplome" | "tel" | "mail" | "lieu";
function Icone({ nom, taille = 15, couleur, epaisseur = 2.1 }: { nom: NomIcone; taille?: number; couleur: string; epaisseur?: number }) {
  const traces: Record<NomIcone, React.ReactNode> = {
    contact: <><rect x="3" y="4" width="18" height="16" rx="2" /><circle cx="12" cy="11" r="3" /><path d="M7 18a5 5 0 0 1 10 0" /></>,
    eclair: <path d="M13 2 3 14h9l-1 8 10-12h-9l1-8z" />,
    globe: <><circle cx="12" cy="12" r="10" /><path d="M2 12h20" /><path d="M12 2a15 15 0 0 1 0 20 15 15 0 0 1 0-20z" /></>,
    coeur: <path d="M19 14c1.5-1.5 3-3.2 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.8 0-3 .5-4.5 2-1.5-1.5-2.7-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4 3 5.5l7 7z" />,
    profil: <><circle cx="12" cy="8" r="4" /><path d="M4 21a8 8 0 0 1 16 0" /></>,
    valise: <><rect x="2" y="7" width="20" height="14" rx="2" /><path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2" /></>,
    diplome: <><path d="M22 10 12 5 2 10l10 5 10-5z" /><path d="M6 12v5c3 2 9 2 12 0v-5" /></>,
    tel: <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z" />,
    mail: <><rect x="2" y="4" width="20" height="16" rx="2" /><path d="m22 6-10 7L2 6" /></>,
    lieu: <><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0z" /><circle cx="12" cy="10" r="3" /></>,
  };
  return (
    <svg aria-hidden="true" width={taille} height={taille} viewBox="0 0 24 24" fill="none" stroke={couleur} strokeWidth={epaisseur} strokeLinecap="round" strokeLinejoin="round" style={{ flex: "none" }}>
      {traces[nom]}
    </svg>
  );
}

function Photo({ d, fond, texte, style }: { d: CvData; fond: string; texte: string; style: React.CSSProperties }) {
  return (
    <div style={{ overflow: "hidden", background: fond, display: "grid", placeItems: "center", ...style }}>
      {d.photo ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={d.photo} alt={`Photo de ${d.nom ?? "la personne"}`} style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
      ) : (
        <span aria-hidden="true" style={{ fontSize: 56, fontWeight: 700, color: texte, letterSpacing: -1 }}>{initiales(d.nom)}</span>
      )}
    </div>
  );
}

function Anneau({ pct, piste, couleur, label }: { pct: number; piste: string; couleur: string; label: string }) {
  const c = 2 * Math.PI * 24;
  return (
    <svg role="img" aria-label={label} width="58" height="58" viewBox="0 0 58 58">
      <circle cx="29" cy="29" r="24" fill="none" stroke={piste} strokeWidth="6" />
      <circle cx="29" cy="29" r="24" fill="none" stroke={couleur} strokeWidth="6" strokeLinecap="round" strokeDasharray={`${(pct / 100) * c} ${c}`} transform="rotate(-90 29 29)" />
    </svg>
  );
}

function Contacts({ d, couleurIcone, couleurTexte, taille = 12.5, sens = "column" }: { d: CvData; couleurIcone: string; couleurTexte: string; taille?: number; sens?: "row" | "column" }) {
  const items: [NomIcone, string | undefined][] = [["tel", d.telephone], ["mail", d.email], ["lieu", d.ville]];
  const vis = items.filter(([, v]) => plein(v));
  if (!vis.length) return null;
  return (
    <div style={{ display: "flex", flexDirection: sens, flexWrap: "wrap", gap: sens === "row" ? "6px 18px" : 9, fontSize: taille, lineHeight: 1.4, color: couleurTexte }}>
      {vis.map(([icone, v]) => (
        <div key={icone} style={{ display: "flex", alignItems: "center", gap: 9, minWidth: 0 }}>
          <Icone nom={icone} taille={14} couleur={couleurIcone} />
          <span style={{ overflowWrap: "anywhere" }}>{v}</span>
        </div>
      ))}
    </div>
  );
}

/* ---------- Horizon ---------- */

function Horizon({ d }: { d: CvData }) {
  const nuit = "#1E2A5A";
  const menthe = "#5FD3B4";
  const [prenoms, nom] = decouperNom(d.nom);
  const xps = remplies(d.experiences);
  const fos = remplies(d.formations);
  const comp = liste(d.competences);
  const langs = liste(d.langues).map(langue);
  const anneaux = langs.length > 0 && langs.length <= 3 && langs.every((l) => l.pct !== null);
  const centres = liste(d.centres);

  const TitreCote = ({ icone, children }: { icone: NomIcone; children: React.ReactNode }) => (
    <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
      <span style={{ width: 28, height: 28, borderRadius: 8, background: menthe, display: "grid", placeItems: "center", flex: "none" }}><Icone nom={icone} couleur={nuit} epaisseur={2.2} /></span>
      <h3 style={{ margin: 0, fontSize: 16, fontWeight: 800, color: "#fff" }}>{children}</h3>
    </div>
  );
  const TitreMain = ({ icone, children }: { icone: NomIcone; children: React.ReactNode }) => (
    <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
      <span style={{ width: 32, height: 32, borderRadius: 10, background: nuit, display: "grid", placeItems: "center", flex: "none" }}><Icone nom={icone} taille={16} couleur={menthe} epaisseur={2.2} /></span>
      <h3 style={{ margin: 0, fontSize: 18, fontWeight: 800, color: nuit, whiteSpace: "nowrap" }}>{children}</h3>
      <span style={{ flex: 1, height: 2, borderRadius: 1, background: "#E6E9F3" }} />
    </div>
  );

  return (
    <div style={{ display: "grid", gridTemplateColumns: "272px minmax(0,1fr)", minHeight: HAUTEUR, fontFamily: "'Plus Jakarta Sans Variable', 'Plus Jakarta Sans', sans-serif", color: "#1B2240" }}>
      <aside style={{ position: "relative", overflow: "hidden", background: nuit, color: "#fff", padding: "46px 30px 40px 34px", display: "flex", flexDirection: "column", gap: 30 }}>
        <div aria-hidden="true" style={{ position: "absolute", left: -130, bottom: -150, width: 340, height: 340, borderRadius: "50%", background: "rgba(95,211,180,0.10)" }} />
        <div aria-hidden="true" style={{ position: "absolute", left: -70, bottom: 120, width: 230, height: 230, borderRadius: "50%", border: "2px solid rgba(255,255,255,0.07)" }} />
        <div aria-hidden="true" style={{ position: "absolute", right: -60, top: -60, width: 150, height: 150, borderRadius: "50%", background: "rgba(255,255,255,0.05)" }} />

        <div style={{ position: "relative", width: 198, height: 238, alignSelf: "center", flex: "none" }}>
          <div aria-hidden="true" style={{ position: "absolute", left: 14, top: 14, width: 184, height: 224, boxSizing: "border-box", border: `2px solid ${menthe}`, borderRadius: "92px 92px 20px 20px" }} />
          <Photo d={d} fond="#34417C" texte="#AEB7E0" style={{ position: "absolute", left: 0, top: 0, width: 184, height: 224, borderRadius: "92px 92px 20px 20px", boxShadow: "0 18px 30px rgba(8,12,32,0.35)" }} />
        </div>

        {(plein(d.telephone) || plein(d.email) || plein(d.ville)) && (
          <section style={{ position: "relative", display: "flex", flexDirection: "column", gap: 13 }}>
            <TitreCote icone="contact">Contact</TitreCote>
            <Contacts d={d} couleurIcone={menthe} couleurTexte="rgba(255,255,255,0.9)" />
          </section>
        )}
        {comp.length > 0 && (
          <section style={{ position: "relative", display: "flex", flexDirection: "column", gap: 13 }}>
            <TitreCote icone="eclair">Compétences</TitreCote>
            <ul style={{ margin: 0, padding: 0, listStyle: "none", display: "flex", flexDirection: "column", gap: 8, fontSize: 12.5, color: "rgba(255,255,255,0.92)" }}>
              {comp.map((c, i) => (
                <li key={i} style={{ display: "flex", alignItems: "center", gap: 10 }}>
                  <span style={{ width: 16, height: 4, borderRadius: 2, background: menthe, flex: "none" }} />{c}
                </li>
              ))}
            </ul>
          </section>
        )}
        {langs.length > 0 && (
          <section style={{ position: "relative", display: "flex", flexDirection: "column", gap: 14 }}>
            <TitreCote icone="globe">Langues</TitreCote>
            {anneaux ? (
              <div style={{ display: "flex", justifyContent: "space-between" }}>
                {langs.map((l, i) => (
                  <div key={i} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 6, width: 64 }}>
                    <Anneau pct={l.pct!} piste="rgba(255,255,255,0.16)" couleur={menthe} label={`${l.nom}, ${l.niveau || "niveau indiqué"}`} />
                    <span style={{ fontSize: 12, fontWeight: 700, color: "#fff", textAlign: "center", marginTop: -40, height: 22 }} aria-hidden="true">{l.nom.slice(0, 2).toUpperCase()}</span>
                    <span style={{ fontSize: 12, color: "#fff", textAlign: "center", marginTop: 8 }}>{l.nom}</span>
                    {l.niveau && <span style={{ fontSize: 10.5, color: "rgba(255,255,255,0.7)", textAlign: "center", marginTop: -5 }}>{l.niveau}</span>}
                  </div>
                ))}
              </div>
            ) : (
              <ul style={{ margin: 0, padding: 0, listStyle: "none", display: "flex", flexDirection: "column", gap: 7, fontSize: 12.5 }}>
                {langs.map((l, i) => (
                  <li key={i}><span style={{ fontWeight: 700 }}>{l.nom}</span>{l.niveau && <span style={{ color: "rgba(255,255,255,0.75)" }}>, {l.niveau}</span>}</li>
                ))}
              </ul>
            )}
          </section>
        )}
        {centres.length > 0 && (
          <section style={{ position: "relative", display: "flex", flexDirection: "column", gap: 13 }}>
            <TitreCote icone="coeur">Centres d&apos;intérêt</TitreCote>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 7, fontSize: 12, fontWeight: 600 }}>
              {centres.map((c, i) => <span key={i} style={{ border: "1px solid rgba(255,255,255,0.35)", background: "rgba(255,255,255,0.06)", borderRadius: 999, padding: "5px 12px" }}>{c}</span>)}
            </div>
          </section>
        )}
      </aside>

      <div style={{ position: "relative", overflow: "hidden", display: "flex", flexDirection: "column", minWidth: 0, background: "#fff" }}>
        <div aria-hidden="true" style={{ position: "absolute", right: -150, top: -190, width: 400, height: 400, borderRadius: "50%", background: "#EEF1FA" }} />
        <div aria-hidden="true" style={{ position: "absolute", right: 54, top: 168, width: 54, height: 54, borderRadius: "50%", border: `7px solid ${menthe}`, boxSizing: "border-box" }} />
        <header style={{ position: "relative", padding: "52px 48px 26px 46px", display: "flex", flexDirection: "column", gap: 4 }}>
          {prenoms && <p style={{ margin: 0, fontSize: 28, fontWeight: 400, color: nuit, letterSpacing: -0.3 }}>{prenoms}</p>}
          <h2 style={{ margin: 0, fontSize: nom.length > 12 ? 42 : 52, lineHeight: 1, fontWeight: 800, color: nuit, letterSpacing: -1.5, textTransform: "uppercase", overflowWrap: "anywhere" }}>{nom}</h2>
          {plein(d.titre) && (
            <div style={{ display: "flex", marginTop: 16 }}>
              <span style={{ display: "inline-flex", alignItems: "center", gap: 9, background: nuit, color: "#fff", borderRadius: 999, padding: "8px 16px 8px 12px", fontSize: 14, fontWeight: 600 }}>
                <span style={{ width: 9, height: 9, borderRadius: "50%", background: menthe }} />{d.titre}
              </span>
            </div>
          )}
        </header>

        <main style={{ position: "relative", flex: 1, padding: "6px 48px 40px 46px", display: "flex", flexDirection: "column", gap: 28 }}>
          {plein(d.profil) && (
            <section style={{ display: "flex", flexDirection: "column", gap: 14 }}>
              <TitreMain icone="profil">Profil</TitreMain>
              <p style={{ margin: 0, fontSize: 13.5, lineHeight: 1.7, color: "#3B4256", whiteSpace: "pre-line" }}>{d.profil}</p>
            </section>
          )}
          {xps.length > 0 && (
            <section style={{ display: "flex", flexDirection: "column", gap: 18 }}>
              <TitreMain icone="valise">Expérience professionnelle</TitreMain>
              <div style={{ display: "flex", flexDirection: "column" }}>
                {xps.map((e, i) => (
                  <div key={i} style={{ display: "grid", gridTemplateColumns: "32px minmax(0,1fr)", columnGap: 12, breakInside: "avoid" }}>
                    <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
                      <span style={{ width: 16, height: 16, boxSizing: "border-box", borderRadius: "50%", background: "#fff", border: `4px solid ${menthe}`, boxShadow: "0 0 0 3px #E6F7F1", marginTop: 2, flex: "none" }} />
                      {i < xps.length - 1 && <span style={{ flex: 1, width: 2, background: "#E1E5F0", marginTop: 5 }} />}
                    </div>
                    <div style={{ paddingBottom: i < xps.length - 1 ? 20 : 0 }}>
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 12 }}>
                        <h4 style={{ margin: 0, fontSize: 15.5, fontWeight: 800 }}>{e.poste}</h4>
                        {(plein(e.debut) || plein(e.fin)) && <span style={{ fontSize: 11.5, fontWeight: 700, color: nuit, background: "#EEF1FA", borderRadius: 6, padding: "4px 9px", whiteSpace: "nowrap" }}>{[e.debut, e.fin].filter(plein).join(" – ")}</span>}
                      </div>
                      {(plein(e.entreprise) || plein(e.lieu)) && <p style={{ margin: "3px 0 7px", fontSize: 13, fontWeight: 600, color: "#5A6380" }}>{[e.entreprise, e.lieu].filter(plein).join(", ")}</p>}
                      <Description texte={e.description} couleur="#3B4256" puce={menthe} />
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}
          {fos.length > 0 && (
            <section style={{ display: "flex", flexDirection: "column", gap: 16 }}>
              <TitreMain icone="diplome">Formation</TitreMain>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(2, minmax(0,1fr))", gap: 16 }}>
                {fos.map((f, i) => (
                  <div key={i} style={{ background: "#F4F6FB", borderRadius: 14, padding: "16px 18px", display: "flex", flexDirection: "column", gap: 6, breakInside: "avoid" }}>
                    {plein(f.annee) && <span style={{ fontSize: 22, fontWeight: 800, color: nuit, letterSpacing: -0.5 }}>{f.annee}</span>}
                    <h4 style={{ margin: 0, fontSize: 14, lineHeight: 1.35, fontWeight: 700 }}>{f.diplome}</h4>
                    {plein(f.etablissement) && <p style={{ margin: 0, fontSize: 12.5, color: "#5A6380" }}>{f.etablissement}</p>}
                  </div>
                ))}
              </div>
            </section>
          )}
        </main>
      </div>
    </div>
  );
}

/* ---------- Bordeaux ---------- */

function Bordeaux({ d }: { d: CvData }) {
  const vin = "#6E1E3A";
  const rose = "#F2C9D5";
  const serif = "'Fraunces Variable', 'Fraunces', Georgia, serif";
  const xps = remplies(d.experiences);
  const fos = remplies(d.formations);
  const comp = liste(d.competences);
  const langs = liste(d.langues).map(langue);
  const centres = liste(d.centres);

  const TitreMain = ({ icone, children }: { icone: NomIcone; children: React.ReactNode }) => (
    <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
      <span style={{ width: 34, height: 34, borderRadius: "50%", background: "#FBEFF3", display: "grid", placeItems: "center", flex: "none" }}><Icone nom={icone} taille={16} couleur={vin} /></span>
      <h3 style={{ margin: 0, fontFamily: serif, fontSize: 23, fontWeight: 600, color: vin }}>{children}</h3>
    </div>
  );
  const TitreCote = ({ children }: { children: React.ReactNode }) => (
    <h3 style={{ margin: 0, paddingBottom: 8, borderBottom: "1px solid rgba(255,255,255,0.3)", fontFamily: serif, fontSize: 19, fontWeight: 600, color: "#fff" }}>{children}</h3>
  );

  return (
    <div style={{ display: "grid", gridTemplateColumns: "minmax(0,1fr) 270px", minHeight: HAUTEUR, fontFamily: "'Plus Jakarta Sans Variable', 'Plus Jakarta Sans', sans-serif", color: "#2A1520" }}>
      <div style={{ position: "relative", overflow: "hidden", background: "#fff", padding: "56px 40px 44px 52px", display: "flex", flexDirection: "column", gap: 30, minWidth: 0 }}>
        <div aria-hidden="true" style={{ position: "absolute", left: -90, top: -90, width: 220, height: 220, borderRadius: "50%", background: "#FBEFF3" }} />
        <header style={{ position: "relative", display: "flex", flexDirection: "column", gap: 14, paddingBottom: 26, borderBottom: "1px solid #EEDFE5" }}>
          <h2 style={{ margin: 0, fontFamily: serif, fontSize: (d.nom ?? "").length > 22 ? 40 : 48, lineHeight: 1.02, fontWeight: 600, letterSpacing: -1, overflowWrap: "anywhere" }}>{d.nom}</h2>
          {plein(d.titre) && (
            <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
              <span style={{ width: 34, height: 3, borderRadius: 2, background: vin }} />
              <p style={{ margin: 0, fontSize: 16, fontWeight: 600, color: vin }}>{d.titre}</p>
            </div>
          )}
          <Contacts d={d} couleurIcone={vin} couleurTexte="#4A3540" taille={12.5} sens="row" />
        </header>

        {plein(d.profil) && (
          <section style={{ position: "relative", display: "flex", flexDirection: "column", gap: 12 }}>
            <TitreMain icone="profil">Profil</TitreMain>
            <p style={{ margin: 0, fontSize: 13.5, lineHeight: 1.7, color: "#4A3540", whiteSpace: "pre-line" }}>{d.profil}</p>
          </section>
        )}
        {xps.length > 0 && (
          <section style={{ display: "flex", flexDirection: "column", gap: 18 }}>
            <TitreMain icone="valise">Expérience</TitreMain>
            {xps.map((e, i) => (
              <div key={i} style={{ display: "grid", gridTemplateColumns: "96px minmax(0,1fr)", columnGap: 18, breakInside: "avoid" }}>
                <div>
                  {(plein(e.debut) || plein(e.fin)) && (
                    <span style={{ display: "inline-block", fontSize: 11.5, lineHeight: 1.4, fontWeight: 700, color: vin, background: "#FBEFF3", borderRadius: 8, padding: "5px 9px" }}>
                      {e.debut}{plein(e.fin) && <><br />{e.fin}</>}
                    </span>
                  )}
                </div>
                <div>
                  <h4 style={{ margin: 0, fontSize: 15.5, fontWeight: 700 }}>{e.poste}</h4>
                  {(plein(e.entreprise) || plein(e.lieu)) && <p style={{ margin: "3px 0 8px", fontSize: 13, fontStyle: "italic", color: "#6B5560" }}>{[e.entreprise, e.lieu].filter(plein).join(", ")}</p>}
                  <Description texte={e.description} couleur="#4A3540" puce={vin} />
                </div>
              </div>
            ))}
          </section>
        )}
        {fos.length > 0 && (
          <section style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            <TitreMain icone="diplome">Formation</TitreMain>
            {fos.map((f, i) => (
              <div key={i} style={{ display: "grid", gridTemplateColumns: "96px minmax(0,1fr)", columnGap: 18, breakInside: "avoid" }}>
                <p style={{ margin: "2px 0 0", fontFamily: serif, fontSize: 20, fontWeight: 600, color: vin }}>{f.annee}</p>
                <div>
                  <h4 style={{ margin: 0, fontSize: 15, fontWeight: 700 }}>{f.diplome}</h4>
                  {plein(f.etablissement) && <p style={{ margin: "3px 0 0", fontSize: 13, fontStyle: "italic", color: "#6B5560" }}>{f.etablissement}</p>}
                </div>
              </div>
            ))}
          </section>
        )}
      </div>

      <aside style={{ position: "relative", overflow: "hidden", background: vin, color: "#fff", padding: "48px 30px 40px 32px", display: "flex", flexDirection: "column", gap: 30 }}>
        <div aria-hidden="true" style={{ position: "absolute", right: -80, top: -80, width: 240, height: 240, borderRadius: "50%", background: "rgba(242,201,213,0.12)" }} />
        <div aria-hidden="true" style={{ position: "absolute", left: -60, bottom: -60, width: 200, height: 200, borderRadius: 40, transform: "rotate(18deg)", background: "rgba(0,0,0,0.12)" }} />
        <div style={{ position: "relative", width: 202, height: 244, alignSelf: "center", flex: "none" }}>
          <div aria-hidden="true" style={{ position: "absolute", left: 16, top: 16, width: 186, height: 228, borderRadius: 24, background: rose }} />
          <Photo d={d} fond="#8A3653" texte="#F2C9D5" style={{ position: "absolute", left: 0, top: 0, width: 186, height: 228, borderRadius: 24, border: "4px solid #fff", boxSizing: "border-box" }} />
        </div>
        {comp.length > 0 && (
          <section style={{ position: "relative", display: "flex", flexDirection: "column", gap: 12 }}>
            <TitreCote>Compétences</TitreCote>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 7, fontSize: 12.5 }}>
              {comp.map((c, i) => <span key={i} style={{ border: "1px solid rgba(255,255,255,0.55)", borderRadius: 999, padding: "4px 11px" }}>{c}</span>)}
            </div>
          </section>
        )}
        {langs.length > 0 && (
          <section style={{ position: "relative", display: "flex", flexDirection: "column", gap: 12 }}>
            <TitreCote>Langues</TitreCote>
            <div style={{ display: "flex", flexDirection: "column", gap: 11, fontSize: 13 }}>
              {langs.map((l, i) => (
                <div key={i} style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                  <span><span style={{ fontWeight: 700 }}>{l.nom}</span>{l.niveau && <span style={{ color: "rgba(255,255,255,0.75)" }}>, {l.niveau}</span>}</span>
                  {l.pct !== null && (
                    <span role="img" aria-label={`${l.nom} : ${l.niveau}`} style={{ display: "flex", gap: 4 }}>
                      {[20, 40, 60, 80, 100].map((s) => <span key={s} style={{ flex: 1, height: 5, borderRadius: 2, background: l.pct! >= s - 5 ? rose : "rgba(255,255,255,0.22)" }} />)}
                    </span>
                  )}
                </div>
              ))}
            </div>
          </section>
        )}
        {centres.length > 0 && (
          <section style={{ position: "relative", display: "flex", flexDirection: "column", gap: 12 }}>
            <TitreCote>Centres d&apos;intérêt</TitreCote>
            <p style={{ margin: 0, fontSize: 13, lineHeight: 1.6 }}>{centres.join(", ")}</p>
          </section>
        )}
      </aside>
    </div>
  );
}

/* ---------- Lagune ---------- */

function Lagune({ d }: { d: CvData }) {
  const vert = "#0B6E4F";
  const citron = "#D4EE86";
  const titreFont = "'Sora Variable', 'Sora', sans-serif";
  const xps = remplies(d.experiences);
  const fos = remplies(d.formations);
  const comp = liste(d.competences);
  const langs = liste(d.langues).map(langue);
  const anneaux = langs.length > 0 && langs.length <= 4 && langs.every((l) => l.pct !== null);
  const centres = liste(d.centres);

  const Titre = ({ icone, children, ligne = true }: { icone: NomIcone; children: React.ReactNode; ligne?: boolean }) => (
    <div style={{ display: "flex", alignItems: "center", gap: 11 }}>
      <span style={{ width: 30, height: 30, borderRadius: 9, background: citron, display: "grid", placeItems: "center", flex: "none" }}><Icone nom={icone} taille={15} couleur={vert} epaisseur={2.2} /></span>
      <h3 style={{ margin: 0, fontFamily: titreFont, fontSize: 16.5, fontWeight: 700, color: "#123B2E", whiteSpace: "nowrap" }}>{children}</h3>
      {ligne && <span style={{ flex: 1, height: 1, background: "#D8E6DF" }} />}
    </div>
  );

  return (
    <div style={{ minHeight: HAUTEUR, display: "flex", flexDirection: "column", fontFamily: "'Plus Jakarta Sans Variable', 'Plus Jakarta Sans', sans-serif", color: "#15291F", background: "#fff" }}>
      <header style={{ position: "relative", height: 250, flex: "none" }}>
        <div aria-hidden="true" style={{ position: "absolute", inset: 0, background: citron, clipPath: "polygon(0 0, 100% 0, 100% 86%, 0 100%)" }} />
        <div aria-hidden="true" style={{ position: "absolute", inset: 0, background: vert, clipPath: "polygon(0 0, 100% 0, 100% 80%, 0 93%)" }} />
        <div aria-hidden="true" style={{ position: "absolute", right: 210, top: -70, width: 200, height: 200, borderRadius: "50%", border: "28px solid rgba(255,255,255,0.06)" }} />
        <div style={{ position: "relative", padding: "50px 250px 0 50px", display: "flex", flexDirection: "column", gap: 10 }}>
          <h2 style={{ margin: 0, fontFamily: titreFont, fontSize: (d.nom ?? "").length > 20 ? 32 : 38, lineHeight: 1.08, fontWeight: 700, color: "#fff", letterSpacing: -0.5, overflowWrap: "anywhere" }}>{d.nom}</h2>
          {plein(d.titre) && <p style={{ margin: 0, fontSize: 16, fontWeight: 600, color: citron }}>{d.titre}</p>}
          <div style={{ marginTop: 8 }}><Contacts d={d} couleurIcone={citron} couleurTexte="rgba(255,255,255,0.92)" taille={12.5} sens="row" /></div>
        </div>
        <Photo d={d} fond="#CFE5DA" texte={vert} style={{ position: "absolute", right: 52, top: 54, width: 176, height: 176, borderRadius: "50%", border: "6px solid #fff", boxShadow: `0 0 0 4px ${citron}, 0 16px 30px rgba(6,40,28,0.25)`, boxSizing: "border-box" }} />
      </header>

      <div style={{ flex: 1, display: "grid", gridTemplateColumns: "minmax(0,1fr) 256px", gap: 28, padding: "22px 40px 40px 50px" }}>
        <main style={{ display: "flex", flexDirection: "column", gap: 30, minWidth: 0 }}>
          {plein(d.profil) && (
            <section style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              <Titre icone="profil">Profil</Titre>
              <p style={{ margin: 0, fontSize: 13.5, lineHeight: 1.7, color: "#33473D", whiteSpace: "pre-line" }}>{d.profil}</p>
            </section>
          )}
          {xps.length > 0 && (
            <section style={{ display: "flex", flexDirection: "column", gap: 16 }}>
              <Titre icone="valise">Expérience professionnelle</Titre>
              {xps.map((e, i) => (
                <div key={i} style={{ position: "relative", paddingLeft: 18, borderLeft: `3px solid ${i === 0 ? vert : "#CFE5DA"}`, breakInside: "avoid" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: 12 }}>
                    <h4 style={{ margin: 0, fontFamily: titreFont, fontSize: 15, fontWeight: 600 }}>{e.poste}</h4>
                    {(plein(e.debut) || plein(e.fin)) && <span style={{ fontSize: 12, fontWeight: 700, color: vert, whiteSpace: "nowrap" }}>{[e.debut, e.fin].filter(plein).join(" – ")}</span>}
                  </div>
                  {(plein(e.entreprise) || plein(e.lieu)) && <p style={{ margin: "3px 0 7px", fontSize: 13, fontWeight: 500, color: "#4D6157" }}>{[e.entreprise, e.lieu].filter(plein).join(", ")}</p>}
                  <Description texte={e.description} couleur="#33473D" puce={vert} />
                </div>
              ))}
            </section>
          )}
          {fos.length > 0 && (
            <section style={{ display: "flex", flexDirection: "column", gap: 14 }}>
              <Titre icone="diplome">Formation</Titre>
              {fos.map((f, i) => (
                <div key={i} style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: 12, breakInside: "avoid" }}>
                  <div>
                    <h4 style={{ margin: 0, fontFamily: titreFont, fontSize: 14.5, fontWeight: 600 }}>{f.diplome}</h4>
                    {plein(f.etablissement) && <p style={{ margin: "3px 0 0", fontSize: 13, color: "#4D6157" }}>{f.etablissement}</p>}
                  </div>
                  {plein(f.annee) && <span style={{ fontSize: 12, fontWeight: 700, color: vert, background: "#E6F2EC", borderRadius: 999, padding: "3px 10px", whiteSpace: "nowrap" }}>{f.annee}</span>}
                </div>
              ))}
            </section>
          )}
        </main>

        <aside style={{ alignSelf: "start", background: "#F3F8F5", borderRadius: 22, padding: "26px 22px", display: "flex", flexDirection: "column", gap: 26 }}>
          {comp.length > 0 && (
            <section style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              <Titre icone="eclair" ligne={false}>Compétences</Titre>
              <ul style={{ margin: 0, padding: 0, listStyle: "none", display: "flex", flexDirection: "column", gap: 8, fontSize: 13, color: "#24392E" }}>
                {comp.map((c, i) => (
                  <li key={i} style={{ display: "flex", alignItems: "flex-start", gap: 9 }}>
                    <svg aria-hidden="true" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke={vert} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" style={{ flex: "none", marginTop: 2 }}><path d="M20 6 9 17l-5-5" /></svg>
                    <span>{c}</span>
                  </li>
                ))}
              </ul>
            </section>
          )}
          {langs.length > 0 && (
            <section style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              <Titre icone="globe" ligne={false}>Langues</Titre>
              {anneaux ? (
                <div style={{ display: "grid", gridTemplateColumns: "repeat(2, minmax(0,1fr))", gap: "12px 8px" }}>
                  {langs.map((l, i) => (
                    <div key={i} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 5 }}>
                      <Anneau pct={l.pct!} piste="#DCEBE3" couleur={vert} label={`${l.nom}, ${l.niveau || "niveau indiqué"}`} />
                      <span aria-hidden="true" style={{ fontSize: 12, fontWeight: 800, color: "#123B2E", textAlign: "center", marginTop: -40, height: 22 }}>{l.nom.slice(0, 2).toUpperCase()}</span>
                      <span style={{ fontSize: 12, fontWeight: 600, textAlign: "center", marginTop: 6 }}>{l.nom}</span>
                      {l.niveau && <span style={{ fontSize: 10.5, color: "#4D6157", textAlign: "center", marginTop: -4 }}>{l.niveau}</span>}
                    </div>
                  ))}
                </div>
              ) : (
                <div style={{ display: "flex", flexDirection: "column", gap: 8, fontSize: 13 }}>
                  {langs.map((l, i) => (
                    <div key={i}><p style={{ margin: 0, fontWeight: 700 }}>{l.nom}</p>{l.niveau && <p style={{ margin: "1px 0 0", color: "#4D6157" }}>{l.niveau}</p>}</div>
                  ))}
                </div>
              )}
            </section>
          )}
          {centres.length > 0 && (
            <section style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              <Titre icone="coeur" ligne={false}>Centres d&apos;intérêt</Titre>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 7, fontSize: 12.5, fontWeight: 600, color: "#0B4F39" }}>
                {centres.map((c, i) => <span key={i} style={{ background: "#fff", border: "1px solid #D8E6DF", borderRadius: 8, padding: "5px 10px" }}>{c}</span>)}
              </div>
            </section>
          )}
        </aside>
      </div>
    </div>
  );
}

/* ---------- Feuille A4 mise à l'échelle ---------- */

const useIsoLayoutEffect = typeof window === "undefined" ? useEffect : useLayoutEffect;

export default function CvPreview({ data, template, declarative = false }: { data: CvData; template: Cv["template"]; declarative?: boolean }) {
  const cadre = useRef<HTMLDivElement>(null);
  const feuille = useRef<HTMLDivElement>(null);
  const [echelle, setEchelle] = useState<number | null>(null);
  const [hauteur, setHauteur] = useState(HAUTEUR);

  useIsoLayoutEffect(() => {
    const mesurer = () => {
      if (!cadre.current || !feuille.current) return;
      setEchelle(Math.min(1, cadre.current.clientWidth / LARGEUR));
      setHauteur(feuille.current.offsetHeight);
    };
    mesurer();
    const ro = new ResizeObserver(mesurer);
    if (cadre.current) ro.observe(cadre.current);
    if (feuille.current) ro.observe(feuille.current);
    return () => ro.disconnect();
  }, []);

  const d = data ?? {};
  const vide = !plein(d.nom) && !plein(d.titre) && !remplies(d.experiences).length && !remplies(d.formations).length;
  const s = echelle ?? 1;

  return (
    <div ref={cadre} className="cv-cadre mx-auto w-full max-w-[794px]" style={{ height: hauteur * s, visibility: echelle === null ? "hidden" : "visible" }}>
      <div
        ref={feuille}
        className="cv-sheet overflow-hidden rounded-lg bg-white text-neutral-900 shadow-[0_24px_60px_-30px_rgba(0,0,0,0.45)] ring-1 ring-black/5"
        style={{ width: LARGEUR, minHeight: HAUTEUR, transform: `scale(${s})`, transformOrigin: "top left" }}
      >
        {declarative ? <CvBlockPreview data={d} template={template} /> : vide ? (
          <div style={{ minHeight: HAUTEUR, display: "grid", placeItems: "center", padding: 60, textAlign: "center", color: "#6b7280", fontSize: 22, lineHeight: 1.5, fontFamily: "'Plus Jakarta Sans Variable', sans-serif" }}>
            <div>
              <p style={{ margin: 0, fontWeight: 700, color: "#111827" }}>Votre CV prend forme ici.</p>
              <p style={{ margin: "8px 0 0" }}>Commencez par votre nom : l&apos;aperçu se met à jour à chaque lettre.</p>
            </div>
          </div>
        ) : template === "classique" ? (
          <Bordeaux d={d} />
        ) : template === "compact" ? (
          <Lagune d={d} />
        ) : (
          <Horizon d={d} />
        )}
      </div>
    </div>
  );
}

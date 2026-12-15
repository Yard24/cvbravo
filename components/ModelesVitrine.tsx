"use client";
import { useState } from "react";
import Link from "next/link";
import CvPreview from "@/components/CvPreview";
import { MODELES } from "@/lib/modeles";
import { CV_EXEMPLE } from "@/lib/exemple";

/** Aperçus des modèles de CV, remplis avec un CV fictif. */
export default function ModelesVitrine() {
  const [query, setQuery] = useState("");
  const [style, setStyle] = useState("");
  const normalize = (s: string) => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
  const filtered = MODELES.filter(m => (!style || m.code === style) && normalize(m.label + " " + m.detail).includes(normalize(query.trim())));
  return (
    <section aria-label="Catalogue de modèles">
      <div className="mb-5 grid gap-3 sm:grid-cols-2"><label className="label">Rechercher un modèle ou métier<input className="input mt-1" value={query} onChange={e => setQuery(e.target.value)} placeholder="Ex. finance, santé" /></label><label className="label">Style<select className="input mt-1" value={style} onChange={e => setStyle(e.target.value)}><option value="">Tous les styles</option>{MODELES.map(m => <option key={m.code} value={m.code}>{m.label}</option>)}</select></label></div>
      <p role="status" className="mb-3 text-sm text-muted">{filtered.length} modèle(s) disponible(s)</p>
      {!filtered.length && <button className="btn-secondary mb-4" onClick={() => { setQuery(""); setStyle(""); }}>Réinitialiser les filtres</button>}
    <div className="-mx-6 flex snap-x snap-mandatory gap-5 overflow-x-auto px-6 pb-4 md:mx-0 md:grid md:grid-cols-3 md:overflow-visible md:px-0">
      {filtered.map((m) => (
        <figure key={m.code} className="lift w-[290px] shrink-0 snap-center md:w-auto">
          <Link href={`/cv/creer?modele=${m.code}`} className="group block rounded-3xl border border-line bg-surface p-3 transition-colors hover:border-brand">
            <div aria-hidden="true" className="relative h-[360px] overflow-hidden rounded-2xl bg-tile">
              <div className="pointer-events-none absolute left-1/2 top-4 w-[794px] origin-top -translate-x-1/2 scale-[0.33] select-none lg:scale-[0.4]">
                <CvPreview template={m.code} data={CV_EXEMPLE} />
              </div>
            </div>
            <figcaption className="flex items-start justify-between gap-3 px-2 pb-1 pt-4">
              <span>
                <span className="block text-lg font-bold text-ink">{m.label}</span>
                <span className="mt-0.5 block text-sm text-muted">{m.detail}</span>
              </span>
              <span className="mt-1 shrink-0 rounded-lg bg-brand-soft px-3 py-1.5 text-sm font-semibold text-success-ink transition-colors group-hover:bg-brand group-hover:text-on-brand">Utiliser</span>
            </figcaption>
          </Link>
        </figure>
      ))}
    </div>
    </section>
  );
}

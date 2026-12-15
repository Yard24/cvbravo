import Link from "next/link";
import CvPreview from "@/components/CvPreview";
import { MODELES } from "@/lib/modeles";
import { CV_EXEMPLE } from "@/lib/exemple";

/** Aperçus des modèles de CV, remplis avec un CV fictif. */
export default function ModelesVitrine() {
  return (
    <div className="-mx-6 flex snap-x snap-mandatory gap-5 overflow-x-auto px-6 pb-4 md:mx-0 md:grid md:grid-cols-3 md:overflow-visible md:px-0">
      {MODELES.map((m) => (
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
  );
}

import CvPreview from "@/components/CvPreview";
import { CV_EXEMPLE } from "@/lib/exemple";

/** Illustration de l'ouverture : un CV d'exemple et deux vignettes qui montrent ce que reçoit la personne. */
export default function HeroVisuel() {
  return (
    <div aria-hidden="true" className="relative mx-auto h-[420px] w-full max-w-[520px] select-none sm:h-[500px]">
      <div className="absolute inset-x-6 bottom-0 top-10 rounded-[2rem] bg-brand-soft" />
      <div className="absolute left-1/2 top-0 w-[794px] origin-top -translate-x-1/2 rotate-[-3deg] scale-[0.4] sm:scale-[0.5]">
        <CvPreview template="moderne" data={CV_EXEMPLE} />
      </div>

      <div className="absolute -left-1 top-28 flex w-max max-w-[250px] rounded-2xl border border-line bg-surface items-start gap-3 p-3.5 shadow-[0_18px_40px_-18px_rgba(0,0,0,0.45)] sm:-left-6">
        <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-brand text-on-brand">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9" /><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0" /></svg>
        </span>
        <span className="min-w-0">
          <span className="block whitespace-nowrap text-[0.8125rem] font-semibold text-ink">Nouvelle offre pour vous</span>
          <span className="block text-xs text-muted">Chargé(e) de projets, Cotonou</span>
        </span>
      </div>

      <div className="absolute -right-1 bottom-14 flex w-max max-w-[240px] rounded-2xl border border-line bg-surface items-start gap-3 p-3.5 shadow-[0_18px_40px_-18px_rgba(0,0,0,0.45)] sm:-right-5">
        <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-sun text-[#0a0a0a]">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M20 6 9 17l-5-5" /></svg>
        </span>
        <span className="min-w-0">
          <span className="block text-[0.8125rem] font-semibold text-ink">Mémoire corrigé</span>
          <span className="block text-xs text-muted">Prêt à télécharger</span>
        </span>
      </div>
    </div>
  );
}

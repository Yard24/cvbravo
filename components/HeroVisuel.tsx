import CvPreview from "@/components/CvPreview";
import { CV_EXEMPLE } from "@/lib/exemple";
import { FeuilleBusinessPlan, FeuilleMemoire, PostIt } from "@/components/Documents";

/**
 * Ouverture : les trois documents du service posés sur un bureau.
 * Un mémoire corrigé, un business plan et, devant, un CV refait. C'est le seul moment animé de la page.
 */
export default function HeroVisuel() {
  return (
    <div aria-hidden="true" className="relative mx-auto h-[430px] w-full max-w-[560px] select-none sm:h-[560px]">
      <div className="pose absolute left-0 top-8 w-[54%] sm:top-12" style={{ "--r": "-8deg", "--r0": "-14deg", "--dx": "-30px", "--delai": "0.05s" } as React.CSSProperties}>
        <FeuilleMemoire />
      </div>
      <div className="pose absolute right-0 top-0 w-[50%]" style={{ "--r": "7deg", "--r0": "12deg", "--dx": "30px", "--delai": "0.18s" } as React.CSSProperties}>
        <FeuilleBusinessPlan />
      </div>
      <div
        className="pose absolute bottom-0 left-1/2 -ml-[143px] h-[400px] w-[286px] sm:-ml-[175px] sm:h-[490px] sm:w-[350px]"
        style={{ "--r": "-1.5deg", "--r0": "2deg", "--delai": "0.32s" } as React.CSSProperties}
      >
        <div className="h-full overflow-hidden rounded-[6px] shadow-[var(--bd-shadow)]">
          <div className="w-[794px] origin-top-left scale-[0.36] sm:scale-[0.441]">
            <CvPreview template="moderne" data={CV_EXEMPLE} />
          </div>
        </div>
      </div>
      <div className="pose absolute bottom-10 left-0 sm:-left-4 sm:bottom-16" style={{ "--r": "-4deg", "--r0": "-10deg", "--delai": "0.6s" } as React.CSSProperties}>
        <PostIt titre="Nouvelle offre pour vous" texte="Chargé(e) de projets, Cotonou" />
      </div>
    </div>
  );
}

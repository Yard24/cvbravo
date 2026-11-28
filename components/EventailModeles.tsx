import CvPreview from "@/components/CvPreview";
import { CV_EXEMPLE } from "@/lib/exemple";
import type { Cv } from "@/lib/types";

const FEUILLES: { modele: Cv["template"]; style: string }[] = [
  { modele: "classique", style: "left-[4%] top-10 -rotate-[9deg]" },
  { modele: "compact", style: "right-[4%] top-10 rotate-[9deg]" },
  { modele: "moderne", style: "left-1/2 top-0 -translate-x-1/2" },
];

/** Les trois modèles en éventail, remplis avec le CV d'exemple. */
export default function EventailModeles() {
  return (
    <div aria-hidden="true" className="relative mx-auto h-[360px] w-full max-w-[560px] select-none sm:h-[430px]">
      <div className="absolute inset-x-10 bottom-0 top-16 rounded-[2rem] bg-brand-soft" />
      {FEUILLES.map((f) => (
        <div key={f.modele} className={`absolute w-[238px] sm:w-[286px] ${f.style}`}>
          <div className="w-[794px] origin-top-left scale-[0.3] sm:scale-[0.36]">
            <CvPreview template={f.modele} data={CV_EXEMPLE} />
          </div>
        </div>
      ))}
    </div>
  );
}

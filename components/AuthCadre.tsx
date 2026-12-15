import CvPreview from "@/components/CvPreview";
import { Logo } from "@/components/Site";
import ThemeToggle from "@/components/ThemeToggle";
import { CV_EXEMPLE } from "@/lib/exemple";

const ATOUTS = [
  "Vos CV enregistrés et modifiables à tout moment",
  "Les offres d'emploi qui correspondent à votre profil",
  "Le suivi de vos commandes et de vos candidatures",
];

/** Mise en page des pages de connexion et d'inscription : formulaire à gauche, aperçu du service à droite. */
export default function AuthCadre({ titre, sousTitre, children }: { titre: string; sousTitre: string; children: React.ReactNode }) {
  return (
    <main className="grid min-h-dvh lg:grid-cols-2">
      <div className="flex flex-col justify-center px-5 py-10 sm:px-10">
        <div className="mx-auto w-full max-w-md">
          <div className="flex items-center justify-between"><Logo /><ThemeToggle /></div>
          <h1 className="mt-10 text-[2.4rem] leading-tight">{titre}</h1>
          <p className="mb-7 mt-2 text-muted">{sousTitre}</p>
          {children}
        </div>
      </div>
      <aside aria-hidden="true" className="relative hidden overflow-hidden bg-band lg:block">
        <div className="relative flex h-full flex-col justify-center px-14 text-on-band">
          <p className="display max-w-md text-[2.2rem] leading-tight">Tous vos documents importants, au même endroit.</p>
          <ul className="mt-6 space-y-3">
            {ATOUTS.map((a) => (
              <li key={a} className="flex items-center gap-3 text-[0.9375rem] opacity-90">
                <svg className="text-sun" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round"><path d="M20 6 9 17l-5-5" /></svg>
                {a}
              </li>
            ))}
          </ul>
          <div className="mt-10 h-[330px] overflow-hidden">
            <div className="w-[794px] origin-top-left rotate-[-2deg] scale-[0.5]">
              <CvPreview template="compact" data={CV_EXEMPLE} />
            </div>
          </div>
        </div>
      </aside>
    </main>
  );
}

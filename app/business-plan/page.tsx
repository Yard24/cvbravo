import type { Metadata } from "next";
import { PublicPage } from "@/components/Site";
import BpPublic from "@/components/BpPublic";

export const metadata: Metadata = {
  title: "Business plan à la carte",
  description:
    "Composez votre business plan : cochez les éléments voulus (étude de marché, plan de financement, prévisionnel...), le prix se calcule, nous rédigeons.",
};

export default function PageBusinessPlan() {
  return (
    <PublicPage>
      <section className="hero-glow relative overflow-hidden"><div className="wrap pb-6 pt-10 text-center sm:pt-16">
        <p className="eyebrow">Business plan</p>
        <h1 className="mx-auto mt-4 max-w-4xl text-[clamp(2.5rem,5vw,4rem)] font-extrabold leading-[1.08] tracking-[-0.03em]">Cochez ce qu&apos;il vous faut. Nous rédigeons.</h1>
        <p className="lead mx-auto mt-6 max-w-2xl">
          Un dossier pour la banque n&apos;a pas besoin des mêmes parties qu&apos;un dossier pour un concours ou un
          investisseur. Vous ne payez que ce que vous cochez.
        </p>
            <ul className="mt-7 flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted justify-center">
              <li className="flex items-center gap-2"><svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" className="text-brand"><path d="M20 6 9 17l-5-5" /></svg>Sans inscription pour composer</li>
              <li className="flex items-center gap-2"><svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" className="text-brand"><path d="M20 6 9 17l-5-5" /></svg>Total mis à jour à chaque case</li>
              <li className="flex items-center gap-2"><svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" className="text-brand"><path d="M20 6 9 17l-5-5" /></svg>Rédigé par notre équipe</li>
            </ul>
      </div></section>

      <section className="wrap pb-36 pt-8">
        <h2 className="text-3xl font-extrabold sm:text-4xl">Composez votre plan.</h2>
        <p className="mt-2 text-muted">Sans inscription. Votre sélection est conservée sur cet appareil.</p>
        <div className="mt-6"><BpPublic /></div>

        <div className="mt-16 grid gap-5 md:grid-cols-3">
          {[
            ["1. Vous cochez", "Résumé exécutif, étude de marché, plan de financement, prévisionnel… Le total se met à jour à chaque case."],
            ["2. Vous validez", "Vous décrivez votre projet en quelques lignes et confirmez la commande depuis votre espace."],
            ["3. Nous créons", "Notre équipe rédige votre plan d'affaires et le dépose dans votre espace. Vous êtes notifié à la livraison."],
          ].map(([t, d]) => (
            <div key={t} className="tile !p-7">
              <h3 className="text-xl font-semibold">{t}</h3>
              <p className="mt-2 text-muted">{d}</p>
            </div>
          ))}
        </div>
      </section>
    </PublicPage>
  );
}

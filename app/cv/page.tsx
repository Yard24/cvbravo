import type { Metadata } from "next";
import Link from "next/link";
import { PublicPage } from "@/components/Site";
import ModelesVitrine from "@/components/ModelesVitrine";
import EventailModeles from "@/components/EventailModeles";

export const metadata: Metadata = {
  title: "CV repris automatiquement et alertes emploi",
  description:
    "Déposez votre CV en Word, PDF ou photo : ses informations sont reprises automatiquement sur un nouveau modèle. CV Bravo cherche ensuite les offres adaptées à votre profil.",
};

const ETAPES = [
  ["Déposez votre CV", "Word, PDF ou photo. Vous pouvez aussi cocher un CV déjà présent dans votre espace."],
  ["Tout est repris automatiquement", "Coordonnées, expériences, formations, compétences : chaque information est placée dans le modèle choisi. Rien à ressaisir."],
  ["Vous retouchez si besoin", "Chaque rubrique reste modifiable à la main. Vous changez de modèle sans perdre votre contenu."],
  ["Les offres arrivent", "Votre CV est comparé chaque jour aux offres publiées. Vous êtes notifié, vous adaptez votre CV à l'annonce, vous postulez."],
];

export default function PageCv() {
  return (
    <PublicPage>
      <section className="hero-glow relative overflow-hidden">
        <div className="wrap grid items-center gap-12 pb-10 pt-10 sm:pt-16 lg:grid-cols-2">
          <div className="max-lg:text-center">
            <p className="eyebrow">CV et emploi</p>
            <h1 className="mt-4 text-[clamp(2.5rem,5vw,4rem)] font-extrabold leading-[1.08] tracking-[-0.03em]">Votre CV, refait sans rien ressaisir.</h1>
            <p className="lead mt-6 max-w-xl max-lg:mx-auto">
              Déposez le CV que vous avez déjà. Ses informations sont lues et placées dans un nouveau modèle, que vous
              ajustez ensuite comme vous voulez.
            </p>
            <div className="mt-8 flex flex-wrap gap-3 max-lg:justify-center">
              <Link href="/cv/creer" className="btn-primary">Créer un CV gratuitement</Link>
              <Link href="/espace/cv" className="btn-secondary">Déposer mon ancien CV</Link>
            </div>
            <ul className="mt-7 flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted max-lg:justify-center">
              <li className="flex items-center gap-2"><svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" className="text-brand"><path d="M20 6 9 17l-5-5" /></svg>Word, PDF ou photo</li>
              <li className="flex items-center gap-2"><svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" className="text-brand"><path d="M20 6 9 17l-5-5" /></svg>Modifiable à tout moment</li>
              <li className="flex items-center gap-2"><svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" className="text-brand"><path d="M20 6 9 17l-5-5" /></svg>Téléchargement PDF</li>
            </ul>
          </div>
          <EventailModeles />
        </div>
      </section>

      <section className="wrap section">
        <h2 className="text-4xl font-extrabold sm:text-5xl">Choisissez votre style.</h2>
        <p className="lead mt-4 max-w-2xl">Trois modèles pour commencer, d&apos;autres arrivent. Touchez un modèle pour l&apos;essayer avec vos informations.</p>
        <div className="mt-10"><ModelesVitrine /></div>
      </section>

      <section className="wrap pb-8">
        <h2 className="text-4xl font-extrabold sm:text-5xl">Du dépôt à la candidature.</h2>
        <ol className="mt-10 grid gap-5 md:grid-cols-2">
          {ETAPES.map(([titre, texte], i) => (
            <li key={titre} className="tile">
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-brand-soft text-lg font-extrabold text-brand">{i + 1}</span>
              <h3 className="mt-4 text-xl font-bold">{titre}</h3>
              <p className="mt-2 text-muted">{texte}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="wrap section text-center">
        <h2 className="mx-auto max-w-3xl text-4xl font-extrabold sm:text-5xl">Un espace pour suivre vos candidatures.</h2>
        <p className="lead mx-auto mt-4 max-w-2xl">CV, offres reçues, candidatures envoyées et commandes au même endroit. Chaque offre passe de « à préparer » à « postulé ».</p>
        <Link href="/espace/offres" className="btn-primary mt-8">Voir les offres pour mon profil</Link>
      </section>
    </PublicPage>
  );
}

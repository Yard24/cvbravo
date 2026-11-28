import Link from "next/link";
import { PublicPage } from "@/components/Site";
import Effets from "@/components/Effets";
import HeroVisuel from "@/components/HeroVisuel";
import ModelesVitrine from "@/components/ModelesVitrine";
import Faq from "@/components/Faq";
import { lireReglages } from "@/lib/settings";
import { NIVEAUX_REDACTION, fcfa } from "@/lib/pricing";
import CvPreview from "@/components/CvPreview";
import { CV_EXEMPLE } from "@/lib/exemple";

export const revalidate = 300;

function Icone({ nom }: { nom: "cv" | "memoire" | "plan" | "cloche" }) {
  const chemins = {
    cv: <><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><path d="M14 2v6h6"></path><circle cx="10" cy="12" r="2"></circle><path d="M7 18a3 3 0 0 1 6 0"></path><path d="M15 12h2M15 16h2"></path></>,
    memoire: <><path d="M12 20h9"></path><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"></path></>,
    plan: <><path d="M3 3v18h18"></path><path d="M7 15l4-4 3 3 5-6"></path></>,
    cloche: <><path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"></path><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"></path></>,
  };
  return (
    <span className="inline-grid h-11 w-11 place-items-center rounded-xl bg-brand-soft text-brand">
      <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">{chemins[nom]}</svg>
    </span>
  );
}

const ETAPES = [
  ["01", "Vous déposez", "Votre CV, votre mémoire ou la description de votre projet, depuis votre téléphone."],
  ["02", "Le prix s'affiche", "Il est calculé tout de suite, avant toute commande. Pas de surprise ensuite."],
  ["03", "Vous validez", "Votre commande part en production et vous suivez son avancement dans votre espace."],
];

function Coche({ children }: { children: React.ReactNode }) {
  return (
    <li className="flex items-center gap-2 py-2 text-[0.9375rem] text-muted">
      <span aria-hidden="true" className="font-bold text-brand">✓</span>
      {children}
    </li>
  );
}

export default async function Accueil() {
  const reglages = await lireReglages();
  const ref = reglages.relecture;

  return (
    <PublicPage>
      <Effets />

      {/* ========== OUVERTURE ========== */}
      <section className="hero-glow relative flex min-h-[calc(100vh-5rem)] items-center overflow-hidden max-sm:min-h-0 max-sm:pb-16 max-sm:pt-6">
        <div className="wrap grid items-center gap-16 lg:grid-cols-2">
          <div className="reveal max-lg:text-center">
            <h1 className="mb-6 text-[clamp(2.5rem,5vw,4.5rem)] font-extrabold leading-[1.1] tracking-[-0.03em]">
              Vos documents importants.<br /><span className="text-brand">Bien faits.</span>
            </h1>
            <p className="mb-10 max-w-[500px] text-lg text-muted max-lg:mx-auto">
              Un CV repris automatiquement, un mémoire corrigé à temps, un business plan sur mesure. Déposez, on s&apos;occupe du reste.
            </p>
            <div className="flex flex-wrap gap-4 max-lg:justify-center">
              <Link href="/cv/creer" className="btn-primary">Créer mon CV gratuitement</Link>
              <Link href="#services" className="btn-secondary">Découvrir les services</Link>
            </div>
            <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted max-lg:justify-center">
              {["Sans inscription pour commencer", "Prix affichés avant de commander", "Documents privés"].map((x) => (
                <li key={x} className="flex items-center gap-2">
                  <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" className="text-brand"><path d="M20 6 9 17l-5-5" /></svg>
                  {x}
                </li>
              ))}
            </ul>
          </div>

          <div className="reveal">
            <HeroVisuel />
          </div>
        </div>
      </section>

      {/* ========== SERVICES ========== */}
      <section id="services" className="section scroll-mt-20">
        <div className="wrap">
          <div className="section-head reveal">
            <h2>Tout ce dont vous avez besoin.</h2>
            <p>Des services pensés pour aller vite, sans mauvaise surprise.</p>
          </div>

          <div className="grid auto-rows-[minmax(180px,auto)] grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            <Link href="/cv" className="bento-item reveal flex flex-col justify-between rounded-3xl border border-line bg-surface p-6 sm:col-span-2 sm:row-span-2">
              <div>
                <div className="mb-4 flex items-center justify-between"><Icone nom="cv" /><span className="badge-green">Sans inscription</span></div>
                <h3 className="mb-2 text-xl font-bold leading-snug">CV repris automatiquement</h3>
                <p className="mb-4 text-[0.9375rem] text-muted">Déposez votre CV (Word, PDF ou photo). Il est refait sur un modèle soigné, puis comparé chaque jour aux offres d&apos;emploi.</p>
              </div>
              <div aria-hidden="true" className="relative mb-5 h-[230px] overflow-hidden rounded-2xl bg-tile [mask-image:linear-gradient(to_bottom,black_70%,transparent)]">
                <div className="pointer-events-none absolute left-1/2 top-5 w-[794px] origin-top -translate-x-1/2 scale-[0.4] select-none">
                  <CvPreview template="moderne" data={CV_EXEMPLE} />
                </div>
              </div>
              <p className="price-tag">Gratuit <small>/ création et PDF</small></p>
            </Link>

            <Link href="/memoires" className="bento-item reveal flex flex-col justify-between rounded-3xl border border-line bg-surface p-6 sm:col-span-2">
              <div>
                <div className="mb-4"><Icone nom="memoire" /></div>
                <h3 className="mb-2 text-xl font-bold leading-snug">Relecture &amp; correction</h3>
                <p className="mb-4 text-[0.9375rem] text-muted">Un mémoire sans fautes, rendu à temps. Le prix dépend du nombre de mots et du délai choisi.</p>
              </div>
              <p className="price-tag">Dès {fcfa(ref.prix_min)} <small>/ {fcfa(ref.prix_ref)} les {new Intl.NumberFormat("fr-FR").format(ref.mots_ref)} mots</small></p>
            </Link>

            <Link href="/business-plan" className="bento-item reveal flex flex-col justify-between rounded-3xl border border-line bg-surface p-6">
              <div>
                <div className="mb-4"><Icone nom="plan" /></div>
                <h3 className="mb-2 text-xl font-bold leading-snug">Business plan</h3>
                <p className="mb-4 text-[0.9375rem] text-muted">Ne payez que les parties dont vous avez besoin.</p>
              </div>
              <p className="price-tag">À la carte</p>
            </Link>

            <Link href="/espace/offres" className="bento-item reveal flex flex-col justify-between rounded-3xl border border-line bg-surface p-6">
              <div>
                <div className="mb-4"><Icone nom="cloche" /></div>
                <h3 className="mb-2 text-xl font-bold leading-snug">Offres d&apos;emploi</h3>
                <p className="mb-4 text-[0.9375rem] text-muted">Les offres qui vous correspondent, directement dans votre espace.</p>
              </div>
              <p className="price-tag">Gratuit</p>
            </Link>
          </div>
        </div>
      </section>

      {/* ========== MODÈLES ========== */}
      <section id="modeles" className="section scroll-mt-24">
        <div className="wrap">
          <div className="section-head reveal">
            <h2>Des modèles qui donnent envie de lire.</h2>
            <p>Choisissez un style, vos informations s&apos;y placent toutes seules. Vous pouvez changer de modèle à tout moment.</p>
          </div>
          <div className="reveal"><ModelesVitrine /></div>
        </div>
      </section>

      {/* ========== COMMENT ÇA MARCHE ========== */}
      <section id="process" className="section scroll-mt-20">
        <div className="wrap">
          <div className="section-head reveal">
            <h2>Comment ça marche.</h2>
            <p>Trois étapes, et vous suivez tout depuis votre téléphone.</p>
          </div>
          <ol className="grid gap-6 md:grid-cols-3">
            {ETAPES.map(([n, titre, texte]) => (
              <li key={n} className="reveal rounded-2xl border border-line bg-surface p-6">
                <span aria-hidden="true" className="mb-4 block text-5xl font-extrabold leading-none text-brand/25">{n}</span>
                <h3 className="mb-2 text-lg font-bold">{titre}</h3>
                <p className="text-[0.9375rem] text-muted">{texte}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ========== TARIFS ========== */}
      <section id="tarifs" className="section scroll-mt-20">
        <div className="wrap">
          <div className="section-head reveal">
            <h2>Le prix, avant de commander.</h2>
            <p>Tout est affiché. Vous décidez en connaissance de cause.</p>
          </div>

          <div className="grid items-start gap-6 lg:grid-cols-3">
            <div className="lift reveal flex flex-col items-center rounded-3xl border border-line bg-surface p-10 text-center">
              <h3 className="mb-4 text-lg font-semibold text-muted">Relecture</h3>
              <p className="mb-2 text-4xl font-extrabold">Dès {fcfa(ref.prix_min)}</p>
              <p className="text-sm text-muted">{fcfa(ref.prix_ref)} les {new Intl.NumberFormat("fr-FR").format(ref.mots_ref)} mots</p>
              <ul className="my-6 w-full text-left">
                <Coche>Orthographe, grammaire et style</Coche>
                <Coche>Prix dégressif selon le nombre de mots</Coche>
                <Coche>Délai au choix, jusqu&apos;à moins de 12 h</Coche>
              </ul>
              <Link href="/memoires" className="btn-secondary mt-auto">Calculer mon prix</Link>
            </div>

            <div className="lift reveal flex flex-col items-center rounded-3xl border border-brand bg-[linear-gradient(180deg,var(--color-brand-soft)_0%,var(--color-surface)_60%)] p-10 text-center">
              <span className="badge-green mb-4">Sans inscription</span>
              <h3 className="mb-4 text-lg font-semibold text-muted">CV &amp; Emploi</h3>
              <p className="mb-2 text-4xl font-extrabold">Gratuit</p>
              <p className="text-sm text-muted">Création, modèles et PDF</p>
              <ul className="my-6 w-full text-left">
                <Coche>CV refait automatiquement</Coche>
                <Coche>Modèles soignés</Coche>
                <Coche>Comparaison aux offres</Coche>
                <Coche>Téléchargement PDF</Coche>
              </ul>
              <Link href="/cv/creer" className="btn-primary mt-auto">Créer mon CV</Link>
            </div>

            <div className="lift reveal flex flex-col items-center rounded-3xl border border-line bg-surface p-10 text-center">
              <h3 className="mb-4 text-lg font-semibold text-muted">Business Plan</h3>
              <p className="mb-2 text-4xl font-extrabold">À la carte</p>
              <p className="text-sm text-muted">Prix par élément coché</p>
              <ul className="my-6 w-full text-left">
                <Coche>Étude de marché</Coche>
                <Coche>Plan de financement</Coche>
                <Coche>Prévisionnel</Coche>
                <Coche>Paiement à la carte</Coche>
              </ul>
              <Link href="/business-plan" className="btn-secondary mt-auto">Composer mon plan</Link>
            </div>
          </div>

          <div className="reveal mt-6 grid gap-6 rounded-3xl border border-line bg-surface p-8 lg:grid-cols-[minmax(0,1fr)_auto_auto] lg:items-center">
            <div>
              <h3 className="text-lg font-bold">Assistance à la rédaction de mémoire</h3>
              <p className="mt-1 text-[0.9375rem] text-muted">Un accompagnement du sujet à la soutenance. Vous restez l&apos;auteur de votre mémoire.</p>
            </div>
            <dl className="flex flex-wrap gap-x-8 gap-y-4">
              {NIVEAUX_REDACTION.map((n) => (
                <div key={n.code}>
                  <dt className="text-sm text-muted">{n.label}</dt>
                  <dd className="whitespace-nowrap text-xl font-extrabold tabular-nums">{fcfa(reglages.redaction[n.code])}</dd>
                </div>
              ))}
            </dl>
            <Link href="/memoires#assistance" className="btn-secondary shrink-0">En savoir plus</Link>
          </div>
        </div>
      </section>
      {/* ========== QUESTIONS ========== */}
      <section id="questions" className="section scroll-mt-24">
        <div className="wrap">
          <div className="section-head reveal">
            <h2>Vos questions.</h2>
            <p>Ce qu&apos;on nous demande le plus souvent avant de commencer.</p>
          </div>
          <div className="reveal"><Faq /></div>
        </div>
      </section>

      {/* ========== APPEL FINAL ========== */}
      <section className="wrap pb-4 pt-8">
        <div className="reveal relative overflow-hidden rounded-[2rem] bg-brand px-8 py-14 text-center text-on-brand sm:px-14">
          <div aria-hidden="true" className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-white/10" />
          <div aria-hidden="true" className="absolute -bottom-24 -left-16 h-72 w-72 rounded-full bg-black/10" />
          <h2 className="relative mx-auto max-w-2xl text-[clamp(1.875rem,4vw,2.75rem)] font-extrabold">Votre prochain document commence ici.</h2>
          <p className="relative mx-auto mt-4 max-w-xl text-lg opacity-85">Un CV en quelques minutes, un mémoire relu dans les temps, un business plan à votre mesure.</p>
          <div className="relative mt-8 flex flex-wrap justify-center gap-3">
            <Link href="/cv/creer" className="btn bg-on-brand text-brand hover:-translate-y-0.5">Créer mon CV</Link>
            <Link href="/memoires" className="btn border border-current/30 text-on-brand hover:bg-white/10">Calculer un prix de relecture</Link>
          </div>
        </div>
      </section>
    </PublicPage>
  );
}

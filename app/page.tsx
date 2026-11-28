import Link from "next/link";
import { PublicPage } from "@/components/Site";
import Effets from "@/components/Effets";
import { lireReglages } from "@/lib/settings";
import { NIVEAUX_REDACTION, fcfa } from "@/lib/pricing";
import CvPreview from "@/components/CvPreview";
import { CV_EXEMPLE } from "@/lib/exemple";

export const revalidate = 300;

function Icone({ nom }: { nom: "cv" | "memoire" | "plan" }) {
  const chemins = {
    cv: <><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><path d="M14 2v6h6"></path><circle cx="10" cy="12" r="2"></circle><path d="M7 18a3 3 0 0 1 6 0"></path><path d="M15 12h2M15 16h2"></path></>,
    memoire: <><path d="M12 20h9"></path><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"></path></>,
    plan: <><path d="M3 3v18h18"></path><path d="M7 15l4-4 3 3 5-6"></path></>,
  };
  return (
    <span className="mb-2 inline-grid h-10 w-10 place-items-center rounded-lg bg-brand-soft text-brand">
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
              <Link href="/espace/cv" className="btn-primary">Déposer mon CV →</Link>
              <Link href="#services" className="btn-secondary">Découvrir les services</Link>
            </div>
          </div>

          <div className="reveal grid grid-cols-2 gap-4 max-lg:mx-auto max-lg:max-w-[500px]">
            <Link href="/cv" className="lift col-span-2 rounded-2xl border border-line bg-surface p-6 hover:shadow-[0_12px_40px_rgba(0,0,0,0.3)]">
              <Icone nom="cv" />
              <h2 className="mb-2 text-base font-semibold">CV &amp; Emploi</h2>
              <p className="text-sm text-muted">Votre CV refait sur un modèle soigné et comparé aux offres chaque jour.</p>
            </Link>
            <Link href="/memoires" className="lift rounded-2xl border border-line bg-surface p-6 hover:shadow-[0_12px_40px_rgba(0,0,0,0.3)]">
              <Icone nom="memoire" />
              <h2 className="mb-2 text-base font-semibold">Mémoires</h2>
              <p className="text-sm text-muted">Relecture et correction dès {fcfa(ref.prix_min)}, livraison possible en moins de 12 h.</p>
            </Link>
            <Link href="/business-plan" className="lift rounded-2xl border border-line bg-surface p-6 hover:shadow-[0_12px_40px_rgba(0,0,0,0.3)]">
              <Icone nom="plan" />
              <h2 className="mb-2 text-base font-semibold">Business Plan</h2>
              <p className="text-sm text-muted">Étude de marché et prévisionnel sur mesure.</p>
            </Link>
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
                <span className="badge-green mb-4">Sans inscription</span>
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
                <h3 className="mb-2 text-xl font-bold leading-snug">Relecture &amp; correction</h3>
                <p className="mb-4 text-[0.9375rem] text-muted">Un mémoire sans fautes, rendu à temps. Le prix dépend du nombre de mots et du délai choisi.</p>
              </div>
              <p className="price-tag">Dès {fcfa(ref.prix_min)} <small>/ {fcfa(ref.prix_ref)} les {new Intl.NumberFormat("fr-FR").format(ref.mots_ref)} mots</small></p>
            </Link>

            <Link href="/business-plan" className="bento-item reveal flex flex-col justify-between rounded-3xl border border-line bg-surface p-6">
              <div>
                <h3 className="mb-2 text-xl font-bold leading-snug">Business plan</h3>
                <p className="mb-4 text-[0.9375rem] text-muted">Ne payez que les parties dont vous avez besoin.</p>
              </div>
              <p className="price-tag">À la carte</p>
            </Link>

            <Link href="/espace/offres" className="bento-item reveal flex flex-col justify-between rounded-3xl border border-line bg-surface p-6">
              <div>
                <h3 className="mb-2 text-xl font-bold leading-snug">Offres d&apos;emploi</h3>
                <p className="mb-4 text-[0.9375rem] text-muted">Les offres qui vous correspondent, directement dans votre espace.</p>
              </div>
              <p className="price-tag">Gratuit</p>
            </Link>
          </div>
        </div>
      </section>

      {/* ========== COMMENT ÇA MARCHE ========== */}
      <section id="process" className="section scroll-mt-20">
        <div className="wrap">
          <div className="section-head reveal">
            <h2>Comment ça marche.</h2>
            <p>Trois étapes simples, zéro friction.</p>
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

          <div className="reveal mt-6 flex flex-col gap-5 rounded-3xl border border-line bg-surface p-8 md:flex-row md:items-center md:justify-between">
            <div>
              <h3 className="text-lg font-bold">Assistance à la rédaction de mémoire</h3>
              <p className="mt-1 text-[0.9375rem] text-muted">Un accompagnement du sujet à la soutenance. Vous restez l&apos;auteur de votre mémoire.</p>
            </div>
            <dl className="grid grid-cols-3 gap-x-6 gap-y-3 max-sm:grid-cols-1">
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
    </PublicPage>
  );
}

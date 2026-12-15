import Link from "next/link";
import { PublicPage } from "@/components/Site";
import HeroVisuel from "@/components/HeroVisuel";
import ModelesVitrine from "@/components/ModelesVitrine";
import Faq from "@/components/Faq";
import CvPreview from "@/components/CvPreview";
import { FeuilleCarteBp, FeuilleMemoire, PostIt } from "@/components/Documents";
import { lireReglages } from "@/lib/settings";
import { NIVEAUX_REDACTION, ORDRE_URGENCES, fcfa, prixRelecture } from "@/lib/pricing";
import { CV_EXEMPLE } from "@/lib/exemple";

export const revalidate = 300;

const nombre = (n: number) => new Intl.NumberFormat("fr-FR").format(n);

function Coche({ children }: { children: React.ReactNode }) {
  return (
    <li className="flex gap-3">
      <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" className="mt-0.5 shrink-0 text-brand"><path d="M20 6 9 17l-5-5" /></svg>
      <span>{children}</span>
    </li>
  );
}

/** Une ligne de la carte des prix, avec points de conduite. */
function LignePrix({ libelle, detail, prix }: { libelle: string; detail?: string; prix: string }) {
  return (
    <li className="py-3.5">
      <div className="flex items-end gap-3">
        <span className="font-semibold text-ink">{libelle}</span>
        <span aria-hidden="true" className="leader" />
        <span className="whitespace-nowrap font-bold tabular-nums text-ink">{prix}</span>
      </div>
      {detail && <p className="mt-0.5 text-sm text-muted">{detail}</p>}
    </li>
  );
}

const ETAPES: [string, string][] = [
  ["Vous déposez", "Votre CV, votre mémoire ou quelques lignes sur votre projet, depuis votre téléphone."],
  ["Le prix s'affiche", "Il est calculé tout de suite, avant toute commande. Pas de surprise ensuite."],
  ["Vous suivez", "La commande part en production. Vous suivez son avancement et recevez le document dans votre espace."],
];

export default async function Accueil() {
  const reglages = await lireReglages();
  const ref = reglages.relecture;
  const exempleMots = 18400;
  const exemplePrix = prixRelecture(exempleMots, "3j", ref);

  return (
    <PublicPage>
      {/* ========== OUVERTURE ========== */}
      <section className="overflow-hidden">
        <div className="wrap grid items-center gap-10 pb-16 pt-10 sm:pt-16 lg:grid-cols-[1.05fr_1fr] lg:gap-14 lg:pb-24">
          <div>
            <h1 className="text-[clamp(2.7rem,6.4vw,5.4rem)] leading-[1.02]">
              Vos documents importants, bien faits.
            </h1>
            <p className="mt-7 max-w-[34rem] text-lg leading-relaxed text-muted sm:text-xl">
              Un CV refait à partir de l&apos;ancien, les offres d&apos;emploi qui vous correspondent, un mémoire corrigé à
              temps, un business plan sur mesure. Vous déposez, nous nous occupons du reste.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Link href="/cv/creer" className="btn-primary">Créer mon CV gratuitement</Link>
              <Link href="/memoires" className="btn-secondary">Faire corriger un mémoire</Link>
            </div>
            <ul className="mt-8 grid gap-2 text-[0.9375rem] text-muted sm:grid-cols-2">
              <Coche>Sans inscription pour commencer</Coche>
              <Coche>Prix affiché avant de commander</Coche>
              <Coche>Paiement en francs CFA</Coche>
              <Coche>Documents visibles par vous seul</Coche>
            </ul>
          </div>
          <HeroVisuel />
        </div>
      </section>

      {/* ========== SERVICES ========== */}
      <section id="services" className="scroll-mt-20 border-t border-line">
        <div className="wrap section">
          <div className="section-head">
            <h2>Trois services, le même soin.</h2>
            <p>Chacun commence sur votre téléphone et se termine par un document prêt à envoyer.</p>
          </div>

          <div className="divide-y divide-line border-y border-line">
            {/* CV et emploi */}
            <article className="grid items-center gap-10 py-14 lg:grid-cols-2 lg:gap-16">
              <div>
                <p className="text-sm font-semibold text-brand">CV et emploi, gratuit</p>
                <h3 className="display mt-3 text-[clamp(1.9rem,3.4vw,2.6rem)]">Votre CV refait, sans rien ressaisir.</h3>
                <p className="mt-4 max-w-xl text-lg text-muted">
                  Déposez votre CV actuel en Word, en PDF ou en photo. Ses informations sont reprises dans un modèle
                  soigné, puis comparées chaque jour aux offres d&apos;emploi publiées.
                </p>
                <ul className="mt-6 space-y-2.5 text-[0.9375rem] text-ink">
                  <Coche>Chaque rubrique reste modifiable à la main</Coche>
                  <Coche>Téléchargement en PDF et en Word</Coche>
                  <Coche>Une notification quand une offre vous correspond</Coche>
                </ul>
                <div className="mt-8 flex flex-wrap gap-3">
                  <Link href="/cv/creer" className="btn-primary">Créer mon CV</Link>
                  <Link href="/cv" className="btn-ghost">Comment ça marche</Link>
                </div>
              </div>
              <div aria-hidden="true" className="relative h-[380px] overflow-hidden rounded-[28px] bg-tile sm:h-[440px]">
                <div className="absolute left-1/2 top-10 h-[420px] w-[300px] -translate-x-1/2 rotate-[2deg] overflow-hidden rounded-[6px] shadow-[var(--bd-shadow)] sm:w-[330px]">
                  <div className="w-[794px] origin-top-left scale-[0.378] sm:scale-[0.416]">
                    <CvPreview template="classique" data={CV_EXEMPLE} />
                  </div>
                </div>
                <PostIt className="absolute bottom-8 right-5 rotate-[3deg] sm:right-8" titre="3 offres correspondent" texte="à votre CV cette semaine" />
              </div>
            </article>

            {/* Relecture */}
            <article className="grid items-center gap-10 py-14 lg:grid-cols-2 lg:gap-16">
              <div className="lg:order-2">
                <p className="text-sm font-semibold text-brand">Mémoires, dès {fcfa(ref.prix_min)}</p>
                <h3 className="display mt-3 text-[clamp(1.9rem,3.4vw,2.6rem)]">Un mémoire sans fautes, rendu à temps.</h3>
                <p className="mt-4 max-w-xl text-lg text-muted">
                  Orthographe, grammaire, accords et style, relus par une personne. Le prix dépend du nombre de mots et du
                  délai choisi, et il baisse au mot quand le document est long.
                </p>
                <ul className="mt-6 space-y-2.5 text-[0.9375rem] text-ink">
                  <Coche>{fcfa(ref.prix_ref)} pour {nombre(ref.mots_ref)} mots</Coche>
                  <Coche>Livraison possible en moins de 12 heures</Coche>
                  <Coche>Assistance à la rédaction, de la licence au master</Coche>
                </ul>
                <div className="mt-8 flex flex-wrap gap-3">
                  <Link href="/memoires" className="btn-primary">Calculer mon prix</Link>
                  <Link href="/memoires#assistance" className="btn-ghost">Assistance à la rédaction</Link>
                </div>
              </div>
              <div aria-hidden="true" className="relative h-[380px] overflow-hidden rounded-[28px] bg-tile sm:h-[440px] lg:order-1">
                <FeuilleMemoire className="absolute left-1/2 top-10 w-[290px] -translate-x-1/2 -rotate-[2deg] sm:w-[340px]" />
                <div className="absolute bottom-7 left-5 right-5 flex items-center justify-between gap-3 rounded-2xl bg-surface px-4 py-3 shadow-[var(--bd-shadow)] sm:left-8 sm:right-auto sm:min-w-[300px]">
                  <span className="text-sm text-muted">{nombre(exempleMots)} mots, en moins de 3 jours</span>
                  <span className="whitespace-nowrap font-bold tabular-nums text-ink">{fcfa(exemplePrix)}</span>
                </div>
              </div>
            </article>

            {/* Business plan */}
            <article className="grid items-center gap-10 py-14 lg:grid-cols-2 lg:gap-16">
              <div>
                <p className="text-sm font-semibold text-brand">Business plan, à la carte</p>
                <h3 className="display mt-3 text-[clamp(1.9rem,3.4vw,2.6rem)]">Ne payez que les parties utiles.</h3>
                <p className="mt-4 max-w-xl text-lg text-muted">
                  Un dossier pour la banque n&apos;a pas besoin des mêmes parties qu&apos;un dossier pour un concours. Vous
                  cochez, le total s&apos;affiche, notre équipe rédige.
                </p>
                <ul className="mt-6 space-y-2.5 text-[0.9375rem] text-ink">
                  <Coche>Étude de marché, financement, prévisionnel</Coche>
                  <Coche>Total mis à jour à chaque case</Coche>
                  <Coche>Livré dans votre espace</Coche>
                </ul>
                <div className="mt-8">
                  <Link href="/business-plan" className="btn-primary">Composer mon plan</Link>
                </div>
              </div>
              <div aria-hidden="true" className="relative h-[380px] overflow-hidden rounded-[28px] bg-tile sm:h-[440px]">
                <FeuilleCarteBp className="absolute left-1/2 top-1/2 w-[290px] -translate-x-1/2 -translate-y-1/2 rotate-[1.5deg] sm:w-[330px]" />
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* ========== MODÈLES ========== */}
      <section id="modeles" className="scroll-mt-20 bg-surface">
        <div className="wrap section">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div className="section-head !mb-0">
              <h2>Des modèles qui donnent envie de lire.</h2>
              <p>Choisissez un style, vos informations s&apos;y placent toutes seules. Vous changez de modèle quand vous voulez.</p>
            </div>
            <Link href="/cv/creer" className="btn-secondary">Essayer avec mes informations</Link>
          </div>
          <div className="mt-12"><ModelesVitrine /></div>
        </div>
      </section>

      {/* ========== COMMENT ÇA MARCHE ========== */}
      <section id="process" className="scroll-mt-20">
        <div className="wrap section">
          <div className="section-head">
            <h2>Comment ça marche.</h2>
            <p>Trois étapes, et tout se suit depuis votre téléphone.</p>
          </div>
          <ol className="grid gap-10 md:grid-cols-3 md:gap-8">
            {ETAPES.map(([titre, texte], i) => (
              <li key={titre} className="border-t-2 border-ink pt-6">
                <span className="display block text-5xl text-brand">{i + 1}</span>
                <h3 className="mt-4 text-xl font-bold">{titre}</h3>
                <p className="mt-2 text-muted">{texte}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ========== TARIFS ========== */}
      <section id="tarifs" className="scroll-mt-20 border-t border-line">
        <div className="wrap section grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <div className="section-head !mb-0 lg:sticky lg:top-28 lg:self-start">
            <h2>Le prix, avant de commander.</h2>
            <p>Tout est affiché en francs CFA. Vous décidez en connaissance de cause, et rien n&apos;est facturé avant votre validation.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/memoires" className="btn-primary">Calculer un prix de relecture</Link>
            </div>
          </div>

          <div className="rounded-[28px] border border-line bg-surface p-6 shadow-[var(--bd-shadow)] sm:p-10">
            <h3 className="font-bold text-ink">CV et emploi</h3>
            <ul className="mt-1 divide-y divide-line">
              <LignePrix libelle="Création de CV, modèles et PDF" prix="Gratuit" />
              <LignePrix libelle="Alertes d'offres d'emploi" prix="Gratuit" />
            </ul>

            <h3 className="mt-8 font-bold text-ink">Relecture de mémoire</h3>
            <ul className="mt-1 divide-y divide-line">
              <LignePrix libelle="Document court" detail="Prix minimum" prix={fcfa(ref.prix_min)} />
              <LignePrix libelle={`${nombre(ref.mots_ref)} mots`} detail="Le prix au mot baisse quand le document s'allonge" prix={fcfa(ref.prix_ref)} />
              {ORDRE_URGENCES.filter((u) => u !== "standard" && ref.urgences[u]).map((u) => (
                <LignePrix key={u} libelle={ref.urgences[u].label} prix={`+ ${Math.round((ref.urgences[u].coef - 1) * 100)} %`} />
              ))}
            </ul>

            <h3 id="assistance-prix" className="mt-8 font-bold text-ink">Assistance à la rédaction</h3>
            <ul className="mt-1 divide-y divide-line">
              {NIVEAUX_REDACTION.map((n) => (
                <LignePrix key={n.code} libelle={n.label} detail={n.detail} prix={fcfa(reglages.redaction[n.code])} />
              ))}
            </ul>

            <h3 className="mt-8 font-bold text-ink">Business plan</h3>
            <ul className="mt-1 divide-y divide-line">
              <LignePrix libelle="À la carte" detail="Prix par partie cochée, total affiché avant de payer" prix="Selon le choix" />
            </ul>
          </div>
        </div>
      </section>

      {/* ========== QUESTIONS ========== */}
      <section id="questions" className="scroll-mt-20 bg-surface">
        <div className="wrap section grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <div className="section-head !mb-0">
            <h2>Vos questions.</h2>
            <p>Ce qu&apos;on nous demande le plus souvent avant de commencer.</p>
          </div>
          <Faq />
        </div>
      </section>

      {/* ========== APPEL FINAL ========== */}
      <section className="wrap pt-20">
        <div className="relative overflow-hidden rounded-[32px] bg-band px-7 py-14 text-on-band sm:px-14 sm:py-20">
          <div className="relative max-w-2xl">
            <h2 className="text-[clamp(2.1rem,4.6vw,3.6rem)]">Votre prochain document commence ici.</h2>
            <p className="mt-5 text-lg opacity-85">Un CV en quelques minutes, un mémoire relu dans les temps, un business plan à votre mesure.</p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Link href="/cv/creer" className="btn bg-sun text-[#10213a] hover:-translate-y-0.5">Créer mon CV</Link>
              <Link href="/memoires" className="btn border border-current/30 hover:bg-white/10">Calculer un prix de relecture</Link>
            </div>
          </div>
          <div aria-hidden="true" className="pointer-events-none absolute -bottom-24 right-10 hidden w-[300px] rotate-[8deg] lg:block">
            <FeuilleMemoire />
          </div>
        </div>
      </section>
    </PublicPage>
  );
}

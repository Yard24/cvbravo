"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { NavLink, SkipLink } from "@/components/ui/Primitives";
import { usePathname } from "next/navigation";
import ThemeToggle from "@/components/ThemeToggle";

export function Logo({ href = "/" }: { href?: string }) {
  return (
    <Link href={href} className="group inline-flex items-center gap-2.5 text-ink" aria-label="CV Bravo, accueil">
      {/* Une feuille au coin plié, cochée */}
      <svg aria-hidden="true" width="30" height="34" viewBox="0 0 30 34" className="shrink-0 transition-transform group-hover:-rotate-6">
        <path d="M3 1h17l9 9v20a3 3 0 0 1-3 3H3a3 3 0 0 1-3-3V4a3 3 0 0 1 3-3z" className="fill-brand" />
        <path d="M20 1v6a3 3 0 0 0 3 3h6z" fill="#ffd84d" />
        <path d="M8 19l4.5 4.5L22 14" fill="none" stroke="var(--bd-on-accent)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      <span className="display text-[1.55rem] leading-none tracking-[-0.03em]">CV Bravo</span>
    </Link>
  );
}

const LIENS = [
  { href: "/cv", label: "CV et emploi" },
  { href: "/memoires", label: "Mémoires" },
  { href: "/business-plan", label: "Business plan" },
  { href: "/#tarifs", label: "Tarifs" },
];

export function SiteHeader() {
  const [defile, setDefile] = useState(false);
  const [ouvert, setOuvert] = useState(false);
  const pathname = usePathname();
  const menuButton = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (!ouvert) return;
    const close = (event: KeyboardEvent) => { if (event.key === "Escape") { setOuvert(false); menuButton.current?.focus(); } };
    window.addEventListener("keydown", close);
    return () => window.removeEventListener("keydown", close);
  }, [ouvert]);

  useEffect(() => {
    const surDefilement = () => setDefile(window.scrollY > 50);
    surDefilement();
    window.addEventListener("scroll", surDefilement, { passive: true });
    return () => window.removeEventListener("scroll", surDefilement);
  }, []);
  useEffect(() => setOuvert(false), [pathname]);

  const actif = (href: string) => href.startsWith("/#") ? false : (pathname === href || pathname.startsWith(href + "/"));

  return (
    <header className={`navbar fixed inset-x-0 top-0 z-50 ${defile || ouvert ? "scrolled" : ""}`}>
      <div className="wrap py-3">
        <div className="flex items-center justify-between gap-4">
          <Logo />
          <nav aria-label="Navigation principale" className="hidden md:block">
            <ul className="flex gap-1">
              {LIENS.map((l) => (
                <li key={l.href}><NavLink href={l.href} active={actif(l.href)}>{l.label}</NavLink></li>
              ))}
            </ul>
          </nav>
          <div className="hidden items-center gap-2 md:flex">
            <ThemeToggle />
            <Link href="/connexion" className="rounded-full px-4 py-2 text-[0.9375rem] font-semibold text-ink hover:bg-glass">Se connecter</Link>
            <Link href="/cv/creer" className="btn-primary !min-h-10 !px-5 !py-2 !text-[0.9375rem]">Créer mon CV</Link>
          </div>
          <div className="flex items-center gap-1 md:hidden">
          <ThemeToggle />
          <button
            type="button"
            ref={menuButton}
            onClick={() => setOuvert(!ouvert)}
            aria-expanded={ouvert}
            aria-controls="menu-mobile"
            aria-label={ouvert ? "Fermer le menu" : "Ouvrir le menu"}
            className="-mr-1 flex h-11 w-11 flex-col items-center justify-center gap-[5px] rounded-full hover:bg-glass"
          >
            <span className={`block h-0.5 w-5 rounded bg-ink transition ${ouvert ? "translate-y-[7px] rotate-45" : ""}`}></span>
            <span className={`block h-0.5 w-5 rounded bg-ink transition ${ouvert ? "opacity-0" : ""}`}></span>
            <span className={`block h-0.5 w-5 rounded bg-ink transition ${ouvert ? "-translate-y-[7px] -rotate-45" : ""}`}></span>
          </button>
          </div>
        </div>
        {
          <nav id="menu-mobile" aria-label="Navigation mobile" hidden={!ouvert} className="pb-4 pt-3 md:hidden">
            <ul className="flex flex-col border-t border-line">
              {LIENS.map((l) => (
                <li key={l.href}><Link href={l.href} onClick={() => setOuvert(false)} className="display block border-b border-line py-3.5 text-2xl text-ink">{l.label}</Link></li>
              ))}
            </ul>
            <div className="mt-5 grid grid-cols-2 gap-3">
              <Link href="/connexion" className="btn-secondary">Se connecter</Link>
              <Link href="/cv/creer" className="btn-primary">Créer mon CV</Link>
            </div>
          </nav>
        }
      </div>
    </header>
  );
}

export function SiteFooter() {
  const colonnes: [string, [string, string][]][] = [
    ["Services", [["/cv", "CV et alertes emploi"], ["/cv/creer", "Créer un CV gratuit"], ["/memoires", "Relecture de mémoire"], ["/memoires#assistance", "Assistance à la rédaction"], ["/business-plan", "Business plan à la carte"]]],
    ["Votre compte", [["/inscription", "Créer un compte"], ["/connexion", "Se connecter"], ["/espace/commandes", "Suivre mes commandes"], ["/espace/offres", "Mes offres d'emploi"]]],
  ];
  return (
    <footer className="mt-24 border-t border-line bg-surface">
      <div className="wrap grid gap-10 py-14 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <Logo />
          <p className="mt-4 max-w-sm text-[0.9375rem] text-muted">
            CV, mémoires et business plans, préparés avec soin. Les prix sont affichés en francs CFA avant toute commande.
          </p>
        </div>
        {colonnes.map(([titre, liens]) => (
          <div key={titre}>
            <h2 className="font-sans text-sm font-bold tracking-normal text-ink">{titre}</h2>
            <ul className="mt-4 space-y-2.5">
              {liens.map(([href, label]) => (
                <li key={href}><Link href={href} className="text-[0.9375rem] text-muted transition-colors hover:text-ink">{label}</Link></li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="border-t border-line py-6">
        <p className="wrap text-sm text-muted">© {new Date().getFullYear()} CV Bravo. Tous droits réservés.</p>
      </div>
    </footer>
  );
}

export function PublicPage({ children }: { children: React.ReactNode }) {
  return (
    <>
      <SkipLink target="public-content" />
      <SiteHeader />
      <main id="public-content" tabIndex={-1} className="pt-20">{children}</main>
      <SiteFooter />
    </>
  );
}

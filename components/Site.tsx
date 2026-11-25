"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

export function Logo({ href = "/" }: { href?: string }) {
  return (
    <Link href={href} className="display text-2xl font-extrabold tracking-[-0.03em] text-ink" aria-label="CV Bravo, accueil">
      CV<span className="text-brand">Bravo</span>.
    </Link>
  );
}

const LIENS = [
  { href: "/#services", label: "Services" },
  { href: "/#process", label: "Comment ça marche" },
  { href: "/#tarifs", label: "Tarifs" },
];

export function SiteHeader() {
  const [defile, setDefile] = useState(false);
  const [ouvert, setOuvert] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const surDefilement = () => setDefile(window.scrollY > 50);
    surDefilement();
    window.addEventListener("scroll", surDefilement, { passive: true });
    return () => window.removeEventListener("scroll", surDefilement);
  }, []);
  useEffect(() => setOuvert(false), [pathname]);

  return (
    <header className={`navbar fixed inset-x-0 top-0 z-50 py-4 ${defile ? "scrolled" : ""} ${ouvert ? "open" : ""}`}>
      <div className="wrap flex items-center justify-between gap-4">
        <Logo />
        <nav aria-label="Navigation principale" className="hidden md:block">
          <ul className="flex gap-6">
            {LIENS.map((l) => (
              <li key={l.href}><Link href={l.href} className="text-[0.9375rem] font-medium text-muted transition-colors hover:text-ink">{l.label}</Link></li>
            ))}
          </ul>
        </nav>
        <div className="hidden gap-4 md:flex">
          <Link href="/connexion" className="btn-secondary">Se connecter</Link>
          <Link href="/cv/creer" className="btn-primary">Commencer</Link>
        </div>
        <button
          type="button"
          onClick={() => setOuvert(!ouvert)}
          aria-expanded={ouvert}
          aria-controls="menu-mobile"
          aria-label={ouvert ? "Fermer le menu" : "Ouvrir le menu"}
          className="-mr-2 flex h-11 w-11 flex-col items-center justify-center gap-[5px] md:hidden"
        >
          <span className={`block h-0.5 w-6 bg-ink transition ${ouvert ? "translate-y-[7px] rotate-45" : ""}`}></span>
          <span className={`block h-0.5 w-6 bg-ink transition ${ouvert ? "opacity-0" : ""}`}></span>
          <span className={`block h-0.5 w-6 bg-ink transition ${ouvert ? "-translate-y-[7px] -rotate-45" : ""}`}></span>
        </button>
      </div>
      {ouvert && (
        <div id="menu-mobile" className="wrap pb-4 pt-3 md:hidden">
          <ul className="flex flex-col border-t border-line pt-2">
            {LIENS.map((l) => (
              <li key={l.href}><Link href={l.href} onClick={() => setOuvert(false)} className="block py-3 text-base font-medium text-muted hover:text-ink">{l.label}</Link></li>
            ))}
          </ul>
          <div className="mt-3 flex flex-col gap-3">
            <Link href="/connexion" className="btn-secondary w-full">Se connecter</Link>
            <Link href="/cv/creer" className="btn-primary w-full">Commencer</Link>
          </div>
        </div>
      )}
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="mt-16 border-t border-line pb-6 pt-16">
      <div className="wrap flex flex-wrap items-center justify-between gap-4 max-sm:flex-col max-sm:text-center">
        <p className="text-sm text-muted">© {new Date().getFullYear()} CV Bravo. Prix affichés en francs CFA.</p>
        <ul className="flex flex-wrap justify-center gap-6">
          <li><Link href="/cv" className="text-sm text-muted transition-colors hover:text-ink">CV et emploi</Link></li>
          <li><Link href="/memoires" className="text-sm text-muted transition-colors hover:text-ink">Mémoires</Link></li>
          <li><Link href="/business-plan" className="text-sm text-muted transition-colors hover:text-ink">Business plan</Link></li>
          <li><Link href="/espace/commandes" className="text-sm text-muted transition-colors hover:text-ink">Mes commandes</Link></li>
        </ul>
      </div>
    </footer>
  );
}

export function PublicPage({ children }: { children: React.ReactNode }) {
  return (
    <>
      <SiteHeader />
      <main className="pt-20">{children}</main>
      <SiteFooter />
    </>
  );
}

"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { createClient } from "@/lib/supabase/client";
import { useEspace } from "@/components/EspaceShell";
import { Feedback } from "@/components/ui/Primitives";
import { dateFr } from "@/lib/types";

type NomIcone = "cv" | "stylo" | "livre" | "graphe" | "cloche" | "valise" | "panier" | "dossier";
function Icone({ nom }: { nom: NomIcone }) {
  const t: Record<NomIcone, React.ReactNode> = {
    cv: <><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" /><path d="M14 2v6h6" /><circle cx="10" cy="12" r="2" /><path d="M7 18a3 3 0 0 1 6 0" /></>,
    stylo: <><path d="M12 20h9" /><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z" /></>,
    livre: <><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" /><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" /></>,
    graphe: <><path d="M3 3v18h18" /><path d="M7 15l4-4 3 3 5-6" /></>,
    cloche: <><path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9" /><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0" /></>,
    valise: <><rect x="2" y="7" width="20" height="14" rx="2" /><path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2" /></>,
    panier: <><circle cx="9" cy="21" r="1" /><circle cx="20" cy="21" r="1" /><path d="M1 1h4l2.7 13.4a2 2 0 0 0 2 1.6h9.7a2 2 0 0 0 2-1.6L23 6H6" /></>,
    dossier: <path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z" />,
  };
  return <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">{t[nom]}</svg>;
}

const ACTIONS: { href: string; titre: string; texte: string; icone: NomIcone }[] = [
  { href: "/espace/cv", titre: "Refaire mon CV", texte: "Déposez votre CV, choisissez un modèle, recevez les offres adaptées.", icone: "cv" },
  { href: "/espace/offres", titre: "Mes opportunités", texte: "Consultez les offres associées à votre CV.", icone: "valise" },
  { href: "/espace/candidatures", titre: "Suivre mes candidatures", texte: "Retrouvez vos dossiers et leur état.", icone: "dossier" },
  { href: "/espace/memoires/relecture", titre: "Faire corriger un mémoire", texte: "Déposez le document : le prix s'affiche selon le nombre de mots.", icone: "stylo" },
  { href: "/espace/memoires/redaction", titre: "Être accompagné pour rédiger", texte: "Licence, master professionnel ou master de recherche.", icone: "livre" },
  { href: "/espace/business-plan", titre: "Commander un business plan", texte: "Cochez les éléments voulus, nous rédigeons.", icone: "graphe" },
];

export default function TableauDeBord() {
  const supabase = useMemo(() => createClient(), []);
  const { profil } = useEspace();
  const [stats, setStats] = useState<{ offres: number; cvs: number; commandes: number; candidatures: number } | null>(null);
  const [erreur, setErreur] = useState("");
  const [notifs, setNotifs] = useState<any[]>([]);

  useEffect(() => {
    (async () => {
      const compter = (table: string, f?: (q: any) => any) => {
        let q = supabase.from(table).select("id", { count: "exact", head: true });
        if (f) q = f(q);
        return q.then((r: any) => { if (r.error) throw r.error; return r.count ?? 0; });
      };
      const [offres, cvs, commandes, candidatures, n] = await Promise.all([
        compter("bd_job_matches", (q) => q.eq("status", "nouveau")),
        compter("bd_cvs", (q) => q.is("parent_cv_id", null)),
        compter("bd_orders", (q) => q.in("status", ["en_attente_paiement", "payee", "en_cours"])),
        compter("bd_applications"),
        supabase.from("bd_notifications").select("*").order("created_at", { ascending: false }).limit(4),
      ]);
      if (n.error) throw n.error;
      setStats({ offres, cvs, commandes, candidatures });
      setNotifs(n.data ?? []);
    })().catch(() => setErreur("Impossible de charger les données de votre espace. Rechargez la page."));
  }, [supabase]);

  const prenom = profil.full_name?.trim().split(/\s+/)[0];
  const tuiles: { href: string; label: string; n?: number; icone: NomIcone }[] = [
    { href: "/espace/offres", label: "Nouvelles offres pour vous", n: stats?.offres, icone: "cloche" },
    { href: "/espace/candidatures", label: "Candidatures suivies", n: stats?.candidatures, icone: "valise" },
    { href: "/espace/commandes", label: "Commandes en cours", n: stats?.commandes, icone: "panier" },
    { href: "/espace/cv", label: "CV enregistrés", n: stats?.cvs, icone: "dossier" },
  ];
  const premierPas = stats !== null && stats.cvs === 0;

  return (
    <>
      <div className="relative overflow-hidden rounded-3xl bg-brand px-6 py-8 text-on-brand sm:px-8">
        <div aria-hidden="true" className="absolute -right-16 -top-16 h-56 w-56 rounded-full bg-white/10" />
        <h1 className="relative text-3xl font-extrabold">Bonjour{prenom ? ` ${prenom}` : ""}.</h1>
        <p className="relative mt-1 opacity-85">
          {premierPas ? "Bienvenue ! Commencez par votre CV : il sert aussi à trouver les offres qui vous correspondent." : "Voici où en sont vos documents et vos candidatures."}
        </p>
        {premierPas && <Link href="/espace/cv" className="btn relative mt-5 bg-on-brand text-brand hover:-translate-y-0.5">Ajouter mon CV</Link>}
      </div>

      {erreur && <div className="mt-4"><Feedback kind="error">{erreur}</Feedback></div>}
      <div className="mt-6 grid grid-cols-2 gap-3 lg:grid-cols-4">
        {tuiles.map((t) => (
          <Link key={t.href} href={t.href} className="card lift !p-4 hover:border-brand">
            <span className="grid h-9 w-9 place-items-center rounded-lg bg-brand-soft text-brand"><Icone nom={t.icone} /></span>
            <p className="display mt-3 text-3xl font-extrabold tabular-nums">{t.n ?? "–"}</p>
            <p className="mt-1 text-sm text-muted">{t.label}</p>
          </Link>
        ))}
      </div>

      <h2 className="mt-9 text-xl font-bold">Votre parcours carrière</h2>
      <div className="mt-3 grid gap-3 sm:grid-cols-2">
        {ACTIONS.map((a) => (
          <Link key={a.href} href={a.href} className="card lift flex items-center gap-4 hover:border-brand">
            <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-brand-soft text-brand"><Icone nom={a.icone} /></span>
            <span className="flex-1">
              <span className="block font-bold">{a.titre}</span>
              <span className="mt-0.5 block text-sm text-muted">{a.texte}</span>
            </span>
            <span aria-hidden className="text-xl text-brand">→</span>
          </Link>
        ))}
      </div>

      <div className="mt-9 flex items-baseline justify-between">
        <h2 className="text-xl font-bold">Dernières notifications</h2>
        <Link href="/espace/notifications" className="text-sm font-semibold text-brand">Tout voir</Link>
      </div>
      {stats === null ? <p role="status" className="mt-3 text-muted">{erreur ? "Notifications indisponibles." : "Chargement…"}</p> : notifs.length === 0 ? (
        <p className="card mt-3 text-sm text-muted">
          Rien pour l&apos;instant. Déposez votre CV pour recevoir ici les offres qui vous correspondent.
        </p>
      ) : (
        <ul className="mt-3 space-y-2">
          {notifs.map((n) => (
            <li key={n.id}>
              <Link href={n.link || "/espace/notifications"} className="card flex items-start justify-between gap-3 !p-4 hover:border-brand">
                <span>
                  <span className="block font-semibold">{n.title}</span>
                  {n.body && <span className="block text-sm text-muted">{n.body}</span>}
                </span>
                <span className="shrink-0 text-xs text-muted">{dateFr(n.created_at)}</span>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}

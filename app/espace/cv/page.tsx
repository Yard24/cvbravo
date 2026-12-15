"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { useEspace } from "@/components/EspaceShell";
import FileDrop, { type DocumentAnalyse } from "@/components/FileDrop";
import { MODELES } from "@/lib/modeles";
import { ChoixModele } from "@/components/CvForm";
import { CLE_BROUILLON } from "@/components/CvAtelier";
import { cvPropre } from "@/components/CvForm";
import { ActionButton } from "@/components/ui/Primitives";
import { actionableQuestions, applyCvAnswer } from "@/lib/cv-review";
import { locateCvEvidence } from "@/lib/cv-evidence";
import { cvExploitable } from "@/lib/cvparse";
import { dateFr, type Cv } from "@/lib/types";

type CvLigne = Cv & { use_for_matching?: boolean };

export default function MesCv() {
  const supabase = useMemo(() => createClient(), []);
  const router = useRouter();
  const { userId, profil, email } = useEspace();
  const [cvs, setCvs] = useState<CvLigne[] | null>(null);
  const [modele, setModele] = useState<Cv["template"]>("moderne");
  const [erreur, setErreur] = useState("");
  const [envoi, setEnvoi] = useState(false);
  const [document, setDocument] = useState<DocumentAnalyse | null>(null);

  const [answers, setAnswers] = useState<Record<string,string>>({});
  const questions = document?.cv ? actionableQuestions(document.cv, document.sourceText ?? "") : [];
  const charger = useCallback(async () => {
    const { data } = await supabase.from("bd_cvs").select("*").order("updated_at", { ascending: false });
    setCvs((data as CvLigne[]) ?? []);
  }, [supabase]);
  useEffect(() => {
    charger();
  }, [charger]);

  // Brouillon préparé sans compte dans l'atelier public : on l'enregistre dans l'espace
  useEffect(() => {
    if (!new URLSearchParams(window.location.search).has("importer")) return;
    (async () => {
      try {
        const brut = window.localStorage.getItem(CLE_BROUILLON);
        if (!brut) return;
        const b = JSON.parse(brut);
        const data = cvPropre(b.data ?? {});
        if (!cvExploitable(data)) return;
        const { data: cree } = await supabase.from("bd_cvs")
          .insert({ user_id: userId, title: data.titre ? `CV ${data.titre}` : "Mon CV", template: b.template ?? "moderne", data, status: "pret" })
          .select("id").single();
        if (cree) {
          window.localStorage.removeItem(CLE_BROUILLON);
          supabase.rpc("bd_match_my_cvs").then(() => {});
          router.replace(`/espace/cv/${cree.id}`);
        }
      } catch {
        /* brouillon illisible : on reste sur la liste */
      }
    })();
  }, [supabase, userId, router]);

  /** Dès que le fichier est lu, le CV est créé sur le modèle choisi avec ses rubriques préremplies. */
  async function creerDepuis(doc: DocumentAnalyse) {
    if (envoi) return;
    setEnvoi(true);
    setErreur("");
    try {
    let data = doc.cv && cvExploitable(doc.cv) ? doc.cv : {};
    for (const q of questions) if (answers[q.id]?.trim()) { try { data = applyCvAnswer(data,q,answers[q.id]); } catch (e) { return setErreur(e instanceof Error ? e.message : "Réponse invalide."); } }
    let { data: id, error } = await supabase.rpc("bd_create_cv", { p_document_id: doc.id, p_template: modele, p_data: data });
    if (error) {
      // ancienne version de la base : création puis préremplissage en deux temps
      const ancien = await supabase.rpc("bd_create_cv_from_document", { p_document_id: doc.id, p_template: modele });
      id = ancien.data;
      error = ancien.error;
      if (id && Object.keys(data).length) await supabase.from("bd_cvs").update({ data, status: "pret" }).eq("id", id);
    }
    if (error || !id) return setErreur("La création du CV a échoué. Réessayez.");
    router.push(`/espace/cv/${id}`);
    } catch { setErreur("Création interrompue. Vérifiez votre liste de CV avant de réessayer."); } finally { setEnvoi(false); }
  }

  async function cvVide() {
    setErreur("");
    const { data, error } = await supabase
      .from("bd_cvs")
      .insert({ user_id: userId, title: "Mon CV", template: modele, data: { nom: profil.full_name ?? "", email, telephone: profil.phone ?? "" } })
      .select("id")
      .single();
    if (error || !data) return setErreur("La création du CV a échoué. Réessayez.");
    router.push(`/espace/cv/${data.id}`);
  }

  async function supprimer(cv: Cv) {
    if (!window.confirm(`Supprimer « ${cv.title} » ? Cette action est définitive.`)) return;
    await supabase.from("bd_cvs").delete().eq("id", cv.id);
    charger();
  }

  async function basculerRecherche(cv: CvLigne) {
    const { error } = await supabase.from("bd_cvs").update({ use_for_matching: !cv.use_for_matching }).eq("id", cv.id);
    if (!error) charger();
  }

  return (
    <>
      <h1 className="text-3xl font-bold">Mes CV</h1>
      <p className="mt-1 text-muted">Déposez votre CV : ses informations sont reprises automatiquement sur le modèle choisi. Vous n&apos;avez plus qu&apos;à relire.</p>

      <section className="card mt-6">
        <h2 className="text-lg font-bold">1. Déposez votre CV</h2>
        <p className="mt-1 text-sm text-muted">Aucun poste cible nécessaire. Vous pourrez choisir le style après l’analyse.</p>
        <div className="mt-3">
          <fieldset disabled={envoi}><FileDrop kind="cv" userId={userId} titre={envoi ? "Création de votre CV…" : "Choisir mon CV"} onDone={doc => { setAnswers({}); setDocument(doc); }} /></fieldset>
        </div>
        {document && (
          <section className="mt-5 space-y-3" aria-label="Vérification du CV importé">
            <h3 className="text-lg font-bold">2. Vérifiez les informations extraites</h3>
            {document.warnings?.map(w => <p key={w.code} className="text-sm text-muted">{w.message}</p>)}
            {questions.length > 0 && <section className="rounded-xl border border-line p-3 space-y-3"><h4 className="font-semibold">Quelques précisions facultatives</h4><p className="text-sm text-muted">Répondez seulement si vous le souhaitez. Vous pouvez créer le brouillon directement.</p>{questions.map(q => <label key={q.id} className="label">{q.prompt}<input className="input mt-1" maxLength={160} value={answers[q.id] ?? ""} onChange={e=>setAnswers(prev=>({...prev,[q.id]:e.target.value}))}/></label>)}</section>}
            <div className="grid gap-4 md:grid-cols-2">
              <div><h4 className="font-semibold">Texte source extrait</h4><pre className="mt-2 max-h-96 overflow-auto whitespace-pre-wrap break-words rounded-xl border border-line p-3 text-sm">{document.sourceText ?? "Texte indisponible"}</pre></div>
              <div><h4 className="font-semibold">Préremplissage proposé</h4><pre className="mt-2 max-h-96 overflow-auto whitespace-pre-wrap break-words rounded-xl border border-line p-3 text-sm">{JSON.stringify(document.cv ?? {}, null, 2)}</pre></div>
            </div>
            {document.sourceText && document.cv && <details className="rounded-xl border border-line p-3"><summary className="cursor-pointer font-semibold">Correspondances dans le texte source</summary><ul className="mt-2 space-y-2 text-sm">{locateCvEvidence(document.sourceText, document.cv).map(e => <li key={e.path}><strong>{e.path}</strong> : {e.value} — {e.status === "not_found" ? "Correspondance littérale non trouvée" : `${e.status === "ambiguous" ? "Plusieurs correspondances" : "Correspondance"} : ligne(s) ${e.lines.join(", ")}`}</li>)}</ul><p className="mt-2 text-muted text-xs">Une correspondance textuelle ne prouve pas l’exactitude du champ.</p></details>}
            <p className="text-sm text-muted">Ce brouillon peut omettre des informations. Vous pourrez le corriger dans l’éditeur.</p>
            <ChoixModele value={modele} onChange={setModele} titre="3. Choisissez un modèle (modifiable ensuite)" nu />
            <ActionButton busy={envoi} onClick={() => creerDepuis(document)}>Créer mon brouillon</ActionButton>
            <button disabled={envoi} onClick={() => setDocument(null)} className="btn-ghost">Fermer la comparaison</button>
          </section>
        )}
        {erreur && <p role="alert" className="alert-error mt-4">{erreur}</p>}
        <button disabled={envoi} onClick={cvVide} className="mt-4 text-sm font-semibold text-brand">Je n&apos;ai pas de CV : partir d&apos;un modèle vide →</button>
      </section>

      <h2 className="mt-9 text-xl font-bold">CV enregistrés</h2>
      {cvs === null ? (
        <p className="mt-3 text-muted">Chargement…</p>
      ) : cvs.length === 0 ? (
        <p className="card mt-3 text-sm text-muted">Aucun CV pour le moment.</p>
      ) : (
        <ul className="mt-3 space-y-2">
          {cvs.map((cv) => (
            <li key={cv.id} className="card !p-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="min-w-0">
                  <Link href={`/espace/cv/${cv.id}`} className="block truncate font-bold hover:text-brand">{cv.title}</Link>
                  <p className="text-sm text-muted">
                    Modèle {MODELES.find((m) => m.code === cv.template)?.label ?? cv.template}, modifié le {dateFr(cv.updated_at)}{" "}
                    {cv.parent_cv_id && <span className="badge-blue ml-1">Adapté à une offre</span>}
                  </p>
                </div>
                <div className="flex gap-2">
                  <Link href={`/espace/cv/${cv.id}`} className="btn-ghost">Ouvrir</Link>
                  <button onClick={() => supprimer(cv)} className="btn-danger">Supprimer</button>
                </div>
              </div>
              {!cv.parent_cv_id && cv.use_for_matching !== undefined && (
                <label className="mt-3 flex items-center gap-2 border-t border-line pt-3 text-sm">
                  <input type="checkbox" checked={cv.use_for_matching} onChange={() => basculerRecherche(cv)} className="h-5 w-5 accent-[var(--color-brand)]" />
                  Utiliser ce CV pour la recherche d&apos;offres
                </label>
              )}
            </li>
          ))}
        </ul>
      )}
    </>
  );
}

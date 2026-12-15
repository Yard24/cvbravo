"use client";

import { useId, useRef, useState } from "react";
import { createClient } from "@/lib/supabase/client";
import type { CvData } from "@/lib/types";

import type { CvSourceWarning } from "@/lib/cv-source";

export type DocumentAnalyse = { id: string; mots: number; nom: string; cv?: CvData; sourceText?: string; warnings?: CvSourceWarning[]; extractionNotes?: string[] };

import { documentFormat, MAX_DOCUMENT_BYTES } from "@/lib/document-format";
const MAX = MAX_DOCUMENT_BYTES;
const IMAGE = /\.(jpe?g|png|webp)$/i;

/** Lecture du texte d'une photo de CV, dans le navigateur (aucune image n'est envoyée à un service tiers). */
async function lireImage(file: File, suivi: (p: number) => void): Promise<string> {
  const { createWorker } = await import("tesseract.js");
  const worker = await createWorker(["fra", "eng"], 1, {
    logger: (m: { status: string; progress: number }) => m.status === "recognizing text" && suivi(Math.round(m.progress * 100)),
  });
  try {
    const { data } = await worker.recognize(file);
    return data.text ?? "";
  } finally {
    await worker.terminate();
  }
}

async function lirePdfScanne(file: File, requested: number[], suivi: (p: number) => void): Promise<Record<number, string>> {
  const { getDocumentProxy } = await import("unpdf");
  const pdf = await getDocumentProxy(new Uint8Array(await file.arrayBuffer()));
  if (!requested.length || requested.length > 10 || requested.some(n => !Number.isInteger(n) || n < 1 || n > pdf.numPages)) throw new Error("PDF scanné : maximum 10 pages par import.");
  const { createWorker } = await import("tesseract.js");
  const worker = await createWorker(["fra", "eng"], 1);
  const pages: Record<number, string> = {};
  try {
    for (const [index, n] of requested.entries()) {
      const page = await pdf.getPage(n);
      const base = page.getViewport({ scale: 1 });
      const viewport = page.getViewport({ scale: Math.min(2, 2000 / Math.max(base.width, base.height)) });
      const canvas = document.createElement("canvas");
      canvas.width = Math.ceil(viewport.width); canvas.height = Math.ceil(viewport.height);
      const ctx = canvas.getContext("2d");
      if (!ctx) throw new Error("Lecture PDF indisponible.");
      try {
        await page.render({ canvasContext: ctx, viewport } as Parameters<typeof page.render>[0]).promise;
        const { data } = await worker.recognize(canvas);
        pages[n] = data.text ?? "";
      } finally { canvas.width = 0; canvas.height = 0; page.cleanup(); }
      suivi(Math.round((index + 1) / requested.length * 100));
    }
    return pages;
  } finally { await worker.terminate(); }
}

export default function FileDrop({
  kind,
  userId,
  titre,
  onDone,
}: {
  kind: "cv" | "memoire" | "autre";
  userId: string;
  titre: string;
  onDone: (doc: DocumentAnalyse) => void;
}) {
  const id = useId();
  const running = useRef(false);
  const accepteImages = kind === "cv";
  const [etat, setEtat] = useState<"repos" | "lecture" | "envoi" | "analyse">("repos");
  const [progression, setProgression] = useState(0);
  const [erreur, setErreur] = useState("");
  const [fait, setFait] = useState<DocumentAnalyse | null>(null);

  async function traiter(file: File | undefined) {
    if (!file || running.current) return;
    setErreur("");
    setFait(null);
    const image = accepteImages && (IMAGE.test(file.name));
    if (file.size <= MAX && !documentFormat(file.name, kind, file.size)) {
      return setErreur(accepteImages ? "Envoyez un fichier Word (.docx), PDF, texte ou une photo (JPG, PNG)." : "Envoyez un fichier Word (.docx), PDF ou texte (.txt).");
    }
    if (file.size > MAX) return setErreur("Fichier trop lourd : 20 Mo au maximum.");
    const supabase = createClient();
    const propre = file.name.normalize("NFD").replace(/[^\w.\-]+/g, "_").slice(-80);
    const path = `${userId}/${kind}/${Date.now()}-${propre}`;
    running.current = true;
    try {
      let texteImage: string | undefined;
      if (image) {
        setEtat("lecture");
        setProgression(0);
        try {
          texteImage = (await lireImage(file, setProgression)).trim();
        } catch {
          throw new Error("La lecture de la photo a échoué. Vérifiez votre connexion, ou envoyez le CV en PDF ou Word.");
        }
        if (!texteImage.trim()) throw new Error("Texte illisible sur cette photo. Reprenez-la bien à plat et bien éclairée, ou envoyez le CV en PDF ou Word.");
      }
      setEtat("envoi");
      const { error } = await supabase.storage.from("bd-documents").upload(path, file, { contentType: file.type || undefined });
      if (error) throw new Error("L'envoi a échoué. Vérifiez votre connexion et réessayez.");
      setEtat("analyse");
      const analyser = (text?: string, ocrPages?: Record<number, string>) => fetch("/api/documents/analyser", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ path, name: file.name, mime: file.type, kind, text, ocrPages }),
      });
      let res = await analyser(texteImage);
      let json = await res.json().catch(() => ({}));
      if (!res.ok && json.code === "OCR_REQUIRED" && kind === "cv") {
        setEtat("lecture"); setProgression(0);
        const pages = await lirePdfScanne(file, Array.isArray(json.pages) ? json.pages : [], setProgression);
        if (Object.values(pages).some(text => !text.trim())) throw new Error("Le scan ne contient aucun texte lisible.");
        setEtat("analyse");
        res = await analyser(undefined, pages);
        json = await res.json().catch(() => ({}));
      }
      if (!res.ok) throw new Error(json.erreur || "Analyse impossible. Réessayez.");
      setFait(json);
      onDone(json);
    } catch (e) {
      setErreur(e instanceof Error ? e.message : "Une erreur est survenue.");
    } finally {
      running.current = false;
      setEtat("repos");
    }
  }

  const occupe = etat !== "repos";
  const aide = accepteImages ? "Word, PDF ou photo du CV, 20 Mo au maximum. Touchez pour choisir un fichier." : "Word (.docx), PDF ou texte, 20 Mo au maximum. Touchez pour choisir un fichier.";
  return (
    <div>
      <label
        htmlFor={id}
        onDragOver={(e) => e.preventDefault()}
        onDrop={(e) => {
          e.preventDefault();
          if (!occupe) traiter(e.dataTransfer.files?.[0]);
        }}
        className={`block cursor-pointer rounded-3xl focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-brand border-2 border-dashed px-5 py-9 text-center transition ${
          occupe ? "border-line bg-tile" : "border-brand/40 bg-brand-soft/50 hover:border-brand"
        }`}
      >
        <span className="display block text-lg font-bold">{titre}</span>
        <span role="status" className="mt-1 block text-sm text-muted">
          {etat === "lecture" ? `Reconnaissance du texte… ${progression} %` : etat === "envoi" ? "Envoi du fichier…" : etat === "analyse" ? "Lecture du document…" : aide}
        </span>
        <input
          id={id}
          type="file"
          accept={accepteImages ? ".pdf,.docx,.txt,image/jpeg,image/png,image/webp" : ".pdf,.docx,.txt"}
          disabled={occupe}
          onChange={(e) => {
            traiter(e.target.files?.[0]);
            e.target.value = "";
          }}
          className="sr-only"
        />
      </label>
      <div aria-live="polite" className="mt-3 space-y-2">
        {erreur && <p role="alert" className="alert-error">{erreur}</p>}
        {fait?.extractionNotes?.map((note, i) => <p key={i} className="text-sm text-muted">{note}</p>)}
        {fait && (
          <p className="alert-ok">
            <strong>{fait.nom}</strong> reçu : {new Intl.NumberFormat("fr-FR").format(fait.mots)} mots lus.
          </p>
        )}
      </div>
    </div>
  );
}

import { NextResponse, type NextRequest } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { documentFormat, MAX_DOCUMENT_BYTES } from "@/lib/document-format";
import { validSignature, normalizeSource, joinPdfPages } from "@/lib/document-extraction";
import { compterMots } from "@/lib/pricing";
import { inspectCvSource } from "@/lib/cv-source";
import { analyserCv } from "@/lib/cvparse";

export const runtime = "nodejs";
export const maxDuration = 60;

const KINDS = ["cv", "memoire", "autre"];

async function extraireTexte(buffer: Buffer, nom: string): Promise<string> {
  const ext = nom.toLowerCase().split(".").pop();
  if (ext === "docx") {
    const mammoth = await import("mammoth");
    const { value } = await mammoth.extractRawText({ buffer });
    return value;
  }
  if (ext === "pdf") {
    const { extractText, getDocumentProxy } = await import("unpdf");
    const pdf = await getDocumentProxy(new Uint8Array(buffer));
    const { text } = await extractText(pdf, { mergePages: false });
    return joinPdfPages(text);
  }
  if (ext === "txt" || ext === "md") return buffer.toString("utf8");
  throw new Error("FORMAT");
}

export async function POST(request: NextRequest) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return NextResponse.json({ erreur: "Connexion requise." }, { status: 401 });

  const body = await request.json().catch(() => null);
  const path = String(body?.path || "");
  const name = String(body?.name || "").slice(0, 200);
  const kind = String(body?.kind || "autre");
  if (!path.startsWith(`${user.id}/`) || path.includes("..") || !name || !KINDS.includes(kind)) {
    return NextResponse.json({ erreur: "Demande invalide." }, { status: 400 });
  }

  const { data: blob, error: dlError } = await supabase.storage.from("bd-documents").download(path);
  if (dlError || !blob) return NextResponse.json({ erreur: "Fichier introuvable. Réessayez l'envoi." }, { status: 404 });

  if (blob.size > MAX_DOCUMENT_BYTES) return NextResponse.json({ erreur: "Fichier trop lourd : 20 Mo au maximum." }, { status: 413 });

  const ext = documentFormat(name, kind, blob.size);
  if (!ext) return NextResponse.json({ erreur: "Format non pris en charge ou fichier vide." }, { status: 422 });

  const bytes = Buffer.from(await blob.arrayBuffer());
  if (!validSignature(bytes, ext)) return NextResponse.json({ erreur: "Le contenu ne correspond pas au format annoncé." }, { status: 422 });

  // Photo de CV : le texte a été lu dans le navigateur. Accepté pour les CV seulement
  // (pour un mémoire, le nombre de mots fixe le prix : il est toujours compté ici, côté serveur).
  const estImage = /\.(jpe?g|png|webp)$/i.test(name);
  let texte = "";
  try {
    if (estImage) {
      if (kind !== "cv" || typeof body?.text !== "string") throw new Error("FORMAT");
      if (body.text.length > 60000) return NextResponse.json({ erreur: "Texte OCR trop long. Importez le document en plusieurs parties." }, { status: 422 });
      texte = body.text;
    } else {
      texte = await extraireTexte(bytes, name);
    }
  } catch (e) {
    const format = e instanceof Error && e.message === "FORMAT";
    return NextResponse.json(
      {
        erreur: format
          ? "Format non pris en charge. Envoyez un fichier Word (.docx), PDF ou texte (.txt)."
          : "Impossible de lire ce fichier. S'il est protégé ou scanné, envoyez une version Word (.docx).",
      },
      { status: 422 }
    );
  }
  texte = normalizeSource(texte);
  if (kind === "cv" && ext === "pdf" && !texte && typeof body?.text === "string" && body.text.length <= 60000) texte = normalizeSource(body.text);
  const mots = compterMots(texte);
  if (mots < 1) {
    return NextResponse.json(
      { code: kind === "cv" && ext === "pdf" ? "OCR_REQUIRED" : "EMPTY_TEXT", erreur: "Aucun texte trouvé. Pour un PDF scanné, importez une photo nette de chaque page ou une version Word." },
      { status: 422 }
    );
  }

  const { data: id, error } = await supabase.rpc("bd_register_document", {
    p_secret: process.env.BD_SERVER_SECRET,
    p_user: user.id,
    p_kind: kind,
    p_path: path,
    p_name: name,
    p_mime: String(body?.mime || "").slice(0, 120),
    p_words: mots,
    p_text: texte,
  });
  if (error) return NextResponse.json({ erreur: "Enregistrement impossible. Réessayez." }, { status: 500 });
  return NextResponse.json({ id, mots, nom: name, cv: kind === "cv" ? analyserCv(texte) : undefined, sourceText: kind === "cv" ? texte : undefined, warnings: kind === "cv" ? inspectCvSource(texte) : undefined });
}

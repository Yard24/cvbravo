"use client";
import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useEspace } from "@/components/EspaceShell";
import { createClient } from "@/lib/supabase/client";
import { Feedback, LoadingState, ActionButton } from "@/components/ui/Primitives";
import { dateFr } from "@/lib/types";
type Doc = { id: string; kind: string; file_name: string; storage_path: string; created_at: string; word_count: number | null };
export default function Documents() {
  const { userId } = useEspace();
  const supabase = useMemo(() => createClient(), []);
  const [docs, setDocs] = useState<Doc[] | null>(null);
  const [error, setError] = useState("");
  const [query, setQuery] = useState("");
  const [busy, setBusy] = useState<string | null>(null);
  useEffect(() => {
    let active = true;
    setDocs(null); setError("");
    supabase.from("bd_documents").select("id,kind,file_name,storage_path,created_at,word_count").eq("user_id", userId).order("created_at", { ascending: false }).then(({data,error}) => {
      if (!active) return;
      if (error) setError("Impossible de charger vos documents."); else setDocs(data ?? []);
    });
    return () => { active = false; };
  }, [supabase,userId]);
  async function download(doc: Doc) {
    if (busy || !doc.storage_path.startsWith(userId + "/")) return;
    setBusy(doc.id); setError("");
    try {
      const {data,error} = await supabase.storage.from("bd-documents").download(doc.storage_path);
      if (error || !data) throw new Error();
      const url = URL.createObjectURL(data);
      const a = document.createElement("a"); a.href = url; a.download = doc.file_name; document.body.appendChild(a); a.click(); a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
    } catch { setError("Téléchargement impossible. Réessayez."); } finally { setBusy(null); }
  }
  const filtered = docs?.filter(d => (d.file_name + " " + d.kind).toLowerCase().includes(query.trim().toLowerCase()));
  return <><h1 className="text-3xl font-bold">Mes documents</h1><p className="mt-2 text-muted">Retrouvez vos fichiers importés et téléchargez les originaux.</p>
    <Link href="/espace/cv" className="btn-primary mt-4">Importer un CV</Link>
    <label className="label mt-6">Rechercher un document<input className="input mt-1" value={query} onChange={e=>setQuery(e.target.value)} /></label>
    {error && <Feedback kind="error">{error}</Feedback>}
    {docs === null ? !error && <LoadingState>Chargement des documents…</LoadingState> : <><p role="status" className="my-3 text-sm text-muted">{filtered?.length ?? 0} document(s)</p><ul className="space-y-3">{filtered?.map(d => <li key={d.id} className="card flex flex-wrap items-center justify-between gap-3"><div className="min-w-0"><p className="break-all font-semibold">{d.file_name}</p><p className="text-sm text-muted">{({ cv: "CV", memoire: "Mémoire", autre: "Document" } as Record<string, string>)[d.kind] ?? "Document"}, importé le {dateFr(d.created_at)}</p></div><ActionButton busy={busy===d.id} disabled={busy!==null} onClick={()=>download(d)}>Télécharger</ActionButton></li>)}</ul>{!filtered?.length && <p className="card text-muted">Aucun document correspondant.</p>}</>}
  </>;
}

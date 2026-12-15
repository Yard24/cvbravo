import type { CvData } from "./types";
export type CareerSignal = { text: string; path: string; kind: "role" | "education" | "skill" };
export type CareerRule = { id: string; label: string; terms: string[] };
export type CareerSuggestion = { id: string; label: string; evidence: CareerSignal[]; score: number };
const normalize = (s: string) => s.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase().replace(/[^\p{L}\p{N}]+/gu, " ").trim();
export function careerSignals(cv: CvData): CareerSignal[] {
  const result: CareerSignal[] = [];
  const add = (text: string | undefined, path: string, kind: CareerSignal["kind"]) => {
    if (text?.trim()) result.push({ text: text.trim(), path, kind });
  };
  add(cv.titre, "titre", "role");
  cv.experiences?.forEach((e,i) => add(e.poste, "experiences."+i+".poste", "role"));
  cv.formations?.forEach((e,i) => add(e.diplome, "formations."+i+".diplome", "education"));
  cv.competences?.forEach((s,i) => add(s, "competences."+i, "skill"));
  return result;
}
/** Discovery only, not eligibility or a probability. Rules supplied by a versioned catalog. */
export function discoverCareers(cv: CvData, rules: readonly CareerRule[]): CareerSuggestion[] {
  const signals = careerSignals(cv);
  return rules.flatMap(rule => {
    const terms = rule.terms.map(normalize).filter(Boolean);
    const evidence = signals.filter(s => terms.some(t => (" "+normalize(s.text)+" ").includes(" "+t+" ")));
    const kinds = new Set(evidence.map(s => s.kind));
    const score = (kinds.has("role") ? 3 : 0) + (kinds.has("education") ? 2 : 0) + (kinds.has("skill") ? 1 : 0);
    return score ? [{ id: rule.id, label: rule.label, evidence, score }] : [];
  }).sort((a,b) => b.score-a.score || a.id.localeCompare(b.id));
}

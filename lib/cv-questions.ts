import type { CvData } from "./types";
import { locateCvEvidence } from "./cv-evidence";
export type CvQuestion = { id: string; path: string; reason: "missing" | "uncertain"; prompt: string };
export function buildCvQuestions(data: CvData, source?: string): CvQuestion[] {
  const questions: CvQuestion[] = [];
  const missing = (path: string, value: string | undefined, prompt: string) => {
    if (!value?.trim()) questions.push({ id: "missing:" + path, path, reason: "missing", prompt });
  };
  missing("nom", data.nom, "Quel nom souhaitez-vous afficher sur votre CV ?");
  missing("titre", data.titre, "Quel poste ou domaine professionnel visez-vous ?");
  if (!data.email?.trim() && !data.telephone?.trim()) missing("contact", undefined, "Quel moyen de contact souhaitez-vous communiquer, si vous le souhaitez ?");
  data.experiences?.forEach((e, i) => {
    missing("experiences." + i + ".poste", e.poste, "Quel poste occupiez-vous pour cette expérience ?");
    missing("experiences." + i + ".debut", e.debut, "Quand cette expérience a-t-elle commencé ?");
  });
  if (source?.trim()) for (const e of locateCvEvidence(source, data)) {
    if (e.status !== "unique") questions.push({ id: "uncertain:" + e.path, path: e.path, reason: "uncertain", prompt: "Pouvez-vous confirmer ou corriger cette information : « " + e.value + " » ?" });
  }
  return questions;
}

import type { CvData } from "./types";
import { locateCvEvidence } from "./cv-evidence";
import { buildCvQuestions, type CvQuestion } from "./cv-questions";
export function reviewCv(data: CvData, source: string) {
 const evidence = locateCvEvidence(source,data);
 const questions = buildCvQuestions(data,source).filter(q => q.path !== "contact" && !/\.description$|^profil$/.test(q.path)).slice(0,5);
 return { evidence, questions, unresolved: evidence.filter(e=>e.status!=="unique").length };
}
export function applyCvAnswer(data: CvData, question: CvQuestion, raw: string): CvData {
 const value = raw.trim();
 if (!value || value.length > 160 || /[\u0000-\u001f]/.test(value)) throw new Error("Réponse invalide.");
 const result: CvData = structuredClone(data);
 if (question.path === "nom") { result.nom=value; return result; }
 const match = /^experiences\.(\d+)\.(poste|debut)$/.exec(question.path);
 if (!match) throw new Error("Champ à modifier dans l’éditeur.");
 const item = result.experiences?.[Number(match[1])];
 if (!item) throw new Error("Expérience introuvable.");
 if (match[2]==="debut") {
  if (!/\b(?:19|20)\d{2}\b/.test(value)) throw new Error("Indiquez au moins une année.");
  item.debut=value;
 } else item.poste=value;
 return result;
}
export function actionableQuestions(data: CvData, source: string) {
 return reviewCv(data,source).questions.filter(q=>q.path==="nom" || /^experiences\.\d+\.(poste|debut)$/.test(q.path));
}

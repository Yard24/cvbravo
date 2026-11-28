import type { Cv } from "./types";

export const MODELES: { code: Cv["template"]; label: string; detail: string }[] = [
  { code: "moderne", label: "Horizon", detail: "Colonne bleu nuit, photo en arche. Gestion, finance, administration." },
  { code: "classique", label: "Bordeaux", detail: "Grand nom à empattements, colonne bordeaux. Communication, commerce, juridique." },
  { code: "compact", label: "Lagune", detail: "En-tête vert en biais, photo ronde. Agronomie, santé, projets de terrain." },
];

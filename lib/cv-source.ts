/** Lossless line inventory of extracted text. Not a layout or OCR fidelity guarantee. */
export type CvSourceLine = { line: number; text: string };
export type CvSource = { version: 1; text: string; lines: CvSourceLine[] };
export function inventoryCvSource(text: string): CvSource {
  return { version: 1, text, lines: text.split(/\r\n|\n|\r/).map((value, index) => ({ line: index + 1, text: value })) };
}
export type CvSourceWarning = { code: string; message: string };
export function inspectCvSource(text: string): CvSourceWarning[] {
  const warnings: CvSourceWarning[] = [];
  if (text.split(/\r\n|\n|\r/).filter(line => line.trim()).length > 600)
    warnings.push({ code: "LEGACY_LINE_LIMIT", message: "Le préremplissage historique ignore les lignes au-delà de 600." });
  warnings.push({ code: "REVIEW_REQUIRED", message: "Le préremplissage est heuristique : vérifiez chaque rubrique avec le texte source, notamment les certifications, références et dates." });
  return warnings;
}

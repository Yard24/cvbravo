import { inventoryCvSource } from "./cv-source";
import type { CvData } from "./types";

export type FieldEvidence = { path: string; value: string; lines: number[]; status: "unique" | "ambiguous" | "not_found" };
const normalize = (value: string) => value.normalize("NFC").toLocaleLowerCase("fr").replace(/\s+/g, " ").trim();

/** Literal matches only: evidence is a review aid, never factual verification. */
export function locateCvEvidence(text: string, data: CvData): FieldEvidence[] {
  const source = inventoryCvSource(text).lines.map(l => ({ line: l.line, normalized: normalize(l.text) }));
  const results: FieldEvidence[] = [];
  function visit(value: unknown, path: string) {
    if (typeof value === "string") {
      const needle = normalize(value);
      if (!needle || path === "photo") return;
      const lines = source.filter(l => l.normalized.includes(needle)).map(l => l.line);
      results.push({ path, value, lines, status: lines.length === 1 ? "unique" : lines.length > 1 ? "ambiguous" : "not_found" });
    } else if (Array.isArray(value)) {
      value.forEach((item, i) => visit(item, path + "." + i));
    } else if (value && typeof value === "object") {
      Object.entries(value).forEach(([key, item]) => visit(item, path ? path + "." + key : key));
    }
  }
  visit(data, "");
  return results;
}

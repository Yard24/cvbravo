import { inventoryCvSource } from "./cv-source";
import type { CvData } from "./types";

export type FieldEvidence = { path: string; value: string; lines: number[]; status: "unique" | "ambiguous" | "not_found" };
const normalize = (value: string) => value.normalize("NFC").toLocaleLowerCase("fr").replace(/\s+/g, " ").trim();

/** Literal matches only: evidence is a review aid, never factual verification. */
export function locateCvEvidence(text: string, data: CvData): FieldEvidence[] {
  const source = inventoryCvSource(text).lines.map(l => ({ line: l.line, normalized: normalize(l.text) }));
  const results: FieldEvidence[] = [];
  // Join normalized lines with a single separator and retain their offsets.
  let joined = "";
  const spans: { line: number; start: number; end: number }[] = [];
  for (const l of source) {
    if (!l.normalized) continue;
    if (joined) joined += " ";
    const start = joined.length;
    joined += l.normalized;
    spans.push({ line: l.line, start, end: joined.length });
  }
  function visit(value: unknown, path: string) {
    if (typeof value === "string") {
      const needle = normalize(value);
      if (!needle || path === "photo") return;
      const lines = new Set<number>();
      let count = 0;
      let offset = 0;
      while (offset <= joined.length - needle.length) {
        const start = joined.indexOf(needle, offset);
        if (start === -1) break;
        count++;
        for (const span of spans) {
          if (span.start >= start + needle.length) break;
          if (span.end > start) lines.add(span.line);
        }
        offset = start + 1;
      }
      results.push({ path, value, lines: [...lines], status: count === 1 ? "unique" : count > 1 ? "ambiguous" : "not_found" });
    } else if (Array.isArray(value)) {
      value.forEach((item, i) => visit(item, path + "." + i));
    } else if (value && typeof value === "object") {
      Object.entries(value).forEach(([key, item]) => visit(item, path ? path + "." + key : key));
    }
  }
  visit(data, "");
  return results;
}

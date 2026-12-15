import { test } from "node:test";
import { strict as assert } from "node:assert";
import { inventoryCvSource, inspectCvSource } from "../lib/cv-source";

test("preserves exact source including whitespace and mixed line endings", () => {
  const text = "  Profil\r\n\nCertifications\rDiplôme\n";
  const source = inventoryCvSource(text);
  assert.equal(source.text, text);
  assert.deepEqual(source.lines.map(l => l.text), ["  Profil", "", "Certifications", "Diplôme", ""]);
  assert.deepEqual(source.lines.map(l => l.line), [1, 2, 3, 4, 5]);
});
test("does not truncate long source and warns about legacy parser", () => {
  const text = Array.from({ length: 601 }, (_, i) => "Ligne " + i).join("\n");
  assert.equal(inventoryCvSource(text).lines.length, 601);
  assert.ok(inspectCvSource(text).some(w => w.code === "LEGACY_LINE_LIMIT"));
});
test("requires review even for short source", () => {
  assert.ok(inspectCvSource("CV").some(w => w.code === "REVIEW_REQUIRED"));
  assert.ok(!inspectCvSource("CV").some(w => w.code === "LEGACY_LINE_LIMIT"));
});

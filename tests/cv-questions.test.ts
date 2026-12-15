import { test } from "node:test";
import { strict as assert } from "node:assert";
import { buildCvQuestions } from "../lib/cv-questions";
test("empty CV asks for identity, target and optional contact", () => {
  assert.deepEqual(buildCvQuestions({}).map(q => q.path), ["nom", "titre", "contact"]);
});
test("does not require photo or experience from a new candidate", () => {
  assert.deepEqual(buildCvQuestions({ nom: "Exemple", titre: "Stagiaire", email: "test@example.invalid" }), []);
});
test("asks for confirmation of unmatched data without modifying it", () => {
  const data = { nom: "Exemple", titre: "Stagiaire", telephone: "123456" };
  const before = JSON.stringify(data);
  assert.ok(buildCvQuestions(data, "Exemple\n123456").some(q => q.id === "uncertain:titre"));
  assert.equal(JSON.stringify(data), before);
});

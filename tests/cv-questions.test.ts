import { test } from "node:test";
import { strict as assert } from "node:assert";
import { buildCvQuestions } from "../lib/cv-questions";
test("empty CV asks for identity and optional contact, never target role", () => {
  assert.deepEqual(buildCvQuestions({}).map(q => q.path), ["nom", "contact"]);
});
test("does not require photo or experience from a new candidate", () => {
  assert.deepEqual(buildCvQuestions({ nom: "Exemple", titre: "Stagiaire", email: "test@example.invalid" }), []);
});
test("does not ask about unmatched target title or modify data", () => {
  const data = { nom: "Exemple", titre: "Stagiaire", telephone: "123456" };
  const before = JSON.stringify(data);
  assert.ok(buildCvQuestions(data, "Exemple\n123456").every(q => q.path !== "titre"));
  assert.equal(JSON.stringify(data), before);
});

test("does not ask about repeated literal matches", () => {
  assert.deepEqual(buildCvQuestions({ nom: "Exemple", email: "test@example.invalid" }, "Exemple\nExemple\ntest@example.invalid"), []);
});

import { test } from "node:test";
import { strict as assert } from "node:assert";
import { locateCvEvidence } from "../lib/cv-evidence";
test("reports unique, ambiguous and missing evidence without inventing matches", () => {
  const evidence = locateCvEvidence("Camille Exemple\nParis\nParis\n", { nom: "Camille Exemple", ville: "Paris", titre: "Ingénieur", photo: "data:image/png;base64,abc" });
  assert.deepEqual(evidence.map(e => [e.path, e.status, e.lines]), [["nom", "unique", [1]], ["ville", "ambiguous", [2, 3]], ["titre", "not_found", []]]);
});

test("one multiline match is unique", () => {
  assert.deepEqual(locateCvEvidence("Gestion de\nprojet", { profil: "Gestion de projet" })[0], { path: "profil", value: "Gestion de projet", lines: [1, 2], status: "unique" });
});
test("repeated matches on one line are ambiguous", () => {
  assert.equal(locateCvEvidence("Paris Paris", { ville: "Paris" })[0].status, "ambiguous");
});

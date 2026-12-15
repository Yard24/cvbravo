import { test } from "node:test";
import { strict as assert } from "node:assert";
import { discoverCareers } from "../lib/career-discovery";
const rules = [{id:"accounting",label:"Comptable",terms:["comptabilité"]},{id:"finance",label:"Assistant financier",terms:["comptabilité","finance"]}];
test("suggests multiple careers without a target title", () => {
  const cv = { formations: [{ diplome:"Licence en comptabilité" }], competences:["Finance"] };
  const before = JSON.stringify(cv);
  assert.deepEqual(discoverCareers(cv,rules).map(r=>r.id),["finance","accounting"]);
  assert.equal(JSON.stringify(cv),before);
});
test("does not infer from identity or contact", () => {
  assert.deepEqual(discoverCareers({nom:"Finance",email:"finance@example.invalid"},rules),[]);
});
test("matches accents but not substrings of words", () => {
  assert.equal(discoverCareers({competences:["comptabilite"]},rules).length,2);
  assert.equal(discoverCareers({competences:["microfinance"]},rules).length,0);
});

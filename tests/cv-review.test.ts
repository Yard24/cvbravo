import { test } from "node:test";
import assert from "node:assert/strict";
import { analyserCv } from "../lib/cvparse";
import { reviewCv, applyCvAnswer, actionableQuestions } from "../lib/cv-review";
test("French and English synthetic CVs retain explicit skills and dates",()=>{
 for(const [heading,skills] of [["EXPÉRIENCES","COMPÉTENCES"],["WORK EXPERIENCE","SKILLS"]]){
 const source=["Alex Exemple","alex@example.invalid",heading,"2020 – 2023 Technicien chez Société Exemple","• Maintenance",skills,"Excel; SQL"].join("\n");
 const cv=analyserCv(source);
 assert.equal(cv.email,"alex@example.invalid"); assert.equal(cv.experiences?.[0].debut,"2020"); assert.deepEqual(cv.competences,["Excel","SQL"]);
 assert.ok(reviewCv(cv,source).evidence.some(e=>e.path==="email" && e.status==="unique"));
 }
});
test("answers optional, bounded, immutable and restricted",()=>{
 const data={experiences:[{poste:"",debut:""}]};
 const qs=actionableQuestions(data,"");
 const q=qs.find(q=>q.path==="experiences.0.debut")!;
 assert.throws(()=>applyCvAnswer(data,q,"inconnu"));
 assert.equal(applyCvAnswer(data,q,"2022").experiences?.[0].debut,"2022");
 assert.equal(data.experiences[0].debut,"");
 assert.throws(()=>applyCvAnswer(data,{...q,path:"__proto__.x"},"test"));
 assert.ok(qs.length<=5);
});

import {test} from "node:test";import assert from "node:assert/strict";import {rankOffers,targetCv,matchOffer} from "../lib/job-match-v1";
const cv={titre:"Technicien solaire",competences:["Comptabilité","Pompage solaire"],experiences:[{poste:"Technicien",debut:"2020"}]};
const offer={id:"a",title:"Technicien solaire",description:"Pompage"};
test("no mandatory target and blocked offer excluded",()=>{assert.equal(rankOffers(cv,[offer,{...offer,id:"b",expired:true}]).length,1);assert.ok(matchOffer(cv,offer).evidence.length);});
test("unknown requirement stays unknown",()=>{assert.equal(matchOffer(cv,{...offer,requirements:[{id:"visa",label:"Autorisation",status:"unknown"}]}).unknown.length,1);});
test("targeting only reorders skills",()=>{const result=targetCv(cv,offer);assert.deepEqual(result.competences,["Pompage solaire","Comptabilité"]);assert.deepEqual(result.experiences,cv.experiences);assert.equal(cv.competences[0],"Comptabilité");});

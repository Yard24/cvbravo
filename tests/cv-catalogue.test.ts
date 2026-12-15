import {test} from "node:test";
import assert from "node:assert/strict";
import {catalogue,families} from "../lib/cv-catalogue";
import {recommendTemplates} from "../lib/cv-template-selection";
test("180 unique configurations across nine families",()=>{assert.equal(catalogue.length,180);assert.equal(new Set(catalogue.map(m=>m.id)).size,180);for(const f of families)assert.equal(catalogue.filter(m=>m.family===f.id).length,20);});
test("default recommendations are linear without photo",()=>{assert.ok(recommendTemplates().every(r=>r.model && r.linear && !r.photo));assert.equal(recommendTemplates({sector:"technical"})[0].model.family,"hexagone");});

import {test} from "node:test";
import assert from "node:assert/strict";
import {cvBlocks,safePhoto} from "../lib/cv-layout";
test("long experience remains intact",()=>{const description="Mission\n".repeat(500);const blocks=cvBlocks({nom:"Alex Exemple",experiences:[{poste:"Technicien",description}],langues:["Français C2"]});assert.equal(blocks[1].lines[1],description);assert.equal(blocks[2].lines[0],"Français C2");});
test("photo restrictions",()=>{assert.equal(safePhoto("https://example.invalid/photo"),undefined);assert.equal(safePhoto("data:image/svg+xml;base64,AAAA"),undefined);assert.equal(safePhoto("data:image/png;base64,AAAA"),"data:image/png;base64,AAAA");});

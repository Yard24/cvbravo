import { test } from "node:test";
import assert from "node:assert/strict";
import { documentFormat, MAX_DOCUMENT_BYTES } from "../lib/document-format";
test("valid formats and exact size limit",()=>{assert.equal(documentFormat("CV.PDF","cv",MAX_DOCUMENT_BYTES),"pdf");assert.equal(documentFormat("cv.webp","cv",1),"webp");assert.equal(documentFormat("memoire.docx","memoire",1),"docx");});
test("reject empty, oversized, unsupported and wrong kind",()=>{for(const [name,kind,size] of [["cv.pdf","cv",0],["cv.pdf","cv",MAX_DOCUMENT_BYTES+1],["cv.exe","cv",1],["memoire.png","memoire",1],["cv.pdf","unknown",1]] as const) assert.equal(documentFormat(name,kind,size),null);});

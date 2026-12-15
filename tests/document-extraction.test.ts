import { test } from "node:test";
import assert from "node:assert/strict";
import { validSignature, normalizeSource, joinPdfPages } from "../lib/document-extraction";
test("reject disguised files",()=>{assert.equal(validSignature(Buffer.from("%PDF-1.7"),"pdf"),true);assert.equal(validSignature(Buffer.from("fake"),"pdf"),false);assert.equal(validSignature(Buffer.from([80,75,3,4]),"docx"),true);assert.equal(validSignature(Buffer.from([255,216,255]),"png"),false);});
test("preserve accents, paragraphs and page boundaries",()=>{assert.equal(normalizeSource("  Cafe\u0301\r\n2024\r\n\r\nDiplôme "), "Café\n2024\n\nDiplôme");assert.equal(joinPdfPages(["A","B"]),"A\n\nB");});

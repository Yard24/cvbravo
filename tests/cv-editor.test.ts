import {test} from "node:test";
import assert from "node:assert/strict";
import {moveItem,measureOverflow} from "../lib/cv-editor";
test("reorder preserves all items without mutation",()=>{const a=["a","b","c"];assert.deepEqual(moveItem(a,0,2),["b","c","a"]);assert.deepEqual(a,["a","b","c"]);assert.deepEqual(moveItem(a,-1,1),a);});
test("A4 measurement flags excess",()=>{assert.equal(measureOverflow(794,1123).vertical,false);assert.equal(measureOverflow(800,1300).horizontal,true);assert.equal(measureOverflow(794,1300).pages,2);});

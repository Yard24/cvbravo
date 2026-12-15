import {test} from "node:test";
import assert from "node:assert/strict";
import {permitted,nextQuestions,answer,proposeQuestions} from "../lib/assistant-session";
test("consent scoped, revoked and expired",()=>{const events=[{scope:"assistant" as const,granted:true,at:1},{scope:"assistant" as const,granted:false,at:2}];assert.equal(permitted(events,"assistant",3),false);assert.equal(permitted(events,"submission",1),false);assert.equal(permitted([{scope:"assistant",granted:true,at:1,expiresAt:2}],"assistant",2),false);});
test("answered and skipped questions do not repeat",()=>{const s={answers:{},skipped:[]};const d={experiences:[{}]};const q=nextQuestions(d,s)[0];const a=answer(s,q,"Alex Exemple");assert.ok(!nextQuestions(d,a).some(x=>x.path===q.path));assert.ok(!nextQuestions(d,{...s,skipped:[q.path]}).some(x=>x.path===q.path));});
test("external provider not called without consent",async()=>{let called=false;await assert.rejects(()=>proposeQuestions({async propose(){called=true;return [];}},[],[],1));assert.equal(called,false);});

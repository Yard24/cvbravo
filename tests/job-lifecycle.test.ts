import {test} from "node:test";import assert from "node:assert/strict";import {jobState,indexJobs,retryAt,dueSources,coverage} from "../lib/job-lifecycle";
test("unknown is not expired",()=>{assert.equal(jobState(1000,undefined,503),"unknown");assert.equal(jobState(1000,undefined,410),"unavailable");assert.equal(jobState(1000,"1970-01-01T00:00:00Z"),"expired");});
test("search 10000 synthetic records",()=>{const jobs=Array.from({length:10000},(_,i)=>({id:i,title:i===9999?"Ingénieur solaire":"Comptable"}));const search=indexJobs(jobs,j=>j.title);assert.deepEqual(search("ingenieur solaire").map(j=>j.id),[9999]);});
test("retry respects delay and due order",()=>{assert.equal(retryAt(0,2,300000),300000);assert.deepEqual(dueSources([{id:"b",enabled:true,nextAt:2},{id:"a",enabled:true,nextAt:1}],3,1).map(s=>s.id),["a"]);});
test("coverage counts unique records and unknown country",()=>{assert.deepEqual(coverage([{id:"a",country:"bj"},{id:"a",country:"bj"},{id:"b"}]),{BJ:1,UNKNOWN:1});});

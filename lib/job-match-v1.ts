import type {CvData} from "./types";
import {careerSignals} from "./career-discovery";
import {searchTokens} from "./job-lifecycle";
export type Preferences={countries?:string[];contracts?:string[];roles?:string[]};
export type Requirement={id:string;label:string;status:"met"|"unmet"|"unknown"};
export type MatchOffer={id:string;title:string;description?:string;country?:string;contract?:string;requirements?:Requirement[];expired?:boolean};
const overlap=(a:string,b:string)=>{const tokens=new Set(searchTokens(b));return searchTokens(a).filter(t=>t.length>=3&&tokens.has(t));};
export function matchOffer(cv:CvData,offer:MatchOffer,p:Preferences={}){
 const blocked=!!offer.expired||(offer.requirements??[]).some(r=>r.status==="unmet");
 const unknown=(offer.requirements??[]).filter(r=>r.status==="unknown");
 const evidence=careerSignals(cv).map(s=>({...s,terms:overlap(s.text,offer.title+" "+(offer.description??""))})).filter(s=>s.terms.length);
 const unique=new Set(evidence.flatMap(s=>s.terms));
 const score=Math.min(100,unique.size*5+Math.min(30,evidence.filter(s=>s.kind==="role").length*10));
 const preferred=Number(!!offer.country&&!!p.countries?.includes(offer.country))+Number(!!offer.contract&&!!p.contracts?.includes(offer.contract))+Number(!!p.roles?.some(r=>overlap(r,offer.title).length));
 return {offer,blocked,unknown,evidence,score,preferred};
}
export function rankOffers(cv:CvData,offers:readonly MatchOffer[],p:Preferences={}){return offers.map(o=>matchOffer(cv,o,p)).filter(m=>!m.blocked&&m.score>0).sort((a,b)=>b.score-a.score||b.preferred-a.preferred||a.offer.id.localeCompare(b.offer.id));}
export function targetCv(cv:CvData,offer:MatchOffer):CvData{
 const copy: CvData=JSON.parse(JSON.stringify(cv));const target=offer.title+" "+(offer.description??"");
 if(copy.competences)copy.competences=copy.competences.map((s,i)=>({s,i,n:overlap(s,target).length})).sort((a,b)=>b.n-a.n||a.i-b.i).map(x=>x.s);
 return copy;
}

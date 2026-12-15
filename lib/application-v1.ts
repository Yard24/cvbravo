import type {CvData} from "./types";
import {matchOffer,targetCv,type MatchOffer} from "./job-match-v1";
export type RequiredDocument={kind:string;label:string};
export type DocumentRef={id:string;ownerId:string;kind:string;approved:boolean};
export function prepareDossier(ownerId:string,cv:CvData,offer:MatchOffer,required:readonly RequiredDocument[],docs:readonly DocumentRef[]){
 const match=matchOffer(cv,offer);
 const selected=required.map(r=>({requirement:r,document:docs.find(d=>d.ownerId===ownerId&&d.kind===r.kind&&d.approved)}));
 const skills=match.evidence.filter(e=>e.kind==="skill").map(e=>e.text);
 const letter=["Madame, Monsieur,","Je vous adresse ma candidature au poste de "+offer.title+".",skills.length?"Mon parcours comprend notamment les compétences suivantes : "+skills.join(", ")+".":"", "Je reste à votre disposition pour échanger sur mon parcours et les besoins du poste.","Veuillez agréer, Madame, Monsieur, mes salutations distinguées.",cv.nom??""].filter(Boolean).join("\n\n");
 return {ownerId,offerId:offer.id,cv:targetCv(cv,offer),letter,documents:selected.flatMap(s=>s.document?[s.document.id]:[]),missing:selected.filter(s=>!s.document).map(s=>s.requirement),eligible:!match.blocked&&match.unknown.length===0&&offer.requirements!==undefined,requiresReview:true};
}
export type Authorization={ownerId:string;offerId:string;revision:string;expiresAt:number;revoked:boolean};
export function canSubmit(input:{ownerId:string;offerId:string;revision:string;eligible:boolean;complete:boolean;reviewed:boolean;authorization?:Authorization;now:number;previousAttempt:boolean}){
 const a=input.authorization;return !!a&&a.ownerId===input.ownerId&&a.offerId===input.offerId&&a.revision===input.revision&&!a.revoked&&a.expiresAt>input.now&&input.eligible&&input.complete&&input.reviewed&&!input.previousAttempt;
}
export type SubmissionState="authorized"|"submitted"|"confirmed"|"failed"|"uncertain";
export function submissionState(result:{accepted?:boolean;receipt?:string;definitiveFailure?:boolean}):SubmissionState{
 if(result.accepted&&result.receipt?.trim())return "confirmed";
 if(result.definitiveFailure&&!result.accepted)return "failed";
 return "uncertain";
}

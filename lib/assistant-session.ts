import type {CvData} from "./types";
import {buildCvQuestions,type CvQuestion} from "./cv-questions";
export type Scope="assistant"|"external_ai"|"whatsapp"|"submission";
export type Consent={scope:Scope;granted:boolean;at:number;expiresAt?:number};
export function permitted(events:readonly Consent[],scope:Scope,now:number){const last=events.filter(e=>e.scope===scope&&e.at<=now).reduce<Consent|undefined>((a,b)=>!a||b.at>=a.at?b:a,undefined);return !!last?.granted&&(last.expiresAt===undefined||last.expiresAt>now);}
export type Session={answers:Record<string,string>;skipped:string[]};
export function nextQuestions(data:CvData,session:Session,source?:string):CvQuestion[]{return buildCvQuestions(data,source).filter(q=>q.path!=="contact"&&!session.skipped.includes(q.path)&&!Object.hasOwn(session.answers,q.path)).slice(0,3);}
export function answer(session:Session,q:CvQuestion,value:string):Session{const clean=value.trim();if(!clean||clean.length>1000)throw new Error("Réponse invalide");return {...session,answers:{...session.answers,[q.path]:clean}};}
export interface AssistantProvider { propose(input:{questions:readonly CvQuestion[]}):Promise<readonly string[]> }
export async function proposeQuestions(provider:AssistantProvider,events:readonly Consent[],questions:readonly CvQuestion[],now:number){if(!permitted(events,"external_ai",now))throw new Error("Consentement IA externe requis");return provider.propose({questions});}

"use client";
import {useState} from "react";
import {nextQuestions,answer,permitted,type Session,type Consent} from "@/lib/assistant-session";
import type {CvData} from "@/lib/types";
export default function Page(){
 const [data,setData]=useState<CvData>({});
 const [events,setEvents]=useState<Consent[]>([]);
 const [session,setSession]=useState<Session>({answers:{},skipped:[]});
 const [value,setValue]=useState("");
 const allowed=permitted(events,"assistant",Date.now());
 const q=nextQuestions(data,session)[0];
 return <section className="space-y-4"><h1 className="text-2xl font-bold">Assistant Bravo V1</h1><p>Prototype local : aucune transmission externe, aucune candidature, aucune sauvegarde après fermeture.</p><label><input type="checkbox" checked={allowed} onChange={e=>{const granted=e.target.checked;setEvents(v=>[...v,{scope:"assistant",granted,at:Date.now()}]);if(!granted){setSession({answers:{},skipped:[]});setData({});setValue("");}}}/> Autoriser les questions de clarification dans cette session</label>
 {allowed&&<div className="card p-4 space-y-3"><label className="label">Nom déjà connu (facultatif)<input className="input" value={data.nom??""} onChange={e=>setData({nom:e.target.value})}/></label>{q?<><p>{q.prompt}</p><textarea className="input" maxLength={1000} value={value} onChange={e=>setValue(e.target.value)}/><button className="btn btn-primary" disabled={!value.trim()} onClick={()=>{setSession(s=>answer(s,q,value));setValue("");}}>Répondre</button> <button className="btn btn-secondary" onClick={()=>{setSession(s=>({...s,skipped:[...s.skipped,q.path]}));setValue("");}}>Passer</button></>:<p role="status">Aucune autre question nécessaire pour les informations disponibles.</p>}{Object.entries(session.answers).map(([path,v])=><p key={path}>{path} : {v}</p>)}</div>}</section>;
}

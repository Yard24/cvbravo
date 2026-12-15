import type { CvData } from "@/lib/types";
import { cvBlocks, safePhoto } from "@/lib/cv-layout";
import type { CatalogueTemplate } from "@/lib/cv-catalogue";
export default function CvCataloguePreview({data,model,linear=false}:{data:CvData;model:CatalogueTemplate;linear?:boolean}){
 const blocks=cvBlocks(data), photo=linear?undefined:safePhoto(data.photo);
 const side=blocks.filter(b=>["skills","languages","interests"].includes(b.id));
 const main=blocks.filter(b=>!side.includes(b)&&b.id!=="identity");
 const shapes:Record<string,string>={wave:"ellipse(95% 90% at 15% 0%)",ribbon:"polygon(0 0,100% 0,100% 70%,0 100%)",corner:"polygon(0 0,100% 0,70% 100%,0 100%)",diagonal:"polygon(0 0,100% 0,0 100%)",round:"ellipse(85% 100% at 0 0)",angular:"polygon(0 0,100% 0,100% 40%,35% 100%,0 75%)",pill:"inset(0 0 0 0 round 0 0 80px 0)",hexagon:"polygon(25% 0,75% 0,100% 50%,75% 100%,25% 100%,0 50%)",arc:"ellipse(100% 80% at 50% 0)"};
 const render=(items:typeof blocks,dark=false)=>items.map(b=><section key={b.id} style={{marginBottom:18,breakInside:b.lines.join("").length<650?"avoid":"auto"}}>
 {b.heading&&<h3 style={{fontSize:16,fontWeight:700,margin:"0 0 8px",paddingBottom:5,borderBottom:"2px solid "+(linear?"#333":model.accent),breakAfter:"avoid"}}>{b.heading}</h3>}
 {b.lines.map((s,i)=><p key={i} style={{margin:"0 0 5px",whiteSpace:"pre-wrap",overflowWrap:"anywhere",fontWeight:i===0&&/^(experience|education)/.test(b.id)?700:400}}>{s}</p>)}</section>);
 return <article style={{background:"white",color:"#182334",fontFamily:model.font,fontSize:13,lineHeight:1.5,minHeight:1123,width:"100%"}}>
 <header style={{position:"relative",background:linear?"white":model.ink,color:linear?"#182334":"white",padding:32,display:"flex",gap:24,alignItems:"center",overflow:"hidden"}}>
 {!linear&&<div aria-hidden="true" style={{position:"absolute",right:0,top:0,width:"35%",height:"100%",background:model.accent,opacity:.22,clipPath:shapes[model.shape]}}/>}
 {photo&&<img alt="Portrait" src={photo} style={{width:112,height:112,objectFit:"cover",borderRadius:model.shape==="round"?"50%":model.radius,clipPath:model.shape==="hexagon"?shapes.hexagon:undefined,border:"4px solid "+model.accent}}/>}
 <div style={{position:"relative",minWidth:0}}><h2 style={{fontSize:30,margin:0,overflowWrap:"anywhere"}}>{data.nom}</h2><p style={{fontSize:18,margin:"4px 0"}}>{data.titre}</p><p style={{overflowWrap:"anywhere"}}>{[data.email,data.telephone,data.ville].filter(Boolean).join(" · ")}</p></div></header>
 {linear?<div style={{padding:32}}>{render([...main,...side])}</div>:<div style={{display:"grid",gridTemplateColumns:model.sideWidth+"% minmax(0,1fr)",alignItems:"stretch",minHeight:850}}><aside style={{background:model.ink,color:"white",padding:24,minWidth:0}}>{render(side,true)}</aside><div style={{padding:32,minWidth:0}}>{render(main)}</div></div>}
 </article>;
}

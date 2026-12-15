import type { Cv, CvData } from "@/lib/types";
import { cvBlocks, layouts, safePhoto } from "@/lib/cv-layout";
export default function CvBlockPreview({data,template}:{data:CvData;template:Cv["template"]}) {
 const layout=layouts[template] ?? layouts.classique;
 const photo=layout.photo ? safePhoto(data.photo) : undefined;
 const blocks=cvBlocks(data);
 return <article className="cv-block-document" style={{background:"#fff",color:"#172033",fontFamily:layout.font,padding:"12mm",fontSize:13,lineHeight:1.5,overflowWrap:"anywhere"}}>
 {photo && <img src={photo} alt="Portrait du candidat" style={{width:90,height:90,objectFit:"cover",borderRadius:8,float:"right"}}/>}
 {blocks.map(b=><section key={b.id} style={{marginBottom:16,breakInside:b.lines.join("").length<700?"avoid":"auto",clear:b.id==="identity"?"none":"both"}}>
 {b.heading && <h3 style={{color:layout.accent,fontSize:17,borderBottom:"1px solid "+layout.accent,margin:"0 0 8px",breakAfter:"avoid"}}>{layout.icons && <span aria-hidden="true">◆ </span>}{b.heading}</h3>}
 <div style={{display:layout.columns===2 && ["skills","languages","interests"].includes(b.id)?"grid":"block",gridTemplateColumns:"repeat(2,minmax(0,1fr))",gap:8}}>
 {b.lines.map((line,i)=><p key={i} style={{whiteSpace:"pre-wrap",margin:"0 0 4px",fontWeight:b.id==="identity"&&i===0?700:400,fontSize:b.id==="identity"&&i===0?26:13,orphans:2,widows:2}}>{line}</p>)}
 </div></section>)}
 </article>;
}

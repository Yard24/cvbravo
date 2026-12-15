export function moveItem<T>(items: readonly T[], from:number, to:number): T[] {
 const copy=[...items]; if(!Number.isInteger(from)||!Number.isInteger(to)||from<0||to<0||from>=copy.length||to>=copy.length)return copy;
 const [item]=copy.splice(from,1);copy.splice(to,0,item);return copy;
}
export const A4={width:794,height:1123};
export function measureOverflow(width:number,height:number){
 return {horizontal:width>A4.width+2,vertical:height>A4.height+2,pages:Math.max(1,Math.ceil(height/A4.height))};
}

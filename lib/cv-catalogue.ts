export const families = [
 {id:"ambre",name:"Ambre",shape:"wave",header:"side"},
 {id:"azur",name:"Azur",shape:"ribbon",header:"side"},
 {id:"atelier",name:"Atelier",shape:"corner",header:"side"},
 {id:"diagonale",name:"Diagonale",shape:"diagonal",header:"top"},
 {id:"lagon",name:"Lagon",shape:"round",header:"top"},
 {id:"prisme",name:"Prisme",shape:"angular",header:"top"},
 {id:"signature",name:"Signature",shape:"pill",header:"top"},
 {id:"hexagone",name:"Hexagone",shape:"hexagon",header:"side"},
 {id:"solstice",name:"Solstice",shape:"arc",header:"top"}
] as const;
const palettes = [
 ["#14243D","#D99B32"],["#123D38","#83C5AE"],["#203B65","#58A9DC"],["#48263D","#E4A8B9"],["#343B45","#C4A66D"],
 ["#25334A","#B8D4F0"],["#20473B","#D4DF9A"],["#452D24","#E2B58B"],["#30305C","#C0B5E7"],["#173D50","#83D4D8"]
] as const;
export const catalogue = families.flatMap(f=>Array.from({length:20},(_,i)=>({
 ...f, family:f.id,id:f.id+"-"+String(i+1).padStart(2,"0"),name:f.name+" "+String(i+1).padStart(2,"0"),
 ink:palettes[i%10][0],accent:palettes[i%10][1],font:i<10?"Arial, sans-serif":"Georgia, serif",
 sideWidth:i<10?32:37, radius:i<10?12:28
})));
export type CatalogueTemplate = typeof catalogue[number];

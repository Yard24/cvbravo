export function validSignature(bytes: Uint8Array, ext: string): boolean {
 const at = (offset: number, values: number[]) => values.every((v,i)=>bytes[offset+i]===v);
 switch(ext) {
 case "pdf": return at(0,[37,80,68,70,45]);
 case "docx": return at(0,[80,75,3,4]);
 case "jpg": case "jpeg": return at(0,[255,216,255]);
 case "png": return at(0,[137,80,78,71,13,10,26,10]);
 case "webp": return at(0,[82,73,70,70]) && at(8,[87,69,66,80]);
 case "txt": try { return !new TextDecoder("utf-8",{fatal:true}).decode(bytes).includes("\u0000"); } catch { return false; }
 default: return false;
 }
}
export function normalizeSource(text: string): string {
 return text.replace(/\r\n?/g,"\n").replace(/\u0000/g,"").normalize("NFC").trim();
}
export function joinPdfPages(pages: string[]): string { return pages.join("\n\n"); }

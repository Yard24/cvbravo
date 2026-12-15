export const MAX_DOCUMENT_BYTES = 20 * 1024 * 1024;
export function documentFormat(name: string, kind: string, size: number): string | null {
 if (!["cv","memoire","autre"].includes(kind) || !Number.isSafeInteger(size) || size <= 0 || size > MAX_DOCUMENT_BYTES) return null;
 const ext = name.toLowerCase().split(".").pop() ?? "";
 return ["pdf","docx","txt"].includes(ext) || (kind === "cv" && ["jpg","jpeg","png","webp"].includes(ext)) ? ext : null;
}

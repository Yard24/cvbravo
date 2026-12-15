import { catalogue } from "./cv-catalogue";
export type TemplateContext = { sector?: "creative"|"technical"|"management"|"general"; country?: string; ats?: boolean; photo?: boolean };
export function recommendTemplates(context: TemplateContext = {}) {
 const preferred = context.sector === "creative" ? ["atelier","lagon","signature"] : context.sector === "technical" ? ["hexagone","prisme","azur"] : context.sector === "management" ? ["diagonale","solstice","ambre"] : ["azur","ambre","signature"];
 return preferred.map(family => ({ model: catalogue.find(m=>m.family===family)!, linear: context.ats !== false, photo: context.photo === true && context.ats === false, reason: "Suggestion de présentation, sans modifier les faits du CV." }));
}

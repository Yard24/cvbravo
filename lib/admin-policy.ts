export type Role="candidate"|"staff"|"admin";
export type Permission="own.read"|"own.write"|"assigned.read"|"catalogue.manage"|"roles.manage"|"audit.read";
export function hasPermission(role:Role,permission:Permission){const grants:Record<Role,readonly Permission[]>={candidate:["own.read","own.write"],staff:["own.read","own.write","assigned.read"],admin:["own.read","own.write","assigned.read","catalogue.manage","roles.manage","audit.read"]};return grants[role]?.includes(permission)??false;}
export function ownsStoragePath(owner:string,path:string){return /^[a-f0-9-]{36}$/i.test(owner)&&path.startsWith(owner+"/")&&path.split("/").every(s=>s.length>0&&s!=="."&&s!==".."&&!/[\\%\u0000-\u001f]/.test(s));}
export type AuditAction="document.read"|"document.delete.request"|"consent.change"|"role.change"|"submission.attempt";
export function auditEvent(actorId:string,resourceId:string,action:AuditAction,outcome:"allowed"|"denied"|"failed",now:number){return {actorId,resourceId,action,outcome,at:new Date(now).toISOString()};}
export function deletionEligible(input:{requestedAt:number;hold:boolean;pendingSubmission:boolean},now:number,graceMs:number){return Number.isFinite(input.requestedAt)&&Number.isFinite(now)&&Number.isFinite(graceMs)&&graceMs>=0&&!input.hold&&!input.pendingSubmission&&now>=input.requestedAt+graceMs;}

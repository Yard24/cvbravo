import type { ButtonHTMLAttributes, ReactNode } from "react";
import Link from "next/link";

export function ActionButton({ children, busy = false, disabled, className = "", type = "button", ...props }: ButtonHTMLAttributes<HTMLButtonElement> & { busy?: boolean }) {
  return <button {...props} type={type} disabled={disabled || busy} aria-busy={busy || undefined} className={`btn-primary ${className}`}>{busy ? "Chargement…" : children}</button>;
}
export function Feedback({ children, kind = "info" }: { children: ReactNode; kind?: "info" | "error" | "success" }) {
  return <div role={kind === "error" ? "alert" : "status"} className={kind === "error" ? "alert-error" : kind === "success" ? "alert-ok" : "alert-info"}>{children}</div>;
}
export function LoadingState({ children }: { children: ReactNode }) {
  return <div role="status" aria-busy="true" className="card text-muted">{children}</div>;
}
export function NavLink({ href, active, children, className = "", onClick }: { href: string; active: boolean; children: ReactNode; className?: string; onClick?: () => void }) {
  return <Link href={href} onClick={onClick} aria-current={active ? "page" : undefined} className={`inline-flex min-h-11 items-center rounded-full px-3.5 text-[0.9375rem] font-semibold ${active ? "bg-brand-soft text-success-ink" : "text-muted hover:bg-glass hover:text-ink"} ${className}`}>{children}</Link>;
}
export function SkipLink({ target }: { target: string }) {
  return <a href={`#${target}`} className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-surface focus:p-3 focus:text-ink">Aller au contenu</a>;
}

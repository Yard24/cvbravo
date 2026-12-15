/**
 * Petites illustrations de documents « posés sur le bureau ».
 * Elles montrent ce que la personne reçoit : un mémoire corrigé, un business plan, une alerte d'offre.
 * Décoratives : masquées aux lecteurs d'écran par le parent.
 */

/** Une page de mémoire avec de vraies marques de relecture. */
export function FeuilleMemoire({ className = "" }: { className?: string }) {
  return (
    <div className={`sheet relative px-[8%] py-[9%] ${className}`}>
      <p className="text-[9px] font-semibold uppercase tracking-[0.12em] text-[#7a8794]">Mémoire de master</p>
      <p className="mt-1.5 font-[family-name:var(--font-display)] text-[15px] leading-tight sm:text-[17px]">Chapitre 2. Méthodologie</p>
      <div className="mt-3 space-y-[3px] text-[8.5px] leading-[1.55] text-[#3b4756] sm:text-[9.5px]">
        <p>
          Les données ont été{" "}
          <span className="text-[#c4382f] line-through decoration-[1.5px]">collecté</span>{" "}
          <span className="font-semibold text-[#c4382f]">collectées</span> auprès de 120 ménages répartis dans quatre
          arrondissements de Porto-Novo.
        </p>
        <p>
          <span className="surligne px-0.5">Le questionnaire comporte trois parties</span> : profil du ménage, accès aux
          services et dépenses mensuelles.
        </p>
        <p>
          Les entretiens{" "}
          <span className="text-[#c4382f] line-through decoration-[1.5px]">qui a</span>{" "}
          <span className="font-semibold text-[#c4382f]">qui ont</span> eu lieu en mars ont été retranscrits puis codés.
        </p>
      </div>
      <div className="mt-3 space-y-1.5">
        <span className="sheet-line w-[94%]" />
        <span className="sheet-line w-[88%]" />
        <span className="sheet-line w-[72%]" />
      </div>
      <span className="absolute -right-2 top-[38%] rotate-[6deg] rounded bg-[#c4382f] px-1.5 py-0.5 text-[8px] font-bold text-white shadow sm:text-[9px]">
        accord
      </span>
    </div>
  );
}

/** Une page de business plan : tableau de financement et petit graphique. */
export function FeuilleBusinessPlan({ className = "" }: { className?: string }) {
  const lignes: [string, string][] = [
    ["Apport personnel", "2 500 000"],
    ["Prêt bancaire", "6 000 000"],
    ["Subvention", "1 500 000"],
  ];
  return (
    <div className={`sheet px-[8%] py-[9%] ${className}`}>
      <p className="text-[9px] font-semibold uppercase tracking-[0.12em] text-[#7a8794]">Business plan</p>
      <p className="mt-1.5 font-[family-name:var(--font-display)] text-[15px] leading-tight sm:text-[17px]">Plan de financement</p>
      <svg viewBox="0 0 160 64" className="mt-3 w-full" aria-hidden="true">
        <line x1="0" y1="62" x2="160" y2="62" stroke="#dfe5e1" strokeWidth="2" />
        {[18, 30, 26, 40, 46, 58].map((h, i) => (
          <rect key={i} x={6 + i * 26} y={62 - h} width="16" height={h} rx="3" fill={i === 5 ? "#0b6e4f" : "#bfe3d4"} />
        ))}
      </svg>
      <table className="mt-3 w-full text-[8.5px] text-[#3b4756] sm:text-[9.5px]">
        <tbody>
          {lignes.map(([l, v]) => (
            <tr key={l} className="border-b border-[#e6ebe8]">
              <td className="py-1">{l}</td>
              <td className="py-1 text-right tabular-nums">{v}</td>
            </tr>
          ))}
          <tr className="font-bold text-[#10213a]">
            <td className="pt-1.5">Total (F CFA)</td>
            <td className="pt-1.5 text-right tabular-nums">10 000 000</td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}

/** La liste à cocher du business plan à la carte. */
export function FeuilleCarteBp({ className = "" }: { className?: string }) {
  const items: [string, boolean][] = [
    ["Résumé du projet", true],
    ["Étude de marché", true],
    ["Stratégie commerciale", false],
    ["Plan de financement", true],
    ["Compte de résultat prévisionnel", true],
    ["Analyse des risques", false],
  ];
  return (
    <div className={`sheet px-[7%] py-[8%] ${className}`}>
      <p className="font-[family-name:var(--font-display)] text-[17px] leading-tight">Mon business plan</p>
      <ul className="mt-3 space-y-2 text-[11px] text-[#3b4756]">
        {items.map(([t, ok]) => (
          <li key={t} className="flex items-center gap-2">
            <span className={`grid h-4 w-4 shrink-0 place-items-center rounded border ${ok ? "border-[#0b6e4f] bg-[#0b6e4f] text-white" : "border-[#b8c2bd]"}`}>
              {ok && <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"><path d="M20 6 9 17l-5-5" /></svg>}
            </span>
            <span className={ok ? "text-[#10213a]" : ""}>{t}</span>
          </li>
        ))}
      </ul>
      <p className="mt-4 border-t border-[#e6ebe8] pt-2.5 text-[11px] font-semibold text-[#0b6e4f]">4 parties cochées. Le total s&apos;affiche avant de payer.</p>
    </div>
  );
}

/** Un post-it jaune, pour les messages courts. */
export function PostIt({ titre, texte, className = "" }: { titre: string; texte: string; className?: string }) {
  return (
    <div className={`w-max max-w-[220px] rounded-[3px] bg-sun px-3.5 py-3 text-[#10213a] shadow-[0_14px_28px_-14px_rgba(16,33,58,0.55)] ${className}`}>
      <p className="text-[12px] font-bold leading-snug">{titre}</p>
      <p className="mt-0.5 text-[11px] leading-snug opacity-80">{texte}</p>
    </div>
  );
}

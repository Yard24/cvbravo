const QUESTIONS: [string, string][] = [
  ["Faut-il créer un compte ?", "Non pour créer un CV, le télécharger en PDF, calculer un prix ou composer un business plan. Le compte sert à garder vos documents en sécurité, recevoir les offres d'emploi et suivre vos commandes."],
  ["Comment mon ancien CV est-il repris ?", "Vous déposez votre CV en Word, en PDF ou en photo. Le texte est lu, puis vos coordonnées, expériences, formations et compétences sont placées dans le modèle choisi. Vous relisez et corrigez ce que vous voulez."],
  ["Comment sont trouvées les offres d'emploi ?", "Les offres publiées sur des sites d'emploi sont rassemblées chaque jour et comparées à votre CV. Quand une offre correspond, vous recevez une notification dans votre espace."],
  ["Combien coûte la correction d'un mémoire ?", "Le prix dépend du nombre de mots et du délai choisi. Il baisse au mot quand le document est long, et il s'affiche avant toute commande grâce au calculateur de la page Mémoires."],
  ["Mes documents restent-ils privés ?", "Oui. Les fichiers déposés ne sont visibles que par vous et par l'équipe qui traite votre commande."],
  ["Comment se passe le paiement ?", "Le montant s'affiche avant la validation. Le paiement en ligne est en cours d'activation ; en attendant, l'équipe vous contacte pour le règlement si besoin."],
];

export default function Faq() {
  return (
    <div className="mx-auto max-w-3xl divide-y divide-line rounded-3xl border border-line bg-surface">
      {QUESTIONS.map(([q, r]) => (
        <details key={q} className="group px-6 py-1 [&_summary::-webkit-details-marker]:hidden">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-4 text-left text-base font-semibold text-ink">
            {q}
            <span aria-hidden="true" className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-tile text-muted transition-transform group-open:rotate-45">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"><path d="M12 5v14M5 12h14" /></svg>
            </span>
          </summary>
          <p className="pb-5 pr-10 text-[0.9375rem] leading-relaxed text-muted">{r}</p>
        </details>
      ))}
    </div>
  );
}

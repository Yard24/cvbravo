import type { Metadata } from "next";
import { Suspense } from "react";
import AuthForm from "@/components/AuthForm";
import AuthCadre from "@/components/AuthCadre";

export const metadata: Metadata = { title: "Créer un compte" };

export default function Inscription() {
  return (
    <AuthCadre titre="Votre espace carrière." sousTitre="Commencez gratuitement, sans choisir de métier ni renseigner votre parcours dès maintenant.">
      <Suspense fallback={<p role="status" className="text-muted">Chargement du formulaire…</p>}>
        <AuthForm mode="inscription" />
      </Suspense>
    </AuthCadre>
  );
}

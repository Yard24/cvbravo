import type { Metadata } from "next";
import { Suspense } from "react";
import AuthForm from "@/components/AuthForm";
import AuthCadre from "@/components/AuthCadre";

export const metadata: Metadata = { title: "Se connecter" };

export default function Connexion() {
  return (
    <AuthCadre titre="Bon retour parmi nous." sousTitre="Connectez-vous pour retrouver vos CV, vos offres et vos commandes.">
      <Suspense>
        <AuthForm mode="connexion" />
      </Suspense>
    </AuthCadre>
  );
}

import type { Metadata } from "next";
import { Suspense } from "react";
import AuthForm from "@/components/AuthForm";
import AuthCadre from "@/components/AuthCadre";

export const metadata: Metadata = { title: "Créer un compte" };

export default function Inscription() {
  return (
    <AuthCadre titre="Créez votre espace." sousTitre="C'est gratuit. Vous ne payez que les documents que vous commandez.">
      <Suspense>
        <AuthForm mode="inscription" />
      </Suspense>
    </AuthCadre>
  );
}

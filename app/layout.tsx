import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: "CV Bravo · Documents importants, bien faits.", template: "%s · CV Bravo" },
  description:
    "CV Bravo refait votre CV, vous alerte sur les offres d'emploi qui vous correspondent, corrige votre mémoire et rédige votre business plan. Tarifs clairs en francs CFA.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#0d1726" },
    { media: "(prefers-color-scheme: light)", color: "#eef1ee" },
  ],
};

/** Applique le thème avant l'affichage (choix enregistré, sinon réglage du téléphone) pour éviter un flash. */
const THEME_INIT = `(function(){var d=document.documentElement;d.classList.add('js');try{var t=localStorage.getItem('bd_theme');if(t!=='light'&&t!=='dark'){t=matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light'}d.dataset.theme=t}catch(e){}})()`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" suppressHydrationWarning>
      <head>
        {/* Active les animations d'apparition seulement si JavaScript tourne : sans lui, tout reste visible. */}
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT }} />
      </head>
      <body className="min-h-dvh antialiased">{children}</body>
    </html>
  );
}

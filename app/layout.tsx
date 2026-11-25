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
    { media: "(prefers-color-scheme: dark)", color: "#0a0a0a" },
    { media: "(prefers-color-scheme: light)", color: "#f8fafc" },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" suppressHydrationWarning>
      <head>
        {/* Active les animations d'apparition seulement si JavaScript tourne : sans lui, tout reste visible. */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
      </head>
      <body className="min-h-dvh antialiased">{children}</body>
    </html>
  );
}

import type { Metadata } from "next"
import type { ReactNode } from "react"
import { profil, site } from "@/data"
import { images } from "@/generated/images"
import "./globals.css"

// Balises <head> : titre, description pour les moteurs de recherche et
// aperçu lors d'un partage de lien (LinkedIn, WhatsApp…).
export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: site.titre,
  description: site.description,
  authors: [{ name: `${profil.prenom} ${profil.nom}`, url: site.url }],
  alternates: {
    canonical: "/",
    types: { "text/plain": [{ url: "/llms.txt", title: "Profil en texte brut (llms.txt)" }] },
  },
  icons: { icon: "/favicon.png" },
  openGraph: {
    type: "profile",
    locale: "fr_FR",
    url: "/",
    siteName: `${profil.prenom} ${profil.nom} – Portfolio`,
    title: site.titre,
    description: site.description,
    firstName: profil.prenom,
    lastName: profil.nom,
    images: [{ url: images[profil.photo].src, alt: profil.photoAlt }],
  },
  twitter: {
    card: "summary",
    title: site.titre,
    description: site.description,
  },
}

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="fr" data-theme="dracula">
      <body>
        {/* Lien d'évitement : invisible sauf au clavier (touche Tab). */}
        <a
          href="#contenu"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 btn btn-accent"
        >
          Aller au contenu
        </a>
        {children}
      </body>
    </html>
  )
}

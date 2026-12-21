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
  alternates: { canonical: "/" },
  icons: { icon: "/favicon.png" },
  openGraph: {
    type: "profile",
    locale: "fr_FR",
    url: "/",
    title: site.titre,
    description: site.description,
    images: [{ url: images[profil.photo].src, alt: profil.photoAlt }],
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

import type { Metadata } from "next"
import Link from "next/link"
import { site } from "@/data"

export const metadata: Metadata = {
  title: `Page introuvable | ${site.titre}`,
}

// Page 404 : affichée par Vercel pour toute adresse inexistante.
export default function NotFound() {
  return (
    <main id="contenu" className="min-h-screen flex flex-col justify-center items-center gap-6 p-5 text-center">
      <h1 className="text-5xl font-bold">
        <span className="text-accent">404</span> · Page introuvable
      </h1>
      <p>Cette page n&apos;existe pas ou a été déplacée.</p>
      <Link href="/" className="btn btn-accent">
        Retour à l&apos;accueil
      </Link>
    </main>
  )
}

import Bande from "@/components/Bande"
import Competences from "@/components/Competences"
import Distinctions from "@/components/Distinctions"
import Experiences from "@/components/Experiences"
import Footer from "@/components/Footer"
import Formation from "@/components/Formation"
import Home from "@/components/Home"
import Navbar from "@/components/Navbar"
import Projects from "@/components/Projects"
import { distinctions, formation } from "@/data"
import { personneJsonLd } from "@/seo"

// Page unique, entièrement rendue en HTML au moment du build.
// Chaque bande alterne entre les fonds « a » et « b » ; le pied de page
// continue l'alternance.
export default function Page() {
  return (
    <>
      {/* Données structurées schema.org (Person) pour les moteurs de recherche.
          Le « < » est échappé pour qu'aucun texte ne puisse fermer la balise. */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personneJsonLd()).replace(/</g, "\\u003c") }}
      />

      <Navbar />

      <main id="contenu">
        <Bande fond="a">
          <Home />
        </Bande>

        <Bande fond="b">
          <Competences />
        </Bande>

        {/* Expériences et Formation côte à côte sur grand écran. */}
        <Bande fond="a">
          <div className={formation.length > 0 ? "grid gap-16 lg:grid-cols-2 lg:gap-10" : ""}>
            <Experiences />
            <Formation />
          </div>
        </Bande>

        <Bande fond="b">
          <Projects />
        </Bande>

        {distinctions.length > 0 && (
          <Bande fond="a">
            <Distinctions />
          </Bande>
        )}
      </main>

      <Footer fond={distinctions.length > 0 ? "b" : "a"} />
    </>
  )
}

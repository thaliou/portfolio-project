import Competences from "@/components/Competences"
import Distinctions from "@/components/Distinctions"
import Experiences from "@/components/Experiences"
import Footer from "@/components/Footer"
import Formation from "@/components/Formation"
import Home from "@/components/Home"
import Navbar from "@/components/Navbar"
import Projects from "@/components/Projects"
import { personneJsonLd } from "@/seo"

// Page unique, entièrement rendue en HTML au moment du build.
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
        <div className="px-5 pb-5 md:px-[15%]">
          <Home />
        </div>

        <Competences />

        <div className="p-5 md:px-[15%]">
          <Experiences />
          <Formation />
          <Projects />
          <Distinctions />
        </div>
      </main>

      <Footer />
    </>
  )
}

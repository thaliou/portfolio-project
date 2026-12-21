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

// Sections de la page, dans l'ordre, chacune dans sa propre bande. Une
// section vide (formation, distinctions) est retirée de la liste.
const SECTIONS = [
  { cle: "accueil", Composant: Home },
  { cle: "competences", Composant: Competences },
  { cle: "experiences", Composant: Experiences },
  ...(formation.length > 0 ? [{ cle: "formation", Composant: Formation }] : []),
  { cle: "projets", Composant: Projects },
  ...(distinctions.length > 0 ? [{ cle: "distinctions", Composant: Distinctions }] : []),
]

// Les fonds alternent une bande sur deux, quelles que soient les sections
// affichées ; le pied de page continue l'alternance.
const fond = (index: number) => (index % 2 === 0 ? "a" : "b")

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
        {SECTIONS.map(({ cle, Composant }, index) => (
          <Bande key={cle} fond={fond(index)}>
            <Composant />
          </Bande>
        ))}
      </main>

      <Footer fond={fond(SECTIONS.length)} />
    </>
  )
}

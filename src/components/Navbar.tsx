import { Container } from "lucide-react"
import { distinctions, formation, profil, sections } from "@/data"
import MobileMenu, { type LienMenu } from "./MobileMenu"

// Les sections vides (formation, distinctions) n'apparaissent pas dans le menu.
const liensMenu: LienMenu[] = [
  { href: "#Home", label: sections.accueil.menu },
  { href: "#Competences", label: sections.competences.menu },
  { href: "#Experiences", label: sections.experiences.menu },
  ...(formation.length > 0 ? [{ href: "#Formation", label: sections.formation.menu }] : []),
  { href: "#Projects", label: sections.projets.menu },
  ...(distinctions.length > 0 ? [{ href: "#Distinctions", label: sections.distinctions.menu }] : []),
]

const Navbar = () => {
    return (
        <header className="px-5 pt-5 md:px-[15%]">
            <div className="relative flex justify-between items-center p-4">
                <a href="#"
                    className="flex items-center font-bold text-3xl lg:text-xl"
                >
                    <Container className="mr-2" aria-hidden="true" />
                    {profil.prenom.toUpperCase()}
                    <span className="text-accent">{profil.nom.toUpperCase()}</span>
                </a>

                <nav aria-label="Navigation principale">
                    <ul className="hidden lg:flex space-x-2">
                        {liensMenu.map((lien) => (
                            <li key={lien.href}>
                                <a href={lien.href} className="btn btn-sm btn-ghost">
                                    {lien.label}
                                </a>
                            </li>
                        ))}
                    </ul>
                    <MobileMenu liens={liensMenu} />
                </nav>
            </div>
        </header>
    )
}

export default Navbar

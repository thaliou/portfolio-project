import { Container, Mail } from "lucide-react"
import Icon from "./Icon"
import { FONDS } from "./Bande"
import { liens, profil } from "@/data"

// fond : continue l'alternance des bandes de la page.
const Footer = ({ fond }: { fond: "a" | "b" }) => {
    return (
        <footer className={FONDS[fond]}>
          <div className="conteneur footer footer-center py-10">
            <aside>

                <Container className="w-10 h-10" aria-hidden="true" />
                <p className="font-bold">
                    {profil.prenom.toUpperCase()}
                    <span className="text-accent">{profil.nom.toUpperCase()}</span>
                </p>
                <p>Copyright © {new Date().getFullYear()} -  Tous droits réservés</p>
            </aside>
            <nav aria-label="Contact et réseaux">
                <ul className="flex flex-wrap justify-center gap-6">
                    <li>
                        <a href={`mailto:${profil.email}`} className="flex items-center gap-2 hover:text-accent transition-colors">
                            <Mail className="w-6 h-6" aria-hidden="true" />
                            {profil.email}
                        </a>
                    </li>
                    {liens.map((lien) => (
                        <li key={lien.url}>
                            <a href={lien.url} target="_blank" rel="noopener noreferrer"
                                className="flex items-center gap-2 hover:text-accent transition-colors">
                                <Icon name={lien.icone} className="w-6 h-6" />
                                {lien.label}
                                <span className="sr-only"> (nouvel onglet)</span>
                            </a>
                        </li>
                    ))}
                </ul>
            </nav>
          </div>
        </footer>
    )
}

export default Footer

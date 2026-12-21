import { Container } from "lucide-react"
import Icon from "./Icon"
import { liens, profil } from "@/data"

const Footer = () => {
    return (
        <footer className="footer footer-center  p-10">
            <aside>

                <Container className="w-10 h-10" aria-hidden="true" />
                <p className="font-bold">
                    {profil.prenom.toUpperCase()}
                    <span className="text-accent">{profil.nom.toUpperCase()}</span>
                </p>
                <p>Copyright © {new Date().getFullYear()} -  Tous droits réservés</p>
            </aside>
            <nav aria-label="Réseaux sociaux">
                <ul className="grid grid-flow-col gap-4">
                    {liens.map((lien) => (
                        <li key={lien.url}>
                            <a href={lien.url} target="_blank" rel="noopener noreferrer" title={lien.label}
                                aria-label={`${lien.label} (nouvel onglet)`}>
                                <Icon name={lien.icone} className="w-6 h-6 text-current hover:text-accent transition-colors" />
                            </a>
                        </li>
                    ))}
                </ul>
            </nav>
        </footer>
    )
}

export default Footer

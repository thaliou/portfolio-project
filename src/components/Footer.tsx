import { Container, Mail } from "lucide-react"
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
        </footer>
    )
}

export default Footer

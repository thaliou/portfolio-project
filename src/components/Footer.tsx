import { Container, Linkedin, Github } from "lucide-react"

const Footer = () => {
    return (
        <footer className="footer footer-center  p-10">
            <aside>

                <Container className="w-10 h-10" />
                <p className="font-bold">
                    ALIOU
                    <span className="text-accent">THIAM</span>
                </p>
                <p>Copyright © {new Date().getFullYear()} -  Tous droits réservés</p>
            </aside>
            <nav>
                <div className="grid grid-flow-col gap-4">
                    <a href="https://www.linkedin.com/in/aliou-thiam-223570319" target="_blank" rel="noopener noreferrer" title="LinkedIn">
                        <Linkedin className="w-6 h-6 text-current hover:text-accent transition-colors" />
                    </a>
                    <a href="https://github.com/thaliou" target="_blank" rel="noopener noreferrer" title="GitHub">
                        <Github className="w-6 h-6 text-current hover:text-accent transition-colors" />
                    </a>
                </div>
            </nav>
        </footer>
    )
}

export default Footer

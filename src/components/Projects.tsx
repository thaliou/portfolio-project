import Title from "./Title"

import img1 from '../assets/projects/projet1.png';
import img2 from '../assets/projects/chatbot.png';
import img4 from '../assets/projects/travel_platform.png';
import img5 from '../assets/projects/vpn_ipsec.png';
import img6 from '../assets/projects/image.png';
import { Github, Video } from "lucide-react";


const projects = [
    {
        id: 1,
        title: 'Infrastructure Réseau Sécurisée',
        description: 'Mise en place d\'une architecture complète avec services (Samba, DNS, DHCP, iRedMail, Asterisk). Inclut un système web de gestion (CRUD PHP/MySQL) et une sécurisation avancée (SSH par clés, FTPS, TLS, sauvegardes TFTP).',
        technologies: ['Linux/Debian', 'Networking', 'Security', 'PHP/MySQL'],
        demoLink: '',
        repoLink: 'https://github.com/thaliou/projet-reseau-securise',
        image: img1,
    },
    {
        id: 2,
        title: 'Assistant Chatbot SSD',
        description: 'Développement d\'un agent conversationnel intelligent. Logique personnalisée pour le traitement des requêtes et interface utilisateur moderne.',
        technologies: ['JavaScript', 'React', 'CSS'],
        demoLink: 'https://chatbot.aliou-thiam.info',
        repoLink: 'https://github.com/thaliou/chatbot-project-ssd',
        image: img2,
    },
    {
        id: 3,
        title: 'Typing Game Athiam',
        description: 'Un jeu de dactylographie interactif conçu pour améliorer la vitesse et la précision de frappe. Développé avec une logique pure en JavaScript pour une performance optimale.',
        technologies: ['HTML5', 'CSS3', 'JavaScript'],
        demoLink: 'https://typing-game.aliou-thiam.info',
        repoLink: 'https://github.com/thaliou/typing-game',
        image: img6,
    },
    {
        id: 4,
        title: 'Plateforme de Voyages',
        description: 'Dashboard React pour la gestion des candidatures et des commissions de voyages universitaires. Interface intuitive et gestion des états.',
        technologies: ['React', 'Dashboard', 'UI/UX'],
        demoLink: '',
        repoLink: '#',
        image: img4,
    },
    {
        id: 5,
        title: 'Projet VPN IPsec',
        description: 'Simulation d\'interconnexion site-à-site sécurisée avec GNS3. Configuration des tunnels et sécurisation des échanges de données.',
        technologies: ['GNS3', 'Cisco', 'Network'],
        demoLink: '',
        repoLink: '#',
        image: img5,
    },
];

const Projects = () => {
    return (
        <div className="mt-10" id="Projects">
            <Title title="Mes Projets" />
            <div className="grid md:grid-cols-3 gap-4">
                {projects.map((project) => (
                    <div key={project.id} className="bg-base-300 p-5 h-fit rounded-xl shadow-lg flex flex-col justify-between">
                        <div>
                            <img
                                src={project.image}
                                alt={project.title}
                                className="w-full rounded-xl h-56 object-cover"
                            />
                            <div>
                                <h1 className="my-2 font-bold">
                                    {project.title}
                                </h1>
                                <p className="text-sm">{project.description}</p>

                            </div>
                            <div className="flex flex-wrap gap-2 my-3">
                                {project.technologies.map((tech) => (
                                    <span key={tech} className="badge badge-accent badge-sm">
                                        {tech}
                                    </span>
                                ))}
                            </div>
                        </div>

                        <div className="flex items-center mt-auto gap-2">
                            {project.demoLink ? (
                                <a className="btn btn-accent flex-1" href={project.demoLink}>
                                    Demo
                                    <Video className="w-4" />
                                </a>
                            ) : (
                                <button className="btn btn-ghost border-dashed border-2 border-accent/30 text-accent/50 flex-1 cursor-not-allowed" disabled title="Démo non disponible">
                                    Démo indisponible
                                </button>
                            )}

                            {project.repoLink && project.repoLink !== '#' ? (
                                <a className="btn btn-neutral" href={project.repoLink} title="Voir le code">
                                    <Github className="w-4" />
                                </a>
                            ) : (
                                <div className="tooltip" data-tip="Code bientôt disponible">
                                    <button className="btn btn-neutral btn-disabled opacity-50" disabled>
                                        <Github className="w-4" />
                                    </button>
                                </div>
                            )}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    )
}

export default Projects

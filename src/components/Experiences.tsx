import Title from "./Title"


import imgJS from "../assets/techno/js.png";
import imgREACT from "../assets/techno/react.png";
import imgHTML from "../assets/techno/html.png";
import imgLINUX from "../assets/techno/linux_sys_admin.jpg";
import imgSECURITY from "../assets/techno/securite_reseaux.jpg";
import imgJAVA from "../assets/techno/java_python_bash.jpg";
import imgPHP from "../assets/techno/php_mysql.jpg";
import imgPOWERAMC from "../assets/techno/PowerAmc.png";
import imgGNS3 from "../assets/techno/gns3.jpg";

import { Server, Shield, Globe } from "lucide-react";


const skills = [
    { id: 1, name: "HTML/CSS", image: imgHTML },
    { id: 3, name: "JavaScript", image: imgJS },
    { id: 4, name: "React", image: imgREACT },
    { id: 9, name: "Linux / SysAdmin", image: imgLINUX },
    { id: 10, name: "Sécurité / Réseaux", image: imgSECURITY },
    { id: 11, name: "Java / Python / Bash", image: imgJAVA },
    { id: 12, name: "PHP / MySQL", image: imgPHP },
    { id: 13, name: "PowerAMC / Modélisation", image: imgPOWERAMC },
    { id: 14, name: "GNS3 / Simulation", image: imgGNS3 },
];


const experiences = [
    {
        id: 1,
        role: "Stagiaire Technicien & Développeur",
        company: "Interprest SARL",
        period: "Mars 2025 - Présent",
        description: [
            "Maintenance préventive et curative du parc informatique.",
            "Support et assistance technique aux utilisateurs.",
            "Administration des infrastructures réseaux.",
            "Développement de solutions logicielles internes.",
        ],
        icon: <Server className="w-6 h-6 text-accent" />,
    },
    {
        id: 2,
        role: "Stagiaire Développeur (Fin de Licence)",
        company: "Projet Académique",
        period: "Décembre 2025 - Mars 2026",
        description: [
            "Développement d'une plateforme de gestion des voyages d'études.",
            "Modélisation de base de données avec PowerAMC.",
            "Analyse des besoins fonctionnels et techniques.",
        ],
        icon: <Globe className="w-6 h-6 text-accent" />,
    },
    {
        id: 3,
        role: "Projet Services Réseaux",
        company: "Polytech Diamniadio / UAM",
        period: "2023 - 2024",
        description: [
            "Déploiement de services : Samba, DNS, DHCP, FTP, iRedMail, Asterisk.",
            "Développement d'un système web de gestion CRUD (PHP/MySQL).",
            "Sécurisation avancée : SSH par clés, FTPS, TLS, sauvegardes TFTP.",
        ],
        icon: <Shield className="w-6 h-6 text-accent" />,
    },
];



const Experiences = () => {
    return (
        <div id="Experiences">
            <Title title="Expériences" />
            <div className="flex  flex-col-reverse md:flex-row justify-center items-center">
                <div className="flex flex-wrap gap-4  justify-center items-center md:w-1/3 mt-4 md:mt-0">
                    {skills.map((skill) => (
                        <div key={skill.id} className=" flex justify-center items-center flex-col">
                            <div className="w-24 h-24 p-2 rounded-full border-2 border-accent flex justify-center items-center bg-base-100">
                                <img src={skill.image} alt={skill.name}
                                    className="object-cover rounded-full h-full w-full"
                                />
                            </div>
                            <span className="mt-2 text-sm text-center">{skill.name}</span>
                        </div>
                    ))}
                </div>

                <div className="md:ml-4 flex flex-col space-y-4">
                    {experiences.map((expericence) => (
                        <div
                            key={expericence.id}
                            className="flex flex-col bg-base-200 p-5 rounded-xl shadow-lg"
                        >
                            <div className="flex items-center">
                                <div className="p-2 bg-base-100 rounded-full">
                                    {expericence.icon}
                                </div>
                                <div className="ml-4">
                                    <h1 className="text-xl text-accent font-bold">
                                        {expericence.role}
                                    </h1>
                                    <span className="text-sm font-semibold">{expericence.company}</span>
                                    <br />
                                    <span className="text-sm italic">{expericence.period}</span>
                                </div>
                            </div>
                            <ul className="list-disc ml-16 mt-2">
                                {expericence.description.map((desc, index) => (
                                    <li key={index}>
                                        {desc}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    )
}

export default Experiences

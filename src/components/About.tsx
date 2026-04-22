import Title from "./Title"
import img from '../assets/img.jpeg'
import { Server, Code, ShieldCheck } from "lucide-react";

const aboutSections = [
    {
        id: 1,
        title: "Administration & Sécurité Réseau",
        description: "Déploiement de services (DNS, DHCP, Mail, Samba), GNS3, et sécurisation des infrastructures (SSH, FTPS, TLS).",
        icon: <Server className="text-accent scale-150" />,
    },
    {
        id: 2,
        title: "Développement Logiciel",
        description: "Développement d'applications avec Java, Python, PHP (CRUD), Bash, et intégrations web modernes.",
        icon: <Code className="text-accent scale-150" />,
    },
    {
        id: 3,
        title: "Modélisation & Bases de Données",
        description: "Analyse des besoins, modélisation avec PowerAMC, et gestion de bases de données SQL Server / MySQL.",
        icon: <ShieldCheck className="text-accent scale-150" />,
    },
];

const About = () => {
    return (
        <div className="bg-base-300 p-10 mb-10 md:mb-32" id="About">
            <Title title="À propos" />
            <div className="md:h-screen flex justify-center items-center ">
                <div className="hidden md:block">
                    <img src={img} alt="" className=" w-96 object-cover rounded-xl"
                    />
                </div>

                <div className="md:ml-4 space-y-4">
                    {aboutSections.map((section) => (
                        <div key={section.id}
                            className="flex flex-col md:flex-row items-center bg-base-100 p-5 rounded-xl md:w-96 shadow-xl"
                        >
                            <div className="mb-2 md:mb-0">
                                {section.icon}
                            </div>
                            <div className="md:ml-4 text-center md:text-left">
                                <h2 className="text-xl  font-bold mb-1">
                                    {section.title}
                                </h2>
                                <p className="text-sm">
                                    {section.description}
                                </p>
                            </div>
                        </div>
                    ))

                    }
                </div>

            </div>
        </div>
    )
}

export default About

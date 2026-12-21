import Title from "./Title"
import Picture from "./Picture"
import { Github, Video } from "lucide-react";
import { projets, sections } from "@/data"

const Projects = () => {
    return (
        <section className="mt-10" id="Projects" aria-labelledby="Projects-titre">
            <Title title={sections.projets.titre} id="Projects-titre" />
            <ul className="grid md:grid-cols-3 gap-4">
                {projets.map((projet) => (
                    <li key={projet.titre} className="bg-base-300 p-5 h-fit rounded-xl shadow-lg flex flex-col justify-between">
                        <div>
                            <Picture
                                image={projet.image}
                                alt={`Aperçu du projet ${projet.titre}`}
                                sizes="(min-width: 768px) 23vw, 90vw"
                                className="w-full rounded-xl h-56 object-cover"
                            />
                            <div>
                                <h3 className="my-2 font-bold">
                                    {projet.titre}
                                </h3>
                                <p className="text-sm">{projet.description}</p>

                            </div>
                            <ul aria-label="Technologies" className="flex flex-wrap gap-2 my-3">
                                {projet.technologies.map((tech) => (
                                    <li key={tech} className="badge badge-accent badge-sm">
                                        {tech}
                                    </li>
                                ))}
                            </ul>
                        </div>

                        <div className="flex items-center mt-auto gap-2">
                            {projet.demo ? (
                                <a className="btn btn-accent flex-1" href={projet.demo}>
                                    Demo
                                    {/* Précise le projet pour les lecteurs d'écran
                                        (plusieurs liens « Demo » sur la page). */}
                                    <span className="sr-only"> du projet {projet.titre}</span>
                                    <Video className="w-4" aria-hidden="true" />
                                </a>
                            ) : (
                                // Simple texte (et non un bouton désactivé) : rien à
                                // activer, mais le contraste doit rester lisible.
                                <span className="btn btn-ghost no-animation cursor-default border-dashed border-2 border-accent/30 text-base-content/70 flex-1">
                                    Démo indisponible
                                </span>
                            )}

                            {projet.code ? (
                                <a className="btn btn-neutral" href={projet.code}
                                    aria-label={`Code source du projet ${projet.titre} sur GitHub`}>
                                    <Github className="w-4" aria-hidden="true" />
                                </a>
                            ) : (
                                <span className="tooltip" data-tip="Code bientôt disponible">
                                    <span className="btn btn-neutral no-animation cursor-default opacity-50"
                                        role="img" aria-label="Code bientôt disponible">
                                        <Github className="w-4" aria-hidden="true" />
                                    </span>
                                </span>
                            )}
                        </div>
                    </li>
                ))}
            </ul>
        </section>
    )
}

export default Projects

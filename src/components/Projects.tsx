import Title from "./Title"
import Picture from "./Picture"
import { ExternalLink, Github, Video } from "lucide-react";
import { projets, sections, type LienProjet } from "@/data"

const ICONES_LIENS = { demo: Video, site: ExternalLink, code: Github }

const BoutonLien = ({ lien, projet }: { lien: LienProjet; projet: string }) => {
    const IconeLien = ICONES_LIENS[lien.type]
    return (
        <a className={`btn btn-sm ${lien.type === "code" ? "btn-neutral" : "btn-accent"}`} href={lien.url}>
            <IconeLien className="w-4" aria-hidden="true" />
            {lien.label}
            {/* Précise le projet pour les lecteurs d'écran (plusieurs liens
                « GitHub » ou « Démo » sur la page). */}
            <span className="sr-only"> du projet {projet}</span>
        </a>
    )
}

const Projects = () => {
    return (
        <section className="mt-10" id="Projects" aria-labelledby="Projects-titre">
            <Title title={sections.projets.titre} id="Projects-titre" />
            <ul className="grid md:grid-cols-2 gap-4">
                {projets.map((projet) => (
                    <li key={projet.titre} className="bg-base-300 p-5 rounded-xl shadow-lg flex flex-col">
                        {projet.image && (
                            <Picture
                                image={projet.image}
                                alt={`Aperçu du projet ${projet.titre}`}
                                sizes="(min-width: 768px) 35vw, 90vw"
                                className="w-full rounded-xl h-56 object-cover mb-2"
                            />
                        )}
                        <h3 className="mb-1 text-lg font-bold">
                            {projet.titre}
                        </h3>
                        <ul aria-label="Domaines" className="flex flex-wrap gap-2 mb-3">
                            {projet.domaines.map((domaine) => (
                                <li key={domaine} className="badge badge-outline badge-sm">{domaine}</li>
                            ))}
                        </ul>

                        {projet.description && <p className="text-sm mb-2">{projet.description}</p>}

                        <dl className="text-sm space-y-2">
                            {projet.contexte && (
                                <div>
                                    <dt className="font-bold text-accent">Contexte</dt>
                                    <dd>{projet.contexte}</dd>
                                </div>
                            )}
                            {projet.role && (
                                <div>
                                    <dt className="font-bold text-accent">Mon rôle</dt>
                                    <dd>{projet.role}</dd>
                                </div>
                            )}
                            <div>
                                <dt className="font-bold text-accent">Technologies</dt>
                                <dd>
                                    <ul className="flex flex-wrap gap-2 mt-1">
                                        {projet.technologies.map((tech) => (
                                            <li key={tech} className="badge badge-accent badge-sm h-auto">
                                                {tech}
                                            </li>
                                        ))}
                                    </ul>
                                </dd>
                            </div>
                            {projet.resultat && (
                                <div>
                                    <dt className="font-bold text-accent">Résultat</dt>
                                    <dd>{projet.resultat}</dd>
                                </div>
                            )}
                        </dl>

                        {(projet.liens?.length || projet.note) && (
                            <div className="flex flex-wrap items-center gap-2 mt-auto pt-4">
                                {projet.liens?.map((lien) => (
                                    <BoutonLien key={lien.url} lien={lien} projet={projet.titre} />
                                ))}
                                {projet.note && <p className="text-sm italic">{projet.note}</p>}
                            </div>
                        )}
                    </li>
                ))}
            </ul>
        </section>
    )
}

export default Projects

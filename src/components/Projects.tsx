import Title from "./Title"
import Icon from "./Icon"
import Picture from "./Picture"
import DetailProjet from "./DetailProjet"
import { ExternalLink, Github, Video } from "lucide-react";
import { ancreProjet, competences, projets, sections, type LienProjet, type Projet } from "@/data"

const ICONES_LIENS = { demo: Video, site: ExternalLink, code: Github }

// Nombre de technologies affichées sur la carte ; les autres sont comptées
// (« +N ») et listées dans le détail.
const TECHNOLOGIES_CARTE = 5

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

// Zone visuelle en haut de chaque carte, toujours au même format (16:9) :
// la capture du projet si elle existe, sinon une vignette avec l'icône du
// domaine principal (la même que dans la section Compétences).
const Visuel = ({ projet }: { projet: Projet }) => {
    if (projet.image) {
        return (
            <div className="aspect-video mb-4 overflow-hidden rounded-xl">
                <Picture
                    image={projet.image}
                    alt={projet.imageAlt ?? `Aperçu du projet ${projet.titre}`}
                    sizes="(min-width: 1152px) 528px, (min-width: 768px) 46vw, 90vw"
                    className="w-full h-full object-cover"
                />
            </div>
        )
    }
    const domaine = projet.domaines[0]
    const icone = competences.find((g) => g.domaine === domaine)?.icone ?? "code"
    return (
        // Décorative : le domaine est déjà écrit sous le titre de la carte.
        <div aria-hidden="true"
            className="aspect-video mb-4 rounded-xl bg-base-300 border border-base-content/10 flex flex-col items-center justify-center gap-3">
            <Icon name={icone} className="w-14 h-14 text-accent" strokeWidth={1.5} />
            <span className="text-sm text-base-content/70">{domaine}</span>
        </div>
    )
}

// Un détail n'existe que s'il apporte plus que la carte (les liens y sont déjà).
const aUnDetail = (projet: Projet) =>
    Boolean(projet.description || projet.contexte || projet.role || projet.resultat || projet.note)
    || projet.technologies.length > TECHNOLOGIES_CARTE

// Contenu de la fenêtre « Voir le détail » : tout le texte du projet.
const Detail = ({ projet }: { projet: Projet }) => (
    <>
        {projet.description && <p className="text-sm mb-2">{projet.description}</p>}

        <dl className="text-sm space-y-3">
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
                    <dd>
                        {Array.isArray(projet.resultat) ? (
                            <ul className="list-disc ml-5 space-y-1">
                                {projet.resultat.map((point) => <li key={point}>{point}</li>)}
                            </ul>
                        ) : (
                            projet.resultat
                        )}
                    </dd>
                </div>
            )}
        </dl>

        {(projet.liens?.length || projet.note) && (
            <div className="flex flex-wrap items-center gap-2 pt-5">
                {projet.liens?.map((lien) => (
                    <BoutonLien key={lien.url} lien={lien} projet={projet.titre} />
                ))}
                {projet.note && <p className="text-sm italic">{projet.note}</p>}
            </div>
        )}
    </>
)

const Projects = () => {
    return (
        <section id="Projects" aria-labelledby="Projects-titre">
            <Title title={sections.projets.titre} id="Projects-titre" />
            {/* Toutes les cartes ont la même hauteur dans toute la grille
                (rangées égales) : place réservée pour 2 lignes de titre et
                3 lignes de résumé, boutons alignés en bas. */}
            <ul className="grid md:grid-cols-2 auto-rows-fr gap-6">
                {projets.map((projet) => {
                    const autres = projet.technologies.length - TECHNOLOGIES_CARTE
                    return (
                        // Ancre stable (#projet-<id>), citée par /profil.json.
                        <li key={projet.id} id={ancreProjet(projet.id)} className="carte flex flex-col scroll-mt-6">
                            <Visuel projet={projet} />
                            <h3 className="mb-1 text-lg font-bold min-h-[2lh]">
                                {projet.titre}
                            </h3>
                            <ul aria-label="Domaines" className="flex flex-wrap gap-2 mb-3">
                                {projet.domaines.map((domaine) => (
                                    <li key={domaine} className="badge badge-outline badge-sm">{domaine}</li>
                                ))}
                            </ul>

                            <p className="text-sm mb-3 min-h-[3lh]">{projet.resume}</p>

                            {/* Place réservée pour 2 lignes de badges. */}
                            <ul aria-label="Technologies" className="flex flex-wrap content-start gap-2 min-h-10">
                                {projet.technologies.slice(0, TECHNOLOGIES_CARTE).map((tech) => (
                                    <li key={tech} className="badge badge-accent badge-sm h-auto">
                                        {tech}
                                    </li>
                                ))}
                                {autres > 0 && (
                                    <li className="badge badge-outline badge-sm h-auto">
                                        +{autres}
                                        <span className="sr-only"> autres technologies, listées dans le détail</span>
                                    </li>
                                )}
                            </ul>

                            <div className="flex flex-wrap items-center gap-2 mt-auto pt-4">
                                {projet.liens?.map((lien) => (
                                    <BoutonLien key={lien.url} lien={lien} projet={projet.titre} />
                                ))}
                                {aUnDetail(projet) && (
                                    <DetailProjet titre={projet.titre} id={`${ancreProjet(projet.id)}-detail`}>
                                        <Detail projet={projet} />
                                    </DetailProjet>
                                )}
                            </div>
                        </li>
                    )
                })}
            </ul>
        </section>
    )
}

export default Projects

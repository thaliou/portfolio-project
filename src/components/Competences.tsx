import Title from "./Title"
import Icon from "./Icon"
import { competences, profil, sections } from "@/data"

// Compétences regroupées par domaine, écrites en texte (lisibles par les
// moteurs de recherche et les outils de tri de candidatures).
const Competences = () => {
    return (
        <section id="Competences" aria-labelledby="Competences-titre">
            <Title title={sections.competences.titre} id="Competences-titre" />
            <ul className="grid md:grid-cols-2 gap-6">
                {competences.map((groupe) => (
                    <li key={groupe.domaine} className="carte">
                        <div className="flex items-center gap-3 mb-2">
                            <Icon name={groupe.icone} className="text-accent w-7 h-7 shrink-0" />
                            <h3 className="text-xl font-bold">{groupe.domaine}</h3>
                        </div>
                        <p className="text-sm mb-3">{groupe.resume}</p>
                        <ul aria-label={`Compétences ${groupe.domaine}`} className="flex flex-wrap gap-2">
                            {groupe.competences.map((competence) => (
                                <li key={competence} className="badge badge-outline badge-accent h-auto py-1">
                                    {competence}
                                </li>
                            ))}
                        </ul>
                    </li>
                ))}
            </ul>

            <p className="mt-8 text-center text-sm">
                <span className="font-bold">Langues : </span>
                {profil.langues.map((l) => `${l.langue} (${l.niveau})`).join(" · ")}
            </p>
        </section>
    )
}

export default Competences

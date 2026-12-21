import Title from "./Title"
import Icon from "./Icon"
import Picture from "./Picture"
import { competences, profil, sections } from "@/data"

// Compétences regroupées par domaine, écrites en texte (lisibles par les
// moteurs de recherche et les outils de tri de candidatures).
const Competences = () => {
    return (
        <section className="bg-base-300 p-10 mb-10 md:mb-32" id="Competences" aria-labelledby="Competences-titre">
            <Title title={sections.competences.titre} id="Competences-titre" />
            <div className="flex justify-center items-center gap-8">
                <div className="hidden xl:block shrink-0">
                    {/* Même photo que l'accueil : décorative ici (alt vide) pour
                        ne pas être annoncée deux fois par un lecteur d'écran. */}
                    <Picture image={profil.photo} alt="" sizes="384px" className=" w-80 object-cover rounded-xl" />
                </div>

                <div className="max-w-4xl">
                    <ul className="grid md:grid-cols-2 gap-4">
                        {competences.map((groupe) => (
                            <li key={groupe.domaine} className="bg-base-100 p-5 rounded-xl shadow-xl">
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

                    <p className="mt-6 text-center text-sm">
                        <span className="font-bold">Langues : </span>
                        {profil.langues.map((l) => `${l.langue} (${l.niveau})`).join(" · ")}
                    </p>
                </div>
            </div>
        </section>
    )
}

export default Competences

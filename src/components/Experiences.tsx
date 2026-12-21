import Title from "./Title"
import Icon from "./Icon"
import Picture from "./Picture"
import { competences, experiences, sections } from "@/data"

const Experiences = () => {
    return (
        <section id="Experiences" aria-labelledby="Experiences-titre">
            <Title title={sections.experiences.titre} id="Experiences-titre" />
            <div className="flex  flex-col-reverse md:flex-row justify-center items-center">
                <ul aria-label="Compétences" className="flex flex-wrap gap-4  justify-center items-center md:w-1/3 mt-4 md:mt-0">
                    {competences.map((competence) => (
                        <li key={competence.nom} className=" flex justify-center items-center flex-col">
                            <div className="w-24 h-24 p-2 rounded-full border-2 border-accent flex justify-center items-center bg-base-100">
                                {/* Le nom est écrit juste en dessous : le logo est décoratif. */}
                                <Picture image={competence.image} alt="" sizes="96px"
                                    className="object-cover rounded-full h-full w-full"
                                />
                            </div>
                            <span className="mt-2 text-sm text-center">{competence.nom}</span>
                        </li>
                    ))}
                </ul>

                <ol className="md:ml-4 flex flex-col space-y-4">
                    {experiences.map((experience) => (
                        <li
                            key={`${experience.poste}-${experience.periode}`}
                            className="flex flex-col bg-base-200 p-5 rounded-xl shadow-lg"
                        >
                            <div className="flex items-center">
                                <div className="p-2 bg-base-100 rounded-full">
                                    <Icon name={experience.icone} className="w-6 h-6 text-accent" />
                                </div>
                                <div className="ml-4">
                                    <h3 className="text-xl text-accent font-bold">
                                        {experience.poste}
                                    </h3>
                                    <span className="text-sm font-semibold">{experience.entreprise}</span>
                                    <br />
                                    <span className="text-sm italic">{experience.periode}</span>
                                </div>
                            </div>
                            <ul className="list-disc ml-16 mt-2">
                                {experience.missions.map((mission) => (
                                    <li key={mission}>
                                        {mission}
                                    </li>
                                ))}
                            </ul>
                        </li>
                    ))}
                </ol>
            </div>
        </section>
    )
}

export default Experiences

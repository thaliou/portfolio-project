import Title from "./Title"
import Icon from "./Icon"
import { experiences, sections } from "@/data"

const Experiences = () => {
    return (
        <section id="Experiences" aria-labelledby="Experiences-titre">
            <Title title={sections.experiences.titre} id="Experiences-titre" />
            <ol className="flex flex-col space-y-4 md:w-2/3 mx-auto">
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
        </section>
    )
}

export default Experiences

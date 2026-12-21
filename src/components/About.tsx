import Title from "./Title"
import Icon from "./Icon"
import Picture from "./Picture"
import { aPropos, profil, sections } from "@/data"

const About = () => {
    return (
        <section className="bg-base-300 p-10 mb-10 md:mb-32" id="About" aria-labelledby="About-titre">
            <Title title={sections.aPropos.titre} id="About-titre" />
            <div className="md:h-screen flex justify-center items-center ">
                <div className="hidden md:block">
                    {/* Même photo que l'accueil : décorative ici (alt vide) pour
                        ne pas être annoncée deux fois par un lecteur d'écran. */}
                    <Picture image={profil.photo} alt="" sizes="384px" className=" w-96 object-cover rounded-xl" />
                </div>

                <ul className="md:ml-4 space-y-4">
                    {aPropos.map((carte) => (
                        <li key={carte.titre}
                            className="flex flex-col md:flex-row items-center bg-base-100 p-5 rounded-xl md:w-96 shadow-xl"
                        >
                            <div className="mb-2 md:mb-0">
                                <Icon name={carte.icone} className="text-accent scale-150" />
                            </div>
                            <div className="md:ml-4 text-center md:text-left">
                                <h3 className="text-xl  font-bold mb-1">
                                    {carte.titre}
                                </h3>
                                <p className="text-sm">
                                    {carte.description}
                                </p>
                            </div>
                        </li>
                    ))}
                </ul>

            </div>
        </section>
    )
}

export default About

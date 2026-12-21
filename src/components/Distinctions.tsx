import Title from "./Title"
import Icon from "./Icon"
import { distinctions, sections } from "@/data"

// Affichée seulement si data.ts contient au moins une distinction.
const Distinctions = () => {
    if (distinctions.length === 0) return null

    return (
        <section id="Distinctions" aria-labelledby="Distinctions-titre">
            <Title title={sections.distinctions.titre} id="Distinctions-titre" />
            <ul className="grid md:grid-cols-3 gap-6">
                {distinctions.map((distinction) => (
                    <li key={distinction.titre} className="carte flex items-start">
                        <Icon name={distinction.icone} className="w-8 h-8 text-accent shrink-0" />
                        <div className="ml-4">
                            <span className={`badge badge-sm mb-1 ${distinction.type === "prix" ? "badge-accent" : "badge-outline"}`}>
                                {distinction.type === "prix" ? "Prix" : "Participation"}
                            </span>
                            <h3 className="font-bold">{distinction.titre}</h3>
                            <span className="text-sm italic">
                                {[distinction.date, distinction.lieu].filter(Boolean).join(" · ")}
                            </span>
                            {distinction.description && <p className="text-sm mt-1">{distinction.description}</p>}
                        </div>
                    </li>
                ))}
            </ul>
        </section>
    )
}

export default Distinctions

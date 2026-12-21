import Title from "./Title"
import Icon from "./Icon"
import { formation, sections } from "@/data"

// Affichée seulement si data.ts contient au moins une formation.
const Formation = () => {
    if (formation.length === 0) return null

    return (
        <section id="Formation" aria-labelledby="Formation-titre" className="mt-10">
            <Title title={sections.formation.titre} id="Formation-titre" />
            <ol className="flex flex-col space-y-4 md:w-2/3 mx-auto">
                {formation.map((etape) => (
                    <li key={`${etape.diplome}-${etape.periode}`} className="flex items-center bg-base-200 p-5 rounded-xl shadow-lg">
                        <div className="p-2 bg-base-100 rounded-full self-start">
                            <Icon name="graduation-cap" className="w-6 h-6 text-accent" />
                        </div>
                        <div className="ml-4">
                            <h3 className="text-xl text-accent font-bold">{etape.diplome}</h3>
                            {etape.option && <p className="text-sm">Option : {etape.option}</p>}
                            <span className="text-sm font-semibold">{etape.etablissement}</span>
                            <br />
                            <span className="text-sm italic">
                                {etape.periode}
                                {etape.details && ` · ${etape.details}`}
                            </span>
                        </div>
                    </li>
                ))}
            </ol>
        </section>
    )
}

export default Formation

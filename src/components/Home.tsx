import { FileDown, Mail, MapPin, Phone } from "lucide-react"
import { profil } from "@/data"
import Picture from "./Picture"

const Home = () => {
    return (
        <section id="Home" aria-labelledby="Home-titre" className="flex flex-col-reverse md:flex-row md:justify-between items-center gap-10">

            <div className="flex flex-col md:max-w-xl">
                <h1 id="Home-titre" className="text-5xl md:text-6xl font-bold text-center md:text-left mt-4 md:mt-0">
                    {profil.salutation} <br /> je suis {" "}
                    <span className="text-accent">{profil.prenom} {profil.nom}</span>
                </h1>

                <p className="mt-4 text-lg font-semibold text-center md:text-left">
                    {profil.titre}
                </p>
                <p className="mt-1 text-sm flex items-center justify-center md:justify-start gap-1">
                    <MapPin className="w-4 h-4" aria-hidden="true" />
                    {profil.localisation.ville}, {profil.localisation.pays}
                </p>

                <p className="mt-4 text-md text-center md:text-left max-w-2xl">
                    {profil.presentation}
                </p>
                <p className="mt-2 mb-4 text-sm text-base-content/80 text-center md:text-left max-w-2xl">
                    {profil.recherche.precision}
                </p>

                <div className="flex flex-col sm:flex-row sm:flex-wrap gap-4">
                    <a href={`mailto:${profil.email}`} className=" btn btn-accent">
                        <Mail className="w-5 h-5" aria-hidden="true" />
                        {profil.email}
                    </a>
                    <a href={`tel:${profil.telephone.international}`} className=" btn btn-neutral">
                        <Phone className="w-5 h-5" aria-hidden="true" />
                        {profil.telephone.affiche}
                    </a>
                    {/* Affiché seulement si un CV est renseigné dans data.ts. */}
                    {profil.cv && (
                        <a href={profil.cv} download className="btn btn-outline btn-accent">
                            <FileDown className="w-5 h-5" aria-hidden="true" />
                            Télécharger mon CV
                            <span className="text-xs font-normal">(PDF)</span>
                        </a>
                    )}
                </div>

            </div>

            <div className="shrink-0">
                <Picture
                    image={profil.photo}
                    alt={profil.photoAlt}
                    sizes="384px"
                    priority
                    className="w-96 h-96 object-cover object-top border-8 border-accent shadow-xl"
                    style={{
                        borderRadius: "30% 70% 70% 30% / 67% 62% 38% 33%"
                    }}
                />
            </div>
        </section>
    )
}

export default Home

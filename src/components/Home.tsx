import { Fragment } from "react"
import { Mail, Phone } from "lucide-react"
import { profil } from "@/data"
import Picture from "./Picture"

const Home = () => {
    return (
        <section id="Home" aria-labelledby="Home-titre" className="flex flex-col-reverse md:flex-row justify-center items-center md:my-32 my-10">

            <div className="flex flex-col ">
                <h1 id="Home-titre" className="text-5xl md:text-6xl font-bold text-center md:text-left mt-4 md:mt-0">
                    {profil.salutation} <br /> je suis {" "}
                    <span className="text-accent">{profil.prenom} {profil.nom}</span>
                </h1>

                <p className="my-4 text-md text-center md:text-left">
                    {profil.accroche.map((ligne, i) => (
                        <Fragment key={i}>
                            {i > 0 && <br />}
                            {ligne}
                        </Fragment>
                    ))}
                </p>
                <div className="flex flex-col md:flex-row gap-4">
                    <a href={`mailto:${profil.email}`} className=" btn btn-accent">
                        <Mail className="w-5 h-5" aria-hidden="true" />
                        {profil.email}
                    </a>
                    <a href={`tel:${profil.telephone.international}`} className=" btn btn-neutral">
                        <Phone className="w-5 h-5" aria-hidden="true" />
                        {profil.telephone.affiche}
                    </a>
                </div>

            </div>

            <div className="md:ml-60">
                <Picture
                    image={profil.photo}
                    alt={profil.photoAlt}
                    sizes="384px"
                    priority
                    className="w-96 h-96 object-cover border-8 border-accent shadow-xl"
                    style={{
                        borderRadius: "30% 70% 70% 30% / 67% 62% 38% 33%"
                    }}
                />
            </div>
        </section>
    )
}

export default Home

import { Mail, Phone } from "lucide-react"
import img from '../assets/img.jpeg'

const Home = () => {
    return (
        <div id="Home" className="flex flex-col-reverse md:flex-row justify-center items-center md:my-32 my-10">

            <div className="flex flex-col ">
                <h1 className="text-5xl md:text-6xl font-bold text-center md:text-left mt-4 md:mt-0">
                    Bonjour , <br /> je suis {" "}
                    <span className="text-accent">Aliou Thiam</span>
                </h1>

                <p className="my-4 text-md text-center md:text-left">
                    Élève-Ingénieur en Informatique | Stagiaire Technicien & Développeur <br />
                    Actuellement chez Interprest SARL, je mobilise mes compétences <br /> en réseaux, sécurité et développement pour bâtir des solutions robustes.<br /> Passionné par l'administration systèmes et les infrastructures sécurisées.
                </p>
                <div className="flex flex-col md:flex-row gap-4">
                    <a href="mailto:thiam.aliou@uam.edu.sn" className=" btn btn-accent">
                        <Mail className="w-5 h-5" />
                        thiam.aliou@uam.edu.sn
                    </a>
                    <a href="tel:+221708676763" className=" btn btn-neutral">
                        <Phone className="w-5 h-5" />
                        +221 70 867 67 63
                    </a>
                </div>

            </div>

            <div className="md:ml-60">
                <img src={img} alt="" className="w-96 h-96 object-cover border-8 border-accent shadow-xl"
                    style={{
                        borderRadius: "30% 70% 70% 30% / 67% 62% 38% 33%"
                    }}
                />
            </div>
        </div>
    )
}

export default Home

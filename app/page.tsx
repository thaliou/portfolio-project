import About from "@/components/About"
import Distinctions from "@/components/Distinctions"
import Experiences from "@/components/Experiences"
import Footer from "@/components/Footer"
import Formation from "@/components/Formation"
import Home from "@/components/Home"
import Navbar from "@/components/Navbar"
import Projects from "@/components/Projects"

// Page unique, entièrement rendue en HTML au moment du build.
export default function Page() {
  return (
    <>
      <Navbar />

      <main id="contenu">
        <div className="px-5 pb-5 md:px-[15%]">
          <Home />
        </div>

        <About />

        <div className="p-5 md:px-[15%]">
          <Experiences />
          <Formation />
          <Projects />
          <Distinctions />
        </div>
      </main>

      <Footer />
    </>
  )
}

interface TitleProps {
  title: string
  /** Identifiant référencé par aria-labelledby sur la <section>. */
  id: string
}

// Titre de section (h2), identique pour toutes les sections : le seul h1 de
// la page est dans Home.
const Title = ({ title, id }: TitleProps) => {
  return (
    <h2 id={id} className="uppercase font-bold mb-10 text-center text-3xl">
      {title}
    </h2>
  )
}

export default Title

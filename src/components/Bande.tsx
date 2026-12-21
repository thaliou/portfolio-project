import type { ReactNode } from "react"

interface BandeProps {
  /** « a » et « b » alternent d'une bande à l'autre (fonds définis dans globals.css). */
  fond: "a" | "b"
  children: ReactNode
}

// Bande pleine largeur avec son fond, et à l'intérieur le conteneur commun :
// toutes les sections ont ainsi la même largeur, les mêmes marges et le même
// espacement vertical.
// Noms de classes écrits en entier : Tailwind ne garde dans le CSS final que les
// classes qu'il trouve telles quelles dans le code (pas `bande-${fond}`).
export const FONDS = { a: "bande-a", b: "bande-b" } as const

const Bande = ({ fond, children }: BandeProps) => {
  return (
    <div className={`bande ${FONDS[fond]}`}>
      <div className="conteneur">{children}</div>
    </div>
  )
}

export default Bande

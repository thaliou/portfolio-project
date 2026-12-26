"use client"

import { Info, X } from "lucide-react"
import { useRef, type ReactNode } from "react"

// Bouton « Voir le détail » d'une carte de projet et sa fenêtre (<dialog>
// natif). Le contenu est rendu côté serveur et reste dans le HTML statique,
// même fenêtre fermée. Fermeture : bouton, Échap (natif) ou clic à
// l'extérieur ; le focus revient ensuite au bouton.
const DetailProjet = ({ titre, id, children }: { titre: string; id: string; children: ReactNode }) => {
  const fenetre = useRef<HTMLDialogElement>(null)
  const bouton = useRef<HTMLButtonElement>(null)

  return (
    <>
      <button
        ref={bouton}
        type="button"
        className="btn btn-sm btn-outline"
        aria-haspopup="dialog"
        onClick={() => fenetre.current?.showModal()}
      >
        <Info className="w-4" aria-hidden="true" />
        Voir le détail
        <span className="sr-only"> du projet {titre}</span>
      </button>

      <dialog ref={fenetre} className="modal" aria-labelledby={`${id}-titre`} onClose={() => bouton.current?.focus()}>
        <div className="modal-box max-w-2xl">
          <form method="dialog">
            <button className="btn btn-sm btn-circle btn-ghost absolute right-3 top-3" aria-label="Fermer la fenêtre">
              <X className="w-5" aria-hidden="true" />
            </button>
          </form>
          <h3 id={`${id}-titre`} className="mb-4 pr-10 text-lg font-bold">
            {titre}
          </h3>
          {children}
        </div>
        {/* Clic à l'extérieur de la fenêtre : ce fond couvre tout l'écran. */}
        <form method="dialog" className="modal-backdrop">
          <button tabIndex={-1}>Fermer la fenêtre</button>
        </form>
      </dialog>
    </>
  )
}

export default DetailProjet

"use client"

import { Menu, X } from "lucide-react"
import { useEffect, useRef, useState } from "react"

export interface LienMenu {
  href: string
  label: string
}

// Menu des petits écrans : un bouton qui ouvre la liste des sections.
// Seul composant interactif du site, donc seul à envoyer du JavaScript.
const MobileMenu = ({ liens }: { liens: LienMenu[] }) => {
  const [ouvert, setOuvert] = useState(false)
  const bouton = useRef<HTMLButtonElement>(null)

  // Échap referme le menu et rend le focus au bouton.
  useEffect(() => {
    if (!ouvert) return
    const surTouche = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOuvert(false)
        bouton.current?.focus()
      }
    }
    document.addEventListener("keydown", surTouche)
    return () => document.removeEventListener("keydown", surTouche)
  }, [ouvert])

  return (
    <div className="md:hidden">
      <button
        ref={bouton}
        type="button"
        className="btn btn-ghost btn-square"
        aria-expanded={ouvert}
        aria-controls="menu-mobile"
        aria-label={ouvert ? "Fermer le menu" : "Ouvrir le menu"}
        onClick={() => setOuvert(!ouvert)}
      >
        {ouvert ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
      </button>

      <ul
        id="menu-mobile"
        hidden={!ouvert}
        // La classe « hidden » est nécessaire en plus de l'attribut : sans
        // elle, le display: flex de .menu (daisyUI) l'emporterait.
        className={`menu absolute right-4 top-full z-20 w-56 rounded-box bg-base-200 p-2 shadow-xl ${ouvert ? "" : "hidden"}`}
      >
        {liens.map((lien) => (
          <li key={lien.href}>
            <a href={lien.href} onClick={() => setOuvert(false)}>
              {lien.label}
            </a>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default MobileMenu

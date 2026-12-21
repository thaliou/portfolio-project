import type { CSSProperties } from "react"
import { images, type ImageKey } from "@/generated/images"

interface PictureProps {
  image: ImageKey
  /** Texte alternatif ; "" pour une image purement décorative. */
  alt: string
  /** Largeur d'affichage, pour que le navigateur choisisse la bonne taille. */
  sizes: string
  className?: string
  style?: CSSProperties
  /** Image visible dès l'ouverture de la page : chargée en priorité. */
  priority?: boolean
}

// Image optimisée : AVIF ou WebP selon le navigateur, à la taille adaptée à
// l'écran, chargée seulement quand elle approche de la zone visible.
// Les versions sont produites au build par scripts/optimize-images.mjs
// (next/image ne peut pas optimiser les images d'un export statique).
const Picture = ({ image, alt, sizes, className, style, priority = false }: PictureProps) => {
  const img = images[image]
  return (
    // display: contents → la balise <picture> n'intervient pas dans la mise
    // en page, les classes de l'<img> s'appliquent comme avant.
    <picture style={{ display: "contents" }}>
      <source type="image/avif" srcSet={img.avif} sizes={sizes} />
      <source type="image/webp" srcSet={img.webp} sizes={sizes} />
      <img
        src={img.src}
        width={img.width}
        height={img.height}
        alt={alt}
        loading={priority ? "eager" : "lazy"}
        fetchPriority={priority ? "high" : undefined}
        decoding="async"
        className={className}
        style={style}
      />
    </picture>
  )
}

export default Picture

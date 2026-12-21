import type { NextConfig } from "next"

const nextConfig: NextConfig = {
  // Export statique : `next build` produit un site HTML/CSS/JS complet dans
  // out/, sans serveur Node. Chaque page est pré-rendue en HTML au build.
  output: "export",
}

export default nextConfig

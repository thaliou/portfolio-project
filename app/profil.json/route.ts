import { profilJson } from "@/seo"

// Généré une seule fois au build : out/profil.json (export statique).
export const dynamic = "force-static"

export function GET() {
  return new Response(JSON.stringify(profilJson(), null, 2) + "\n", {
    headers: { "Content-Type": "application/json; charset=utf-8" },
  })
}

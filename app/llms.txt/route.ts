import { llmsTxt } from "@/seo"

// Généré une seule fois au build : out/llms.txt (export statique).
export const dynamic = "force-static"

export function GET() {
  return new Response(llmsTxt(), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  })
}

import type { MetadataRoute } from "next"
import { site } from "@/data"

// Généré au build : out/robots.txt. Tout le site peut être exploré.
export const dynamic = "force-static"

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: new URL("/sitemap.xml", site.url).toString(),
  }
}

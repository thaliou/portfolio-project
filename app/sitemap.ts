import type { MetadataRoute } from "next"
import { site } from "@/data"

// Généré au build : out/sitemap.xml. La date est celle du build.
export const dynamic = "force-static"

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: new URL("/", site.url).toString(),
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 1,
    },
  ]
}

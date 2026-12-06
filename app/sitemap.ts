import type { MetadataRoute } from "next";
import { CORE_BARE_PATHS, hrefFor } from "@/content/resolve-page";
import { siteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return CORE_BARE_PATHS.map((bare) => {
    const path = hrefFor(bare, "en");
    return {
      url: `${siteUrl}${path}`,
      lastModified: now,
      changeFrequency: "weekly" as const,
      priority: bare.length === 0 ? 1 : bare[0] === "thank-you" ? 0.3 : 0.8,
    };
  });
}

import type { MetadataRoute } from "next";
import { localePath, locales } from "@/i18n";
import { languageAlternates, pagePaths } from "@/lib/seo";
import { siteUrl } from "@/lib/utils";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return Object.values(pagePaths).flatMap((path) =>
    locales.map((lang) => ({
      url: siteUrl + localePath(lang, path),
      changeFrequency: "monthly" as const,
      priority: path === "/" ? 1 : 0.8,
      alternates: { languages: languageAlternates(path, siteUrl) },
    })),
  );
}

import type { MetadataRoute } from "next";
import { locales, SITE_URL, languageAlternates } from "@/lib/i18n";
import { projects } from "@/lib/content";

const STATIC_PATHS = [
  "",
  "/projects",
  "/invest",
  "/property-management",
  "/about-us",
  "/news",
  "/contacts",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [...STATIC_PATHS, ...projects.map((p) => `/projects/${p.slug}`)];
  const now = new Date();

  const entries: MetadataRoute.Sitemap = [];
  for (const path of paths) {
    for (const locale of locales) {
      entries.push({
        url: `${SITE_URL}/${locale}${path}`,
        lastModified: now,
        changeFrequency: "weekly",
        priority: path === "" ? 1 : 0.7,
        alternates: { languages: languageAlternates(path) },
      });
    }
  }
  return entries;
}

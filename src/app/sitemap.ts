import type { MetadataRoute } from "next";
import { getAllArticles } from "@/lib/content";
import { SITE } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/solutions", "/services", "/training", "/resources", "/resources/glossary", "/about", "/contact", "/privacy", "/terms"];
  return [
    ...pages.map((p) => ({ url: `${SITE.url}${p}`, changeFrequency: "monthly" as const, priority: p === "" ? 1 : 0.7 })),
    ...getAllArticles().map((a) => ({ url: `${SITE.url}/resources/${a.slug}`, lastModified: a.publishedAt, priority: 0.6 })),
  ];
}

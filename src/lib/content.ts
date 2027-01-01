import fs from "node:fs";
import path from "node:path";
import type { Article, ArticleSummary, ArticleType } from "./types";

const DIR = path.join(process.cwd(), "content", "resources");
const showDrafts = process.env.SHOW_DRAFTS === "true";

export const TYPE_LABEL: Record<ArticleType, string> = {
  concept: "Technical Concept",
  tutorial: "Engineering Tutorial",
  illustrative: "Illustrative Scenario",
  "case-study": "Actual Case Study",
};

function load(): Article[] {
  return fs
    .readdirSync(DIR)
    .filter((f) => f.endsWith(".json"))
    .map((f) => JSON.parse(fs.readFileSync(path.join(DIR, f), "utf8")) as Article);
}

export function getAllArticles(): Article[] {
  return load()
    .filter((a) => showDrafts || a.status === "published")
    .sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));
}

export function toSummary({ sections: _s, ...rest }: Article): ArticleSummary {
  return rest;
}

export function getArticle(slug: string) {
  return getAllArticles().find((a) => a.slug === slug);
}

export function getRelated(article: Article, limit = 3): ArticleSummary[] {
  const all = getAllArticles().filter((a) => a.slug !== article.slug);
  const explicit = article.related
    .map((s) => all.find((a) => a.slug === s))
    .filter((a): a is Article => Boolean(a));
  const sameCategory = all.filter((a) => a.category === article.category && !explicit.includes(a));
  const sharedTags = all.filter(
    (a) => !explicit.includes(a) && !sameCategory.includes(a) && a.tags.some((t) => article.tags.includes(t)),
  );
  return [...explicit, ...sameCategory, ...sharedTags].slice(0, limit).map(toSummary);
}

export function getAdjacent(slug: string) {
  const all = getAllArticles();
  const i = all.findIndex((a) => a.slug === slug);
  return { prev: i > 0 ? all[i - 1] : undefined, next: i >= 0 && i < all.length - 1 ? all[i + 1] : undefined };
}

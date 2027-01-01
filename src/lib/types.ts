export type ArticleType = "concept" | "tutorial" | "illustrative" | "case-study";

export interface ArticleSection {
  id: string;
  title: string;
  body?: string[];
  list?: string[];
  code?: { lang: string; content: string };
}

export interface Article {
  slug: string;
  title: string;
  excerpt: string;
  type: ArticleType;
  category: string;
  tags: string[];
  difficulty: "Beginner" | "Intermediate" | "Advanced";
  readingTime: number;
  author: { name: string; role: string };
  publishedAt: string;
  status: "draft" | "published";
  seo: { title: string; description: string };
  sections: ArticleSection[];
  related: string[];
}

export type ArticleSummary = Omit<Article, "sections">;

export interface Solution {
  slug: string;
  index: string;
  title: string;
  navLabel: string;
  layer: string;
  summary: string;
  business: string;
  capabilities: string[];
  technologies: string[];
  example: string;
}

export interface Service {
  slug: string;
  index: string;
  title: string;
  navLabel: string;
  lede: string;
  challenge: string;
  approach: string[];
  value: string;
  engagement: string;
  roles?: string[];
}

export interface Program {
  slug: string;
  title: string;
  level: string;
  objectives: string[];
  prerequisites: string[];
  modules: string[];
  exercises: string[];
  project: string;
  outcomes: string[];
}

export interface TrainingCategory {
  slug: string;
  index: string;
  title: string;
  audience: string;
  alignment?: string[];
  topics?: string[];
  programs: Program[];
}

export interface EngagementModel {
  index: string;
  title: string;
  summary: string;
  bestFor: string;
  flow: string[];
}

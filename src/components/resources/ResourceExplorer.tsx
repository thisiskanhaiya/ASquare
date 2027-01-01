"use client";

import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useMemo, useState } from "react";
import type { ArticleSummary, ArticleType } from "@/lib/types";

const TYPE_LABEL: Record<ArticleType, string> = {
  concept: "Technical Concept",
  tutorial: "Engineering Tutorial",
  illustrative: "Illustrative Scenario",
  "case-study": "Actual Case Study",
};
const DIFFICULTIES = ["Beginner", "Intermediate", "Advanced"] as const;

export function ResourceExplorer({ articles, categories }: { articles: ArticleSummary[]; categories: { slug: string; index: string; title: string }[] }) {
  const params = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();
  const [query, setQuery] = useState("");

  const category = params.get("category");
  const type = params.get("type") as ArticleType | null;
  const difficulty = params.get("level");

  const setParam = (key: string, value: string | null) => {
    const next = new URLSearchParams(params.toString());
    if (value) next.set(key, value);
    else next.delete(key);
    const qs = next.toString();
    router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
  };

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    return articles.filter(
      (a) =>
        (!category || a.category === category) &&
        (!type || a.type === type) &&
        (!difficulty || a.difficulty === difficulty) &&
        (!q || [a.title, a.excerpt, ...a.tags].join(" ").toLowerCase().includes(q)),
    );
  }, [articles, category, type, difficulty, query]);

  const count = (slug: string) => articles.filter((a) => a.category === slug).length;
  const catTitle = (slug: string) => categories.find((c) => c.slug === slug)?.title ?? slug;

  return (
    <div className="grid gap-12 lg:grid-cols-[240px_1fr]">
      <nav aria-label="Topics" className="lg:sticky lg:top-24 lg:self-start">
        <p className="label mb-4">Topics</p>
        <ul className="space-y-0.5">
          <li>
            <button onClick={() => setParam("category", null)} aria-pressed={!category} className={`focus-ring flex w-full justify-between rounded px-2 py-1.5 text-left text-sm ${!category ? "text-ink" : "text-slate-600 hover:text-ink"}`}>
              All topics <span className="font-mono text-xs text-slate-400">{articles.length}</span>
            </button>
          </li>
          {categories.map((c) => (
            <li key={c.slug}>
              <button
                onClick={() => setParam("category", c.slug)}
                aria-pressed={category === c.slug}
                className={`focus-ring flex w-full items-baseline gap-3 rounded px-2 py-1.5 text-left text-sm ${category === c.slug ? "bg-slate-50 text-ink" : "text-slate-600 hover:text-ink"}`}
              >
                <span className="font-mono text-[10px] text-slate-400">{c.index}</span>
                <span className="flex-1">{c.title}</span>
                <span className={`font-mono text-xs ${count(c.slug) ? "text-slate-500" : "text-slate-200"}`}>{count(c.slug) || "·"}</span>
              </button>
            </li>
          ))}
        </ul>
      </nav>

      <div>
        <div className="flex flex-col gap-4 border-b border-line pb-6">
          <label className="relative block">
            <span className="sr-only">Search the Knowledge Hub</span>
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search concepts, tools, domains…"
              className="field py-4 pl-11 text-base"
            />
            <svg className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" width="16" height="16" viewBox="0 0 16 16" aria-hidden>
              <circle cx="7" cy="7" r="5" stroke="currentColor" fill="none" strokeWidth="1.5" />
              <path d="m11 11 3.5 3.5" stroke="currentColor" strokeWidth="1.5" />
            </svg>
          </label>
          <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Filter by content type">
            <span className="label mr-2">Type</span>
            {(Object.keys(TYPE_LABEL) as ArticleType[]).map((t) => (
              <button key={t} onClick={() => setParam("type", type === t ? null : t)} aria-pressed={type === t} className={`focus-ring chip transition-colors ${type === t ? "border-teal/60 text-teal" : "hover:text-ink"}`}>
                {TYPE_LABEL[t]}
              </button>
            ))}
          </div>
          <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Filter by difficulty">
            <span className="label mr-2">Level</span>
            {DIFFICULTIES.map((d) => (
              <button key={d} onClick={() => setParam("level", difficulty === d ? null : d)} aria-pressed={difficulty === d} className={`focus-ring chip transition-colors ${difficulty === d ? "border-electric/60 text-electric" : "hover:text-ink"}`}>
                {d}
              </button>
            ))}
          </div>
        </div>

        <p className="mt-6 font-mono text-xs text-slate-500" aria-live="polite">
          {results.length} {results.length === 1 ? "entry" : "entries"}
          {category ? ` in ${catTitle(category)}` : ""}
        </p>

        {results.length === 0 ? (
          <div className="mt-10 rounded-xl border border-dashed border-line p-10 text-center">
            <p className="text-slate-700">No published entries match these filters yet.</p>
            <p className="mt-2 text-sm text-slate-500">New content is added regularly. Try another topic or clear the filters.</p>
          </div>
        ) : (
          <ul className="mt-4">
            {results.map((a) => (
              <li key={a.slug}>
                <Link href={`/resources/${a.slug}`} className="focus-ring group block border-b border-line py-7">
                  <div className="flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-[11px] uppercase tracking-[0.12em]">
                    <span className={a.type === "illustrative" ? "text-violet" : "text-teal"}>{TYPE_LABEL[a.type]}</span>
                    <span className="text-slate-500">{catTitle(a.category)}</span>
                  </div>
                  <h3 className="mt-3 font-display text-2xl tracking-tight text-ink transition-colors group-hover:text-teal">{a.title}</h3>
                  <p className="mt-2 max-w-3xl text-slate-600">{a.excerpt}</p>
                  <p className="mt-4 font-mono text-xs text-slate-500">
                    {a.difficulty} · {a.readingTime} min read · {new Date(a.publishedAt).toLocaleDateString("en-IN", { year: "numeric", month: "short", day: "numeric" })}
                  </p>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

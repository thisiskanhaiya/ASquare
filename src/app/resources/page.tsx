import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { PageHero } from "@/components/ui/PageHero";
import { ResourceExplorer } from "@/components/resources/ResourceExplorer";
import { getAllArticles, toSummary } from "@/lib/content";
import { resourceCategories } from "@/lib/data";
import paths from "@content/learning-paths.json";

export const metadata: Metadata = {
  title: "Engineering Knowledge Hub",
  description: "Concepts, tutorials, illustrative scenarios, and learning roadmaps on quality engineering, AI and LLM testing, agentic AI, data quality, and BFSI technology.",
  alternates: { canonical: "/resources" },
};

export default function ResourcesPage() {
  const articles = getAllArticles();
  const summaries = articles.map(toSummary);
  const titleOf = (slug: string) => articles.find((a) => a.slug === slug)?.title;

  return (
    <>
      <PageHero index="05" label="Resources" title="The Engineering Knowledge Hub">
        <p>Understand the technologies, concepts, and engineering practices shaping the future. Complex topics, explained through practical examples and structured learning.</p>
      </PageHero>
      <section className="shell py-16 md:py-20">
        <Suspense fallback={<p className="text-slate-500">Loading topics…</p>}>
          <ResourceExplorer articles={summaries} categories={resourceCategories} />
        </Suspense>
      </section>
      <section className="light py-20 md:py-24">
        <div className="shell">
          <p className="label mb-4">Structured learning paths</p>
          <h2 className="display text-4xl">Follow a path, not a feed.</h2>
          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {paths.map((p) => (
              <div key={p.slug} className="rounded-2xl border border-slate-200 bg-white p-8">
                <h3 className="font-display text-2xl tracking-tight text-ink">{p.title}</h3>
                <p className="mt-2 text-[15px]">{p.description}</p>
                <ol className="mt-6 space-y-1">
                  {p.steps.filter(titleOf).map((s, i) => (
                    <li key={s}>
                      <Link href={`/resources/${s}`} className="focus-ring group flex items-baseline gap-4 rounded py-2 text-ink hover:text-electric">
                        <span className="font-mono text-xs text-slate-600">{String(i + 1).padStart(2, "0")}</span>
                        <span className="group-hover:underline group-hover:underline-offset-4">{titleOf(s)}</span>
                      </Link>
                    </li>
                  ))}
                </ol>
              </div>
            ))}
          </div>
          <Link href="/resources/glossary" className="focus-ring mt-10 inline-block rounded text-sm font-medium text-ink hover:text-electric">Browse testing terminology →</Link>
        </div>
      </section>
    </>
  );
}

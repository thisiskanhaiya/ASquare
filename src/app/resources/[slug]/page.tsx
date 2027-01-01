import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getAdjacent, getAllArticles, getArticle, getRelated, TYPE_LABEL } from "@/lib/content";
import { resourceCategories } from "@/lib/data";
import { SITE } from "@/lib/site";
import { ShareLink } from "@/components/resources/ShareLink";

export function generateStaticParams() {
  return getAllArticles().map((a) => ({ slug: a.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const a = getArticle(params.slug);
  if (!a) return {};
  return {
    title: { absolute: a.seo.title },
    description: a.seo.description,
    alternates: { canonical: `/resources/${a.slug}` },
    openGraph: { type: "article", title: a.seo.title, description: a.seo.description, publishedTime: a.publishedAt, tags: a.tags },
  };
}

export default function ArticlePage({ params }: { params: { slug: string } }) {
  const a = getArticle(params.slug);
  if (!a) notFound();
  const related = getRelated(a);
  const { prev, next } = getAdjacent(a.slug);
  const category = resourceCategories.find((c) => c.slug === a.category);
  const isScenario = a.type === "illustrative";

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "TechArticle",
    headline: a.title,
    description: a.seo.description,
    datePublished: a.publishedAt,
    author: { "@type": "Organization", name: a.author.name },
    publisher: { "@type": "Organization", name: SITE.name },
    keywords: a.tags.join(", "),
    proficiencyLevel: a.difficulty,
  };

  return (
    <article>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <header className="border-b border-line">
        <div className="shell py-16 md:py-24">
          <nav aria-label="Breadcrumb" className="font-mono text-xs text-slate-500">
            <Link href="/resources" className="focus-ring rounded hover:text-ink">Knowledge Hub</Link>
            <span className="mx-2">/</span>
            <Link href={`/resources?category=${a.category}`} className="focus-ring rounded hover:text-ink">{category?.title}</Link>
          </nav>
          <p className={`mt-8 inline-flex rounded-full border px-3 py-1 font-mono text-[11px] uppercase tracking-[0.14em] ${isScenario ? "border-violet/40 text-violet" : "border-teal/40 text-teal"}`}>
            {TYPE_LABEL[a.type]}
          </p>
          <h1 className="display mt-6 max-w-4xl text-balance text-4xl leading-[1.05] md:text-6xl">{a.title}</h1>
          <p className="mt-6 max-w-2xl text-lg text-slate-600">{a.excerpt}</p>
          <dl className="mt-10 flex flex-wrap gap-x-10 gap-y-4 text-sm">
            {[
              ["Level", a.difficulty],
              ["Reading time", `${a.readingTime} min`],
              ["Published", new Date(a.publishedAt).toLocaleDateString("en-IN", { year: "numeric", month: "long", day: "numeric" })],
              ["Author", `${a.author.name} · ${a.author.role}`],
            ].map(([k, v]) => (
              <div key={k}>
                <dt className="label">{k}</dt>
                <dd className="mt-1 text-slate-800">{v}</dd>
              </div>
            ))}
          </dl>
          {isScenario && (
            <p className="mt-8 max-w-2xl rounded-lg border border-violet/30 bg-violet/[0.06] px-4 py-3 text-sm text-slate-700">
              This is an illustrative scenario created for learning. It does not describe a specific client engagement or claim measured results.
            </p>
          )}
        </div>
      </header>

      <div className="shell grid gap-14 py-16 lg:grid-cols-[1fr_220px]">
        <div className="max-w-[720px] space-y-14">
          {a.sections.map((s, i) => (
            <section key={s.id} id={s.id} aria-labelledby={`h-${s.id}`}>
              <h2 id={`h-${s.id}`} className="flex items-baseline gap-4 font-display text-2xl tracking-tight text-ink md:text-3xl">
                <span className="font-mono text-xs text-slate-400">{String(i + 1).padStart(2, "0")}</span>
                {s.title}
              </h2>
              <div className="mt-5 space-y-4 text-[17px] leading-[1.75] text-slate-700">
                {s.body?.map((p) => <p key={p}>{p}</p>)}
                {s.list && (
                  <ul className="space-y-2">
                    {s.list.map((li) => (
                      <li key={li} className="flex gap-3"><span className="mt-[11px] h-1 w-1 shrink-0 rounded-full bg-teal" aria-hidden />{li}</li>
                    ))}
                  </ul>
                )}
                {s.code && (
                  <figure className="overflow-hidden rounded-xl border border-line bg-white">
                    <figcaption className="border-b border-line px-4 py-2 font-mono text-[11px] uppercase tracking-[0.14em] text-slate-500">{s.code.lang}</figcaption>
                    <pre className="overflow-x-auto p-5 font-mono text-[13px] leading-relaxed text-slate-800"><code>{s.code.content}</code></pre>
                  </figure>
                )}
              </div>
            </section>
          ))}

          <section aria-labelledby="related-concepts">
            <h2 id="related-concepts" className="label mb-4">Related concepts</h2>
            <div className="flex flex-wrap gap-2">
              {a.tags.map((t) => <span key={t} className="chip">#{t}</span>)}
            </div>
          </section>

          <nav aria-label="Previous and next articles" className="grid gap-4 border-t border-line pt-8 sm:grid-cols-2">
            {prev ? (
              <Link href={`/resources/${prev.slug}`} className="focus-ring group rounded-xl border border-line p-5 hover:border-slate-300">
                <span className="label">← Previous</span>
                <span className="mt-2 block font-display text-ink group-hover:text-teal">{prev.title}</span>
              </Link>
            ) : <span />}
            {next && (
              <Link href={`/resources/${next.slug}`} className="focus-ring group rounded-xl border border-line p-5 text-right hover:border-slate-300">
                <span className="label">Next →</span>
                <span className="mt-2 block font-display text-ink group-hover:text-teal">{next.title}</span>
              </Link>
            )}
          </nav>
        </div>

        <aside className="space-y-10 lg:sticky lg:top-24 lg:self-start">
          <nav aria-label="On this page">
            <p className="label mb-4">On this page</p>
            <ol className="space-y-2 border-l border-line text-sm">
              {a.sections.map((s) => (
                <li key={s.id}><a href={`#${s.id}`} className="focus-ring -ml-px block border-l border-transparent pl-4 text-slate-600 hover:border-teal hover:text-ink">{s.title}</a></li>
              ))}
            </ol>
          </nav>
          <ShareLink path={`/resources/${a.slug}`} title={a.title} />
          {related.length > 0 && (
            <div>
              <p className="label mb-4">Related articles</p>
              <ul className="space-y-4">
                {related.map((r) => (
                  <li key={r.slug}>
                    <Link href={`/resources/${r.slug}`} className="focus-ring block rounded text-sm text-slate-700 hover:text-teal">
                      {r.title}
                      <span className="mt-1 block font-mono text-[10px] uppercase tracking-[0.12em] text-slate-400">{TYPE_LABEL[r.type]} · {r.readingTime} min</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}
          <div className="rounded-xl border border-line p-5">
            <p className="text-sm text-slate-700">Want your team to go deeper on this topic?</p>
            <Link href="/training" className="focus-ring mt-3 inline-block rounded text-sm text-teal hover:text-ink">See training programs →</Link>
          </div>
        </aside>
      </div>
    </article>
  );
}

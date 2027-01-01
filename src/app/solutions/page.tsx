import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/ui/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { solutions } from "@/lib/data";

export const metadata: Metadata = {
  title: "Solutions",
  description: "Quality engineering solutions across UI, APIs, data pipelines, AI and LLM systems, agentic AI, and BFSI workflows.",
  alternates: { canonical: "/solutions" },
};

export default function SolutionsPage() {
  return (
    <>
      <PageHero index="02" label="Solutions" title="Engineering Solutions for Complex Technology Challenges">
        <p>Modern applications are interconnected. Quality engineering must extend beyond isolated UI testing to APIs, distributed services, data pipelines, AI models, and business workflows.</p>
      </PageHero>
      {solutions.map((s) => (
        <section key={s.slug} id={s.slug} aria-labelledby={`${s.slug}-title`} className="border-b border-line py-20 md:py-28">
          <div className="shell grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <div className="lg:sticky lg:top-24">
                <p className="font-mono text-6xl font-light text-slate-200 md:text-8xl">{s.index}</p>
                <p className="label mt-4">{s.layer}</p>
              </div>
            </div>
            <Reveal className="space-y-10 lg:col-span-8">
              <div>
                <h2 id={`${s.slug}-title`} className="display text-4xl md:text-5xl">{s.title}</h2>
                <p className="mt-6 text-xl leading-relaxed text-slate-800">{s.summary}</p>
                <p className="mt-4 text-[17px] leading-relaxed text-slate-600">{s.business}</p>
              </div>
              <div className="grid gap-10 md:grid-cols-2">
                <div>
                  <p className="label mb-4">{s.slug === "bfsi" ? "Focus areas" : "Capabilities"}</p>
                  <ul className="divide-y divide-slate-200 border-y border-line">
                    {s.capabilities.map((c) => (
                      <li key={c} className="py-2.5 text-slate-800">{c}</li>
                    ))}
                  </ul>
                </div>
                <div className="space-y-8">
                  <div>
                    <p className="label mb-4">Technologies &amp; methods</p>
                    <div className="flex flex-wrap gap-2">{s.technologies.map((t) => <span key={t} className="chip">{t}</span>)}</div>
                  </div>
                  <figure className="rounded-xl border border-line bg-slate-50 p-6">
                    <figcaption className="label mb-3 text-electric">Illustrative example</figcaption>
                    <p className="text-[15px] leading-relaxed text-slate-700">{s.example}</p>
                  </figure>
                </div>
              </div>
              <div className="flex flex-wrap gap-6 text-sm">
                <Link href="/services" className="focus-ring rounded text-ink hover:text-teal">Related engineering services →</Link>
                <Link href={`/contact?inquiry=${encodeURIComponent("Quality Engineering Solutions")}`} className="focus-ring rounded text-slate-600 hover:text-ink">Discuss this solution →</Link>
              </div>
            </Reveal>
          </div>
        </section>
      ))}
    </>
  );
}

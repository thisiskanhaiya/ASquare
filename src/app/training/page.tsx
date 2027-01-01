import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/ui/PageHero";
import { ProgramRoadmap } from "@/components/sections/ProgramRoadmap";
import { Reveal } from "@/components/ui/Reveal";
import { training } from "@/lib/data";

export const metadata: Metadata = {
  title: "Training & Enablement",
  description: "Corporate technology training, customized team upskilling, next-generation engineering programs, and BFSI-focused engineering training.",
  alternates: { canonical: "/training" },
};

export default function TrainingPage() {
  const [corporate, upskilling, nextGen, bfsi] = training.categories;
  return (
    <>
      <PageHero index="04" label="Training & Enablement" title="Building the Engineers of Tomorrow.">
        <p className="text-slate-800">Technology evolves quickly. Engineering capabilities should evolve with it.</p>
        <p>A Square Quality Labs helps organizations upskill their existing workforce and prepare engineers for emerging technology ecosystems.</p>
        <div className="flex flex-wrap gap-4 pt-4">
          <Link href="/contact?inquiry=Corporate%20Training" className="btn-primary">Train Your Engineering Team <span aria-hidden>→</span></Link>
          <a href="#corporate" className="btn-secondary">Explore Training Programs</a>
        </div>
      </PageHero>

      <section id="corporate" className="py-20 md:py-28">
        <div className="shell">
          <Reveal className="mb-12 grid gap-6 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="label mb-4"><span className="text-teal">{corporate.index} / </span>Category</p>
              <h2 className="display text-4xl md:text-5xl">{corporate.title}</h2>
            </div>
            <p className="text-lg text-slate-600 lg:col-span-5 lg:pt-10">{corporate.audience} Each program follows a structured learning roadmap from objectives to project work.</p>
          </Reveal>
          <ProgramRoadmap programs={corporate.programs} />
          <p className="mt-6 font-mono text-xs text-slate-500">{training.note}</p>
        </div>
      </section>

      <section id="upskilling" className="light py-20 md:py-28">
        <div className="shell grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="label mb-4"><span className="text-electric">{upskilling.index} / </span>Category</p>
            <h2 className="display text-4xl md:text-5xl">{upskilling.title}</h2>
            <p className="mt-6 text-lg">{upskilling.audience}</p>
          </div>
          <ol className="lg:col-span-7">
            {upskilling.alignment?.map((a, i) => (
              <li key={a} className="flex items-baseline gap-6 border-b border-slate-200 py-5">
                <span className="font-mono text-xs text-slate-600">{String(i + 1).padStart(2, "0")}</span>
                <span className="font-display text-2xl tracking-tight text-ink">Aligned with {a.toLowerCase()}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {[nextGen, bfsi].map((c) => (
        <section key={c.slug} id={c.slug} className="border-b border-line py-20 md:py-28">
          <div className="shell grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="label mb-4"><span className="text-teal">{c.index} / </span>Category</p>
              <h2 className="display text-4xl md:text-5xl">{c.title}</h2>
              <p className="mt-6 text-lg text-slate-600">{c.audience}</p>
            </div>
            <div className="lg:col-span-7">
              <p className="label mb-4">Topic areas</p>
              <ul className="grid gap-3 sm:grid-cols-2">
                {c.topics?.map((t) => (
                  <li key={t} className="rounded-xl border border-line bg-slate-50 p-5 text-slate-800">{t}</li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      ))}

      <section id="custom-programs" className="py-24 md:py-32">
        <div className="shell grid gap-12 lg:grid-cols-2">
          <div>
            <p className="label mb-4">Customized Learning Programs</p>
            <h2 className="display text-4xl md:text-5xl">Designed around your team, not a catalogue.</h2>
          </div>
          <div className="space-y-6 text-lg text-slate-600">
            <p>We start from a skills conversation with your engineering leads, map the gap between current and target capability, then assemble modules, exercises, and a project using your stack and domain.</p>
            <ol className="space-y-3 text-base text-slate-700">
              {["Skills assessment", "Program design", "Hands-on delivery", "Project-based consolidation", "Follow-through with leads"].map((s, i) => (
                <li key={s} className="flex gap-4"><span className="font-mono text-xs text-teal">{String(i + 1).padStart(2, "0")}</span>{s}</li>
              ))}
            </ol>
            <Link href="/contact?inquiry=Corporate%20Training" className="btn-primary">Train Your Engineering Team <span aria-hidden>→</span></Link>
          </div>
        </div>
      </section>
    </>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/ui/PageHero";
import { Principles } from "@/components/sections/Principles";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "About",
  description: "A Square Quality Labs is the technology division of A Square Enterprise, focused on quality engineering, engineering services, and technology education.",
  alternates: { canonical: "/about" },
};

const PILLARS = [
  { label: "Engineer", body: "Quality engineering and automation across software, APIs, data, and AI systems." },
  { label: "Enable", body: "Specialist engineers and embedded teams that strengthen client delivery." },
  { label: "Educate", body: "Corporate training and open knowledge that raise engineering capability." },
];

export default function AboutPage() {
  return (
    <>
      <PageHero index="06" label="About" title="A technology division built around engineering confidence.">
        <p>{SITE.name} is a technology division of {SITE.parent}, based in {SITE.location} and {SITE.reach.toLowerCase()}.</p>
        <p>We help organizations design, modernize, validate, and scale their technology ecosystems, and we invest in the people who build them.</p>
      </PageHero>
      <section className="shell py-20 md:py-28">
        <div className="grid gap-px overflow-hidden rounded-2xl border border-line bg-line md:grid-cols-3">
          {PILLARS.map((p, i) => (
            <div key={p.label} className="bg-white p-8 md:p-10">
              <p className="font-mono text-xs text-teal">{String(i + 1).padStart(2, "0")}</p>
              <h2 className="display mt-6 text-4xl">{p.label}</h2>
              <p className="mt-4 leading-relaxed text-slate-600">{p.body}</p>
            </div>
          ))}
        </div>
      </section>
      <section className="border-t border-line py-20 md:py-28">
        <div className="shell space-y-14">
          <div>
            <p className="label mb-6">How we work</p>
            <h2 className="display max-w-4xl text-4xl md:text-6xl">Quality Engineering Beyond Conventional Testing</h2>
          </div>
          <Principles />
        </div>
      </section>
      <section className="light py-20 md:py-24">
        <div className="shell flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="label mb-4">Next step</p>
            <h2 className="display max-w-2xl text-4xl">Tell us what you&apos;re building, modernizing, or learning.</h2>
          </div>
          <Link href="/contact" className="btn-primary">Start a Conversation <span aria-hidden>→</span></Link>
        </div>
      </section>
    </>
  );
}

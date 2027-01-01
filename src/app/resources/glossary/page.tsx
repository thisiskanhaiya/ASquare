import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";
import { glossary } from "@/lib/data";

export const metadata: Metadata = {
  title: "Testing Terminology",
  description: "Plain-language definitions of quality engineering, data, AI, agentic, and BFSI testing terms.",
  alternates: { canonical: "/resources/glossary" },
};

export default function GlossaryPage() {
  const letters = Array.from(new Set(glossary.map((g) => g.term[0].toUpperCase())));
  return (
    <>
      <PageHero index="05" label="Testing Terminology" title="A working vocabulary for modern quality engineering.">
        <p>Short, plain-language definitions. Each term links conceptually to deeper articles in the Knowledge Hub.</p>
      </PageHero>
      <div className="shell py-16">
        <nav aria-label="Jump to letter" className="mb-10 flex flex-wrap gap-2">
          {letters.map((l) => <a key={l} href={`#letter-${l}`} className="focus-ring chip hover:text-ink">{l}</a>)}
        </nav>
        {letters.map((l) => (
          <section key={l} id={`letter-${l}`} className="grid gap-6 border-t border-line py-10 md:grid-cols-[120px_1fr]">
            <h2 className="font-display text-4xl text-slate-300">{l}</h2>
            <dl className="space-y-8">
              {glossary.filter((g) => g.term[0].toUpperCase() === l).map((g) => (
                <div key={g.term}>
                  <dt className="font-display text-xl text-ink">{g.term}</dt>
                  <dd className="mt-2 max-w-2xl leading-relaxed text-slate-600">{g.definition}</dd>
                </div>
              ))}
            </dl>
          </section>
        ))}
      </div>
    </>
  );
}

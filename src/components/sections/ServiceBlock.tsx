import Link from "next/link";
import type { Service } from "@/lib/types";
import { Reveal } from "@/components/ui/Reveal";

export function ServiceBlock({ service: s }: { service: Service }) {
  return (
    <section id={s.slug} aria-labelledby={`${s.slug}-title`} className="border-b border-line py-20 md:py-24">
      <div className="shell">
        <Reveal>
          <div className="flex flex-wrap items-baseline gap-x-6 gap-y-2">
            <span className="font-mono text-sm text-teal">{s.index}</span>
            <h2 id={`${s.slug}-title`} className="display text-4xl md:text-5xl">{s.title}</h2>
          </div>
          <p className="mt-5 max-w-3xl text-lg text-slate-700">{s.lede}</p>
        </Reveal>
        <div className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-line bg-line md:grid-cols-2 xl:grid-cols-4">
          <div className="bg-white p-7">
            <p className="label mb-4">Business challenge</p>
            <p className="leading-relaxed text-slate-700">{s.challenge}</p>
          </div>
          <div className="bg-white p-7">
            <p className="label mb-4">Proposed approach</p>
            <ol className="space-y-3">
              {s.approach.map((a, i) => (
                <li key={a} className="flex gap-3 text-[15px] text-slate-700">
                  <span className="font-mono text-xs text-slate-500">{i + 1}.</span>{a}
                </li>
              ))}
            </ol>
          </div>
          <div className="bg-white p-7">
            <p className="label mb-4">Expected business value</p>
            <p className="leading-relaxed text-slate-700">{s.value}</p>
            {s.roles && (
              <>
                <p className="label mb-3 mt-6">Resource areas</p>
                <div className="flex flex-wrap gap-2">{s.roles.map((r) => <span key={r} className="chip">{r}</span>)}</div>
              </>
            )}
          </div>
          <div className="flex flex-col justify-between bg-white p-7">
            <div>
              <p className="label mb-4">Suitable engagement</p>
              <p className="font-display text-xl text-ink">{s.engagement}</p>
            </div>
            <Link href={`/contact?inquiry=${encodeURIComponent(s.slug === "dedicated-engineering" ? "Dedicated Engineering Resources" : s.slug === "consulting" ? "Technology Consulting" : "Automation Framework Development")}`} className="focus-ring mt-8 rounded text-sm text-teal hover:text-ink">
              Discuss this service →
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

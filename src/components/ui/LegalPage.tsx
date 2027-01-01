import type { Metadata } from "next";
import { SITE } from "@/lib/site";

export function legalMetadata(title: string, path: string): Metadata {
  return { title, alternates: { canonical: path }, robots: { index: true, follow: true } };
}

export function LegalPage({ title, sections }: { title: string; sections: { heading: string; body: string }[] }) {
  return (
    <div className="shell max-w-3xl py-20 md:py-28">
      <p className="label mb-6">Company</p>
      <h1 className="display text-5xl">{title}</h1>
      <p className="mt-6 rounded-lg border border-line bg-slate-50 px-4 py-3 text-sm text-slate-600">
        This is a placeholder pending legal review. It will be replaced with the final text approved by {SITE.parent}.
      </p>
      <div className="mt-12 space-y-10">
        {sections.map((s) => (
          <section key={s.heading}>
            <h2 className="font-display text-2xl text-ink">{s.heading}</h2>
            <p className="mt-3 leading-relaxed text-slate-600">{s.body}</p>
          </section>
        ))}
      </div>
      <p className="mt-12 text-sm text-slate-500">Questions: <a href={`mailto:${SITE.email}`} className="underline">{SITE.email}</a></p>
    </div>
  );
}

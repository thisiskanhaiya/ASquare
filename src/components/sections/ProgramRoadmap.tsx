"use client";

import Link from "next/link";
import { useState } from "react";
import type { Program } from "@/lib/types";

const STAGES: { key: keyof Program; label: string }[] = [
  { key: "objectives", label: "Learning objectives" },
  { key: "prerequisites", label: "Prerequisites" },
  { key: "modules", label: "Skill modules" },
  { key: "exercises", label: "Practical exercises" },
  { key: "project", label: "Project-based learning" },
  { key: "outcomes", label: "Intended outcomes" },
];

export function ProgramRoadmap({ programs }: { programs: Program[] }) {
  const [active, setActive] = useState(programs[0]?.slug);
  const p = programs.find((x) => x.slug === active) ?? programs[0];

  return (
    <div className="grid gap-8 lg:grid-cols-[320px_1fr]">
      <div role="tablist" aria-label="Training programs" className="flex gap-2 overflow-x-auto pb-2 lg:flex-col lg:overflow-visible">
        {programs.map((prog) => {
          const selected = prog.slug === p.slug;
          return (
            <button
              key={prog.slug}
              role="tab"
              aria-selected={selected}
              aria-controls="program-panel"
              onClick={() => setActive(prog.slug)}
              className={`focus-ring shrink-0 rounded-lg border px-4 py-3 text-left transition-colors ${
                selected ? "border-teal/50 bg-teal/[0.06] text-ink" : "border-line text-slate-600 hover:border-slate-300 hover:text-slate-800"
              }`}
            >
              <span className="block font-display tracking-tight">{prog.title}</span>
              <span className="mt-1 block font-mono text-[10px] uppercase tracking-[0.14em] text-slate-500">{prog.level}</span>
            </button>
          );
        })}
      </div>
      <div id="program-panel" role="tabpanel" className="rounded-2xl border border-line bg-slate-50 p-7 md:p-10">
        <h3 className="display text-3xl">{p.title}</h3>
        <ol className="relative mt-10 space-y-8 border-l border-line pl-8">
          {STAGES.map((stage, i) => {
            const value = p[stage.key];
            const items = Array.isArray(value) ? value : [String(value)];
            return (
              <li key={stage.key} className="relative">
                <span className="absolute -left-[41px] grid h-5 w-5 place-items-center rounded-full border border-slate-300 bg-white font-mono text-[9px] text-slate-600">{i + 1}</span>
                <p className="label mb-3">{stage.label}</p>
                {stage.key === "modules" ? (
                  <div className="flex flex-wrap gap-2">{items.map((m) => <span key={m} className="chip text-slate-700">{m}</span>)}</div>
                ) : (
                  <ul className="space-y-1.5 text-slate-700">{items.map((m) => <li key={m}>{m}</li>)}</ul>
                )}
              </li>
            );
          })}
        </ol>
        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-6">
          <p className="font-mono text-xs text-slate-500">Duration &amp; format: configured per engagement</p>
          <Link href={`/contact?inquiry=Corporate%20Training&program=${encodeURIComponent(p.title)}`} className="btn-primary">Corporate inquiry <span aria-hidden>→</span></Link>
        </div>
      </div>
    </div>
  );
}

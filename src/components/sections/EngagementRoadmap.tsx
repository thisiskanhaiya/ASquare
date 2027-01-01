"use client";

import { useState } from "react";
import type { EngagementModel } from "@/lib/types";

export function EngagementRoadmap({ models }: { models: EngagementModel[] }) {
  const [active, setActive] = useState(0);
  const m = models[active];

  return (
    <div>
      <div className="relative">
        <div className="absolute left-0 right-0 top-[15px] hidden h-px bg-line md:block" aria-hidden />
        <div
          className="absolute left-0 top-[15px] hidden h-px bg-gradient-to-r from-electric to-teal transition-all duration-500 md:block"
          style={{ width: `${(active / (models.length - 1)) * 100}%` }}
          aria-hidden
        />
        <ol className="relative grid gap-3 md:grid-cols-5 md:gap-4">
          {models.map((model, i) => {
            const selected = i === active;
            return (
              <li key={model.index}>
                <button
                  type="button"
                  aria-pressed={selected}
                  onClick={() => setActive(i)}
                  onMouseEnter={() => setActive(i)}
                  className="focus-ring group flex w-full items-start gap-4 rounded-lg text-left md:flex-col md:gap-5"
                >
                  <span
                    className={`grid h-[31px] w-[31px] shrink-0 place-items-center rounded-full border font-mono text-[11px] transition-colors ${
                      selected ? "border-teal bg-teal/10 text-teal" : i < active ? "border-electric/60 bg-white text-slate-700" : "border-slate-300 bg-white text-slate-500"
                    }`}
                  >
                    {model.index}
                  </span>
                  <span className={`font-display text-lg leading-tight tracking-tight transition-colors ${selected ? "text-ink" : "text-slate-600 group-hover:text-slate-800"}`}>
                    {model.title}
                  </span>
                </button>
              </li>
            );
          })}
        </ol>
      </div>
      <div aria-live="polite" className="mt-12 grid gap-10 rounded-2xl border border-line bg-slate-50 p-8 md:grid-cols-[1.1fr_1fr] md:p-10">
        <div>
          <p className="label mb-3">Model {m.index}</p>
          <h3 className="display text-3xl">{m.title}</h3>
          <p className="mt-4 text-lg leading-relaxed text-slate-700">{m.summary}</p>
          <p className="mt-6 text-sm"><span className="label mr-2">Best for</span>{m.bestFor}</p>
        </div>
        <div>
          <p className="label mb-4">Typical flow</p>
          <ol className="space-y-3">
            {m.flow.map((step, i) => (
              <li key={step} className="flex items-center gap-4 border-b border-line pb-3 last:border-0">
                <span className="font-mono text-xs text-teal">{String(i + 1).padStart(2, "0")}</span>
                <span className="text-slate-800">{step}</span>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </div>
  );
}

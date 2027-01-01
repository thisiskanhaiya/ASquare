"use client";

import { useEffect, useState } from "react";

const TESTS = [
  { name: "login_with_otp", from: "Selenium 3 · XPath", to: "Playwright · role locators" },
  { name: "fund_transfer_neft", from: "QTP/UFT · VBScript", to: "Playwright · TypeScript" },
  { name: "policy_renewal_flow", from: "Selenium 3 · XPath", to: "Playwright · TypeScript", heal: true },
  { name: "claims_status_api", from: "Manual checklist", to: "REST Assured · CI" },
  { name: "statement_download", from: "Selenium 3 · Thread.sleep", to: "Playwright · auto-wait" },
];

const LOG = [
  "Assessing legacy suite and mapping business-critical journeys…",
  "Migrating login_with_otp → resilient role-based locators",
  "Converting VBScript flow to typed, reusable page objects",
  "UI changed: #btn-renew not found. Healing via role=button[name=\"Renew policy\"]",
  "Replacing manual checks with API assertions in the pipeline",
  "Removing fixed waits. Suite now runs in parallel on every merge",
  "Migration wave complete. Continuous monitoring active.",
];

export function MigrationDemo() {
  const [step, setStep] = useState(TESTS.length + 1);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    setStep(0);
    const id = window.setInterval(() => setStep((s) => (s >= TESTS.length + 2 ? 0 : s + 1)), 1700);
    return () => window.clearInterval(id);
  }, []);

  const done = Math.min(step, TESTS.length);

  return (
    <div className="card overflow-hidden" role="img" aria-label="Illustration: legacy tests being migrated to modern automation, including one test that self-heals after a UI change">
      <div className="flex items-center justify-between border-b border-slate-100 px-5 py-3">
        <div className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-slate-200" />
          <span className="h-2.5 w-2.5 rounded-full bg-slate-200" />
          <span className="h-2.5 w-2.5 rounded-full bg-slate-200" />
          <span className="ml-3 font-mono text-[11px] text-slate-500">migration · regression-suite</span>
        </div>
        <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-slate-400">Illustrative</span>
      </div>

      <div className="px-5 pt-4">
        <div className="flex items-center justify-between font-mono text-[11px] text-slate-500">
          <span>Progress</span>
          <span>{done}/{TESTS.length} migrated</span>
        </div>
        <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-slate-100">
          <div className="h-full rounded-full bg-gradient-to-r from-electric to-teal transition-all duration-700" style={{ width: `${(done / TESTS.length) * 100}%` }} />
        </div>
      </div>

      <ul className="px-3 py-3">
        {TESTS.map((t, i) => {
          const state = i < step ? "done" : i === step ? "active" : "queued";
          return (
            <li key={t.name} className={`grid grid-cols-[1fr_auto] items-center gap-3 rounded-xl px-3 py-2.5 transition-colors duration-300 sm:grid-cols-[1.1fr_1fr_auto] ${state === "active" ? "bg-blue-50" : ""}`}>
              <div className="min-w-0">
                <p className="truncate font-mono text-[12.5px] text-ink">{t.name}</p>
                <p className={`truncate text-[11.5px] transition-colors ${state === "done" ? "text-slate-400 line-through" : "text-slate-500"}`}>{t.from}</p>
              </div>
              <p className={`hidden truncate text-[12px] transition-opacity duration-300 sm:block ${state === "done" ? "text-slate-700 opacity-100" : "opacity-0"}`}>→ {t.to}</p>
              <span
                className={`rounded-full px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider ${
                  state === "done"
                    ? t.heal
                      ? "bg-violet-50 text-violet-700"
                      : "bg-emerald-50 text-emerald-700"
                    : state === "active"
                      ? "bg-blue-100 text-electric"
                      : "bg-slate-100 text-slate-400"
                }`}
              >
                {state === "done" ? (t.heal ? "self-healed" : "passing") : state === "active" ? "migrating" : "queued"}
              </span>
            </li>
          );
        })}
      </ul>

      <div className="flex items-start gap-3 border-t border-slate-100 bg-slate-50 px-5 py-3.5">
        <span className="pulse-dot mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-teal" aria-hidden />
        <p className="font-mono text-[11.5px] leading-relaxed text-slate-600">{LOG[Math.min(step, LOG.length - 1)]}</p>
      </div>
    </div>
  );
}

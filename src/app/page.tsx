import Link from "next/link";
import { MigrationDemo } from "@/components/sections/MigrationDemo";
import { Reveal } from "@/components/ui/Reveal";

const CORE = [
  {
    id: "migration",
    tag: "Core service",
    title: "Legacy automation migration",
    body: "Move ageing Selenium 3, QTP/UFT, or home-grown frameworks (and manual regression) to modern, maintainable automation. We migrate in waves, so releases never freeze.",
    points: ["Assessment of what to keep, rewrite, or retire", "Playwright, Selenium 4, API-first test design", "Old and new suites run side by side until trusted"],
    href: "/services#framework-modernization",
  },
  {
    id: "self-healing",
    tag: "Lower maintenance",
    title: "Self-healing test suites",
    body: "UI changes should not break your regression every sprint. We build suites that recover from locator changes and flag real defects, not noise.",
    points: ["Resilient locators and healing strategies", "Flaky test detection and quarantine", "Clear reports on what healed and why"],
    href: "/services#self-healing",
  },
  {
    id: "scale",
    tag: "Bulk delivery",
    title: "Automation delivered at scale",
    body: "Need hundreds of business flows automated, not a handful? A structured delivery team converts large regression packs into automation with consistent standards.",
    points: ["Prioritised by business risk", "Reusable components, shared conventions", "Wired into your CI/CD pipeline"],
    href: "/services#automation-at-scale",
  },
  {
    id: "continuous",
    tag: "Ongoing",
    title: "Continuous support alongside development",
    body: "We stay with your delivery teams sprint after sprint: automating new features as they are built and catching defects before they reach UAT or production.",
    points: ["Test design starts with the user story", "Early defect detection every sprint", "Suites kept current as the product evolves"],
    href: "/services#continuous-quality",
  },
];

const STEPS = [
  { n: "01", title: "Assess", body: "Review the legacy suite, tools, and coverage. Map business-critical journeys." },
  { n: "02", title: "Pilot", body: "Migrate one high-value flow end to end to prove the approach." },
  { n: "03", title: "Migrate in waves", body: "Move suites in priority order while the old suite keeps running." },
  { n: "04", title: "Stabilise & self-heal", body: "Add healing, remove flakiness, run in parallel in CI." },
  { n: "05", title: "Support continuously", body: "Automate new features and find defects early, every sprint." },
];

const TECH = ["Playwright", "Selenium 4", "TypeScript", "Java", "Python", "REST Assured", "Postman", "Cucumber / BDD", "Jenkins", "GitHub Actions", "Azure DevOps", "SQL"];

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="grid-bg pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_at_top,black,transparent_70%)]" aria-hidden />
        <div className="shell relative grid items-center gap-14 pb-20 pt-16 md:pt-24 lg:grid-cols-[1.05fr_1fr] lg:pb-28">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-3 py-1.5 text-xs text-slate-600">
              <span className="h-1.5 w-1.5 rounded-full bg-teal" aria-hidden />
              Test automation engineering · Pune, India
            </p>
            <h1 className="display mt-7 text-balance text-[2.6rem] leading-[1.04] sm:text-6xl xl:text-[4.1rem]">
              Move legacy test suites to <span className="text-electric">modern, self-healing</span> automation.
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-slate-600">
              We migrate legacy projects, deliver automation at scale, and stay with your team to catch defects early. A domain-aware
              engineering team that thinks ahead, so business risk goes down with every release.
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-3">
              <Link href="/contact?inquiry=Automation%20Framework%20Development" className="btn-primary">
                Plan your migration <span aria-hidden>→</span>
              </Link>
              <a href="#how" className="btn-secondary">See how it works</a>
            </div>
          </div>
          <Reveal>
            <MigrationDemo />
          </Reveal>
        </div>
      </section>

      {/* Problem strip */}
      <section className="border-y border-slate-200 bg-[#f6f7f9]">
        <div className="shell grid gap-8 py-12 md:grid-cols-3">
          {[
            ["Legacy suites slow you down", "Old frameworks break on every UI change and take hours to run."],
            ["Maintenance eats the budget", "Teams spend more time fixing tests than adding coverage."],
            ["Defects are found too late", "Bugs surface in UAT or production, where they cost the most."],
          ].map(([t, b]) => (
            <div key={t} className="flex gap-4">
              <span className="mt-1 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-rose-50 text-xs text-rose-600" aria-hidden>!</span>
              <div>
                <p className="font-semibold text-ink">{t}</p>
                <p className="mt-1 text-[15px] text-slate-600">{b}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Core services */}
      <section className="py-24 md:py-32">
        <div className="shell">
          <Reveal className="max-w-3xl">
            <p className="label">What we do</p>
            <h2 className="display mt-4 text-4xl leading-[1.1] md:text-5xl">Four services. One goal: automation your business can rely on.</h2>
          </Reveal>
          <div className="mt-16 grid gap-6 md:grid-cols-3">
            {CORE.map((c, i) => (
              <Reveal key={c.id} delay={i * 0.06} className={i === 0 ? "md:col-span-3" : ""}>
                <Link
                  href={c.href}
                  className={`focus-ring group card flex h-full flex-col p-8 transition-all duration-300 hover:-translate-y-1 hover:border-slate-300 md:p-10 ${i === 0 ? "md:grid md:grid-cols-[1.2fr_1fr] md:gap-12" : ""}`}
                >
                  <div>
                    <div className="flex items-center gap-3">
                      <span className="font-mono text-xs text-slate-400">0{i + 1}</span>
                      <span className={`rounded-full px-2.5 py-1 text-[11px] font-medium ${i === 0 ? "bg-electric text-white" : "bg-slate-100 text-slate-600"}`}>{c.tag}</span>
                    </div>
                    <h3 className={`display mt-6 ${i === 0 ? "text-3xl md:text-4xl" : "text-2xl"}`}>{c.title}</h3>
                    <p className="mt-4 leading-relaxed text-slate-600">{c.body}</p>
                  </div>
                  <div className="mt-8 flex flex-1 flex-col justify-between md:mt-0">
                    <ul className={`space-y-3 ${i === 0 ? "md:mt-10" : "mt-6"}`}>
                      {c.points.map((p) => (
                        <li key={p} className="flex gap-3 text-[15px] text-slate-700">
                          <svg width="18" height="18" viewBox="0 0 18 18" className="mt-0.5 shrink-0 text-teal" aria-hidden>
                            <path d="M4 9.5 7.5 13 14 5.5" stroke="currentColor" strokeWidth="1.8" fill="none" strokeLinecap="round" strokeLinejoin="round" />
                          </svg>
                          {p}
                        </li>
                      ))}
                    </ul>
                    <span className="mt-8 inline-flex items-center gap-2 text-sm font-medium text-ink">
                      Learn more <span aria-hidden className="transition-transform group-hover:translate-x-1">→</span>
                    </span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Third team */}
      <section className="bg-ink py-24 text-slate-300 md:py-32">
        <div className="shell grid gap-16 lg:grid-cols-2 lg:items-center">
          <Reveal>
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-slate-400">Why teams work with us</p>
            <h2 className="mt-4 font-display text-4xl font-semibold leading-[1.1] tracking-tightest text-white md:text-5xl">
              Your specialised third team.
            </h2>
            <p className="mt-6 max-w-lg text-lg leading-relaxed text-slate-400">
              Your developers build. Your business defines what matters. We sit between them: automation engineers with domain
              knowledge who think ahead, spot risk early, and find defects before they become business problems.
            </p>
            <ul className="mt-10 space-y-5">
              {[
                ["Domain knowledge", "Engineers who understand banking, insurance, and payment workflows, not just tools."],
                ["Think ahead", "We question requirements and edge cases before code is written."],
                ["Reduce business risk", "Testing effort is focused where failure would cost the business most."],
              ].map(([t, b]) => (
                <li key={t} className="flex gap-4">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-teal" aria-hidden />
                  <p><span className="font-medium text-white">{t}.</span> {b}</p>
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="relative mx-auto aspect-square w-full max-w-[440px]" aria-hidden>
              {[
                { label: "Your developers", sub: "Build features", pos: "left-0 top-[6%]" },
                { label: "Your business", sub: "Defines priorities", pos: "right-0 top-[6%]" },
              ].map((c) => (
                <div key={c.label} className={`absolute ${c.pos} grid h-[58%] w-[58%] place-items-center rounded-full border border-white/15`}>
                  <div className={`text-center ${c.pos.startsWith("left") ? "-translate-x-6" : "translate-x-6"} -translate-y-6`}>
                    <p className="text-sm font-medium text-white">{c.label}</p>
                    <p className="text-xs text-slate-500">{c.sub}</p>
                  </div>
                </div>
              ))}
              <div className="absolute bottom-[4%] left-1/2 grid h-[58%] w-[58%] -translate-x-1/2 place-items-center rounded-full border border-teal/60 bg-teal/10">
                <div className="translate-y-8 text-center">
                  <p className="text-sm font-semibold text-white">A Square Quality Labs</p>
                  <p className="text-xs text-teal">Validates ahead</p>
                </div>
              </div>
              <div className="absolute left-1/2 top-[46%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-white px-3 py-1 text-[11px] font-semibold text-ink">
                Early defects found
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* How it works */}
      <section id="how" className="py-24 md:py-32">
        <div className="shell">
          <Reveal className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="label">How a migration works</p>
              <h2 className="display mt-4 text-4xl leading-[1.1] md:text-5xl">From legacy to modern, without stopping delivery.</h2>
            </div>
            <Link href="/services" className="text-sm font-medium text-ink hover:text-electric">All engineering services →</Link>
          </Reveal>
          <ol className="mt-16 grid gap-4 md:grid-cols-5">
            {STEPS.map((s, i) => (
              <Reveal key={s.n} delay={i * 0.07}>
                <li className="group relative h-full rounded-2xl border border-slate-200 p-6 transition-colors hover:border-electric/50 hover:bg-blue-50/40">
                  <span className="font-mono text-xs text-electric">{s.n}</span>
                  <h3 className="mt-4 font-display text-lg font-semibold text-ink">{s.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{s.body}</p>
                  {i < STEPS.length - 1 && <span className="absolute -right-3 top-1/2 hidden h-px w-6 bg-slate-300 md:block" aria-hidden />}
                </li>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* People & tech */}
      <section className="light py-24 md:py-28">
        <div className="shell grid gap-14 lg:grid-cols-[1fr_1.1fr]">
          <Reveal>
            <p className="label">Specialist people</p>
            <h2 className="display mt-4 text-4xl leading-[1.1]">Engineers who know the tools and the domain.</h2>
            <p className="mt-5 max-w-lg text-lg leading-relaxed text-slate-600">
              Add dedicated automation professionals to your team, as a project squad or long-term extension, with the right mix of
              technical depth and business understanding.
            </p>
            <div className="mt-8 flex flex-wrap gap-2">
              {["Automation Engineers", "SDETs", "API Test Engineers", "Test Architects", "Domain QA (BFSI)", "Data Quality Engineers"].map((r) => (
                <span key={r} className="rounded-full border border-slate-200 bg-white px-4 py-2 text-sm text-slate-700">{r}</span>
              ))}
            </div>
            <Link href="/services#dedicated-engineering" className="btn-secondary mt-10">Hire a dedicated team <span aria-hidden>→</span></Link>
          </Reveal>
          <Reveal delay={0.1} className="card p-8">
            <p className="label">Technologies we work with</p>
            <ul className="mt-6 grid grid-cols-2 gap-x-6 sm:grid-cols-3">
              {TECH.map((t) => (
                <li key={t} className="border-b border-slate-100 py-3 text-[15px] text-slate-700">{t}</li>
              ))}
            </ul>
            <p className="mt-6 text-sm text-slate-500">Also: data quality, AI/LLM testing, and corporate training for your engineers.</p>
          </Reveal>
        </div>
      </section>

      {/* Beyond core */}
      <section className="py-20">
        <div className="shell grid gap-4 md:grid-cols-3">
          {[
            ["Domain solutions", "BFSI, API, data, and AI quality engineering.", "/solutions"],
            ["Training your team", "Playwright, API automation, framework design, AI testing.", "/training"],
            ["Knowledge Hub", "Practical guides on modern testing concepts.", "/resources"],
          ].map(([t, b, h]) => (
            <Link key={t} href={h} className="focus-ring group rounded-2xl border border-slate-200 p-7 transition-colors hover:border-slate-300 hover:bg-slate-50">
              <p className="font-display text-lg font-semibold text-ink">{t} <span aria-hidden className="inline-block transition-transform group-hover:translate-x-1">→</span></p>
              <p className="mt-2 text-[15px] text-slate-600">{b}</p>
            </Link>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="pb-24">
        <div className="shell">
          <div className="relative overflow-hidden rounded-3xl bg-ink px-8 py-16 md:px-16 md:py-20">
            <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-electric/30 blur-3xl" aria-hidden />
            <div className="relative grid gap-10 md:grid-cols-[1.4fr_1fr] md:items-end">
              <div>
                <h2 className="font-display text-4xl font-semibold leading-[1.1] tracking-tightest text-white md:text-5xl">Still running a legacy test suite?</h2>
                <p className="mt-5 max-w-xl text-lg text-slate-400">Tell us what you have today. We&apos;ll suggest a practical migration path, with no obligation.</p>
              </div>
              <div className="flex flex-wrap gap-3 md:justify-end">
                <Link href="/contact?inquiry=Automation%20Framework%20Development" className="btn bg-white text-ink hover:bg-slate-100">
                  Start a conversation <span aria-hidden>→</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

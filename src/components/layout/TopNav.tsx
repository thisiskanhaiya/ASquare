"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { NAV } from "@/lib/navigation";
import { SITE } from "@/lib/site";
import { BrandMark } from "@/components/ui/BrandMark";

// React 18 drops boolean `inert`; an empty string is what sets the attribute.
const inertProps = (on: boolean) => (on ? ({ inert: "" } as Record<string, string>) : {});

const GROUPS = NAV.filter((g) => g.href !== "/" && g.href !== "/contact");

function Chevron({ open }: { open: boolean }) {
  return (
    <svg width="10" height="10" viewBox="0 0 10 10" aria-hidden className={`transition-transform duration-200 ${open ? "rotate-180" : ""}`}>
      <path d="M2 3.5 5 6.5 8 3.5" stroke="currentColor" fill="none" strokeWidth="1.4" />
    </svg>
  );
}

export function TopNav() {
  const pathname = usePathname();
  const [open, setOpen] = useState<string | null>(null);
  const [mobile, setMobile] = useState(false);
  const [progress, setProgress] = useState(0);
  const timer = useRef<number>();

  useEffect(() => {
    setOpen(null);
    setMobile(false);
  }, [pathname]);

  useEffect(() => {
    const update = () => {
      const h = document.documentElement;
      const max = h.scrollHeight - h.clientHeight;
      setProgress(max > 0 ? h.scrollTop / max : 0);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(null);
        setMobile(false);
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobile ? "hidden" : "";
  }, [mobile]);

  const enter = (id: string) => {
    window.clearTimeout(timer.current);
    setOpen(id);
  };
  const leave = () => {
    timer.current = window.setTimeout(() => setOpen(null), 140);
  };

  return (
    <header className={`fixed inset-x-0 top-0 z-50 border-b bg-white/90 backdrop-blur-md transition-colors ${progress > 0.005 ? "border-slate-200" : "border-transparent"}`}>
      <div className="shell flex h-16 items-center justify-between gap-6">
        <Link href="/" className="focus-ring flex items-center gap-3 rounded-md">
          <BrandMark className="h-8 w-8" />
          <span className="leading-tight">
            <span className="block font-display text-[15px] font-semibold tracking-tight text-ink">{SITE.name}</span>
            <span className="block text-[11px] text-slate-500">by {SITE.parent}</span>
          </span>
        </Link>

        <nav aria-label="Primary" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {GROUPS.map((g) => {
              const active = pathname.startsWith(g.href);
              const isOpen = open === g.index;
              if (!g.children) {
                return (
                  <li key={g.index}>
                    <Link href={g.href} aria-current={active ? "page" : undefined} className={`focus-ring rounded-full px-4 py-2 text-[14px] transition-colors ${active ? "text-ink" : "text-slate-600 hover:text-ink"}`}>
                      {g.label}
                    </Link>
                  </li>
                );
              }
              return (
                <li key={g.index} className="relative" onMouseEnter={() => enter(g.index)} onMouseLeave={leave}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={`menu-${g.index}`}
                    onClick={() => setOpen(isOpen ? null : g.index)}
                    className={`focus-ring flex items-center gap-1.5 rounded-full px-4 py-2 text-[14px] transition-colors ${active || isOpen ? "bg-slate-100 text-ink" : "text-slate-600 hover:text-ink"}`}
                  >
                    {g.label.replace("Engineering ", "").replace(" & Enablement", "")}
                    <Chevron open={isOpen} />
                  </button>
                  <div
                    id={`menu-${g.index}`}
                    {...inertProps(!isOpen)}
                    className={`absolute left-1/2 top-full w-80 -translate-x-1/2 pt-3 transition-all duration-200 ${isOpen ? "visible translate-y-0 opacity-100" : "invisible -translate-y-1 opacity-0"}`}
                  >
                    <div className="card p-2">
                      <Link href={g.href} className="focus-ring block rounded-xl px-4 py-3 hover:bg-slate-50">
                        <span className="block text-sm font-semibold text-ink">{g.label}</span>
                        <span className="block text-xs text-slate-500">View overview →</span>
                      </Link>
                      <div className="my-1 h-px bg-slate-100" />
                      <ul>
                        {g.children.map((c) => (
                          <li key={c.href}>
                            <Link href={c.href} className="focus-ring block rounded-lg px-4 py-2 text-sm text-slate-600 hover:bg-slate-50 hover:text-ink">
                              {c.label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <Link href="/contact" className="btn-primary hidden !px-5 !py-2.5 sm:inline-flex">
            Talk to an engineer <span aria-hidden>→</span>
          </Link>
          <button
            type="button"
            onClick={() => setMobile((m) => !m)}
            aria-expanded={mobile}
            aria-controls="mobile-menu"
            className="focus-ring rounded-full border border-slate-200 px-4 py-2 text-sm text-ink lg:hidden"
          >
            {mobile ? "Close" : "Menu"}
          </button>
        </div>
      </div>
      <div aria-hidden className="absolute inset-x-0 bottom-[-1px] h-[2px]">
        <div className="h-full bg-electric" style={{ width: `${progress * 100}%` }} />
      </div>

      <div
        id="mobile-menu"
        {...inertProps(!mobile)}
        className={`fixed inset-x-0 bottom-0 top-16 overflow-y-auto bg-white transition-opacity duration-200 lg:hidden ${mobile ? "opacity-100" : "pointer-events-none opacity-0"}`}
      >
        <nav aria-label="Mobile" className="shell py-6">
          <ul className="divide-y divide-slate-100">
            {NAV.map((g) => (
              <li key={g.index} className="py-2">
                {g.children ? (
                  <details className="group">
                    <summary className="focus-ring flex cursor-pointer list-none items-center justify-between rounded py-3 text-lg font-medium text-ink">
                      {g.label}
                      <span className="text-slate-400 transition-transform group-open:rotate-45">+</span>
                    </summary>
                    <ul className="pb-3 pl-1">
                      <li><Link href={g.href} className="block py-2 text-[15px] font-medium text-electric">Overview</Link></li>
                      {g.children.map((c) => (
                        <li key={c.href}><Link href={c.href} className="block py-2 text-[15px] text-slate-600">{c.label}</Link></li>
                      ))}
                    </ul>
                  </details>
                ) : (
                  <Link href={g.href} className="block py-3 text-lg font-medium text-ink">{g.label}</Link>
                )}
              </li>
            ))}
          </ul>
          <Link href="/contact" className="btn-primary mt-8 w-full justify-center">Talk to an engineer <span aria-hidden>→</span></Link>
        </nav>
      </div>
    </header>
  );
}

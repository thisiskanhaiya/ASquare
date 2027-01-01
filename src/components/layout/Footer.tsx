import Link from "next/link";
import { SITE } from "@/lib/site";
import { services, solutions } from "@/lib/data";
import { BrandMark } from "@/components/ui/BrandMark";

const groups: { title: string; links: { label: string; href: string }[] }[] = [
  { title: "Solutions", links: solutions.map((s) => ({ label: s.navLabel, href: `/solutions#${s.slug}` })) },
  { title: "Engineering Services", links: services.map((s) => ({ label: s.navLabel, href: `/services#${s.slug}` })) },
  {
    title: "Training",
    links: [
      { label: "Corporate Training", href: "/training#corporate" },
      { label: "Team Upskilling", href: "/training#upskilling" },
      { label: "Emerging Technology", href: "/training#next-gen" },
      { label: "BFSI Training", href: "/training#bfsi" },
    ],
  },
  {
    title: "Resources",
    links: [
      { label: "Knowledge Hub", href: "/resources" },
      { label: "Testing Terminology", href: "/resources/glossary" },
      { label: "Case Studies", href: "/resources?category=case-studies" },
      { label: "Learning Roadmaps", href: "/resources?category=roadmaps" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About", href: "/about" },
      { label: "Engagement Models", href: "/services#engagement" },
      { label: "Privacy Policy", href: "/privacy" },
      { label: "Terms of Use", href: "/terms" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="border-t border-line bg-slate-50">
      <div className="shell py-16">
        <div className="grid gap-12 lg:grid-cols-[1.2fr_3fr]">
          <div className="space-y-5">
            <div className="flex items-center gap-3">
              <BrandMark className="h-9 w-9" />
              <div>
                <p className="font-display text-ink">{SITE.name}</p>
                <p className="text-xs text-slate-500">{SITE.tagline}</p>
              </div>
            </div>
            <div className="space-y-1 text-sm">
              <p className="label">Contact</p>
              <a href={`mailto:${SITE.email}`} className="focus-ring block text-slate-700 hover:text-ink">{SITE.email}</a>
              <p className="text-slate-500">{SITE.location}. {SITE.reach}.</p>
            </div>
            {SITE.linkedin ? (
              <a href={SITE.linkedin} className="focus-ring chip hover:text-ink" rel="noopener noreferrer" target="_blank">LinkedIn</a>
            ) : (
              <span className="chip" title="LinkedIn profile link to be configured">LinkedIn · coming soon</span>
            )}
          </div>
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 xl:grid-cols-5">
            {groups.map((g) => (
              <div key={g.title}>
                <p className="label mb-4">{g.title}</p>
                <ul className="space-y-2.5 text-sm">
                  {g.links.map((l) => (
                    <li key={l.href}>
                      <Link href={l.href} className="focus-ring text-slate-600 hover:text-ink">{l.label}</Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
        <div className="mt-16 flex flex-col gap-3 border-t border-line pt-6 text-xs text-slate-500 md:flex-row md:justify-between">
          <p>© 2027 {SITE.name}. {SITE.tagline}. All rights reserved.</p>
          <p className="font-mono">Engineering confidence in what&apos;s next.</p>
        </div>
      </div>
    </footer>
  );
}

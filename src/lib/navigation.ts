import { services, solutions } from "./data";

export type NavChild = { label: string; href: string; id?: string };
export type NavGroup = { index: string; label: string; href: string; children?: NavChild[] };

const serviceNav = ["framework-modernization", "self-healing", "automation-at-scale", "continuous-quality", "dedicated-engineering", "consulting"];

export const NAV: NavGroup[] = [
  { index: "01", label: "Overview", href: "/" },
  {
    index: "02",
    label: "Solutions",
    href: "/solutions",
    children: solutions.map((s) => ({ label: s.navLabel, href: `/solutions#${s.slug}`, id: s.slug })),
  },
  {
    index: "03",
    label: "Engineering Services",
    href: "/services",
    children: serviceNav.map((slug) => {
      const s = services.find((x) => x.slug === slug)!;
      return { label: s.navLabel, href: `/services#${slug}`, id: slug };
    }),
  },
  {
    index: "04",
    label: "Training & Enablement",
    href: "/training",
    children: [
      { label: "Corporate Training", href: "/training#corporate", id: "corporate" },
      { label: "Engineering Upskilling", href: "/training#upskilling", id: "upskilling" },
      { label: "Emerging Technology Programs", href: "/training#next-gen", id: "next-gen" },
      { label: "Customized Learning Programs", href: "/training#custom-programs", id: "custom-programs" },
    ],
  },
  {
    index: "05",
    label: "Resources",
    href: "/resources",
    children: [
      { label: "Knowledge Hub", href: "/resources" },
      { label: "Engineering Concepts", href: "/resources?type=concept" },
      { label: "Technology Guides", href: "/resources?type=tutorial" },
      { label: "Testing Terminology", href: "/resources/glossary" },
      { label: "Case Studies", href: "/resources?category=case-studies" },
      { label: "BFSI Insights", href: "/resources?category=bfsi" },
      { label: "Learning Roadmaps", href: "/resources?category=roadmaps" },
    ],
  },
  { index: "06", label: "About", href: "/about" },
  { index: "07", label: "Contact", href: "/contact" },
];

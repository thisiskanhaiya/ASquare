import Link from "next/link";
import { Reveal } from "./Reveal";

export function SectionHeader({
  index,
  label,
  title,
  children,
  as: Tag = "h2",
}: {
  index?: string;
  label: string;
  title: React.ReactNode;
  children?: React.ReactNode;
  as?: "h1" | "h2";
}) {
  return (
    <Reveal className="grid gap-8 lg:grid-cols-12">
      <div className="lg:col-span-7">
        <p className="label mb-6">
          {index && <span className="text-teal">{index} / </span>}
          {label}
        </p>
        <Tag className={`display text-balance ${Tag === "h1" ? "text-5xl md:text-7xl" : "text-4xl md:text-6xl"} leading-[1.02]`}>{title}</Tag>
      </div>
      {children && <div className="space-y-4 text-[17px] leading-relaxed lg:col-span-5 lg:pt-14">{children}</div>}
    </Reveal>
  );
}

export function ArrowLink({ href, children, className = "" }: { href: string; children: React.ReactNode; className?: string }) {
  return (
    <Link href={href} className={`focus-ring group inline-flex items-center gap-2 rounded text-sm font-medium ${className}`}>
      {children}
      <span aria-hidden className="transition-transform duration-200 group-hover:translate-x-1">→</span>
    </Link>
  );
}

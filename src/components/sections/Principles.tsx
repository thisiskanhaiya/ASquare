import { Reveal } from "@/components/ui/Reveal";

const PRINCIPLES = [
  { index: "01", title: "Engineering-First Thinking", body: "Maintainable architecture, reusable frameworks, and solutions designed to scale with your systems, not scripts that age with your release calendar." },
  { index: "02", title: "Business-Aware Quality", body: "Technical validation connected to business workflows and operational risk, so effort goes where failure would matter most." },
  { index: "03", title: "Emerging Technology Readiness", body: "Practical exploration of modern approaches to AI, automation, data, and agentic systems, grounded in how they behave in production." },
  { index: "04", title: "Knowledge-Driven Engineering", body: "Technical delivery combined with continuous learning and team enablement, so capability stays with your organization." },
];

export function Principles() {
  return (
    <div className="grid border-t border-line md:grid-cols-2">
      {PRINCIPLES.map((p, i) => (
        <Reveal
          key={p.index}
          delay={i * 0.05}
          className={`group border-b border-line py-10 md:py-14 ${i % 2 === 0 ? "md:border-r md:pr-12" : "md:pl-12"}`}
        >
          <p className="font-mono text-sm text-teal">{p.index}</p>
          <h3 className="display mt-6 text-3xl md:text-[2.5rem] md:leading-[1.05]">{p.title}</h3>
          <p className="mt-5 max-w-md text-[17px] leading-relaxed text-slate-600">{p.body}</p>
        </Reveal>
      ))}
    </div>
  );
}

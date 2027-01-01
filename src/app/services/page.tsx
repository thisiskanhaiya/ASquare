import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/ui/PageHero";
import { ServiceBlock } from "@/components/sections/ServiceBlock";
import { EngagementRoadmap } from "@/components/sections/EngagementRoadmap";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { engagementModels, services } from "@/lib/data";

export const metadata: Metadata = {
  title: "Engineering Services",
  description: "Automation framework modernization and development, dedicated QA engineering resources, continuous quality engineering, and technology consulting.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return (
    <>
      <PageHero index="03" label="Engineering Services" title="Engineering Expertise That Moves With Your Business">
        <p>Organizations engage with us in different ways: a bounded project, specialist engineers inside their teams, embedded quality engineering across releases, or independent technology advice.</p>
      </PageHero>
      {services.map((s) => <ServiceBlock key={s.slug} service={s} />)}
      <section id="engagement" className="py-24 md:py-32">
        <div className="shell space-y-16">
          <SectionHeader label="Engagement Models" title="Flexible Partnerships for Evolving Engineering Needs" />
          <EngagementRoadmap models={engagementModels} />
          <Link href="/contact" className="btn-primary">Discuss an engagement <span aria-hidden>→</span></Link>
        </div>
      </section>
    </>
  );
}

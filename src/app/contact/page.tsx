import type { Metadata } from "next";
import { Suspense } from "react";
import { ContactForm } from "@/components/contact/ContactForm";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description: "Discuss quality engineering, automation, AI validation, dedicated engineering resources, or corporate training with A Square Quality Labs.",
  alternates: { canonical: "/contact" },
};

export const dynamic = "force-dynamic";

export default function ContactPage() {
  const configured = Boolean(process.env.CONTACT_WEBHOOK_URL);
  return (
    <section className="relative overflow-hidden">
      <div className="grid-bg pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_at_top_left,black,transparent_60%)]" aria-hidden />
      <div className="shell relative grid gap-16 py-20 md:py-28 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <p className="label mb-8"><span className="text-teal">07 / </span>Contact</p>
          <h1 className="display text-5xl leading-[1] md:text-7xl">Let&apos;s Build What&apos;s Next.</h1>
          <p className="mt-8 text-lg leading-relaxed text-slate-600">
            Whether you&apos;re modernizing your quality engineering ecosystem, exploring AI validation, or upskilling your engineering team, let&apos;s discuss your goals.
          </p>
          <dl className="mt-12 space-y-6 border-t border-line pt-8">
            <div>
              <dt className="label">Email</dt>
              <dd className="mt-1"><a href={`mailto:${SITE.email}`} className="focus-ring rounded font-display text-2xl text-ink hover:text-teal">{SITE.email}</a></dd>
            </div>
            <div>
              <dt className="label">Location</dt>
              <dd className="mt-1 text-slate-800">{SITE.location}<span className="block text-slate-500">{SITE.reach}</span></dd>
            </div>
          </dl>
        </div>
        <div className="lg:col-span-7">
          <Suspense fallback={null}>
            <ContactForm configured={configured} />
          </Suspense>
        </div>
      </div>
    </section>
  );
}

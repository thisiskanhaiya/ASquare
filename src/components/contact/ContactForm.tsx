"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useState } from "react";
import { INQUIRY_TYPES, CONTACT_METHODS, validateInquiry, type InquiryErrors } from "@/lib/inquiry";
import { SITE } from "@/lib/site";

// Any JSON form endpoint (Formspree, Web3Forms, your own backend). Inlined at build time.
const FORM_ENDPOINT = process.env.NEXT_PUBLIC_FORM_ENDPOINT ?? "";

type Status = { kind: "idle" } | { kind: "submitting" } | { kind: "success" } | { kind: "integration" } | { kind: "error"; message: string };

export function ContactForm({ configured }: { configured: boolean }) {
  const params = useSearchParams();
  const presetInquiry = INQUIRY_TYPES.find((t) => t === params.get("inquiry")) ?? "";
  const presetProgram = params.get("program");
  const [errors, setErrors] = useState<InquiryErrors>({});
  const [status, setStatus] = useState<Status>({ kind: "idle" });

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form)) as Record<string, string>;
    const found = validateInquiry(data);
    setErrors(found);
    if (Object.keys(found).length) {
      form.querySelector<HTMLElement>(`[name="${Object.keys(found)[0]}"]`)?.focus();
      return;
    }
    setStatus({ kind: "submitting" });
    try {
      if (!FORM_ENDPOINT) {
        setStatus({ kind: "integration" });
        return;
      }
      const { website: _hp, ...payload } = data;
      if (_hp) return;
      const res = await fetch(FORM_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ ...payload, source: "website" }),
      });
      if (res.ok) {
        setStatus({ kind: "success" });
        form.reset();
      } else {
        setStatus({ kind: "error", message: "We couldn't send your message. Please try again or email us directly." });
      }
    } catch {
      setStatus({ kind: "error", message: "Network error. Please check your connection and try again." });
    }
  }

  if (status.kind === "success") {
    return (
      <div role="status" className="rounded-2xl border border-teal/40 bg-teal/[0.06] p-10">
        <p className="label text-teal">Message sent</p>
        <h2 className="display mt-4 text-3xl">Thank you. Your inquiry has been received.</h2>
        <p className="mt-4 text-slate-700">Our team will respond using your preferred contact method.</p>
        <button type="button" onClick={() => setStatus({ kind: "idle" })} className="btn-secondary mt-8">Send another inquiry</button>
      </div>
    );
  }

  const field = (name: keyof InquiryErrors, label: string, props: React.InputHTMLAttributes<HTMLInputElement> = {}) => (
    <div>
      <label htmlFor={name} className="mb-2 block text-sm text-slate-700">{label}{props.required !== false && <span className="text-teal"> *</span>}</label>
      <input id={name} name={name} className="field" aria-invalid={Boolean(errors[name])} aria-describedby={errors[name] ? `${name}-err` : undefined} {...props} required={undefined} />
      {errors[name] && <p id={`${name}-err`} className="mt-1.5 text-xs text-rose-600">{errors[name]}</p>}
    </div>
  );

  return (
    <form noValidate onSubmit={onSubmit} className="rounded-2xl border border-line bg-slate-50 p-7 md:p-10" aria-describedby={!configured ? "integration-note" : undefined}>
      {!configured && (
        <p id="integration-note" className="mb-8 rounded-lg border border-amber-400/30 bg-amber-400/[0.06] px-4 py-3 text-sm text-amber-900">
          Online form delivery is being connected. Until then, submissions cannot be delivered; please email{" "}
          <a className="underline" href={`mailto:${SITE.email}`}>{SITE.email}</a>.
        </p>
      )}
      <div className="grid gap-6 md:grid-cols-2">
        {field("fullName", "Full Name", { autoComplete: "name" })}
        {field("workEmail", "Work Email", { type: "email", autoComplete: "email" })}
        {field("company", "Company Name", { autoComplete: "organization" })}
        {field("designation", "Designation", { autoComplete: "organization-title" })}
      </div>
      <div className="mt-6">
        <label htmlFor="inquiryType" className="mb-2 block text-sm text-slate-700">Inquiry Type<span className="text-teal"> *</span></label>
        <select id="inquiryType" name="inquiryType" defaultValue={presetInquiry} className="field" aria-invalid={Boolean(errors.inquiryType)} aria-describedby={errors.inquiryType ? "inquiryType-err" : undefined}>
          <option value="" disabled>Select an inquiry type</option>
          {INQUIRY_TYPES.map((t) => <option key={t}>{t}</option>)}
        </select>
        {errors.inquiryType && <p id="inquiryType-err" className="mt-1.5 text-xs text-rose-600">{errors.inquiryType}</p>}
      </div>
      <div className="mt-6">
        <label htmlFor="requirements" className="mb-2 block text-sm text-slate-700">Project / Training Requirements<span className="text-teal"> *</span></label>
        <textarea
          id="requirements"
          name="requirements"
          rows={5}
          className="field resize-y"
          defaultValue={presetProgram ? `Interested in: ${presetProgram}\n` : ""}
          aria-invalid={Boolean(errors.requirements)}
          aria-describedby={errors.requirements ? "requirements-err" : undefined}
          placeholder="Context, goals, technology stack, team size, timelines…"
        />
        {errors.requirements && <p id="requirements-err" className="mt-1.5 text-xs text-rose-600">{errors.requirements}</p>}
      </div>
      <fieldset className="mt-6">
        <legend className="mb-3 text-sm text-slate-700">Preferred Contact Method<span className="text-teal"> *</span></legend>
        <div className="flex flex-wrap gap-3">
          {CONTACT_METHODS.map((m, i) => (
            <label key={m} className="flex cursor-pointer items-center gap-2 rounded-full border border-slate-300 px-4 py-2 text-sm text-slate-700 has-[:checked]:border-teal has-[:checked]:text-ink">
              <input type="radio" name="contactMethod" value={m} defaultChecked={i === 0} className="accent-teal" /> {m}
            </label>
          ))}
        </div>
        {errors.contactMethod && <p className="mt-1.5 text-xs text-rose-600">{errors.contactMethod}</p>}
      </fieldset>
      <input type="text" name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />

      {status.kind === "integration" && (
        <p role="alert" className="mt-8 rounded-lg border border-amber-400/30 bg-amber-400/[0.06] px-4 py-3 text-sm text-amber-900">
          Your message was not sent: the form is not yet connected to a delivery service. Please email{" "}
          <a className="underline" href={`mailto:${SITE.email}`}>{SITE.email}</a> and we&apos;ll respond from there.
        </p>
      )}
      {status.kind === "error" && <p role="alert" className="mt-8 rounded-lg border border-rose-400/30 bg-rose-400/[0.06] px-4 py-3 text-sm text-rose-700">{status.message}</p>}

      <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
        <p className="text-xs text-slate-500">Fields marked * are required. See our <Link href="/privacy" className="underline">Privacy Policy</Link>.</p>
        <button type="submit" disabled={status.kind === "submitting"} className="btn-primary disabled:opacity-60">
          {status.kind === "submitting" ? "Sending…" : "Start a Conversation"} <span aria-hidden>→</span>
        </button>
      </div>
    </form>
  );
}

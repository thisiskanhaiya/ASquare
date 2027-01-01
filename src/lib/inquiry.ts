export const INQUIRY_TYPES = [
  "Quality Engineering Solutions",
  "Automation Framework Development",
  "Data Quality Engineering",
  "AI / LLM Quality Engineering",
  "Dedicated Engineering Resources",
  "Corporate Training",
  "Technology Consulting",
  "Other",
] as const;

export const CONTACT_METHODS = ["Email", "Phone", "Video call"] as const;

export type InquiryErrors = Partial<Record<"fullName" | "workEmail" | "company" | "designation" | "inquiryType" | "requirements" | "contactMethod", string>>;

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function validateInquiry(d: Record<string, unknown>): InquiryErrors {
  const s = (k: string) => (typeof d[k] === "string" ? (d[k] as string).trim() : "");
  const e: InquiryErrors = {};
  if (s("fullName").length < 2) e.fullName = "Please enter your full name.";
  if (!EMAIL.test(s("workEmail"))) e.workEmail = "Please enter a valid work email.";
  if (!s("company")) e.company = "Please enter your company name.";
  if (!s("designation")) e.designation = "Please enter your designation.";
  if (!(INQUIRY_TYPES as readonly string[]).includes(s("inquiryType"))) e.inquiryType = "Please choose an inquiry type.";
  if (s("requirements").length < 20) e.requirements = "Please share a little more detail (at least 20 characters).";
  else if (s("requirements").length > 5000) e.requirements = "Please keep this under 5000 characters.";
  if (!(CONTACT_METHODS as readonly string[]).includes(s("contactMethod"))) e.contactMethod = "Please choose a contact method.";
  return e;
}

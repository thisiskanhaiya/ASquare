import { LegalPage, legalMetadata } from "@/components/ui/LegalPage";

export const metadata = legalMetadata("Terms of Use", "/terms");

export default function TermsPage() {
  return (
    <LegalPage
      title="Terms of Use"
      sections={[
        { heading: "Use of this website", body: "Content on this website is provided for general information and learning. It is not professional advice for any specific situation." },
        { heading: "Knowledge Hub content", body: "Illustrative scenarios are created for learning and do not describe specific client engagements." },
        { heading: "Intellectual property", body: "Website content, design, and branding belong to A Square Enterprise unless stated otherwise." },
        { heading: "Changes", body: "These terms may be updated. Continued use of the website means you accept the current version." },
      ]}
    />
  );
}

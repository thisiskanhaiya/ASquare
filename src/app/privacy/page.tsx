import { LegalPage, legalMetadata } from "@/components/ui/LegalPage";

export const metadata = legalMetadata("Privacy Policy", "/privacy");

export default function PrivacyPage() {
  return (
    <LegalPage
      title="Privacy Policy"
      sections={[
        { heading: "Information we collect", body: "When you submit an inquiry, we collect the details you provide, such as your name, work email, company, designation, and requirements." },
        { heading: "How we use it", body: "We use inquiry information only to respond to you and to discuss the services you asked about." },
        { heading: "Sharing", body: "We do not sell personal information. Service providers that help us operate the website may process data on our behalf." },
        { heading: "Your choices", body: "You can ask us to access, correct, or delete your information by contacting us." },
      ]}
    />
  );
}

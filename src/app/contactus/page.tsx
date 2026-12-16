import type { Metadata } from "next";
import { pageOpenGraph } from "@/data/seo";
import { faqData } from "./components/pageData";
import ContactView from "./components/ContactView";

export const metadata: Metadata = {
  title: { absolute: "Contact Us – Manratan Resort" },
  description:
    "Contact Manratan Resort in Narsinghgarh for room reservations, event enquiries and special requests. Call our team to plan your visit today.",
  alternates: { canonical: "/contact-us" },
  openGraph: pageOpenGraph("/contact-us"),
};

export default function ContactPage() {
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqData.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: { "@type": "Answer", text: f.answer },
    })),
  };

  return (
    <main className="max_screen_width mx-auto bg-stone">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <ContactView />
    </main>
  );
}

import type { Metadata } from "next";
import { pageOpenGraph } from "@/data/seo";
import { faqData } from "./components/pageData";
import ContactView from "./components/ContactView";

export const metadata: Metadata = {
  title: "Contact Us & Directions, Narsinghgarh",
  description:
    "Call, email or WhatsApp Manratan Resort, NH-46 Biaora Road, Narsinghgarh, Madhya Pradesh. Send an enquiry, plan celebrations, or get directions.",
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

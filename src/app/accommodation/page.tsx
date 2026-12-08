import type { Metadata } from "next";
import { pageOpenGraph } from "@/data/seo";
import AccommodationContent from "./AccommodationContent";
import "./accommodation-reference.css";

export const metadata: Metadata = {
  title: "Rooms & Suites in Narsinghgarh",
  description:
    "65 rooms in five styles at Manratan Resort, Narsinghgarh: Deluxe, Deluxe Interconnected, Executive Family, Premium with sofa-cum-bed, and two Executive Suites. Garden, pool and hill views with Wi-Fi, AC and in-room dining.",
  alternates: { canonical: "/rooms-&-suites" },
  openGraph: pageOpenGraph("/rooms-&-suites", { images: [{ url: "/EGAMI/deluxe-a.webp", width: 1672, height: 941, alt: "Deluxe Room at Manratan Resort" }] }),
};

export default function AccommodationPage() {
  return <AccommodationContent />;
}

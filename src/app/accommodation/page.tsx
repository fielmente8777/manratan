import type { Metadata } from "next";
import { pageOpenGraph } from "@/data/seo";
import AccommodationContent from "./AccommodationContent";
import "./accommodation-reference.css";

export const metadata: Metadata = {
  title: { absolute: "Rooms & Suites – Manratan Resort" },
  description:
    "Explore elegant rooms and suites at Manratan Resort in Narsinghgarh, with plush bedding and garden, pool or hill views. Check availability and book today.",
  alternates: { canonical: "/rooms-&-suites" },
  openGraph: pageOpenGraph("/rooms-&-suites", { images: [{ url: "/EGAMI/deluxe-a.webp", width: 1672, height: 941, alt: "Deluxe Room at Manratan Resort" }] }),
};

export default function AccommodationPage() {
  return <AccommodationContent />;
}

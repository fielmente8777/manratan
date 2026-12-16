import type { Metadata } from "next";
import { pageOpenGraph } from "@/data/seo";
import EventsView from "./components/EventsView";

export const metadata: Metadata = {
  title: { absolute: "Weddings & Events – Manratan Resort" },
  description:
    "Host memorable weddings, family celebrations and corporate events at Manratan Resort in Narsinghgarh. Explore elegant venues and enquire today.",
  alternates: { canonical: "/weddings-&-events" },
  openGraph: pageOpenGraph("/weddings-&-events"),
};

export default function EventsPage() {
  return (
    <main className="max_screen_width mx-auto">
      <EventsView />
    </main>
  );
}

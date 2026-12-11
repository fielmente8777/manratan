import type { Metadata } from "next";
import { pageOpenGraph } from "@/data/seo";
import EventsView from "./components/EventsView";

export const metadata: Metadata = {
  title: "Weddings & Events Venue in Narsinghgarh",
  description:
    "Weddings, receptions and corporate events at Manratan Resort, Narsinghgarh: two banquet halls, the Sky Lawn and the Red Coral Lawn for 4,000 guests.",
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

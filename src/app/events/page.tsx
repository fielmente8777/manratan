import type { Metadata } from "next";
import { pageOpenGraph } from "@/data/seo";
import EventsView from "./components/EventsView";

export const metadata: Metadata = {
  title: "Weddings & Events Venue in Narsinghgarh",
  description:
    "Weddings, sangeet, receptions and corporate events at Manratan Resort, Narsinghgarh. Featuring the Blue Sapphire and Golden Sapphire banquet halls, Blue Diamond pool, Sky Lawn and the grand Red Coral Lawn for up to 4,000 guests.",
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

import type { Metadata } from "next";
import { pageOpenGraph } from "@/data/seo";
import HomeHero from "./(home)/HomeHero";
import RoomsRail from "./(home)/RoomsRail";
import PlacesToDiscover from "./(home)/PlacesToDiscover";
import Testimonials from "./(home)/Testimonials";
import { About, Amenities, Celebrations, EscapeCTA, EvolvesWithLight, ManratanByNight, PlacesNearby, RoyalCharm, Spaces, Swadika, Walkthrough } from "./(home)/sections";

export const metadata: Metadata = {
  title: { absolute: "Manratan Resort, Narsinghgarh | Stays, Dining & Weddings" },
  description:
    "Manratan Resort in Narsinghgarh, the Mini Kashmir of Malwa: 65 rooms and suites, Swadika pure veg dining, the Blue Diamond pool and wedding lawns.",
  alternates: { canonical: "/", languages: { "en-IN": "/", "x-default": "/" } },
  openGraph: pageOpenGraph("/"),
};

export default function Home() {
  return (
    <main className="home-page">
      <HomeHero />
      <About />

      <Walkthrough />
      <Spaces />
      <Amenities />
      <RoomsRail />
      <Celebrations />
      {/* <EvolvesWithLight /> */}
      <ManratanByNight />
      <Swadika />
      {/* <RoyalCharm /> */}
      <PlacesNearby />
      <PlacesToDiscover />
      <Testimonials />
      <EscapeCTA />
    </main>
  );
}

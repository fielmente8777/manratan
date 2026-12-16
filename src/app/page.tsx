import type { Metadata } from "next";
import { pageOpenGraph } from "@/data/seo";
import HomeHero from "./(home)/HomeHero";
import RoomsRail from "./(home)/RoomsRail";
import PlacesToDiscover from "./(home)/PlacesToDiscover";
import Testimonials from "./(home)/Testimonials";
import { About, Amenities, Celebrations, EscapeCTA, EvolvesWithLight, ManratanByNight, PlacesNearby, RoyalCharm, Spaces, Swadika, Walkthrough } from "./(home)/sections";

export const metadata: Metadata = {
  title: { absolute: "Manratan Resort in Narsinghgarh" },
  description:
    "Enjoy a relaxing stay at Manratan Resort in Narsinghgarh, with elegant rooms, vegetarian dining, a pool and scenic hill views. Book your stay today.",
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

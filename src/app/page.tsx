import type { Metadata } from "next";
import { pageOpenGraph } from "@/data/seo";
import HomeHero from "./(home)/HomeHero";
import RoomsRail from "./(home)/RoomsRail";
import PlacesToDiscover from "./(home)/PlacesToDiscover";
import Testimonials from "./(home)/Testimonials";
import { About, Amenities, Celebrations, EscapeCTA, EvolvesWithLight, ManratanByNight, PlacesNearby, RoyalCharm, Spaces, Swadika, Walkthrough } from "./(home)/sections";

export const metadata: Metadata = {
  title: { absolute: "Manratan Resort, Narsinghgarh | Where Every Heart Finds Its Gem" },
  description:
    "A resort in Narsinghgarh, the Mini Kashmir of Malwa: 65 rooms and suites, pure vegetarian dining at Swadika, the Blue Diamond pool, a Pooja Room and Parlour Room, and banquet halls and lawns for up to 4,000 guests.",
  alternates: { canonical: "/" },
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

import type { Metadata } from "next";
import LandingBanner from "./components/LandingBanner";
import LandingFooter from "./components/LandingFooter";
import { homePageData } from "../(home)/components/pagedata";
import { LandingPageData } from "./components/pageData";
import AboutIntro from "./components/RoyalRetreat";
import StatsBar from "./components/StatsBar";
import Legacy from "./components/Legacy";
import Property from "./components/Property";
import RoomsSection from "./components/RoomsSection";
import WeddingSection from "./components/Weddind";
import GallerySection from "./components/Gallery";
import Testimonials from "./components/Testimonials";
import Faq from "./components/Faq";

// Paid-ads landing page: it repeats the homepage, so keep it out of Google's index.
// Ads still serve it normally.
export const metadata: Metadata = {
  robots: { index: false, follow: true },
};

export default function Home() {
  return (
    <main className="w-full overflow-x-clip">
      <LandingBanner {...homePageData.heroData} />
      <AboutIntro {...LandingPageData.aboutIntro} />
      <StatsBar {...LandingPageData.statsBar} />
      <Legacy {...LandingPageData.legacySection} />
      <Property {...LandingPageData.propertyFeatures} />
      <RoomsSection {...LandingPageData.roomsSection} />
      <WeddingSection {...LandingPageData.weddingSection} />
      <GallerySection {...LandingPageData.gallerySection} />
      <Testimonials {...LandingPageData.testimonials} />
      <Faq {...LandingPageData.faqSection} />
      <LandingFooter />
    </main>
  );
}

import type { Metadata } from "next";
import { pageOpenGraph } from "@/data/seo";
import { GemRule, Title } from "@/components/site/ui";
import { Container, Section, SectionWithContainer } from "@/components/sectionComponants";
import GalleryGrid from "./GalleryGrid";

export const metadata: Metadata = {
  title: { absolute: "Resort Photo Gallery – Manratan Resort" },
  description:
    "View photos of Manratan Resort, including guest rooms, pool, dining spaces, lawns and celebrations in scenic Narsinghgarh. Explore the gallery today.",
  alternates: { canonical: "/gallery" },
  openGraph: pageOpenGraph("/gallery"),
};

export default function GalleryPage() {
  return (
    <main className="max_screen_width mx-auto bg-stone">
      <Section defaultPadding={false} className="pt-20 pb-8 md:pt-24">
        <Container className="max-w-[760px] text-center">
          <Title as="h1" main="Gallery" script="A visual journey" align="center" />
          <p className="t-body mx-auto mt-8 max-w-[52ch]">
            The resort, the rooms, the pool and Narsinghgarh beyond, photographed for Manratan. Choose a category or open any photo
            to see it full size.
          </p>
          <GemRule className="mx-auto mt-10 max-w-[180px]" />
        </Container>
      </Section>
      <SectionWithContainer defaultPadding={false} sectionClassName="pb-28">
        <GalleryGrid />
      </SectionWithContainer>
    </main>
  );
}

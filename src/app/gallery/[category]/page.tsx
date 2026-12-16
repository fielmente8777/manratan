import type { Metadata } from "next";
import { Container, GemRule, Title } from "@/components/site/ui";
import GalleryGrid from "../GalleryGrid";
import { galleryCategories, type GallerySlug } from "@/data/site";
import { notFound, permanentRedirect } from "next/navigation";
import { pageOpenGraph } from "@/data/seo";

const bySlug = new Map(galleryCategories.map((c) => [c.slug, c]));

/** One line per category, so each gallery page has its own description. */
const blurbs: Partial<Record<GallerySlug, string>> = {
  exterior: "the resort's facade, gardens and grounds by day and night",
  reception: "the reception and arrival area",
  rooms: "the rooms and suites, from Deluxe Rooms to the Executive Suite",
  lobby: "the lobby and lounge spaces",
  swadika: "Swadika, the pure vegetarian multi-cuisine restaurant",
  banquet: "the banquet halls set for weddings, receptions and events",
  "swimming-pool": "the Blue Diamond outdoor swimming pool",
  "sky-lawn": "the Sky Lawn open-air terrace",
  "parlour-room": "the Parlour Room for bridal and event preparation",
  lifestyle: "life at the resort: dining, leisure and celebrations",
  "candlelight-dinners-proposals": "candlelight dinners and proposals by the pool",
  narsinghgarh: "Narsinghgarh, the Mini Kashmir of Malwa: the fort, lakes and temples nearby",
};

export function generateStaticParams() {
  return galleryCategories.filter((c) => c.slug !== "all").map((c) => ({ category: c.slug }));
}

const slugAliases: Record<string, GallerySlug> = {
  exteriors: "exterior",
  narsingha: "narsinghgarh",
  skylawn: "sky-lawn",
  events: "banquet",
  parlour: "parlour-room",
  parlourroom: "parlour-room",
  dining: "swadika",
  candlelight: "candlelight-dinners-proposals",
  "candlelight-dinners": "candlelight-dinners-proposals",
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ category: string }>;
}): Promise<Metadata> {
  const { category } = await params;
  const slug = (slugAliases[category] || category) as GallerySlug;
  const cat = bySlug.get(slug);
  if (!cat || slug === "all") return { title: "Gallery", robots: { index: false } };
  if (slug === "swadika") {
    const swadikaTitle = "Swadika Restaurant – Manratan Resort";
    const swadikaDescription =
      "Explore Swadika at Manratan Resort through photos of its restaurant, dining spaces and vegetarian cuisine. Discover the ambience and visit today.";
    return {
      title: { absolute: swadikaTitle },
      description: swadikaDescription,
      alternates: { canonical: `/gallery/${slug}` },
      openGraph: pageOpenGraph(`/gallery/${slug}`, { title: swadikaTitle, description: swadikaDescription }),
    };
  }
  const title = `${cat.label} Photos`;
  const description = `Photos of ${blurbs[slug] ?? cat.label} at Manratan Resort, Narsinghgarh, Madhya Pradesh.`;
  return {
    title,
    description,
    alternates: { canonical: `/gallery/${slug}` },
    openGraph: pageOpenGraph(`/gallery/${slug}`, { title: `${title} | Manratan Resort`, description }),
  };
}

export default async function GalleryCategoryPage({
  params,
}: {
  params: Promise<{ category: string }>;
}) {
  const { category } = await params;

  if (category === "all") permanentRedirect("/gallery");

  // Old or alternative spellings send visitors (and Google) to the one real URL.
  const alias = slugAliases[category];
  if (alias) permanentRedirect(`/gallery/${alias}`);

  const slug = category as GallerySlug;
  const cat = bySlug.get(slug);
  // Unknown categories used to render the full gallery with a 200; now they are a proper 404.
  if (!cat) notFound();
  const validSlug = slug;

  return (
    <main className="bg-stone">
      <section className="pt-20 pb-8 md:pt-24">
        <Container className="max-w-[760px] text-center">
          <Title as="h1" main="Gallery" script={cat.label} align="center" />
          <p className="t-body mx-auto mt-8 max-w-[52ch]">
            The resort, the rooms, the pool and Narsinghgarh beyond, photographed for Manratan. Choose a category or open any photo
            to see it full size.
          </p>
          <GemRule className="mx-auto mt-10 max-w-[180px]" />
        </Container>
      </section>
      <section className="pb-28">
        <Container>
          <GalleryGrid initialSlug={validSlug} />
        </Container>
      </section>
    </main>
  );
}

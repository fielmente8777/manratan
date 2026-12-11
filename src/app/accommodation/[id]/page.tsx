import type { Metadata } from "next";
import { notFound, permanentRedirect } from "next/navigation";
import { getRoom, rooms, site } from "@/data/site";
import { pageOpenGraph } from "@/data/seo";

import RoomDetailContent from "./RoomDetailContent";
import roomDetails from "./room-details.json";
import "../accommodation-reference.css";
import "./room-detail.css";

type Params = { params: Promise<{ id: string }> };

export function generateStaticParams() {
  return rooms.map((r) => ({ id: r.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { id } = await params;
  const room = getRoom(id);
  if (!room) return { title: "Room not found" };
  return {
    title: { absolute: room.meta.title },
    description: room.meta.description,
    // Canonical matches the URL used in the menu, internal links and sitemap.
    // (/accommodation/... is only the internal file path and redirects here.)
    alternates: { canonical: `/rooms-&-suites/${room.slug}` },
    openGraph: pageOpenGraph(`/rooms-&-suites/${room.slug}`, {
      title: room.meta.title,
      description: room.meta.description,
      images: [{ url: room.hero.src, width: room.hero.width, height: room.hero.height, alt: room.hero.alt }],
    }),
  };
}

export default async function RoomPage({ params }: Params) {
  const { id } = await params;
  const room = getRoom(id);
  if (!room) notFound();

  if (id !== room.slug) permanentRedirect(`/rooms-&-suites/${room.slug}`);

  const detail = roomDetails[room.id as keyof typeof roomDetails];
  if (!detail) notFound();
  const breadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: site.url },
      { "@type": "ListItem", position: 2, name: "Rooms & suites", item: `${site.url}/rooms-&-suites` },
      { "@type": "ListItem", position: 3, name: detail.name, item: `${site.url}/rooms-&-suites/${room.slug}` },
    ],
  };
  const roomSchema = {
    "@context": "https://schema.org",
    "@type": "HotelRoom",
    name: room.name,
    description: room.intro,
    url: `${site.url}/rooms-&-suites/${room.slug}`,
    image: room.gallery.slice(0, 4).map((p) => `${site.url}${p.src}`),
    amenityFeature: room.amenities.map((a) => ({ "@type": "LocationFeatureSpecification", name: a, value: true })),
    containedInPlace: { "@id": `${site.url}/#hotel` },
  };
  return <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify([breadcrumb, roomSchema]) }} />
    <RoomDetailContent key={id} room={detail} />
  </>;
}

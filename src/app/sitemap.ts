import type { MetadataRoute } from "next";
import { galleryCategories, rooms, site } from "@/data/site";
import { isoDate } from "@/data/seo";
import { blogsData } from "./blogs/components/blogsData";

// No lastModified on static pages: a value that changes on every build tells
// Google nothing, and Google stops trusting it. Journal posts use their own date.
export default function sitemap(): MetadataRoute.Sitemap {
  const page = (path: string, priority: number, changeFrequency: "weekly" | "monthly" = "monthly", lastModified?: string) => ({
    url: `${site.url}${path}`,
    ...(lastModified ? { lastModified } : {}),
    changeFrequency,
    priority,
  });
  return [
    page("/", 1, "weekly"),
    page("/rooms-&-suites", 0.9),
    ...rooms.map((r) => page(`/rooms-&-suites/${r.slug}`, 0.8)),
    page("/weddings-&-events", 0.9),
    page("/gallery", 0.7),
    ...galleryCategories.filter((c) => c.slug !== "all").map((c) => page(`/gallery/${c.slug}`, 0.5)),
    page("/our-story", 0.6),
    page("/contact-us", 0.7),
    page("/journal", 0.6, "weekly"),
    ...blogsData.map((b) => page(`/journal/${b.slug}`, 0.5, "monthly", isoDate(b.date))),
  ];
}

import type { Metadata } from "next";
import { site } from "./site";

/** Default share image, used when a page has none of its own. */
export const defaultOgImage = {
  url: "/media/facade-dusk.webp",
  width: 1448,
  height: 1086,
  alt: "Manratan Resort at dusk",
};

type OgImage = { url: string; width?: number; height?: number; alt?: string };

/**
 * Open Graph block for one page. A page's `openGraph` replaces the layout's
 * outright in Next.js, so every page builds it here to keep site name, locale
 * and og:url consistent.
 */
export function pageOpenGraph(
  path: string,
  opts: { title?: string; description?: string; images?: OgImage[]; type?: "website" | "article"; publishedTime?: string } = {},
): Metadata["openGraph"] {
  const base = {
    siteName: "Manratan Resort",
    locale: "en_IN",
    url: path,
    ...(opts.title ? { title: opts.title } : {}),
    ...(opts.description ? { description: opts.description } : {}),
    images: opts.images ?? [defaultOgImage],
  };
  if (opts.type === "article") {
    return { ...base, type: "article", ...(opts.publishedTime ? { publishedTime: opts.publishedTime } : {}) };
  }
  return { ...base, type: "website" };
}

/** "18 Jan, 2026" -> "2026-01-18" (the journal's date format). Returns undefined if it doesn't parse. */
export function isoDate(display: string): string | undefined {
  const m = display.match(/^(\d{1,2})\s+([A-Za-z]{3})[a-z]*,?\s+(\d{4})$/);
  if (!m) return undefined;
  const months = ["jan", "feb", "mar", "apr", "may", "jun", "jul", "aug", "sep", "oct", "nov", "dec"];
  const month = months.indexOf(m[2].toLowerCase());
  if (month < 0) return undefined;
  return `${m[3]}-${String(month + 1).padStart(2, "0")}-${m[1].padStart(2, "0")}`;
}

export const absoluteUrl = (path: string) => `${site.url}${path}`;

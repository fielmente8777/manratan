import type { MetadataRoute } from "next";
import { site } from "@/data/site";

// /landing-page and /thank-you are not blocked here: they carry a noindex tag,
// and Google can only see that tag if it is allowed to fetch the page.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: "*", allow: "/" }],
    sitemap: `${site.url}/sitemap.xml`,
  };
}

import type { MetadataRoute } from "next";
import { siteUrl, indexable } from "../data/site";
export default function robots(): MetadataRoute.Robots {
  // Crawlers must fetch previews to see their noindex directive.
  return { rules: { userAgent: "*", allow: "/" }, ...(indexable ? { sitemap: new URL("/sitemap.xml", siteUrl).href } : {}) };
}

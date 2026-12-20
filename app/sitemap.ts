import type { MetadataRoute } from "next";
import { siteUrl, indexable } from "../data/site";
export default function sitemap(): MetadataRoute.Sitemap {
  // One real page; section anchors are not separate pages. No invented update dates.
  return indexable ? [{ url: siteUrl.href }] : [];
}

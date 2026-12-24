import type { MetadataRoute } from "next";
import { areas, practiceItems } from "@/lib/catalog";
import { siteConfig } from "@/lib/site-config";

// No lastModified: a build date would claim every page changed on every deploy,
// and Google stops trusting dates like that. It ignores priority and changefreq.
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    "",
    "/notes",
    "/practice",
    ...areas.map((a) => a.path),
    "/roadmap",
    ...practiceItems.map((i) => `/practice/${i.slug}`),
    "/privacy",
  ].map((path) => ({ url: siteConfig.publicUrl + path }));
}

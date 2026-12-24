import type { MetadataRoute } from "next";
import { practiceItems } from "@/lib/catalog";
import { siteConfig } from "@/lib/site-config";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = siteConfig.publicUrl.replace(/\/$/, "");
  const lastModified = new Date();
  return [
    { url: base, lastModified, changeFrequency: "weekly", priority: 1 },
    ...["/notes", "/practice", "/roadmap"].map((p) => ({
      url: base + p,
      lastModified,
      changeFrequency: "weekly" as const,
      priority: 0.9,
    })),
    ...practiceItems.map((q) => ({
      url: `${base}/practice/${q.slug}`,
      lastModified,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
  ];
}

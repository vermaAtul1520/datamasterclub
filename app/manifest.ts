import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/site-config";

// Lets learners add the site to their phone's home screen.
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: siteConfig.name,
    short_name: "Data Master",
    description: siteConfig.tagline,
    start_url: "/practice",
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#ffffff",
    icons: [{ src: "/logo.webp", sizes: "any", type: "image/webp" }],
  };
}

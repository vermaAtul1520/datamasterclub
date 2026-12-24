import type { Metadata } from "next";

const BRAND = " | Data Master Club";

/**
 * Title, description, canonical and share-card text for one page.
 * The brand is added only while the title still fits in a search result.
 * image: false leaves the picture to an opengraph-image file beside the page.
 */
export function pageMeta(
  path: string,
  title: string,
  description: string,
  { image = true }: { image?: boolean } = {}
): Metadata {
  return {
    title: { absolute: title.length + BRAND.length <= 60 ? title + BRAND : title },
    description,
    alternates: { canonical: path },
    openGraph: {
      title,
      description,
      url: path,
      siteName: "Data Master Club",
      type: "website",
      locale: "en_IN",
      ...(image && { images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "Data Master Club" }] }),
    },
    twitter: { card: "summary_large_image", title, description, ...(image && { images: ["/og-image.png"] }) },
  };
}

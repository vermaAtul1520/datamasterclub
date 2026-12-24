import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { Analytics } from "@vercel/analytics/next";
import { SiteHeader } from "@/components/site-header";
import { TabBar } from "@/components/tab-bar";
import { Footer } from "@/components/sections/footer";
import { siteConfig } from "@/lib/site-config";
import "./globals.css";

// Kept under ~60 / ~160 characters so Google doesn't truncate them in results.
const title = "Data Engineering Notes, Practice & Roadmap | Data Master Club";
const description =
  "Free data engineering notes, practice on pipelines, system design, SQL and AI, and a step-by-step roadmap from Krishna Verma, Data Engineer at Lowe's India.";

// Fonts are self-hosted from @fontsource-variable packages instead of
// next/font/google: Google's loader downloads the fonts at build time, and a
// failed download breaks the Turbopack build ("Can't resolve
// '@vercel/turbopack-next/internal/font/google/font'"). Local files make
// builds independent of the network. Variable fonts = one file per family.
// Anek (Ek Type, Mumbai): weight + width axes, used for all text.
const anek = localFont({
  src: "../node_modules/@fontsource-variable/anek-latin/files/anek-latin-latin-standard-normal.woff2",
  variable: "--font-anek",
  weight: "100 800",
  declarations: [{ prop: "font-stretch", value: "75% 125%" }],
  display: "swap",
});

// Kalam (Indian Type Foundry): the handwriting in tips and margin notes only.
const kalam = localFont({
  src: "../node_modules/@fontsource/kalam/files/kalam-latin-400-normal.woff2",
  variable: "--font-kalam",
  weight: "400",
  display: "swap",
});

const mono = localFont({
  src: "../node_modules/@fontsource-variable/jetbrains-mono/files/jetbrains-mono-latin-wght-normal.woff2",
  variable: "--font-mono-brand",
  weight: "100 800",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.publicUrl),
  title: { default: title, template: "%s | Data Master Club" },
  description,
  keywords: [
    "Data Master Club",
    "Krishna Verma",
    "data engineering",
    "AI engineering",
    "SQL",
    "Python",
    "GCP",
    "BigQuery",
    "Apache Kafka",
    "Apache Spark",
    "Databricks",
    "ETL",
    "data warehousing",
    "system design",
  ],
  authors: [{ name: "Krishna Verma" }],
  creator: "Krishna Verma",
  applicationName: "Data Master Club",
  // Indexing is allowed by default; this only permits large previews.
  robots: { "max-image-preview": "large", "max-snippet": -1 },
  // Search Console: paste its "HTML tag" code into GOOGLE_SITE_VERIFICATION.
  verification: { google: process.env.GOOGLE_SITE_VERIFICATION || undefined },
  openGraph: {
    title,
    description,
    siteName: "Data Master Club",
    type: "website",
    locale: "en_IN",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Data Master Club: free data engineering notes, practice and roadmap",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/og-image.png"],
  },
};

export const viewport: Viewport = {
  themeColor: "#ffffff",
  viewportFit: "cover",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${anek.variable} ${kalam.variable} ${mono.variable} h-full antialiased`}
    >
      <body
        className="min-h-full flex flex-col bg-background text-foreground"
        suppressHydrationWarning
      >
        <a
          href="#main"
          className="sr-only z-60 rounded-md bg-primary px-4 py-3 font-semibold text-primary-foreground focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
        >
          Skip to content
        </a>
        <SiteHeader />
        <main id="main" className="flex-1">
          {children}
        </main>
        <Footer />
        <TabBar />
        <Analytics />
      </body>
    </html>
  );
}

import { krishnaBio, siteConfig, socialLinks } from "@/lib/site-config";

// Structured data so Google can connect the site, the brand and the person
// behind it (and show the right name, logo and profiles in results).
export function JsonLd() {
  const url = siteConfig.publicUrl;
  const data = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${url}/#website`,
        url,
        name: siteConfig.name,
        description: siteConfig.tagline,
        inLanguage: "en",
        publisher: { "@id": `${url}/#org` },
      },
      {
        "@type": "Organization",
        "@id": `${url}/#org`,
        name: siteConfig.name,
        url,
        logo: `${url}/logo.webp`,
        founder: { "@id": `${url}/#krishna` },
        sameAs: [socialLinks.instagram, socialLinks.youtube, socialLinks.linkedin],
      },
      {
        "@type": "Person",
        "@id": `${url}/#krishna`,
        name: krishnaBio.name,
        jobTitle: "Data Engineer",
        worksFor: { "@type": "Organization", name: "Lowe's India" },
        image: `${url}/krishna.jpg`,
        knowsAbout: ["Data engineering", "SQL", "Python", "Apache Spark", "Apache Kafka", "Databricks", "BigQuery"],
        sameAs: [socialLinks.linkedin, socialLinks.instagram, socialLinks.youtube],
      },
    ],
  };

  return <JsonLdScript data={data} />;
}

export function JsonLdScript({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      // JSON.stringify of our own content; "<" escaped so it can't close the tag.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}

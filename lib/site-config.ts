// The site's public address, used in canonical links, the sitemap, share images
// and the LinkedIn post. datamasterclub.com redirects to the www address, so www
// is the one Google should see. NEXT_PUBLIC_SITE_URL overrides it, but a
// production build never uses localhost.
const LIVE_URL = "https://www.datamasterclub.com";

function resolvePublicUrl() {
  const set = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  const local = !set || /\/\/(localhost|127\.0\.0\.1)/.test(set);
  if (local) return process.env.NODE_ENV === "production" ? LIVE_URL : set || "http://localhost:3000";
  return set.replace(/\/+$/, "");
}

export const siteConfig = {
  name: "Data Master Club",
  tagline: "Free data engineering notes, hands-on practice and a step-by-step roadmap from a working data engineer.",
  communityInviteUrl:
    process.env.NEXT_PUBLIC_COMMUNITY_INVITE_URL || "#",
  publicUrl: resolvePublicUrl(),
};

export const navLinks = [
  { href: "/notes", label: "Notes" },
  { href: "/practice", label: "Practice" },
  { href: "/roadmap", label: "Roadmap" },
];

export const upiSupport = {
  payeeId: "krishnaverma2281@okhdfcbank",
  payeeName: "Krishna Verma",
  suggestedAmounts: [49, 99, 199],
  qrImage: "/upi-qr.png",
};

export function buildUpiLink(amount?: number) {
  const params = new URLSearchParams({
    pa: upiSupport.payeeId,
    pn: upiSupport.payeeName,
    cu: "INR",
  });
  if (amount) params.set("am", String(amount));
  return `upi://pay?${params.toString()}`;
}

export const socialLinks = {
  linkedin: "https://www.linkedin.com/in/krishna-verma-3989a4171",
  instagram: "https://www.instagram.com/datamasterclub",
  youtube: "https://youtube.com/@opendatainsightsbykrishna",
};

// Instagram showcase shown to visitors (especially those arriving from
// LinkedIn). Posts render via Instagram's official embed, curated by hand:
//   - followers: fill in the real count (hidden while empty — never guess it)
//   - posts: paste real post/reel URLs (instagram.com/p/<id>/ or /reel/<id>/)
export const instagramShowcase = {
  handle: "@datamasterclub",
  followers: "7.5K+", // update as it grows
  pitch:
    "New pages go up on Instagram first. Comment the keyword on a post and the full PDF arrives in your DMs.",
  //   - visual: built-in topic graphic shown while the embed loads (or if it's blocked)
  //   - keyword: the "Comment X to get the PDF" word from the post caption
  posts: [
    {
      title: "50 SQL functions every data engineer should know",
      tag: "SQL",
      keyword: "sqlfunctions",
      href: "https://www.instagram.com/p/DcU83P1E7DW/",
      visual: "sql",
    },
    {
      title: "Agentic AI in 15 simple steps",
      tag: "Agentic AI",
      keyword: "Agentic",
      href: "https://www.instagram.com/p/DfuUSYuE-tt/",
      visual: "agent",
    },
    {
      title: "15 SQL time-series interview questions",
      tag: "SQL",
      keyword: "Time",
      href: "https://www.instagram.com/p/Dfml94kE9j7/",
      visual: "timeseries",
    },
    {
      title: "25 AWS EMR questions for data engineers",
      tag: "AWS",
      keyword: "EMR",
      href: "https://www.instagram.com/p/DfhcWryFHC-/",
      visual: "cluster",
    },
  ] as {
    title: string;
    tag: string;
    keyword?: string;
    href: string;
    visual?: "sql" | "pipeline" | "snowflake" | "agent" | "timeseries" | "cluster";
  }[],
};

// Shown in the notes form only when the live list (the sheet's Config tab)
// can't be loaded. Keep the names identical to the sheet.
export const fallbackTopics = [
  "System Design Data Engineering",
  "PySpark",
  "Databricks",
  "Snowflake",
  "Data Analyst",
  "Data engineering tools",
  "Azure",
  "Aws",
  "GCP",
  "AI",
  "Python",
  "Sql",
  "Everything",
];

// Display only. The form always submits the sheet's own spelling, so the
// PDF lookup keeps working.
const topicLabels: Record<string, string> = { Sql: "SQL", Aws: "AWS" };
export const topicLabel = (topic: string) => topicLabels[topic] ?? topic;

export const krishnaBio = {
  name: "Krishna Verma",
  linkedinFollowers: "14K+", // update as it grows
  bio: "Krishna is a data engineer at Lowe’s India with more than six years of building real data systems, and was at Airtel Digital before that. The tools in these notes are the ones Krishna uses at work: GCP, BigQuery, Kafka, Spark and Databricks.",
  work: [
    // lowes.svg is a ~2.12:1 wide mark: keep its real aspect ratio
    { label: "Now", company: "Lowe’s India", logo: "/logos/lowes.svg", logoWidth: 47, logoHeight: 22 },
    { label: "Before", company: "Airtel Digital", logo: "/logos/airtel.svg", logoWidth: 22, logoHeight: 22 },
  ],
};

import Link from "next/link";
import { JsonLdScript } from "@/components/json-ld";
import { siteConfig } from "@/lib/site-config";

export type Crumb = { name: string; path: string };

/** The breadcrumb trail for search engines only. */
export function BreadcrumbData({ trail }: { trail: Crumb[] }) {
  return (
    <JsonLdScript
      data={{
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: [{ name: "Home", path: "" }, ...trail].map((c, i) => ({
          "@type": "ListItem",
          position: i + 1,
          name: c.name,
          item: siteConfig.publicUrl + c.path,
        })),
      }}
    />
  );
}

/** Visible trail. The last crumb is the current page; phones hide it, as the heading follows. */
export function Breadcrumbs({ trail }: { trail: Crumb[] }) {
  return (
    <nav aria-label="Breadcrumb">
      <BreadcrumbData trail={trail} />
      <ol className="flex flex-wrap items-center">
        {trail.map((c, i) => {
          const last = i === trail.length - 1;
          return (
            <li key={c.path} className={last ? "hidden items-center sm:flex" : "flex items-center"}>
              {i > 0 && (
                <span className="mx-2 text-muted-foreground" aria-hidden="true">
                  /
                </span>
              )}
              {last ? (
                <span aria-current="page" className="text-muted-foreground">
                  {c.name}
                </span>
              ) : (
                <Link href={c.path} className="text-link inline-flex min-h-11 items-center">
                  {c.name}
                </Link>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}

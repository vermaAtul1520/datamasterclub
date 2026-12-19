import Image from "next/image";
import { buttonVariants } from "@/components/ui/button";
import { instagramShowcase, stats } from "@/lib/site-config";
import { cn } from "@/lib/utils";

// The hero's one memorable element: the free PDFs shown as a query result.
// Rows are real topics (from the Instagram posts) and jump to the form.
export function Hero() {
  const rows = instagramShowcase.posts;

  return (
    <section className="relative">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 sm:px-6 sm:py-16 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-16 lg:py-20">
        <div className="flex flex-col gap-6">
          <h1 className="font-heading text-4xl font-semibold leading-[1.08] tracking-tight text-foreground sm:text-5xl lg:text-6xl">
            Learn real data &amp; AI engineering from an engineer who does it
            daily.
          </h1>
          <p className="max-w-xl text-lg leading-relaxed text-muted-foreground">
            Practical, no-hype notes on SQL, Python, GCP, Kafka, Spark and
            Databricks from Krishna Verma, Data Engineer at Lowe&apos;s India.
          </p>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-5">
            <a
              href="#get-pdfs"
              className={cn(
                buttonVariants({ variant: "default", size: "lg" }),
                "h-12 rounded-xl px-7 text-base"
              )}
            >
              Get free PDFs
            </a>
            <p className="text-sm text-muted-foreground">
              Free, always. No paywall on the fundamentals.
            </p>
          </div>
          <div className="flex items-center gap-3 border-t border-border pt-6">
            <Image
              src="/krishna.jpg"
              alt=""
              width={44}
              height={44}
              className="size-11 rounded-full border border-border object-cover object-[38%_18%]"
            />
            <p className="text-sm leading-snug text-muted-foreground">
              <span className="font-medium text-foreground">Krishna Verma</span>{" "}
              is followed by {stats[3].value} on LinkedIn and{" "}
              {instagramShowcase.followers} on Instagram.
            </p>
          </div>
        </div>

        <div
          className="overflow-hidden rounded-2xl border border-border bg-card"
          aria-label="Free PDFs available"
        >
          <div className="flex items-center justify-between border-b border-border px-4 py-3 font-mono text-xs text-muted-foreground">
            <span>select * from free_pdfs;</span>
            <span>{rows.length} rows</span>
          </div>
          <ul className="divide-y divide-border">
            {rows.map((row, i) => (
              <li key={row.href}>
                <a
                  href="#get-pdfs"
                  className={cn(
                    "group flex items-center gap-4 border-l-2 px-4 py-4 transition-colors hover:bg-accent/60 focus-visible:bg-accent/60 focus-visible:outline-none",
                    i === 0 ? "border-l-primary bg-accent/30" : "border-l-transparent"
                  )}
                >
                  <span className="flex-1 text-base font-medium leading-snug text-foreground">
                    {row.title}
                  </span>
                  <span className="shrink-0 rounded-md border border-border bg-background px-2 py-1 font-mono text-xs text-muted-foreground group-hover:border-primary/50 group-hover:text-primary">
                    {row.tag}
                  </span>
                </a>
              </li>
            ))}
          </ul>
          <p className="border-t border-border px-4 py-3 text-sm text-muted-foreground">
            Pick one below and the PDF lands in your inbox.
          </p>
        </div>
      </div>
    </section>
  );
}

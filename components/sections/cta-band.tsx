import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function CtaBand() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
      <div className="flex flex-col items-start gap-6 rounded-2xl border border-border bg-card px-6 py-10 sm:px-10 sm:py-14 lg:flex-row lg:items-center lg:justify-between">
        <div className="max-w-xl">
          <h2 className="font-heading text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            Learn the tools that run production data systems.
          </h2>
          <p className="mt-3 leading-relaxed text-muted-foreground">
            Free, practical, and taught by someone who builds this for a
            living.
          </p>
        </div>
        <a
          href="#get-pdfs"
          className={cn(
            buttonVariants({ variant: "default", size: "lg" }),
            "h-12 w-full shrink-0 rounded-xl px-7 text-base sm:w-auto"
          )}
        >
          Get free PDFs
        </a>
      </div>
    </section>
  );
}

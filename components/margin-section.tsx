import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

// A notebook page: heading in the margin, red line, work on the right.
// Stacked sections join into one unbroken margin line on wide screens.
export function MarginSection({
  id,
  title,
  intro,
  aside,
  className,
  children,
}: {
  id?: string;
  title: string;
  intro?: ReactNode;
  aside?: ReactNode;
  className?: string;
  children: ReactNode;
}) {
  return (
    <section
      id={id}
      className={cn("mx-auto max-w-6xl scroll-mt-16 px-4 sm:px-6 lg:grid lg:grid-cols-[18rem_minmax(0,1fr)]", className)}
    >
      <div className="pt-14 lg:py-20 lg:pr-10">
        <div className="max-w-xl lg:sticky lg:top-28">
          <h2 className="title text-3xl sm:text-4xl">{title}</h2>
          {intro && <div className="mt-3 text-muted-foreground">{intro}</div>}
          {aside && <div className="mt-5 hidden lg:block">{aside}</div>}
        </div>
      </div>
      <div className="min-w-0 pt-7 lg:border-l lg:border-margin lg:py-20 lg:pl-12">
        {children}
        {/* On phones the "see more" action follows the content it belongs to. */}
        {aside && <div className="mt-6 lg:hidden">{aside}</div>}
      </div>
    </section>
  );
}

import { cn } from "@/lib/utils";

// One heading treatment for every section: left-aligned, no eyebrow pill,
// a constrained measure so the intro never runs past ~65 characters.
export function SectionHeading({
  title,
  intro,
  className,
}: {
  title: string;
  intro?: string;
  className?: string;
}) {
  return (
    <div className={cn("mb-10 flex max-w-2xl flex-col gap-3", className)}>
      <h2 className="font-heading text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
        {title}
      </h2>
      {intro && <p className="text-base leading-relaxed text-muted-foreground">{intro}</p>}
    </div>
  );
}

import { SectionHeading } from "@/components/section-heading";
import { valueCards } from "@/lib/site-config";

// A plain ruled list instead of four identical icon cards: the content is
// four statements, so it reads as four statements.
export function ValueCards() {
  return (
    <section className="border-y border-border/60 bg-card/40">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
        <SectionHeading
          title="Why join Data Master Club"
          intro="Straightforward lessons and a community for people trying to break into or grow in data."
        />
        <dl className="grid gap-x-12 sm:grid-cols-2">
          {valueCards.map((card) => (
            <div key={card.title} className="border-t border-border py-6">
              <dt className="font-heading text-lg font-medium text-foreground">{card.title}</dt>
              <dd className="mt-2 max-w-md leading-relaxed text-muted-foreground">
                {card.description}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

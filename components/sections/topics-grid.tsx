import { SectionHeading } from "@/components/section-heading";
import { topics } from "@/lib/site-config";

export function TopicsGrid() {
  return (
    <section>
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
        <SectionHeading
          title="Topics covered"
          intro="The stack production data teams use today."
        />
        <ul className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-border bg-border sm:grid-cols-3 lg:grid-cols-5">
          {topics.map((topic) => (
            <li
              key={topic}
              className="bg-background px-4 py-5 font-heading text-base font-medium text-foreground sm:py-6"
            >
              {topic}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

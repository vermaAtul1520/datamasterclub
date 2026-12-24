import { DataTable } from "@/components/practice/data-table";
import { ScenarioSteps } from "@/components/practice/scenario-steps";
import type { Scenario } from "@/lib/scenarios";

export function ScenarioView({
  scenario: s,
  next,
}: {
  scenario: Scenario;
  next: { slug: string; title: string } | null;
}) {
  return (
    <div className="mt-2 grid gap-8 lg:grid-cols-2 lg:gap-14">
      <div className="min-w-0">
        <h1 className="title text-3xl sm:text-4xl">{s.title}</h1>
        <p className="mt-2 text-muted-foreground">
          {s.level}, {s.skill}
        </p>
        <p className="mt-4 text-xl leading-normal">{s.situation}</p>
        {s.facts && (
          <ul className="mt-5 list-disc space-y-1 pl-5 marker:text-margin">
            {s.facts.map((f) => (
              <li key={f}>{f}</li>
            ))}
          </ul>
        )}
        {s.evidence?.map((e) => (
          <figure key={e.label} className="mt-6 min-w-0">
            <figcaption className="mb-2 font-semibold">{e.label}</figcaption>
            {e.kind === "table" ? (
              <DataTable caption={e.label} columns={e.columns} rows={e.rows} />
            ) : (
              <pre
                tabIndex={0}
                className="overflow-x-auto rounded-md border bg-paper p-4 font-mono text-[0.875rem] leading-6 sm:text-[0.9375rem]"
              >
                {e.body}
              </pre>
            )}
          </figure>
        ))}
      </div>
      {/* key: moving to another problem starts it fresh */}
      <ScenarioSteps key={s.slug} scenario={s} next={next} />
    </div>
  );
}

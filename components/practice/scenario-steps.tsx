"use client";

import { useState } from "react";
import Link from "next/link";
import { track } from "@vercel/analytics";
import { Check, X } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { markSolved, useProgress } from "@/lib/progress";
import type { Scenario, Step } from "@/lib/scenarios";
import { cn } from "@/lib/utils";

const bestOf = (step: Step) => step.options.find((o) => o.verdict === "best");

// One decision at a time. Any option can be tapped, in any order, because
// reading why the others fall short is half the lesson.
export function ScenarioSteps({
  scenario,
  next,
}: {
  scenario: Scenario;
  next: { slug: string; title: string } | null;
}) {
  const { steps } = scenario;
  // picks[i] = options opened in step i, latest last
  const [picks, setPicks] = useState<number[][]>(() => steps.map(() => []));
  const { solved } = useProgress();

  const answered = (i: number, p = picks) => p[i].some((o) => steps[i].options[o].verdict === "best");
  const firstOpen = steps.findIndex((_, i) => !answered(i));
  const done = firstOpen === -1;

  function pick(step: number, option: number) {
    const nextPicks = picks.map((p, i) => (i === step ? [...p.filter((o) => o !== option), option] : p));
    setPicks(nextPicks);
    if (!done && steps.every((_, i) => answered(i, nextPicks))) {
      if (!solved.includes(scenario.slug)) track("question_solved", { slug: scenario.slug });
      markSolved(scenario.slug);
    }
  }

  return (
    <div className="min-w-0">
      {steps.map((step, i) => {
        if (!done && i > firstOpen) return null;
        const latest = picks[i].at(-1);
        return (
          <section key={step.ask} aria-label={`Decision ${i + 1} of ${steps.length}`} className={cn(i > 0 && "mt-10 border-t pt-8")}>
            <p className="text-muted-foreground tabular-nums">
              {i + 1} of {steps.length}
            </p>
            <h2 className="title mt-1 text-2xl">{step.ask}</h2>
            <ul className="mt-4 flex flex-col gap-2">
              {step.options.map((o, j) => {
                const opened = picks[i].includes(j);
                const best = opened && o.verdict === "best";
                return (
                  <li key={o.text}>
                    <button
                      type="button"
                      aria-pressed={opened}
                      onClick={() => pick(i, j)}
                      className={cn(
                        "flex min-h-13 w-full items-center gap-3 rounded-md border px-4 py-2.5 text-left text-lg leading-snug font-medium",
                        best
                          ? "border-foreground bg-marker"
                          : opened
                            ? "border-border bg-paper text-muted-foreground"
                            : "border-input bg-background hover:border-primary hover:text-primary"
                      )}
                    >
                      <span className="min-w-0 flex-1">{o.text}</span>
                      {best && <Check className="size-5 shrink-0" strokeWidth={3} aria-hidden="true" />}
                      {opened && o.verdict === "no" && (
                        <X className="size-5 shrink-0 text-destructive" strokeWidth={2.5} aria-hidden="true" />
                      )}
                    </button>
                    <div aria-live="polite">
                      {opened && (
                        <p className={cn("px-4 pt-2 pb-3", j !== latest && "text-muted-foreground")}>
                          <span className="font-semibold">
                            {o.verdict === "best" ? "Best answer. " : o.verdict === "okay" ? "Works, but there’s a better one. " : "Not this one. "}
                          </span>
                          {o.why}
                        </p>
                      )}
                    </div>
                  </li>
                );
              })}
            </ul>
          </section>
        );
      })}

      {done && (
        <section className="mt-10 border-t pt-8">
          {scenario.flow && (
            <>
              <h2 className="title text-2xl">Your design</h2>
              <ol className="mt-4 mb-8 flex flex-col">
                {scenario.flow.map((f, i) => (
                  <li key={f} className="flex flex-col items-start">
                    {i > 0 && <span className="ml-5 h-4 w-px bg-foreground" aria-hidden="true" />}
                    <span className="rounded-md border border-foreground bg-background px-4 py-2 font-medium">{f}</span>
                  </li>
                ))}
              </ol>
            </>
          )}
          <div className="tip">
            <h2 className="font-semibold">Remember this</h2>
            <p className="mt-1 font-hand text-lg leading-relaxed">{scenario.lesson}</p>
          </div>
          <h2 className="mt-8 text-lg font-semibold">An interviewer might ask next</h2>
          <ul className="mt-2 list-disc space-y-1.5 pl-5 marker:text-margin">
            {scenario.followUps.map((f) => (
              <li key={f}>{f}</li>
            ))}
          </ul>
          <Link href={next ? `/practice/${next.slug}` : "/practice"} className={cn(buttonVariants({ size: "lg" }), "mt-8 max-w-full")}>
            <span className="truncate">{next ? `Next: ${next.title}` : "All practice"}</span>
          </Link>
        </section>
      )}

      {!done && (
        <details className="mt-10 border-y">
          <summary className="flex min-h-12 items-center text-lg font-semibold hover:text-primary">Show the answers</summary>
          <dl className="pb-5">
            {steps.map((s) => {
              const best = bestOf(s);
              return (
                <div key={s.ask} className="mt-3">
                  <dt className="text-muted-foreground">{s.ask}</dt>
                  <dd className="mt-1">
                    <span className="font-semibold">{best?.text}.</span> {best?.why}
                  </dd>
                  {s.options
                    .filter((o) => o !== best)
                    .map((o) => (
                      <dd key={o.text} className="mt-2 border-l-2 pl-3 text-muted-foreground">
                        <span className="font-medium">{o.verdict === "okay" ? "Works, but not the best: " : "Not this: "}{o.text}.</span> {o.why}
                      </dd>
                    ))}
                </div>
              );
            })}
          </dl>
          <p className="pb-5">
            <span className="font-semibold">Remember:</span> {scenario.lesson}
          </p>
        </details>
      )}
    </div>
  );
}

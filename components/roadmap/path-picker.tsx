"use client";

import Link from "next/link";
import { setStart, useProgress } from "@/lib/progress";
import { stages, startPoints } from "@/lib/roadmap";
import { cn } from "@/lib/utils";

export function StartPicker() {
  const { start } = useProgress();
  const chosen = startPoints.find((s) => s.id === start);

  return (
    <div>
      <div className="flex flex-col gap-2 sm:flex-row sm:flex-wrap" role="group" aria-label="Where are you now?">
        {startPoints.map((s) => (
          <button
            key={s.id}
            type="button"
            aria-pressed={s.id === start}
            onClick={() => setStart(s.id)}
            className={cn(
              "min-h-12 rounded-md border px-4 text-left font-semibold transition-transform active:translate-y-px",
              s.id === start ? "border-foreground bg-marker" : "border-input bg-background hover:border-primary hover:text-primary"
            )}
          >
            {s.label}
          </button>
        ))}
      </div>
      <p className="mt-3 min-h-7 text-muted-foreground" aria-live="polite">
        {chosen ? chosen.note : "Pick one and the path marks where to begin."}
      </p>
    </div>
  );
}

/** Index of the stage the learner should begin at, or -1 if not chosen. */
export function useStartIndex() {
  const { start } = useProgress();
  const point = startPoints.find((s) => s.id === start);
  return point ? stages.findIndex((s) => s.id === point.stage) : -1;
}

export function PathPreview() {
  const startIndex = useStartIndex();

  return (
    <div>
      <StartPicker />
      <ol className="mt-5 border-t">
        {stages.map((s, i) => (
          <li key={s.id} className="border-b">
            <Link
              href={`/roadmap#${s.id}`}
              className="group grid min-h-14 grid-cols-[1.75rem_minmax(0,1fr)] items-baseline gap-x-3 py-3 sm:grid-cols-[1.75rem_15rem_minmax(0,1fr)]"
            >
              <span className="tabular-nums text-muted-foreground">{i + 1}</span>
              <span className="text-lg font-semibold leading-snug group-hover:text-primary">
                <span className={cn(i === startIndex && "marked")}>{s.title}</span>
              </span>
              <span className="col-start-2 leading-snug text-muted-foreground sm:col-start-3">
                {i === startIndex ? (
                  <span className="font-semibold text-foreground">Start here. </span>
                ) : i < startIndex ? (
                  "Revise. "
                ) : null}
                {s.why}
              </span>
            </Link>
          </li>
        ))}
      </ol>
    </div>
  );
}

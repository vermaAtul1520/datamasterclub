"use client";

import Link from "next/link";
import { Check } from "lucide-react";
import { useStartIndex } from "@/components/roadmap/path-picker";
import { toggleLearned, useProgress } from "@/lib/progress";
import { topicLabel } from "@/lib/site-config";
import { stages, topicKey, totalTopics } from "@/lib/roadmap";
import { cn } from "@/lib/utils";

const allKeys = new Set(stages.flatMap((s) => s.topics.map((t) => topicKey(s.id, t))));

export function RoadmapProgress() {
  const { learned } = useProgress();
  const n = learned.filter((k) => allKeys.has(k)).length;
  return (
    <p className="font-semibold tabular-nums">
      {n} of {totalTopics} topics ticked off
    </p>
  );
}

export function StageList({ practiceTitles }: { practiceTitles: Record<string, string> }) {
  const { learned } = useProgress();
  const startIndex = useStartIndex();

  return (
    <ol className="mx-auto max-w-6xl px-4 pb-14 sm:px-6 lg:pb-0">
      {stages.map((s, i) => {
        const done = s.topics.filter((t) => learned.includes(topicKey(s.id, t))).length;
        return (
          <li key={s.id} id={s.id} className="scroll-mt-16 lg:grid lg:grid-cols-[18rem_minmax(0,1fr)]">
            <div className="pt-12 lg:py-14 lg:pr-10">
              <div className="lg:sticky lg:top-28">
                {i === startIndex && <p className="mb-1 font-hand text-lg text-destructive">Start here</p>}
                <h2 className="title text-3xl">
                  <span className="mr-2 tabular-nums text-muted-foreground">{i + 1}.</span>
                  {s.title}
                </h2>
                <p className="mt-2 max-w-xl text-muted-foreground">{s.why}</p>
                <p className="mt-2 font-semibold tabular-nums">
                  <span className={cn(done === s.topics.length && "marked")}>
                    {done === s.topics.length ? "All done" : `${done} of ${s.topics.length} done`}
                  </span>
                </p>
              </div>
            </div>
            <div className="min-w-0 pt-5 lg:border-l lg:border-margin lg:py-14 lg:pl-12">
              <ul className="border-t sm:grid sm:grid-cols-2 sm:gap-x-8">
                {s.topics.map((t) => {
                  const key = topicKey(s.id, t);
                  const on = learned.includes(key);
                  return (
                    <li key={t} className="border-b">
                      <label className="flex min-h-13 cursor-pointer items-center gap-3 py-2 hover:text-primary">
                        <input
                          type="checkbox"
                          checked={on}
                          onChange={() => toggleLearned(key)}
                          className="peer sr-only"
                        />
                        <span
                          aria-hidden="true"
                          className={cn(
                            "flex size-6 shrink-0 items-center justify-center rounded-sm border peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-ring",
                            on ? "border-foreground bg-marker" : "border-input"
                          )}
                        >
                          {on && <Check className="size-4" strokeWidth={3} />}
                        </span>
                        <span className="text-lg leading-snug">{t}</span>
                      </label>
                    </li>
                  );
                })}
              </ul>

              <div className="mt-6 grid gap-6 sm:grid-cols-2 sm:gap-8">
                <div>
                  <h3 className="font-semibold">Build this</h3>
                  <p className="mt-1 text-muted-foreground">{s.build}</p>
                </div>
                <div className="tip">
                  <h3 className="font-semibold">You’re ready to move on when</h3>
                  <p className="mt-1 font-hand leading-relaxed">{s.ready}</p>
                </div>
              </div>

              <ul className="mt-5 flex flex-col sm:flex-row sm:flex-wrap sm:gap-x-6">
                {s.notes && (
                  <li>
                    <Link href={`/notes?topic=${encodeURIComponent(s.notes)}`} className="text-link inline-flex min-h-11 items-center">
                      Get the notes: {topicLabel(s.notes)}
                    </Link>
                  </li>
                )}
                {s.practice?.map((slug) => (
                  <li key={slug}>
                    <Link href={`/practice/${slug}`} className="text-link inline-flex min-h-11 items-center">
                      Practise: {practiceTitles[slug]}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </li>
        );
      })}
    </ol>
  );
}

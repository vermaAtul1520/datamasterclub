"use client";

import Link from "next/link";
import { Check } from "lucide-react";
import type { PracticeItem } from "@/lib/catalog";
import { useProgress } from "@/lib/progress";

export function QuestionList({ items }: { items: PracticeItem[] }) {
  const { solved } = useProgress();

  return (
    <ul className="border-t">
      {items.map((q) => {
        const done = solved.includes(q.slug);
        return (
          <li key={q.slug} className="border-b">
            <Link
              href={`/practice/${q.slug}`}
              className="group flex min-h-16 items-center gap-4 py-3 sm:min-h-14"
            >
              <span
                className={`flex size-6 shrink-0 items-center justify-center rounded-sm border ${
                  done ? "border-foreground bg-marker" : "border-input"
                }`}
              >
                {done && <Check className="size-4" strokeWidth={3} aria-hidden="true" />}
                <span className="sr-only">{done ? "Solved" : "Not solved yet"}</span>
              </span>
              <span className="min-w-0 flex-1 sm:flex sm:items-baseline sm:justify-between sm:gap-6">
                <span className="block text-lg font-semibold leading-snug group-hover:text-primary">{q.title}</span>
                <span className="block shrink-0 text-muted-foreground">
                  {q.level}, {q.skill}
                </span>
              </span>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}

export function SolvedCount({ total }: { total: number }) {
  const { solved } = useProgress();
  const n = Math.min(solved.length, total);
  return (
    <div>
      <p className="font-semibold tabular-nums">
        {n} of {total} solved
      </p>
      <div className="mt-2 h-3 max-w-60 rounded-sm border border-input bg-background" aria-hidden="true">
        <div
          className="h-full origin-left bg-marker transition-transform duration-300"
          style={{ transform: `scaleX(${n / total})` }}
        />
      </div>
    </div>
  );
}

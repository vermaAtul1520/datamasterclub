"use client";

import Link from "next/link";
import type { PracticeItem } from "@/lib/catalog";
import { useClientValue } from "@/lib/traffic-source";

// Same problem for everyone on a given (local) day, moving through the list.
export function TodaysQuestion({ items }: { items: PracticeItem[] }) {
  const day = useClientValue(() => {
    const now = new Date();
    return Math.floor(Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()) / 86_400_000);
  }, -1);
  const q = day < 0 ? null : items[day % items.length];

  return (
    <div className="sheet min-h-48">
      <h2 className="text-lg font-semibold leading-8 text-muted-foreground">Today’s problem</h2>
      {q && (
        <>
          <p className="text-2xl font-bold leading-8">{q.title}</p>
          <p>
            {q.level}, {q.skill}
          </p>
          <Link href={`/practice/${q.slug}`} className="text-link text-lg leading-8">
            Solve it
          </Link>
        </>
      )}
    </div>
  );
}

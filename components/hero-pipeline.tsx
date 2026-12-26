"use client";

import { useState } from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";

// Tap the guilty line. A short version of /practice/sales-doubled-overnight.
const lines = [
  { time: "02:00", text: "started", note: "Starting on time is fine. Keep reading." },
  { time: "02:01", text: "read 1200 orders", note: "1200 is a normal day. Nothing doubled yet." },
  { time: "02:02", text: "inserted 1200 rows", note: "This load was correct. So why are there 2400 rows?" },
  { time: "02:03", text: "connection lost, failed", note: "This set it off, but it didn’t add any rows. What happened next?" },
  { time: "02:08", text: "retrying", note: "Close. Retrying is normal. Look at what the retry did." },
  { time: "02:09", text: "read 1200 orders", note: "The same 1200 orders again. You’re very close." },
  { time: "02:10", text: "inserted 1200 rows", note: "Found it! The first 1200 were already saved, so now there are 2400.", guilty: true },
  { time: "02:10", text: "success", note: "It says success, and the numbers are wrong. Look further up." },
];

export function HeroPipeline() {
  const [picked, setPicked] = useState<number | null>(null);
  const line = picked === null ? null : lines[picked];

  return (
    <div className="sheet text-lg leading-8">
      <h2 className="text-2xl font-bold leading-8">Sales doubled overnight. Nobody sold more.</h2>
      <p className="text-muted-foreground">Tap the line in the log that caused it.</p>

      <ol className="mt-8 font-mono text-[0.9375rem]">
        {lines.map((l, i) => (
          <li key={i}>
            <button
              type="button"
              aria-pressed={picked === i}
              onClick={() => setPicked(i)}
              className={cn(
                "-mx-2 flex h-8 w-[calc(100%+1rem)] items-center gap-3 rounded-sm px-2 text-left whitespace-nowrap sm:gap-5",
                picked === i ? (l.guilty ? "bg-marker font-semibold" : "bg-secondary") : "hover:bg-secondary"
              )}
            >
              <span className="text-muted-foreground">{l.time}</span>
              {l.text}
            </button>
          </li>
        ))}
      </ol>

      {/* Height is reserved so nothing below moves when the answer appears. */}
      <div className="mt-8 min-h-32 sm:min-h-24" aria-live="polite">
        {line ? (
          <p className={cn("font-hand", line.guilty ? "text-correct" : "text-destructive")}>{line.note}</p>
        ) : (
          <p className="font-hand text-muted-foreground">It’s 9 am, and the sales head wants to know why.</p>
        )}
        {line?.guilty && (
          <Link href="/practice/sales-doubled-overnight" className="text-link">
            Now fix it
          </Link>
        )}
      </div>
    </div>
  );
}

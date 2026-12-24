"use client";

import { useState } from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";

const orders = [
  { customer: "Asha", amount: 400 },
  { customer: "Asha", amount: 350 },
  { customer: "Asha", amount: 300 },
  { customer: "Ravi", amount: 900 },
  { customer: "Ravi", amount: 500 },
  { customer: "Meera", amount: 1200 },
];

type Fn = "SUM" | "COUNT" | "MAX";

const fns: Record<Fn, { apply: (amounts: number[]) => number; note: string }> = {
  SUM: {
    apply: (a) => a.reduce((x, y) => x + y, 0),
    note: "Correct! Ravi’s two orders add up to the most.",
  },
  COUNT: {
    apply: (a) => a.length,
    note: "This counts orders. Asha ordered most often, but didn’t spend the most.",
  },
  MAX: {
    apply: (a) => Math.max(...a),
    note: "This finds the biggest single order. We want each person’s total.",
  },
};

function run(fn: Fn) {
  const names = [...new Set(orders.map((o) => o.customer))];
  return names
    .map((customer) => ({
      customer,
      answer: fns[fn].apply(orders.filter((o) => o.customer === customer).map((o) => o.amount)),
    }))
    .sort((a, b) => b.answer - a.answer);
}

// A one-tap SQL question: fill the blank, see what the query returns. All
// three choices are valid SQL and each puts a different person on top.
export function HeroQuestion() {
  const [picked, setPicked] = useState<Fn | null>(null);
  const correct = picked === "SUM";

  return (
    <div className="sheet text-lg leading-8">
      <h2 className="text-2xl font-bold leading-8">Who spent the most in total?</h2>

      <div className="mt-8 grid grid-cols-[minmax(0,1fr)] items-start gap-8 sm:grid-cols-[9.5rem_minmax(0,1fr)]">
        <table className="w-full max-w-48 text-left leading-8">
          <caption className="text-left font-mono text-sm leading-8 text-muted-foreground">orders</caption>
          <thead>
            <tr className="font-semibold">
              <th scope="col" className="p-0">customer</th>
              <th scope="col" className="p-0 text-right">amount</th>
            </tr>
          </thead>
          <tbody className="tabular-nums">
            {orders.map((o, i) => (
              <tr key={i}>
                <td className="p-0">{o.customer}</td>
                <td className="p-0 text-right">{o.amount}</td>
              </tr>
            ))}
          </tbody>
        </table>

        <div>
          <pre className="font-mono text-[0.9375rem] leading-8">
            <span className="sql-kw">SELECT</span> customer,{"\n"}
            {"       "}
            <span
              className={cn(
                "inline-block w-[7ch] text-center font-semibold",
                picked ? "bg-marker" : "border-b-2 border-dashed border-primary leading-6"
              )}
            >
              {picked ?? <span className="sr-only">blank</span>}
              {!picked && "\u00a0"}
            </span>
            (amount){"\n"}
            <span className="sql-kw">FROM</span> orders{"\n"}
            <span className="sql-kw">GROUP BY</span> customer{"\n"}
            <span className="sql-kw">ORDER BY</span> 2 <span className="sql-kw">DESC</span>;
          </pre>

          <div className="mt-8" role="group" aria-label="Fill the blank">
            <p className="font-semibold leading-8">Tap to fill the blank</p>
            <div className="flex h-16 items-center gap-2">
              {(Object.keys(fns) as Fn[]).map((fn) => (
                <button
                  key={fn}
                  type="button"
                  aria-pressed={picked === fn}
                  onClick={() => setPicked(fn)}
                  className={cn(
                    "h-12 min-w-20 rounded-md border px-3 font-mono text-base font-semibold transition-transform active:translate-y-px",
                    picked === fn
                      ? "border-foreground bg-marker"
                      : "border-input bg-background text-primary hover:border-primary"
                  )}
                >
                  {fn}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Height is reserved so nothing below moves when the answer appears. */}
      <div className="mt-8 min-h-40 sm:min-h-32" aria-live="polite">
        {picked ? (
          <div className="grid sm:grid-cols-[9.5rem_minmax(0,1fr)] sm:gap-8">
            <ol className="flex flex-wrap gap-x-4 tabular-nums sm:block" aria-label="Query result">
              {run(picked).map((r, i) => (
                <li key={r.customer} className="flex gap-2 sm:max-w-48 sm:justify-between">
                  <span className={cn(i === 0 && "marked font-semibold")}>{r.customer}</span>
                  <span className={cn(i === 0 && "font-semibold")}>{r.answer}</span>
                </li>
              ))}
            </ol>
            <div>
              <p className={cn("font-hand", correct ? "text-correct" : "text-destructive")}>
                {fns[picked].note}
              </p>
              {correct && (
                <Link href="/practice" className="text-link">
                  Try a full question
                </Link>
              )}
            </div>
          </div>
        ) : (
          <p className="font-hand text-muted-foreground">Each choice puts a different person on top.</p>
        )}
      </div>
    </div>
  );
}

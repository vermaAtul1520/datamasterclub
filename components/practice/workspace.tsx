"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { track } from "@vercel/analytics";
import { Check, Loader2, Play, RotateCcw } from "lucide-react";
import { DataTable } from "@/components/practice/data-table";
import { highlightSql, SqlEditor } from "@/components/practice/sql-editor";
import { useSqlRunner, type RunOutcome } from "@/components/practice/use-sql-runner";
import { Button, buttonVariants } from "@/components/ui/button";
import { compareResults, setupSql, type Question } from "@/lib/practice";
import { markSolved, useProgress } from "@/lib/progress";

export function Workspace({
  question,
  columns,
  next,
}: {
  question: Question;
  columns: string[];
  next: { slug: string; title: string } | null;
}) {
  const [sql, setSql] = useState(question.starter);
  const [outcome, setOutcome] = useState<RunOutcome | null>(null);
  const { run, status } = useSqlRunner();
  const { solved } = useProgress();
  const resultRef = useRef<HTMLDivElement>(null);

  const busy = status !== "idle";
  const verdict =
    outcome?.kind === "result" ? compareResults(outcome.result, outcome.expected, question.ordered) : null;

  async function handleRun() {
    if (busy || !sql.trim()) return;
    const out = await run({ setup: setupSql(question.dataset), query: sql, solution: question.solution });
    setOutcome(out);
    if (out.kind === "result" && compareResults(out.result, out.expected, question.ordered).ok) {
      if (!solved.includes(question.slug)) track("question_solved", { slug: question.slug });
      markSolved(question.slug);
    }
    // On phones the result can land below the fold.
    requestAnimationFrame(() => resultRef.current?.scrollIntoView({ block: "nearest" }));
  }

  return (
    <div className="min-w-0">
      <SqlEditor value={sql} onChange={setSql} onRun={handleRun} columns={columns} />

      <div className="mt-3 flex items-center gap-2">
        <Button size="lg" onClick={handleRun} disabled={busy || !sql.trim()} aria-busy={busy} className="flex-1 sm:min-w-40 sm:flex-none">
          {busy ? (
            <Loader2 className="size-5 animate-spin" aria-hidden="true" />
          ) : (
            <Play className="size-5" aria-hidden="true" />
          )}
          {status === "loading" ? "Starting…" : status === "running" ? "Running…" : "Run"}
        </Button>
        <Button
          size="lg"
          variant="outline"
          onClick={() => {
            setSql(question.starter);
            setOutcome(null);
          }}
          disabled={busy || (sql === question.starter && !outcome)}
        >
          <RotateCcw className="size-5" aria-hidden="true" />
          Reset
        </Button>
        <span className="ml-2 hidden text-muted-foreground lg:inline">or press Ctrl&nbsp;+&nbsp;Enter</span>
      </div>

      <div ref={resultRef} aria-live="polite" className="scroll-mt-20 scroll-mb-24">
        {outcome?.kind === "error" && (
          <div className="mt-6">
            <p className="text-lg font-semibold text-destructive">The query didn’t run</p>
            <p className="mt-1 font-mono text-[0.9375rem] break-words">{outcome.message}</p>
          </div>
        )}
        {outcome?.kind === "result" && verdict && (
          <div className="mt-6">
            {verdict.ok ? (
              <div className="flex flex-wrap items-center justify-between gap-3">
                <p className="flex items-center gap-2 text-xl font-bold">
                  <Check className="size-6 text-correct" strokeWidth={3} aria-hidden="true" />
                  <span className="marked">Correct</span>
                </p>
                <Link href={next ? `/practice/${next.slug}` : "/practice"} className={buttonVariants()}>
                  {next ? `Next: ${next.title}` : "All questions"}
                </Link>
              </div>
            ) : (
              <p className="text-lg">
                <span className="font-semibold">Not yet.</span> {verdict.reason}
              </p>
            )}
            {verdict.ok && <p className="mt-3 max-w-prose text-muted-foreground">{question.why}</p>}
            {outcome.result.rows.length > 0 && (
              <div className="mt-4">
                <DataTable caption="Your result" columns={outcome.result.columns} rows={outcome.result.rows} />
                {outcome.result.total > outcome.result.rows.length && (
                  <p className="mt-2 text-muted-foreground">
                    Showing the first {outcome.result.rows.length} of {outcome.result.total} rows.
                  </p>
                )}
              </div>
            )}
          </div>
        )}
      </div>

      <div className="mt-8 border-t">
        <details className="group border-b">
          <summary className="flex min-h-12 items-center text-lg font-semibold hover:text-primary">Show a hint</summary>
          <p className="tip mb-4 font-hand text-lg leading-relaxed">{question.hint}</p>
        </details>
        <details className="border-b">
          <summary className="flex min-h-12 items-center text-lg font-semibold hover:text-primary">Show the answer</summary>
          <pre className="overflow-x-auto rounded-md border bg-paper p-4 font-mono text-[0.9375rem] leading-7">
            {highlightSql(question.solution)}
          </pre>
          <p className="mt-3 mb-5 max-w-prose text-muted-foreground">{question.why}</p>
        </details>
      </div>
    </div>
  );
}

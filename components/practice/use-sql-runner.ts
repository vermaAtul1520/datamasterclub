"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { ResultSet } from "@/lib/practice";

export type RunOutcome =
  | { kind: "result"; result: ResultSet; expected: ResultSet }
  | { kind: "error"; message: string };

const TIME_LIMIT_MS = 5000;

// Owns the SQL worker (public/sql/runner.js). The engine (~700 KB, cached
// after that) is fetched on the first run, so just reading a question is light.
export function useSqlRunner() {
  const worker = useRef<Worker | null>(null);
  const cancel = useRef<(() => void) | null>(null);
  const nextId = useRef(0);
  const [status, setStatus] = useState<"idle" | "loading" | "running">("idle");

  const stop = useCallback(() => {
    worker.current?.terminate();
    worker.current = null;
  }, []);

  useEffect(
    () => () => {
      cancel.current?.();
      stop();
    },
    [stop]
  );

  const run = useCallback(
    (input: { setup: string; query: string; solution: string }) =>
      new Promise<RunOutcome>((resolve) => {
        const w = (worker.current ??= new Worker("/sql/runner.js"));
        const id = ++nextId.current;
        let timer: ReturnType<typeof setTimeout> | undefined;
        setStatus("loading");

        const finish = (outcome: RunOutcome) => {
          clearTimeout(timer);
          cancel.current = null;
          setStatus("idle");
          resolve(outcome);
        };
        const failToLoad = () => {
          stop();
          finish({ kind: "error", message: "The SQL engine didn’t load. Check your connection and run it again." });
        };
        cancel.current = () => clearTimeout(timer);

        w.onerror = failToLoad;
        w.onmessage = ({ data }) => {
          if (data.id !== id) return;
          if (data.loadError) return failToLoad();
          if (data.started) {
            setStatus("running");
            timer = setTimeout(() => {
              stop();
              finish({
                kind: "error",
                message: "Stopped after 5 seconds. Look for a join with no condition, or a recursive query that never ends.",
              });
            }, TIME_LIMIT_MS);
            return;
          }
          finish(
            data.error
              ? { kind: "error", message: data.error }
              : { kind: "result", result: data.result, expected: data.expected }
          );
        };
        w.postMessage({ id, ...input });
      }),
    [stop]
  );

  return { run, status };
}

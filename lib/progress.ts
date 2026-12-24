"use client";

import { useSyncExternalStore } from "react";

// Learner progress, kept only in this browser (no login yet). When accounts
// arrive, sync this one object to the user's row.
export type Progress = { solved: string[]; learned: string[]; start: string | null };

const KEY = "dmc_progress_v1";
const EMPTY: Progress = { solved: [], learned: [], start: null };
const listeners = new Set<() => void>();
let cache: Progress | null = null;

const strings = (v: unknown) =>
  Array.isArray(v) ? v.filter((x): x is string => typeof x === "string") : [];

function read(): Progress {
  if (cache) return cache;
  try {
    const raw = JSON.parse(localStorage.getItem(KEY) || "null");
    cache = raw
      ? {
          solved: strings(raw.solved),
          learned: strings(raw.learned),
          start: typeof raw.start === "string" ? raw.start : null,
        }
      : EMPTY;
  } catch {
    cache = EMPTY;
  }
  return cache;
}

function write(next: Progress) {
  cache = next;
  try {
    localStorage.setItem(KEY, JSON.stringify(next));
  } catch {}
  listeners.forEach((l) => l());
}

function subscribe(listener: () => void) {
  const onStorage = (e: StorageEvent) => {
    if (e.key === KEY) {
      cache = null;
      listener();
    }
  };
  listeners.add(listener);
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", onStorage);
  };
}

export function useProgress() {
  return useSyncExternalStore(subscribe, read, () => EMPTY);
}

export function markSolved(slug: string) {
  const p = read();
  if (!p.solved.includes(slug)) write({ ...p, solved: [...p.solved, slug] });
}

export function toggleLearned(key: string) {
  const p = read();
  write({
    ...p,
    learned: p.learned.includes(key) ? p.learned.filter((k) => k !== key) : [...p.learned, key],
  });
}

export function setStart(id: string) {
  write({ ...read(), start: id });
}

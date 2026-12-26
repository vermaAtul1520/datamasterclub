"use client";

import { Suspense, useEffect, useMemo, useRef, useState, type FormEvent } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { track } from "@vercel/analytics";
import { Check, Loader2, Plus } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { ThankYouPanel } from "@/components/thank-you-panel";
import { fallbackTopics, topicLabel } from "@/lib/site-config";
import { captureAttribution, useAttribution } from "@/lib/traffic-source";
import { isValidEmail } from "@/lib/validate-email";
import { cn } from "@/lib/utils";

type Errors = { topics?: string; fullName?: string; email?: string };

const COLLAPSED = 16;
const same = (a: string, b: string) => a.toLowerCase() === b.toLowerCase();
const inputClass = "h-12 rounded-md border-input bg-background px-3.5 text-lg md:text-lg";

// /notes?topic=Python (from the roadmap) arrives with that topic picked.
export function NotesForm() {
  return (
    <Suspense fallback={<div className="min-h-[34rem]" />}>
      <FormFromUrl />
    </Suspense>
  );
}

function FormFromUrl() {
  const topic = useSearchParams().get("topic")?.trim().slice(0, 60) || "";
  // Keyed so moving between two ?topic= links starts from the new topic.
  return <Form key={topic} initialTopic={topic} />;
}

function Form({ initialTopic }: { initialTopic: string }) {
  const [topics, setTopics] = useState<string[] | null>(null); // null = still loading
  const [selected, setSelected] = useState<string[]>(initialTopic ? [initialTopic] : []);
  const [query, setQuery] = useState("");
  const [showAll, setShowAll] = useState(false);
  const [errors, setErrors] = useState<Errors>({});
  const [failure, setFailure] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState<{ listed: string[]; unlisted: string[] } | null>(null);
  const submittingRef = useRef(false); // state is async: a fast double tap could slip through
  const topicsRef = useRef<HTMLInputElement>(null);
  const attribution = useAttribution();

  useEffect(() => {
    let cancelled = false;
    fetch("/api/topics")
      .then((r) => r.json())
      .then((d) => {
        if (!cancelled) setTopics(Array.isArray(d.topics) && d.topics.length ? d.topics : fallbackTopics);
      })
      .catch(() => !cancelled && setTopics(fallbackTopics));
    return () => {
      cancelled = true;
    };
  }, []);

  // The sheet's own spelling wins over whatever the link said.
  const picked = useMemo(
    () => selected.map((s) => topics?.find((t) => same(t, s)) ?? s),
    [selected, topics]
  );
  const isPicked = (t: string) => picked.some((p) => same(p, t));

  const q = query.trim();
  // Topics the learner typed themselves stay visible as chips.
  const all = topics ? [...picked.filter((p) => !topics.some((t) => same(t, p))), ...topics] : [];
  const matches = q ? all.filter((t) => t.toLowerCase().includes(q.toLowerCase())) : all;
  const visible = q || showAll ? matches : matches.filter((t, i) => i < COLLAPSED || isPicked(t));
  const hidden = matches.length - visible.length;
  const canAdd = q.length > 1 && !all.some((t) => same(t, q));

  function toggle(topic: string) {
    setErrors((e) => ({ ...e, topics: undefined }));
    setSelected((cur) => (cur.some((p) => same(p, topic)) ? cur.filter((p) => !same(p, topic)) : [...cur, topic]));
  }

  function addTyped() {
    if (canAdd) toggle(q.slice(0, 60));
    else if (matches.length === 1 && !isPicked(matches[0])) toggle(matches[0]);
    setQuery("");
  }

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (submittingRef.current) return;
    setFailure(null);

    const form = e.currentTarget;
    const data = new FormData(form);
    const fullName = String(data.get("fullName") || "").trim();
    const email = String(data.get("email") || "").trim();

    const next: Errors = {};
    if (!picked.length) next.topics = "Pick at least one topic.";
    if (!fullName) next.fullName = "Enter your name.";
    if (!isValidEmail(email)) next.email = "Enter an email like name@gmail.com.";
    setErrors(next);
    if (next.topics) return topicsRef.current?.focus();
    if (next.fullName || next.email) {
      (form.elements.namedItem(next.fullName ? "fullName" : "email") as HTMLInputElement)?.focus();
      return;
    }

    submittingRef.current = true;
    setLoading(true);
    const pdf = picked.join(", ");
    const attr = attribution ?? captureAttribution();

    try {
      const res = await fetch("/api/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...attr, fullName, email, pdf, note: String(data.get("note") || "").trim(), company: data.get("dmc_hp") || "" }),
        // Slightly longer than the server's own 20s limit, so its error message wins.
        signal: AbortSignal.timeout(22000),
      });
      const result = await res.json().catch(() => ({}));
      if (!res.ok) {
        track("signup_failed", { status: res.status });
        setFailure(result.error || "We couldn’t send your request. Please try again.");
        return;
      }
      track("notes_requested", { topics: picked.length, source: attr.source });
      const listed = picked.filter((p) => topics?.some((t) => same(t, p)));
      setSent({ listed, unlisted: picked.filter((p) => !listed.includes(p)) });
    } catch (err) {
      setFailure(
        err instanceof Error && err.name === "TimeoutError"
          ? "This is taking too long. Please try again in a minute."
          : "We couldn’t reach the server. Check your connection and try again."
      );
    } finally {
      submittingRef.current = false;
      setLoading(false);
    }
  }

  if (sent) return <ThankYouPanel {...sent} source={attribution?.source ?? "direct"} />;

  return (
    <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-7">
      <fieldset className="min-w-0">
        <legend className="text-lg font-semibold">Which topics?</legend>

        <div className="mt-3 flex max-w-md gap-2">
          <Input
            ref={topicsRef}
            type="text"
            inputMode="search"
            enterKeyHint="done"
            autoComplete="off"
            aria-label="Search topics or type your own"
            aria-invalid={!!errors.topics}
            aria-describedby={errors.topics ? "topics-error" : undefined}
            placeholder="Search, or type your own…"
            value={query}
            maxLength={60}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => {
              if (e.key !== "Enter") return;
              e.preventDefault(); // Enter here picks a topic, it doesn't send the form
              addTyped();
            }}
            className={inputClass}
          />
        </div>

        <div className="mt-3 flex min-h-40 flex-wrap content-start gap-2 sm:min-h-28" aria-busy={!topics}>
          {!topics && <p className="text-muted-foreground">Loading topics…</p>}
          {visible.map((t) => {
            const on = isPicked(t);
            return (
              <button
                key={t}
                type="button"
                aria-pressed={on}
                onClick={() => toggle(t)}
                className={cn(
                  "inline-flex min-h-11 max-w-full items-center gap-1.5 rounded-md border px-3.5 text-left font-medium transition-transform active:translate-y-px",
                  on ? "border-foreground bg-marker" : "border-input bg-background hover:border-primary hover:text-primary"
                )}
              >
                {on && <Check className="size-4 shrink-0" strokeWidth={3} aria-hidden="true" />}
                {topicLabel(t)}
              </button>
            );
          })}
          {canAdd && topics && (
            <button
              type="button"
              onClick={addTyped}
              className="inline-flex min-h-11 max-w-full items-center gap-1.5 rounded-md border border-dashed border-primary px-3.5 font-medium text-primary"
            >
              <Plus className="size-4 shrink-0" aria-hidden="true" />
              <span className="truncate">Ask for “{q}”</span>
            </button>
          )}
          {hidden > 0 && (
            <button type="button" onClick={() => setShowAll(true)} className="text-link min-h-11 px-2">
              Show {hidden} more
            </button>
          )}
        </div>
        {errors.topics && (
          <p id="topics-error" role="alert" className="mt-2 font-medium text-destructive">
            {errors.topics}
          </p>
        )}
      </fieldset>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="fullName" className="mb-1.5 block text-lg font-semibold">
            Your name
          </label>
          <Input
            id="fullName"
            name="fullName"
            autoComplete="name"
            enterKeyHint="next"
            aria-invalid={!!errors.fullName}
            aria-describedby={errors.fullName ? "name-error" : undefined}
            onChange={() => errors.fullName && setErrors((x) => ({ ...x, fullName: undefined }))}
            className={inputClass}
          />
          {errors.fullName && (
            <p id="name-error" className="mt-1.5 font-medium text-destructive">
              {errors.fullName}
            </p>
          )}
        </div>
        <div>
          <label htmlFor="email" className="mb-1.5 block text-lg font-semibold">
            Email
          </label>
          <Input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            spellCheck={false}
            enterKeyHint="send"
            aria-invalid={!!errors.email}
            aria-describedby={errors.email ? "email-error" : undefined}
            onBlur={(e) => {
              const v = e.target.value.trim();
              if (v && !isValidEmail(v)) setErrors((x) => ({ ...x, email: "Enter an email like name@gmail.com." }));
            }}
            onChange={() => errors.email && setErrors((x) => ({ ...x, email: undefined }))}
            className={inputClass}
          />
          {errors.email && (
            <p id="email-error" className="mt-1.5 font-medium text-destructive">
              {errors.email}
            </p>
          )}
        </div>
      </div>

      <details>
        <summary className="inline-flex min-h-11 items-center text-muted-foreground underline underline-offset-4 hover:text-primary">
          Already sent a UPI contribution?
        </summary>
        <label htmlFor="note" className="mt-2 mb-1.5 block font-semibold">
          Payment note (optional)
        </label>
        <Input id="note" name="note" autoComplete="off" placeholder="Paid ₹49 by GPay…" className={cn(inputClass, "max-w-md")} />
      </details>

      {/* Honeypot: hidden from people, bots tick it. Keep it a checkbox: autofill
          wrote into the text box that was here, whatever its name, and real
          signups were dropped as spam. */}
      <input
        type="checkbox"
        name="dmc_hp"
        tabIndex={-1}
        autoComplete="off"
        className="absolute left-[-9999px] h-0 w-0 opacity-0"
        aria-hidden="true"
      />

      <div>
        <Button type="submit" size="lg" disabled={loading} aria-busy={loading} className="w-full sm:w-auto sm:min-w-60">
          {loading ? (
            <>
              <Loader2 className="size-5 animate-spin" aria-hidden="true" />
              Sending…
            </>
          ) : picked.length > 1 ? (
            `Send me ${picked.length} PDFs`
          ) : (
            "Send me the PDF"
          )}
        </Button>
        <p className="mt-3 text-muted-foreground">
          We use your email to send the notes you ask for. <Link href="/privacy" className="text-link">Privacy</Link>
        </p>
        <p role="alert" className={cn("font-medium text-destructive", failure && "mt-3")}>
          {failure}
        </p>
      </div>
    </form>
  );
}

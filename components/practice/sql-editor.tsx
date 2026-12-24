"use client";

import { useRef, type KeyboardEvent } from "react";
import { cn } from "@/lib/utils";

const TOKEN =
  /(--[^\n]*)|('(?:[^']|'')*'?)|\b(\d+(?:\.\d+)?)\b|\b(SELECT|DISTINCT|FROM|WHERE|GROUP|ORDER|BY|HAVING|LIMIT|OFFSET|JOIN|LEFT|RIGHT|FULL|INNER|OUTER|CROSS|ON|USING|AS|AND|OR|NOT|IN|IS|NULL|LIKE|BETWEEN|EXISTS|CASE|WHEN|THEN|ELSE|END|WITH|RECURSIVE|UNION|ALL|EXCEPT|INTERSECT|OVER|PARTITION|ROWS|RANGE|PRECEDING|FOLLOWING|CURRENT|ROW|UNBOUNDED|ASC|DESC|VALUES)\b/gi;

export function highlightSql(sql: string) {
  const out: React.ReactNode[] = [];
  let last = 0;
  for (const m of sql.matchAll(TOKEN)) {
    if (m.index > last) out.push(sql.slice(last, m.index));
    const cls = m[1] ? "sql-com" : m[2] ? "sql-str" : m[3] ? "sql-num" : "sql-kw";
    out.push(
      <span key={m.index} className={cls}>
        {m[0]}
      </span>
    );
    last = m.index + m[0].length;
  }
  out.push(sql.slice(last));
  return out;
}

const KEYS = ["SELECT", "FROM", "WHERE", "JOIN", "ON", "GROUP BY", "ORDER BY", "DESC", "SUM()", "COUNT(*)", "OVER ()", "PARTITION BY", "AS", ",", "*", "=", ">", "<", "'", "(", ")"];

// A plain textarea with coloured text drawn underneath: native selection,
// undo, paste and screen-reader support, no editor library to download.
export function SqlEditor({
  value,
  onChange,
  onRun,
  columns,
}: {
  value: string;
  onChange: (v: string) => void;
  onRun: () => void;
  columns: string[];
}) {
  const ref = useRef<HTMLTextAreaElement>(null);
  const layer =
    "col-start-1 row-start-1 min-h-56 w-full whitespace-pre-wrap break-words p-4 font-mono text-base leading-7 [tab-size:2]";

  function insert(text: string) {
    const el = ref.current;
    if (!el) return;
    const { selectionStart: a, selectionEnd: b } = el;
    const before = value.slice(0, a);
    const isWord = /\w/.test(text[0]);
    const lead = isWord && before && !/[\s(.]$/.test(before) ? " " : "";
    const trail = /\w$/.test(text) && !/^\s/.test(value.slice(b)) ? " " : "";
    el.focus();
    el.setRangeText(lead + text + trail, a, b, "end");
    // "SUM()" and "OVER ()" leave the cursor between the brackets.
    if (text.endsWith("()")) el.selectionStart = el.selectionEnd = el.selectionEnd - 1;
    onChange(el.value);
  }

  function onKeyDown(e: KeyboardEvent) {
    if (e.key === "Enter" && (e.ctrlKey || e.metaKey)) {
      e.preventDefault();
      onRun();
    }
  }

  const chip =
    "h-11 shrink-0 rounded-md border border-input bg-background px-3 font-mono text-[0.9375rem] font-medium active:bg-marker";

  return (
    <div>
      <div className="grid rounded-md border border-input bg-background focus-within:border-ring focus-within:ring-2 focus-within:ring-ring/40">
        <pre aria-hidden="true" className={cn(layer, "pointer-events-none")}>
          {highlightSql(value)}
          {"\n"}
        </pre>
        <textarea
          ref={ref}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onKeyDown={onKeyDown}
          aria-label="Your SQL query"
          spellCheck={false}
          autoCapitalize="off"
          autoCorrect="off"
          autoComplete="off"
          className={cn(layer, "resize-none overflow-hidden bg-transparent text-transparent caret-foreground outline-none")}
        />
      </div>

      {/* Phone keyboards hide SQL's punctuation, so offer it one tap away. */}
      <div className="mt-2 flex flex-col gap-2 lg:hidden" role="group" aria-label="Insert SQL">
        {[columns, KEYS].map((row, i) => (
          <div key={i} className="no-scrollbar -mx-4 flex gap-1.5 overflow-x-auto px-4 sm:mx-0 sm:px-0">
            {row.map((k) => (
              <button
                key={k}
                type="button"
                onPointerDown={(e) => e.preventDefault()} // keep the keyboard open
                onClick={() => insert(k)}
                className={cn(chip, i === 1 && "text-primary")}
              >
                {k}
              </button>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

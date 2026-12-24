import { questions } from "@/lib/practice";
import { scenarios } from "@/lib/scenarios";

// Everything on /practice, whatever its format, grouped by area.
export type AreaId = "pipelines" | "design" | "sql";
export type PracticeItem = { slug: string; title: string; level: string; skill: string; area: AreaId };

export const areas: { id: AreaId; title: string; intro: string }[] = [
  {
    id: "pipelines",
    title: "Fix the pipeline",
    intro: "Something broke. Read the logs and code, find the cause and choose the fix.",
  },
  {
    id: "design",
    title: "System design",
    intro: "Choose how to build it, and see what each choice costs you.",
  },
  { id: "sql", title: "SQL", intro: "Write a query, run it on sample tables and check the result." },
];

const brief = (area: AreaId) => (x: Omit<PracticeItem, "area">): PracticeItem => ({
  slug: x.slug,
  title: x.title,
  level: x.level,
  skill: x.skill,
  area,
});

export const practiceItems: PracticeItem[] = [
  ...scenarios.map((s) => brief(s.area)(s)),
  ...questions.map(brief("sql")),
];

export const itemsIn = (area: AreaId) => practiceItems.filter((i) => i.area === area);
export const getItem = (slug: string) => practiceItems.find((i) => i.slug === slug);

/** The next one in the same area, or null at the end. */
export function nextItem(slug: string) {
  const item = getItem(slug);
  if (!item) return null;
  const list = itemsIn(item.area);
  return list[list.indexOf(item) + 1] ?? null;
}

/** All items with the areas mixed, so "today's problem" changes subject daily. */
export const dailyOrder: PracticeItem[] = (() => {
  const lists = areas.map((a) => [...itemsIn(a.id)]);
  const out: PracticeItem[] = [];
  while (lists.some((l) => l.length)) for (const l of lists) if (l.length) out.push(l.shift()!);
  return out;
})();

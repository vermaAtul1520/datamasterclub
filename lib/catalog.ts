import { questions } from "@/lib/practice";
import { stages } from "@/lib/roadmap";
import { scenarios } from "@/lib/scenarios";

// Everything on /practice, whatever its format, grouped by area.
export type AreaId = "pipelines" | "design" | "sql";
export type PracticeItem = { slug: string; title: string; level: string; skill: string; area: AreaId };

export type Area = {
  id: AreaId;
  title: string;
  intro: string;
  /** The area's own page. */
  path: string;
  heading: string;
  lead: string;
  seo: { title: string; description: string };
  tips: string[];
};

export const areas: Area[] = [
  {
    id: "pipelines",
    title: "Fix the pipeline",
    intro: "Something broke. Read the logs and code, find the cause and choose the fix.",
    path: "/practice/pipelines",
    heading: "Data pipeline problems",
    lead: "Pipelines that broke in ways you’ll meet at work: a retry that loads twice, a renamed field, a skewed join, a bill that jumps. Each one gives you the evidence and asks for the cause and the fix.",
    seo: {
      title: "Data pipeline problems: Airflow, Spark, Kafka, BigQuery",
      description: "Practise debugging data pipelines. Read the logs, code and tables from Airflow, Spark, Kafka, BigQuery and AI systems, then find the cause and the fix.",
    },
    tips: [
      "Read the evidence before the options. Say out loud what you think went wrong, then look.",
      "Open the wrong answers too. Interviewers often ask why you wouldn’t choose something.",
      "For each fix, ask what happens if it runs twice, and how you’d repair the days already affected.",
    ],
  },
  {
    id: "design",
    title: "System design",
    intro: "Choose how to build it, and see what each choice costs you.",
    path: "/practice/system-design",
    heading: "Data engineering system design questions",
    lead: "Four systems to design, one decision at a time: a nightly batch report, live tracking, a copy of a busy database and an AI assistant over company documents.",
    seo: {
      title: "Data engineering system design interview questions",
      description: "Practise data engineering system design: batch and streaming pipelines, Kafka, change data capture and RAG. Make each decision and see the trade-offs explained.",
    },
    tips: [
      "Start with three questions: when does the data arrive, how fresh must it be, and who uses it?",
      "Choose the simplest design that meets those needs. Add a tool only when you can say what breaks without it.",
      "Finish every design with late data, duplicate data and deleted data. Follow-up questions usually go there.",
    ],
  },
  {
    id: "sql",
    title: "SQL",
    intro: "Write a query, run it on sample tables and check the result.",
    path: "/practice/sql",
    heading: "SQL interview questions for data engineers",
    lead: "Questions you answer by writing SQL, not by reading it. The tables are on the page, your query runs in the browser, and the result is checked for you. Each has a hint and an answer.",
    seo: {
      title: "SQL interview questions for data engineers, with answers",
      description: "SQL questions you can run in your browser: joins, GROUP BY, window functions, ROW_NUMBER, gaps and islands. Your result is checked, with hints and answers. Free.",
    },
    tips: [
      "Work down the list. It starts with joins and GROUP BY and ends with gaps and islands.",
      "Before you write anything, decide what one row of the answer stands for.",
      "Check ties, NULLs and missing rows. That is usually where a nearly right query goes wrong.",
    ],
  },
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

export const getArea = (id: AreaId) => areas.find((a) => a.id === id)!;

/** The roadmap stage a problem belongs to. SQL questions default to the SQL stage. */
export function stageFor(item: PracticeItem) {
  return (
    stages.find((s) => s.practice?.includes(item.slug)) ??
    (item.area === "sql" ? stages.find((s) => s.id === "sql") : undefined)
  );
}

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

import type { Metadata } from "next";
import { MarginSection } from "@/components/margin-section";
import { QuestionList, SolvedCount } from "@/components/practice/question-list";
import { TodaysQuestion } from "@/components/practice/todays-question";
import { pageMeta } from "@/lib/page-meta";
import { questions, type Level } from "@/lib/practice";

export const metadata: Metadata = pageMeta(
  "/practice",
  "SQL practice questions you can run",
  "Data engineering SQL questions with sample tables. Write a query, run it in your browser and check your answer. Free, no sign-up."
);

const levels: { level: Level; title: string; intro: string }[] = [
  { level: "Easy", title: "Easy", intro: "Joins, grouping and subqueries." },
  { level: "Medium", title: "Medium", intro: "Window functions, ranking and conditional totals." },
  { level: "Hard", title: "Hard", intro: "Gaps, streaks and recursive queries." },
];

export default function PracticePage() {
  const brief = questions.map(({ slug, title, level, skill }) => ({ slug, title, level, skill }));

  return (
    <>
      <div className="border-b bg-paper">
        <div className="mx-auto grid max-w-6xl gap-8 px-4 py-10 sm:px-6 sm:py-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,26rem)] lg:items-end lg:gap-16">
          <div>
            <h1 className="display text-5xl sm:text-6xl">SQL practice</h1>
            <p className="mt-4 max-w-xl text-xl leading-normal text-muted-foreground">
              Write a query, run it on sample tables and see if it’s right. Any query that gives the
              correct result counts.
            </p>
            <div className="mt-6">
              <SolvedCount total={questions.length} />
            </div>
          </div>
          <TodaysQuestion items={brief} />
        </div>
      </div>
      <div className="pb-14 lg:pb-0">
        {levels.map((l) => (
          <MarginSection key={l.level} title={l.title} intro={l.intro}>
            <QuestionList items={brief.filter((q) => q.level === l.level)} />
          </MarginSection>
        ))}
      </div>
    </>
  );
}

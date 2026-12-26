import type { Metadata } from "next";
import Link from "next/link";
import { MarginSection } from "@/components/margin-section";
import { QuestionList, SolvedCount } from "@/components/practice/question-list";
import { TodaysQuestion } from "@/components/practice/todays-question";
import { areas, dailyOrder, itemsIn, practiceItems } from "@/lib/catalog";
import { pageMeta } from "@/lib/page-meta";

export const metadata: Metadata = pageMeta(
  "/practice",
  "Data engineering practice problems with answers",
  "Fix broken pipelines, design data systems and write SQL that runs. Practice on Airflow, Spark, Kafka, BigQuery and AI with every answer explained. Free."
);

export default function PracticePage() {
  return (
    <>
      <div className="border-b bg-paper">
        <div className="mx-auto grid max-w-6xl gap-8 px-4 py-10 sm:px-6 sm:py-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,26rem)] lg:items-end lg:gap-16">
          <div>
            <h1 className="display text-5xl sm:text-6xl">Practice</h1>
            <p className="mt-4 max-w-xl text-xl leading-normal text-muted-foreground">
              The problems data engineers deal with at work and get asked about in interviews. Wrong
              answers are explained too.
            </p>
            <div className="mt-6">
              <SolvedCount total={practiceItems.length} />
            </div>
          </div>
          <TodaysQuestion items={dailyOrder} />
        </div>
      </div>
      <div className="pb-14 lg:pb-0">
        {areas.map((a) => (
          <MarginSection key={a.id} id={a.id} title={a.title} intro={a.intro} aside={<Link href={a.path} className="text-link inline-flex min-h-11 items-center">How to practise {a.id === "sql" ? "SQL" : a.id === "design" ? "system design" : "pipelines"}</Link>}>
            <QuestionList items={itemsIn(a.id)} />
          </MarginSection>
        ))}
      </div>
    </>
  );
}

import type { Metadata } from "next";
import { StartPicker } from "@/components/roadmap/path-picker";
import { RoadmapProgress, StageList } from "@/components/roadmap/stage-list";
import { BreadcrumbData } from "@/components/breadcrumbs";
import { pageMeta } from "@/lib/page-meta";
import { practiceItems } from "@/lib/catalog";
import { stages } from "@/lib/roadmap";

export const metadata: Metadata = pageMeta(
  "/roadmap",
  "Data engineering roadmap: what to learn, in order",
  "What to learn to become a data engineer, in order: SQL, Python, warehousing, Airflow, Spark, Kafka, cloud and AI. Tick off topics as you go. Free."
);

export default function RoadmapPage() {
  return (
    <>
      <BreadcrumbData trail={[{ name: "Roadmap", path: "/roadmap" }]} />
      <div className="border-b bg-paper">
        <div className="mx-auto grid max-w-6xl gap-8 px-4 py-10 sm:px-6 sm:py-14 lg:grid-cols-2 lg:items-end lg:gap-16">
          <div>
            <h1 className="display text-5xl sm:text-6xl">Data engineering roadmap</h1>
            <p className="mt-4 max-w-xl text-xl leading-normal text-muted-foreground">
              {stages.length} stages, in the order they build on each other. Tick off what you know.
              Your progress is saved in this browser.
            </p>
            <div className="mt-4">
              <RoadmapProgress />
            </div>
          </div>
          <div>
            <h2 className="mb-3 text-xl font-semibold">Where are you now?</h2>
            <StartPicker />
          </div>
        </div>
      </div>
      <StageList practiceTitles={Object.fromEntries(practiceItems.map((q) => [q.slug, q.title]))} />
    </>
  );
}

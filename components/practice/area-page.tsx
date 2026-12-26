import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { MarginSection } from "@/components/margin-section";
import { QuestionList } from "@/components/practice/question-list";
import { areas, getArea, itemsIn, type AreaId } from "@/lib/catalog";
import { pageMeta } from "@/lib/page-meta";

export function areaMeta(id: AreaId): Metadata {
  const { path, seo } = getArea(id);
  return pageMeta(path, seo.title, seo.description);
}

// One page per practice area, e.g. /practice/sql.
export function AreaPage({ id }: { id: AreaId }) {
  const area = getArea(id);
  const items = itemsIn(id);
  return (
    <>
      <div className="border-b bg-paper">
        <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6 sm:pb-14">
          <Breadcrumbs
            trail={[
              { name: "Practice", path: "/practice" },
              { name: area.title, path: area.path },
            ]}
          />
          <h1 className="display mt-4 max-w-3xl text-4xl sm:text-6xl">{area.heading}</h1>
          <p className="mt-4 max-w-2xl text-xl leading-normal text-muted-foreground">{area.lead}</p>
        </div>
      </div>
      <div className="pb-14 lg:pb-0">
        <MarginSection title={`${items.length} problems`} intro="Free, with no account needed. Your progress is saved in this browser.">
          <QuestionList items={items} />
        </MarginSection>
        <MarginSection title="How to practise">
          <ul className="max-w-2xl list-disc space-y-3 pl-5 text-lg marker:text-margin">
            {area.tips.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
        </MarginSection>
        <MarginSection title="Go further">
          <ul className="flex flex-col">
            {areas
              .filter((a) => a.id !== id)
              .map((a) => (
                <li key={a.id}>
                  <Link href={a.path} className="text-link inline-flex min-h-11 items-center">
                    {a.heading}
                  </Link>
                </li>
              ))}
            <li>
              <Link href="/roadmap" className="text-link inline-flex min-h-11 items-center">
                Data engineering roadmap
              </Link>
            </li>
            <li>
              <Link href="/notes" className="text-link inline-flex min-h-11 items-center">
                Free data engineering notes
              </Link>
            </li>
          </ul>
        </MarginSection>
      </div>
    </>
  );
}

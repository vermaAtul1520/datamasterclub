import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { DataTable } from "@/components/practice/data-table";
import { Workspace } from "@/components/practice/workspace";
import { pageMeta } from "@/lib/page-meta";
import { ScenarioView } from "@/components/practice/scenario-view";
import { getArea, getItem, nextItem, practiceItems, stageFor } from "@/lib/catalog";
import { datasets, getQuestion, type Question } from "@/lib/practice";
import { getScenario } from "@/lib/scenarios";
import { practiceSeo } from "@/lib/seo";
import { siteConfig, topicLabel } from "@/lib/site-config";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { JsonLdScript } from "@/components/json-ld";

export const dynamicParams = false;

export function generateStaticParams() {
  return practiceItems.map((i) => ({ slug: i.slug }));
}

export async function generateMetadata({ params }: PageProps<"/practice/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const seo = practiceSeo[slug];
  if (!seo) return {};
  // The share image comes from opengraph-image.tsx next to this file.
  return pageMeta(`/practice/${slug}`, seo.title, seo.description, { image: false });
}

export default async function QuestionPage({ params }: PageProps<"/practice/[slug]">) {
  const { slug } = await params;
  const next = nextItem(slug);
  const scenario = getScenario(slug);
  const question = getQuestion(slug);
  const item = getItem(slug);
  if (!item || (!scenario && !question)) notFound();
  const area = getArea(item.area);
  const stage = stageFor(item);

  return (
    <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6 lg:py-10">
      <JsonLdScript
        data={{
          "@context": "https://schema.org",
          "@type": "LearningResource",
          name: practiceSeo[slug].title,
          description: practiceSeo[slug].description,
          url: `${siteConfig.publicUrl}/practice/${slug}`,
          learningResourceType: "Practice problem",
          educationalLevel: item.level,
          teaches: item.skill,
          inLanguage: "en",
          isAccessibleForFree: true,
          publisher: { "@type": "Organization", "@id": `${siteConfig.publicUrl}/#org`, name: siteConfig.name, url: siteConfig.publicUrl },
        }}
      />
      <Breadcrumbs
        trail={[
          { name: "Practice", path: "/practice" },
          { name: area.title, path: area.path },
          { name: item.title, path: `/practice/${slug}` },
        ]}
      />
      {scenario ? (
        <ScenarioView scenario={scenario} next={next} />
      ) : (
        question && <SqlView question={question} next={next} />
      )}
      <nav aria-label="Related" className="mt-12 flex flex-col border-t pt-4 sm:flex-row sm:flex-wrap sm:gap-x-8">
        <Link href={area.path} className="text-link inline-flex min-h-11 items-center">
          {area.heading}
        </Link>
        {stage && (
          <Link href={`/roadmap#${stage.id}`} className="text-link inline-flex min-h-11 items-center">
            On the roadmap: {stage.title}
          </Link>
        )}
        {stage?.notes && (
          <Link href={`/notes?topic=${encodeURIComponent(stage.notes)}`} className="text-link inline-flex min-h-11 items-center">
            Get the notes: {topicLabel(stage.notes)}
          </Link>
        )}
      </nav>
    </div>
  );
}

function SqlView({ question, next }: { question: Question; next: { slug: string; title: string } | null }) {
  const tables = datasets[question.dataset];
  const columns = [...new Set(tables.flatMap((t) => [t.name, ...t.columns]))];

  return (
      <div className="mt-2 grid gap-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-12">
        <div className="min-w-0">
          <h1 className="title text-3xl sm:text-4xl">{question.title}</h1>
          <p className="mt-2 text-muted-foreground">
            {question.level}, {question.skill}
          </p>
          <p className="mt-4 text-xl leading-normal">{question.prompt}</p>
          <p className="mt-3">
            <span className="text-muted-foreground">Return: </span>
            <span className="font-mono text-[0.9375rem] font-medium">{question.returns.join(", ")}</span>
          </p>
          <div className="mt-6 flex flex-col gap-3">
            {tables.map((t) => (
              <details key={t.name} open className="min-w-0">
                <summary className="flex min-h-11 items-center gap-2 font-semibold hover:text-primary">
                  <span className="font-mono">{t.name}</span>
                  <span className="font-normal text-muted-foreground">{t.rows.length} rows</span>
                </summary>
                <DataTable caption={`${t.name} table`} columns={t.columns} rows={t.rows} className="max-lg:max-h-57" />
              </details>
            ))}
          </div>
        </div>
        {/* key: a new question starts with a fresh editor */}
        <Workspace
          key={question.slug}
          question={question}
          columns={columns}
          next={next && { slug: next.slug, title: next.title }}
        />
      </div>
  );
}

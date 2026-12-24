import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { DataTable } from "@/components/practice/data-table";
import { Workspace } from "@/components/practice/workspace";
import { pageMeta } from "@/lib/page-meta";
import { datasets, getQuestion, questions } from "@/lib/practice";

export const dynamicParams = false;

export function generateStaticParams() {
  return questions.map((q) => ({ slug: q.slug }));
}

export async function generateMetadata({ params }: PageProps<"/practice/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const q = getQuestion(slug);
  if (!q) return {};
  return pageMeta(`/practice/${slug}`, `${q.title}: SQL question with answer`, `${q.prompt} Run your query in the browser and check it. Hint and solution included.`);
}

export default async function QuestionPage({ params }: PageProps<"/practice/[slug]">) {
  const { slug } = await params;
  const index = questions.findIndex((q) => q.slug === slug);
  if (index < 0) notFound();

  const question = questions[index];
  const next = questions[index + 1] ?? null;
  const tables = datasets[question.dataset];
  const columns = [...new Set(tables.flatMap((t) => [t.name, ...t.columns]))];

  return (
    <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6 lg:py-10">
      <Link href="/practice" className="text-link inline-flex min-h-11 items-center">
        All questions
      </Link>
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
    </div>
  );
}

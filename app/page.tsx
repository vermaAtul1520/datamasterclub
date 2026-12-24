import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import { InstagramIcon, LinkedinIcon, YoutubeIcon } from "@/components/icons/brand-icons";
import { InstagramEmbeds } from "@/components/instagram-embeds";
import { JsonLd } from "@/components/json-ld";
import { MarginSection } from "@/components/margin-section";
import { NotesForm } from "@/components/notes-form";
import { QuestionList } from "@/components/practice/question-list";
import { PathPreview } from "@/components/roadmap/path-picker";
import { SafeLogo } from "@/components/safe-logo";
import { Hero } from "@/components/sections/hero";
import { SourceBanner } from "@/components/source-banner";
import { buttonVariants } from "@/components/ui/button";
import { questions } from "@/lib/practice";
import { instagramShowcase, krishnaBio, socialLinks } from "@/lib/site-config";

export const metadata: Metadata = { alternates: { canonical: "/" } };

// One from each level, so visitors can judge where they stand.
const sampleSlugs = ["total-spend-per-customer", "second-highest-salary", "remove-duplicate-events", "longest-failure-streaks"];

const channels = [
  { name: "YouTube", detail: "Open Data Insights by Krishna", href: socialLinks.youtube, icon: YoutubeIcon },
  { name: "Instagram", detail: `${instagramShowcase.handle}, ${instagramShowcase.followers} followers`, href: socialLinks.instagram, icon: InstagramIcon },
  { name: "LinkedIn", detail: `Krishna Verma, ${krishnaBio.linkedinFollowers} followers`, href: socialLinks.linkedin, icon: LinkedinIcon },
];

export default function Home() {
  const samples = sampleSlugs.flatMap((s) => questions.filter((q) => q.slug === s));

  return (
    <>
      <JsonLd />
      <SourceBanner />
      <Hero />

      <MarginSection
        id="get-pdfs"
        title="Get the notes"
        intro="Pick your topics and the PDFs come to your inbox. They’re free, and there’s no account to make."
      >
        <NotesForm />
      </MarginSection>

      <MarginSection
        title="Practise SQL that runs"
        intro="Write SQL, run it, and see at once whether your answer is right. Works on your phone too."
        aside={
          <Link href="/practice" className={buttonVariants({ variant: "outline" })}>
            See all {questions.length} questions
          </Link>
        }
      >
        <QuestionList
          items={samples.map((q) => ({ slug: q.slug, title: q.title, level: q.level, skill: `${q.level}, ${q.skill}` }))}
        />
      </MarginSection>

      <MarginSection
        title="Know what to learn next"
        intro="Eight stages, from your first SELECT to AI pipelines. Each one ends with something you build."
        aside={
          <Link href="/roadmap" className={buttonVariants({ variant: "outline" })}>
            Open the roadmap
          </Link>
        }
      >
        <PathPreview />
      </MarginSection>

      <MarginSection id="instagram" title="Fresh pages on Instagram" intro={instagramShowcase.pitch}
        aside={
          <a href={socialLinks.instagram} target="_blank" rel="noopener noreferrer" className={buttonVariants({ variant: "outline" })}>
            <InstagramIcon className="size-5" aria-hidden="true" />
            Follow {instagramShowcase.handle}
          </a>
        }
      >
        <InstagramEmbeds />
      </MarginSection>

      <MarginSection id="about" title="Who writes these" className="pb-14 lg:pb-0">
        <div className="grid gap-7 sm:grid-cols-[13rem_minmax(0,1fr)] sm:gap-10">
          <Image
            src="/krishna.jpg"
            alt="Krishna Verma, seated, in a dark blazer and glasses"
            width={416}
            height={520}
            className="aspect-square w-full max-w-60 rounded-md object-cover object-[38%_18%] sm:aspect-[4/5] sm:max-w-none"
          />
          <div>
            <h3 className="title text-2xl">{krishnaBio.name}</h3>
            <p className="mt-3 max-w-prose text-lg text-muted-foreground">{krishnaBio.bio}</p>
            <dl className="mt-6 flex flex-wrap gap-x-10 gap-y-4">
              {krishnaBio.work.map((w) => (
                <div key={w.company}>
                  <dt className="text-muted-foreground">{w.label}</dt>
                  <dd className="mt-1 flex items-center gap-2.5 text-lg font-semibold">
                    <SafeLogo src={w.logo} alt="" width={w.logoWidth} height={w.logoHeight} />
                    {w.company}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
        <ul className="mt-9 border-t">
          {channels.map((c) => (
            <li key={c.name} className="border-b">
              <a href={c.href} target="_blank" rel="noopener noreferrer" className="group flex min-h-16 items-center gap-4 py-3">
                <c.icon className="size-6 shrink-0 text-primary" aria-hidden="true" />
                <span className="min-w-0 flex-1 sm:flex sm:gap-4">
                  <span className="block text-lg font-semibold leading-snug group-hover:text-primary sm:w-28">{c.name}</span>
                  <span className="block truncate text-muted-foreground">{c.detail}</span>
                </span>
                <ArrowUpRight className="size-5 shrink-0 text-muted-foreground" aria-hidden="true" />
              </a>
            </li>
          ))}
        </ul>
      </MarginSection>
    </>
  );
}

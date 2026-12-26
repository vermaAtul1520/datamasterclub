import type { Metadata } from "next";
import { InstagramEmbeds } from "@/components/instagram-embeds";
import { LinkedinShoutout } from "@/components/linkedin-shoutout";
import { MarginSection } from "@/components/margin-section";
import { NotesForm } from "@/components/notes-form";
import { UpiSupportCard } from "@/components/upi-support-card";
import { pageMeta } from "@/lib/page-meta";

export const metadata: Metadata = pageMeta(
  "/notes",
  "Free data engineering notes PDF: SQL, PySpark, Python",
  "Hand-written PDF notes on SQL, Python, PySpark, Databricks, Snowflake, AWS and AI from a working data engineer. Pick your topics and get them by email, free."
);

export default function NotesPage() {
  return (
    <div className="pb-14 lg:pb-0">
      <div className="border-b bg-paper">
        <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14">
          <h1 className="display text-5xl sm:text-6xl">Free data engineering notes</h1>
          <p className="mt-4 max-w-xl text-xl leading-normal text-muted-foreground">
            Hand-written pages on the tools data teams use, sent to you as PDFs.
          </p>
        </div>
      </div>
      <MarginSection title="Pick your topics" intro="Choose as many as you like. If a topic isn’t listed, type it in to request it.">
        <NotesForm />
      </MarginSection>
      <MarginSection title="See what they look like" intro="These four are on Instagram. Swipe through the pages.">
        <InstagramEmbeds />
      </MarginSection>
      <MarginSection id="support" title="Say thanks" intro="The notes stay free either way.">
        <div className="border-t">
          <details className="border-b">
            <summary className="flex min-h-14 items-center text-lg font-semibold hover:text-primary">Post about them on LinkedIn</summary>
            <div className="pb-6">
              <LinkedinShoutout />
            </div>
          </details>
          <details className="border-b">
            <summary className="flex min-h-14 items-center text-lg font-semibold hover:text-primary">Send a small UPI contribution</summary>
            <div className="pb-6">
              <UpiSupportCard />
            </div>
          </details>
        </div>
      </MarginSection>
    </div>
  );
}

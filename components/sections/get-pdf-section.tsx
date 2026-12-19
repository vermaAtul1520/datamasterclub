import { GetPdfForm } from "@/components/get-pdf-form";
import { SectionHeading } from "@/components/section-heading";
import { UpiSupportCard } from "@/components/upi-support-card";

export function GetPdfSection() {
  return (
    <section id="get-pdfs" className="scroll-mt-20">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
        <SectionHeading
          title="Get your free PDF"
          intro="SQL, Python, PySpark, Airflow and more: practical cheat sheets and guides. Free, no paywall."
        />
        <div className="grid gap-6 lg:grid-cols-[1.3fr_1fr] lg:items-start">
          <div className="rounded-2xl border border-border bg-card/60 p-5 sm:p-8">
            <GetPdfForm />
          </div>
          <UpiSupportCard />
        </div>
      </div>
    </section>
  );
}

import Image from "next/image";
import Link from "next/link";
import { HeroPipeline } from "@/components/hero-pipeline";
import { buttonVariants } from "@/components/ui/button";
import { instagramShowcase, krishnaBio } from "@/lib/site-config";
import { cn } from "@/lib/utils";

export function Hero() {
  return (
    <section className="border-b bg-paper">
      <div className="mx-auto grid max-w-6xl grid-cols-[minmax(0,1fr)] gap-10 px-4 py-10 sm:px-6 sm:py-16 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.08fr)] lg:items-center lg:gap-14">
        <div>
          <h1 className="display text-[2.75rem] sm:text-6xl lg:text-[4.25rem]">
            Learn data engineering by fixing what breaks.
          </h1>
          <p className="mt-5 max-w-lg text-xl leading-normal text-muted-foreground">
            Free hand-written notes, practice on pipelines, system design, SQL and AI, and a clear
            order to learn it all in.
          </p>
          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <Link href="/notes" className={cn(buttonVariants({ size: "lg" }))}>
              Get free notes
            </Link>
            <Link href="/practice" className={cn(buttonVariants({ size: "lg", variant: "outline" }))}>
              Start practising
            </Link>
          </div>
          <a href="#about" className="group mt-8 flex max-w-md items-center gap-3">
            <Image
              src="/krishna.jpg"
              alt=""
              width={96}
              height={96}
              className="size-12 shrink-0 rounded-full object-cover object-[38%_18%]"
            />
            <span className="leading-snug text-muted-foreground">
              <span className="font-semibold text-foreground group-hover:text-primary">
                By Krishna Verma, data engineer at Lowe’s India.
              </span>{" "}
              {krishnaBio.linkedinFollowers} follow on LinkedIn, {instagramShowcase.followers} on
              Instagram.
            </span>
          </a>
        </div>
        <HeroPipeline />
      </div>
    </section>
  );
}

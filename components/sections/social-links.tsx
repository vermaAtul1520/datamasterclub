import { SectionHeading } from "@/components/section-heading";
import { socialLinks } from "@/lib/site-config";
import { ArrowUpRight } from "lucide-react";
import { LinkedinIcon, InstagramIcon, YoutubeIcon } from "@/components/icons/brand-icons";

const cards = [
  {
    name: "YouTube",
    handle: "Open Data Insights by Krishna",
    href: socialLinks.youtube,
    icon: YoutubeIcon,
  },
  {
    name: "Instagram",
    handle: "@datamasterclub",
    href: socialLinks.instagram,
    icon: InstagramIcon,
  },
  {
    name: "LinkedIn",
    handle: "Krishna Verma",
    href: socialLinks.linkedin,
    icon: LinkedinIcon,
  },
];

export function SocialLinks() {
  return (
    <section className="border-y border-border/60 bg-card/40">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
        <SectionHeading
          title="Follow the content"
          intro="Tutorials and breakdowns, posted regularly on three channels."
        />
        <ul className="divide-y divide-border border-y border-border">
          {cards.map((card) => (
            <li key={card.name}>
              <a
                href={card.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex min-h-16 items-center gap-4 py-4 transition-colors hover:text-primary focus-visible:outline-none focus-visible:text-primary"
              >
                <card.icon className="size-6 shrink-0 text-muted-foreground group-hover:text-primary" />
                <span className="font-heading text-lg font-medium text-foreground group-hover:text-primary">
                  {card.name}
                </span>
                <span className="flex-1 truncate text-sm text-muted-foreground">
                  {card.handle}
                </span>
                <ArrowUpRight className="size-5 shrink-0 text-muted-foreground transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary" />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

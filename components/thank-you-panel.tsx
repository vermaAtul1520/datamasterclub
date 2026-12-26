"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { InstagramFollowCard } from "@/components/instagram-follow-card";
import { LinkedinShoutout } from "@/components/linkedin-shoutout";
import { buttonVariants } from "@/components/ui/button";
import { siteConfig, topicLabel } from "@/lib/site-config";
import type { TrafficSource } from "@/lib/traffic-source";

// Shown after a notes request. The PDF never depends on any of this: the
// first ask is to keep learning, the social ask comes second.
//
//   came from LinkedIn → follow on Instagram
//   anyone else        → LinkedIn shout-out
export function ThankYouPanel({
  listed,
  unlisted,
  source,
}: {
  listed: string[];
  /** Topics the learner typed in that have no PDF on the list. */
  unlisted: string[];
  source: TrafficSource;
}) {
  const names = (topics: string[]) => topics.map(topicLabel).join(", ");
  const [shoutout, setShoutout] = useState(false);
  const heading = useRef<HTMLHeadingElement>(null);

  // The form this replaces held focus; move it here so keyboard and
  // screen-reader users (and phones scrolled to the button) land on the news.
  useEffect(() => {
    heading.current?.focus({ preventScroll: true });
    heading.current?.scrollIntoView({ block: "center" });
  }, []);

  return (
    <div>
      <div className="sheet text-lg leading-8">
        <h3 ref={heading} tabIndex={-1} className="text-2xl font-bold leading-8 outline-none">
          {listed.length ? "Your notes are on the way" : "Request received"}
        </h3>
        {listed.length > 0 && (
          <p>
            We’re emailing you <span className="marked font-semibold">{names(listed)}</span>. If it
            isn’t there in a few minutes, check your spam folder.
          </p>
        )}
        {unlisted.length > 0 && (
          <p>
            <span className="font-semibold">{names(unlisted)}</span> isn’t on the list yet, so it may
            not have a PDF. Your request helps decide what comes next.
          </p>
        )}
        <div className="mt-8 flex flex-wrap gap-3">
          <Link href="/practice" className={buttonVariants()}>
            Fix a pipeline while you wait
          </Link>
          {siteConfig.communityInviteUrl !== "#" && (
            <a href={siteConfig.communityInviteUrl} target="_blank" rel="noopener noreferrer" className={buttonVariants({ variant: "outline" })}>
              Join the community
            </a>
          )}
        </div>
      </div>

      <div className="mt-8">
        {source === "linkedin" ? (
          <InstagramFollowCard />
        ) : shoutout ? (
          <LinkedinShoutout topic={names([...listed, ...unlisted])} />
        ) : (
          <p className="text-muted-foreground">
            Know someone who’d use these?{" "}
            <button type="button" onClick={() => setShoutout(true)} className="text-link">
              Write a LinkedIn post
            </button>
            . We’ve drafted one for you.
          </p>
        )}
        <p className="mt-3 text-muted-foreground">
          The notes are free. If you’d like to chip in, you can{" "}
          <Link href="/notes#support" className="text-link">
            support Krishna by UPI
          </Link>
          .
        </p>
      </div>
    </div>
  );
}

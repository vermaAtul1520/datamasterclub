"use client";

import { useState } from "react";
import { X } from "lucide-react";
import { InstagramIcon, LinkedinIcon } from "@/components/icons/brand-icons";
import { socialLinks } from "@/lib/site-config";
import { useAttribution, useClientValue } from "@/lib/traffic-source";

const DISMISS_KEY = "dmc_source_banner_dismissed";

// A slim, dismissible welcome strip that points each platform's visitors at
// the *other* platform. Hidden for direct/unknown visitors.
export function SourceBanner() {
  const attribution = useAttribution();
  const dismissedEarlier = useClientValue(() => {
    try {
      return sessionStorage.getItem(DISMISS_KEY) === "1";
    } catch {
      return false;
    }
  }, true);
  const [dismissedNow, setDismissedNow] = useState(false);

  const source = attribution?.source;
  if (dismissedEarlier || dismissedNow || (source !== "instagram" && source !== "linkedin")) {
    return null;
  }

  const fromInstagram = source === "instagram";

  function dismiss() {
    setDismissedNow(true);
    try {
      sessionStorage.setItem(DISMISS_KEY, "1");
    } catch {}
  }

  return (
    <div className="border-b bg-secondary">
      <div className="mx-auto flex max-w-6xl items-center gap-3 px-4 py-1 leading-snug sm:px-6">
        {fromInstagram ? (
          <LinkedinIcon className="size-4 shrink-0 text-primary" />
        ) : (
          <InstagramIcon className="size-4 shrink-0 text-primary" />
        )}
        <p className="flex-1 text-muted-foreground">
          {fromInstagram ? (
            <>
              Here from Instagram? Krishna writes longer breakdowns on LinkedIn.{" "}
              <a
                href={socialLinks.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="text-link"
              >
                Connect there
              </a>
            </>
          ) : (
            <>
              Here from LinkedIn? The hand-written pages are on Instagram.{" "}
              <a
                href="#instagram"
                className="text-link"
              >
                See them
              </a>
            </>
          )}
        </p>
        <button
          type="button"
          onClick={dismiss}
          aria-label="Dismiss"
          className="-mr-3 flex size-11 shrink-0 items-center justify-center text-muted-foreground hover:text-foreground"
        >
          <X className="size-4" />
        </button>
      </div>
    </div>
  );
}

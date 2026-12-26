"use client";

import { useEffect, useRef, useState } from "react";
import Script from "next/script";
import { ArrowUpRight } from "lucide-react";
import { InstagramIcon } from "@/components/icons/brand-icons";
import { TopicVisual } from "@/components/topic-visual";
import { instagramShowcase } from "@/lib/site-config";

declare global {
  interface Window {
    instgrm?: { Embeds: { process: () => void } };
  }
}

// embed.js can report "ready" before its own init finishes, in which case a
// single process() call silently does nothing. process() only touches
// blockquotes that haven't been converted yet, so retrying is safe.
function processEmbeds() {
  for (const delay of [0, 800, 2500]) {
    setTimeout(() => window.instgrm?.Embeds.process(), delay);
  }
}

// Height of Instagram's embed header row (avatar + name + "View profile").
const IG_HEADER_PX = 55;

// Official Instagram embeds (blockquote + embed.js). embed.js swaps each
// blockquote for an iframe of the real post. Posts differ in shape (1:1,
// 4:5) and the embed adds a likes/comments footer, so every card is
// cropped to the same window — Instagram's header + a square of the post —
// and our own footer carries the title and comment keyword. Until the
// script runs (or if a blocker stops it) the blockquote's own content, a
// topic tile, fills the same window.
export function InstagramEmbeds() {
  const { posts } = instagramShowcase;
  const ref = useRef<HTMLDivElement>(null);
  const [near, setNear] = useState(false);

  // Instagram's script and iframes are heavy, so only visitors who scroll
  // close to them pay for the download.
  useEffect(() => {
    if (!ref.current) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setNear(true);
        io.disconnect();
      },
      { rootMargin: "400px" }
    );
    io.observe(ref.current);
    return () => io.disconnect();
  }, []);

  return (
    <>
      <div
        ref={ref}
        className="-mx-4 flex snap-x snap-mandatory scroll-px-4 gap-4 overflow-x-auto px-4 pb-4 [scrollbar-width:thin] sm:mx-0 sm:grid sm:grid-cols-2 sm:gap-6 sm:overflow-visible sm:px-0 sm:pb-0"
      >
        {posts.map((post) => (
          <article
            key={post.href}
            className="@container flex w-[80%] max-w-[340px] shrink-0 snap-start flex-col overflow-hidden rounded-md border bg-card sm:w-auto sm:max-w-none"
          >
            <div
              className="relative overflow-hidden bg-background [&_iframe]:m-0! [&_iframe]:w-full! [&_iframe]:min-w-0! [&_iframe]:max-w-none! [&_iframe]:rounded-none! [&_iframe]:border-0! [&_iframe]:shadow-none!"
              style={{ height: `calc(100cqw + ${IG_HEADER_PX}px)` }}
            >
              <blockquote
                className="instagram-media"
                data-instgrm-permalink={`${post.href}?utm_source=ig_embed`}
                data-instgrm-version="14"
                style={{
                  background: "transparent",
                  border: 0,
                  margin: 0,
                  padding: 0,
                  width: "100%",
                  minWidth: 0,
                  maxWidth: "100%",
                  height: "100%",
                }}
              >
                <a
                  href={post.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="relative flex h-full items-center justify-center bg-paper p-5"
                >
                  {post.visual && <TopicVisual kind={post.visual} />}
                  <InstagramIcon className="absolute right-3 top-3 size-4 text-muted-foreground" />
                </a>
              </blockquote>
            </div>

            <a
              href={post.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-1 flex-col gap-2 border-t border-border p-4"
            >
              <p className="text-lg font-semibold leading-snug text-foreground group-hover:text-primary">{post.title}</p>
              <div className="mt-auto flex items-center justify-between gap-2 pt-1 text-muted-foreground">
                {post.keyword ? (
                  <span>
                    Comment <span className="font-semibold text-foreground">{post.keyword}</span> for the PDF
                  </span>
                ) : (
                  <span>View on Instagram</span>
                )}
                <ArrowUpRight className="size-5 shrink-0" aria-hidden="true" />
              </div>
            </a>
          </article>
        ))}
      </div>

      {/* onReady also runs on re-mounts, so embeds survive page changes. */}
      {near && (
        <Script src="https://www.instagram.com/embed.js" strategy="lazyOnload" onReady={processEmbeds} />
      )}
    </>
  );
}

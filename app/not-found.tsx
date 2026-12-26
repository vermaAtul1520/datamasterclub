import type { Metadata } from "next";
import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <div className="mx-auto max-w-2xl px-4 py-16 sm:px-6 sm:py-24">
      <div className="sheet text-lg leading-8">
        <h1 className="text-2xl font-bold leading-8">0 rows returned</h1>
        <p>This page doesn’t exist, or it has moved.</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link href="/" className={buttonVariants()}>
            Go to the home page
          </Link>
          <Link href="/practice" className={buttonVariants({ variant: "outline" })}>
            Go to practice
          </Link>
        </div>
      </div>
    </div>
  );
}

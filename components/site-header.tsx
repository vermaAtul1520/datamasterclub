"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { buttonVariants } from "@/components/ui/button";
import { navLinks } from "@/lib/site-config";
import { cn } from "@/lib/utils";

export function SiteHeader() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 border-b bg-background">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
        <Link href="/" className="flex min-h-11 min-w-0 items-center gap-2.5">
          <Image src="/logo.webp" alt="" width={36} height={36} className="rounded-md" priority />
          <span className="title truncate text-xl">Data Master Club</span>
        </Link>
        <nav aria-label="Main" className="hidden h-full items-center gap-8 md:flex">
          {navLinks.map((l) => {
            const active = pathname === l.href || pathname.startsWith(`${l.href}/`);
            return (
              <Link
                key={l.href}
                href={l.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "font-medium hover:text-primary",
                  active ? "marked text-foreground" : "text-muted-foreground"
                )}
              >
                {l.label}
              </Link>
            );
          })}
        </nav>
        <Link href="/notes" className={cn(buttonVariants(), "shrink-0")}>
          Get free notes
        </Link>
      </div>
    </header>
  );
}

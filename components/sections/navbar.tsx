import Image from "next/image";
import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const links = [
  { href: "#get-pdfs", label: "Free PDFs" },
  { href: "#about", label: "About" },
  { href: "#instagram", label: "Instagram" },
];

export function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-border/60 bg-background/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
        <Link href="/" className="flex min-w-0 items-center gap-2">
          <Image
            src="/logo.webp"
            alt=""
            width={36}
            height={36}
            className="rounded-md"
            priority
          />
          <span className="truncate font-heading text-base font-semibold tracking-tight text-foreground">
            Data Master Club
          </span>
        </Link>
        <nav aria-label="Main" className="hidden items-center gap-7 md:flex">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-sm text-muted-foreground transition-colors hover:text-foreground"
            >
              {l.label}
            </a>
          ))}
        </nav>
        <a
          href="#get-pdfs"
          className={cn(buttonVariants({ variant: "default" }), "h-10 shrink-0 rounded-lg px-4")}
        >
          Get free PDFs
        </a>
      </div>
    </header>
  );
}

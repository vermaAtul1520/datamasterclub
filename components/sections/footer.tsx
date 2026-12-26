import Image from "next/image";
import Link from "next/link";
import { navLinks, socialLinks } from "@/lib/site-config";

const year = new Date().getFullYear();
const social = [
  { label: "YouTube", href: socialLinks.youtube },
  { label: "Instagram", href: socialLinks.instagram },
  { label: "LinkedIn", href: socialLinks.linkedin },
];

export function Footer() {
  return (
    <footer className="border-t bg-paper pb-[calc(4rem+env(safe-area-inset-bottom))] md:pb-0">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-4 py-10 sm:px-6 md:flex-row md:items-start md:justify-between">
        <div>
          <div className="flex items-center gap-2.5">
            <Image src="/logo.webp" alt="" width={36} height={36} className="rounded-md" />
            <span className="title text-xl">Data Master Club</span>
          </div>
          <p className="mt-3 text-muted-foreground">&copy; {year} Data Master Club. All rights reserved.</p>
        </div>
        <div className="grid grid-cols-2 gap-x-14">
          <ul>
            {[...navLinks, { href: "/#about", label: "About Krishna" }, { href: "/privacy", label: "Privacy" }].map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="inline-flex min-h-11 items-center font-medium hover:text-primary md:min-h-9">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
          <ul>
            {social.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center font-medium hover:text-primary md:min-h-9"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}

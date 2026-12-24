"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { FileText, House, Route, SquareTerminal } from "lucide-react";
import { useAttribution } from "@/lib/traffic-source";
import { cn } from "@/lib/utils";

const tabs = [
  { href: "/", label: "Home", icon: House },
  { href: "/notes", label: "Notes", icon: FileText },
  { href: "/practice", label: "Practice", icon: SquareTerminal },
  { href: "/roadmap", label: "Roadmap", icon: Route },
];

// Phone navigation, within thumb reach. The footer leaves room for it.
export function TabBar() {
  const pathname = usePathname();
  // Rendered on every page, so this records where a visitor came from
  // whichever page they land on (not only the ones with a form).
  useAttribution();

  return (
    <nav
      aria-label="Sections"
      className="fixed inset-x-0 bottom-0 z-50 border-t bg-background pb-[env(safe-area-inset-bottom)] md:hidden"
    >
      <ul className="grid h-16 grid-cols-4">
        {tabs.map((t) => {
          const active = t.href === "/" ? pathname === "/" : pathname.startsWith(t.href);
          return (
            <li key={t.href}>
              <Link
                href={t.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "flex h-full flex-col items-center justify-center gap-0.5 text-sm font-medium -outline-offset-4",
                  active ? "text-foreground" : "text-muted-foreground"
                )}
              >
                <span className={cn("rounded-md px-3 py-0.5", active && "bg-marker")}>
                  <t.icon className="size-5" aria-hidden="true" />
                </span>
                {t.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

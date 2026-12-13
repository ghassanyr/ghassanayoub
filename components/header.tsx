"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { site } from "@/content/site";
import { Glide } from "./glide";
import { ThemeToggle } from "./theme-toggle";

const nav = [
  { label: "Projects", href: "/projects" },
  { label: "About", href: "/about" },
];

export function Header() {
  const pathname = usePathname();

  return (
    <header
      className="sticky top-0 z-50 border-b border-line bg-bg/80 backdrop-blur-lg"
      style={{ viewTransitionName: "site-header" }}
    >
      <div className="mx-auto flex h-14 max-w-5xl items-center justify-between gap-3 px-5 sm:px-8">
        <Link href="/" className="group flex min-w-0 items-center gap-2.5 text-sm font-medium">
          <span
            aria-hidden="true"
            className="size-2.5 shrink-0 rounded-[2px] bg-accent transition-transform duration-500 ease-bench group-hover:rotate-90"
          />
          <span className="truncate">{site.name}</span>
        </Link>

        <div className="flex items-center gap-1">
          <nav aria-label="Main">
            <Glide variant="pill" restKey={pathname} className="flex">
              {nav.map(({ label, href }) => {
                const active = pathname === href || pathname.startsWith(`${href}/`);
                return (
                  <Link
                    key={href}
                    href={href}
                    data-glide
                    data-glide-rest={active ? "" : undefined}
                    aria-current={pathname === href ? "page" : undefined}
                    className={`rounded-lg px-3 py-1.5 text-sm transition-colors hover:text-ink ${active ? "text-ink" : "text-muted"}`}
                  >
                    {label}
                  </Link>
                );
              })}
            </Glide>
          </nav>
          <span aria-hidden="true" className="mx-1 h-4 w-px bg-line-strong" />
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}

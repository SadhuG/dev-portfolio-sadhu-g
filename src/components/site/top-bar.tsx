"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { sectionHref, sectionNav } from "@/content/site";
import { cn } from "@/lib/utils";
import { Logo } from "./logo";
import { PhoneMenu } from "./phone-menu";
import { StartProjectLink } from "./start-project-link";

export function TopBar() {
  const pathname = usePathname();
  const onHome = pathname === "/";
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "sticky top-0 z-40 border-b bg-vellum transition-colors",
        scrolled ? "border-rule" : "border-transparent",
      )}
    >
      <div className="wrap flex h-[var(--header)] items-center gap-3">
        {/* Remount on every route change so the menu never stays open after Back/Forward. */}
        <PhoneMenu key={pathname} />
        <Logo />
        <nav aria-label="Main" className="ml-auto hidden lg:block">
          <ul className="flex gap-8">
            {sectionNav.map((item) => (
              <li key={item.id}>
                <Link
                  href={sectionHref(item.id, onHome)}
                  className="text-label font-medium text-ink hover:text-cobalt"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        {/* Under 360px the menu, logo and this button can't share a row; the menu and hero both carry it. */}
        <StartProjectLink
          markCurrent
          size="nav"
          className="ml-auto max-[359px]:hidden lg:ml-10"
        />
      </div>
    </header>
  );
}

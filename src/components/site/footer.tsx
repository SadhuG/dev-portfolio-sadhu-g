"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  email,
  legalLinks,
  sectionHref,
  sectionNav,
  socials,
} from "@/content/site";

const linkRow =
  "flex h-11 items-center text-body text-cobalt hover:underline lg:h-auto";

/** Footer D: the letter sign-off, a nav menu, then legal links and socials. */
export function Footer() {
  const onHome = usePathname() === "/";
  const nav = [
    ...sectionNav.map((s) => ({
      label: s.label,
      href: sectionHref(s.id, onHome),
    })),
    { label: "Contact", href: "/contact" },
  ];

  return (
    <footer className="wrap pt-20 pb-5 lg:pt-[120px] lg:pb-[39px]">
      <div className="lg:flex lg:justify-between lg:gap-10">
        <div>
          <p className="text-h2 font-medium lg:text-h2-lg">
            Thanks for reading.
          </p>
          <p className="mt-1 text-h3 font-medium text-graphite lg:mt-3 lg:text-h3-lg">
            — Sudhansh
          </p>
        </div>
        <p className="mt-5 text-lead text-graphite lg:mt-2 lg:max-w-[545px] lg:text-lead-lg">
          If something here sounds like your next project, write to me.
        </p>
      </div>

      <div className="mt-6 lg:mt-14 lg:flex lg:items-end lg:justify-between lg:gap-10">
        <a
          href={`mailto:${email}`}
          className="-ml-0.5 block text-[44px] leading-none font-medium tracking-[-0.04em] break-all text-cobalt hover:underline lg:-ml-[5px] lg:text-display-lg"
        >
          {email}
        </a>
        <nav aria-label="Footer" className="mt-[26px] lg:mt-0 lg:mb-3">
          <ul className="flex flex-wrap gap-x-5 lg:gap-x-7">
            {nav.map((item) => (
              <li key={item.label}>
                <Link href={item.href} className={linkRow}>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      <div className="mt-4 border-t border-rule pt-2 lg:mt-[66px] lg:flex lg:items-center lg:justify-between lg:pt-8">
        <ul className="flex gap-5 lg:order-2 lg:gap-8">
          {socials.map((s) => (
            <li key={s.label}>
              <a
                href={s.href}
                className={linkRow}
                target="_blank"
                rel="noreferrer"
              >
                {s.label}
              </a>
            </li>
          ))}
        </ul>
        <div className="flex flex-col lg:order-1 lg:flex-row lg:items-center lg:gap-8">
          <ul className="flex flex-col lg:order-2 lg:flex-row lg:gap-8">
            {legalLinks.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className={linkRow}>
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
          <p className="flex h-11 items-center text-body text-graphite lg:order-1 lg:h-auto">
            © 2026 SadhuG
          </p>
        </div>
      </div>
    </footer>
  );
}

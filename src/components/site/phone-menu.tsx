"use client";

import { Dialog } from "radix-ui";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { buttonVariants } from "@/components/ui/button";
import { email, sectionHref, sectionNav, socials } from "@/content/site";
import { cn } from "@/lib/utils";
import { Logo } from "./logo";
import { StartProjectLink } from "./start-project-link";

const squareButton =
  "inline-flex size-11 shrink-0 items-center justify-center rounded-sm border border-ink text-ink";

/** Full-screen phone menu. Close sits exactly where Menu was. */
export function PhoneMenu() {
  const pathname = usePathname();
  const onHome = pathname === "/";
  const [open, setOpen] = useState(false);
  // Links close the menu themselves; TopBar remounts it on route changes (Back/Forward).

  return (
    <Dialog.Root open={open} onOpenChange={setOpen}>
      <Dialog.Trigger
        className={cn(squareButton, "lg:hidden")}
        aria-label="Open menu"
      >
        <span aria-hidden className="flex flex-col gap-1.5">
          <span className="block h-0.5 w-[18px] rounded-full bg-ink" />
          <span className="block h-0.5 w-[18px] rounded-full bg-ink" />
        </span>
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Content
          className="fixed inset-0 z-50 flex flex-col overflow-y-auto bg-vellum px-5 pb-[34px] lg:hidden"
          aria-describedby={undefined}
        >
          <Dialog.Title className="sr-only">Menu</Dialog.Title>
          <div className="flex h-[72px] shrink-0 items-center gap-3">
            <Dialog.Close className={squareButton} aria-label="Close menu">
              <svg aria-hidden width="16" height="16" viewBox="0 0 16 16">
                <path
                  d="M2 2l12 12M14 2L2 14"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              </svg>
            </Dialog.Close>
            <Logo onNavigate={() => setOpen(false)} />
          </div>
          <nav aria-label="Menu" className="mt-6">
            <ul className="border-t border-rule">
              {sectionNav.map((item) => (
                <li key={item.id} className="border-b border-rule">
                  <Link
                    href={sectionHref(item.id, onHome)}
                    onClick={() => setOpen(false)}
                    className="flex h-16 items-center text-h2 font-medium text-ink"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <div className="mt-auto flex flex-col gap-3 pt-10">
            <StartProjectLink size="wide" onNavigate={() => setOpen(false)} />
            <a
              href={`mailto:${email}`}
              className={buttonVariants({ variant: "outline", size: "wide" })}
            >
              {email}
            </a>
            <ul className="mt-3 flex gap-5">
              {socials.map((s) => (
                <li key={s.label}>
                  <a
                    href={s.href}
                    className="flex h-11 items-center text-body text-cobalt"
                    target="_blank"
                    rel="noreferrer"
                  >
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}

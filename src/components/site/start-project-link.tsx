"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { VariantProps } from "class-variance-authority";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export const RING_EVENT = "sadhug:ring-contact-form";
export const CONTACT_FORM_ID = "contact-form";

/** Scrolls to the form on /contact and asks it to show its ring. */
export function ringContactForm() {
  const form = document.getElementById(CONTACT_FORM_ID);
  if (!form) return false;
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  form.scrollIntoView({
    behavior: reduce ? "auto" : "smooth",
    block: "center",
  });
  window.dispatchEvent(new Event(RING_EVENT));
  return true;
}

type Props = {
  className?: string;
  /** Use the "current page" outline on /contact (top bar only). */
  markCurrent?: boolean;
  onNavigate?: () => void;
} & VariantProps<typeof buttonVariants>;

export function StartProjectLink({
  className,
  variant,
  size,
  markCurrent,
  onNavigate,
}: Props) {
  const onContact = usePathname() === "/contact";
  const v = markCurrent && onContact ? "current" : (variant ?? "primary");
  return (
    <Link
      href="/contact"
      aria-current={markCurrent && onContact ? "page" : undefined}
      className={cn(buttonVariants({ variant: v, size }), className)}
      onClick={(e) => {
        onNavigate?.();
        if (onContact && ringContactForm()) e.preventDefault();
      }}
    >
      Start a project
    </Link>
  );
}

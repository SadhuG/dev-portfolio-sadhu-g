"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";

type Props = {
  variant?: "cobalt" | "white";
  /** Runs on click, e.g. to close the phone menu. */
  onNavigate?: () => void;
};

/** SadhuG wordmark: 141×28 on desktop, 120×24 on phones (Figma "Logo" instance). */
export function Logo({ variant = "cobalt", onNavigate }: Props) {
  const onHome = usePathname() === "/";

  function onClick(e: React.MouseEvent<HTMLAnchorElement>) {
    onNavigate?.();
    // Already on the homepage: a link to "/" would do nothing, so glide back
    // to the top instead. New-tab clicks (Ctrl, Cmd, Shift, middle) still work.
    if (!onHome || e.ctrlKey || e.metaKey || e.shiftKey || e.button !== 0)
      return;
    e.preventDefault();
    if (location.hash) history.replaceState(history.state, "", "/");
    // Smooth unless the visitor asked for reduced motion (globals.css). From
    // the phone menu, wait until it has closed and released the page's scroll.
    const toTop = () => window.scrollTo({ top: 0 });
    if (onNavigate) setTimeout(toTop, 50);
    else toTop();
  }

  return (
    <Link
      href="/"
      aria-label="SadhuG, home"
      onClick={onClick}
      className="inline-flex shrink-0"
    >
      <Image
        src={`/brand/sadhug-logo-${variant}.svg`}
        alt=""
        width={423}
        height={84}
        loading="eager"
        className="h-6 w-auto lg:h-7"
      />
    </Link>
  );
}

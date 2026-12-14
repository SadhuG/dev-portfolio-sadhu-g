import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = { title: "Page not found" };

const links = [
  { label: "Home", href: "/", text: "The front page" },
  {
    label: "Work",
    href: "/#work",
    text: "Landon & Co, Om Jewellers and Octoreal",
  },
  { label: "Start a project", href: "/contact", text: "Tell me what you need" },
];

export default function NotFound() {
  return (
    <main className="wrap pt-12 pb-[122px] lg:grid lg:grid-cols-[minmax(0,544px)_minmax(0,544px)] lg:justify-between lg:gap-10 lg:pt-[183px] lg:pb-[183px]">
      {/* "404" with its halftone print shadow (the About texture), offset down and right. */}
      <div
        aria-hidden
        // Shrunk (zoom keeps the number and its shadow together) on very
        // narrow phones and on desktops under 1232 px, where it can't fit full size.
        className="relative h-[160px] w-[314px] max-[359px]:[zoom:0.85] lg:mt-[92px] lg:-ml-2 lg:h-[286px] lg:w-[560px] lg:max-[1231px]:[zoom:0.8]"
      >
        <Image
          src="/images/404/shadow-desktop.webp"
          alt=""
          width={1088}
          height={540}
          sizes="(min-width: 1024px) 544px, 304px"
          loading="eager"
          className="absolute top-[9px] left-[9px] h-[151px] w-auto lg:top-4 lg:left-4 lg:h-[270px]"
        />
        <span className="absolute top-0 left-0 text-[168px] leading-[0.9] font-medium tracking-[-0.06em] lg:text-[300px]">
          404
        </span>
      </div>
      <div className="mt-10 lg:mt-0">
        <h1 className="text-h2 font-medium lg:max-w-[300px] lg:text-h2-lg">
          This page isn’t here.
        </h1>
        <p className="mt-3 text-lead text-graphite lg:mt-4 lg:text-lead-lg">
          The link may be old, or the address has a typo. One of these will get
          you back on track.
        </p>
        <ul className="mt-8 border-t border-rule lg:mt-10">
          {links.map((l) => (
            <li key={l.href} className="border-b border-rule">
              <Link
                href={l.href}
                className="group flex flex-col gap-0.5 py-3.5 lg:flex-row lg:items-baseline lg:gap-3 lg:py-[18px]"
              >
                <span className="text-[18px] leading-[1.5] font-medium text-cobalt group-hover:underline lg:w-[220px] lg:text-[20px]">
                  {l.label}
                </span>
                <span className="text-body text-graphite">{l.text}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </main>
  );
}

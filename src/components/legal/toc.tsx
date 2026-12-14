"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

/**
 * "On this page" (Figma 10307:7974): a 1px rule down the left, the current section
 * marked with a 2px ink bar and ink text, the others cobalt links.
 */
export function Toc({ items }: { items: { id: string; heading: string }[] }) {
  const [active, setActive] = useState(items[0]?.id);

  useEffect(() => {
    // The current section is the last one whose top has passed just under the sticky header.
    const update = () => {
      const line =
        parseFloat(
          getComputedStyle(document.documentElement).getPropertyValue(
            "--header",
          ),
        ) + 40 || 120;
      let current = items[0]?.id;
      for (const { id } of items) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= line) current = id;
      }
      // At the very bottom, the last section is current even if it never reaches the line.
      if (
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 2
      ) {
        current = items[items.length - 1]?.id;
      }
      setActive(current);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [items]);

  return (
    <nav aria-labelledby="toc-heading" className="lg:sticky lg:top-[112px]">
      <h2 id="toc-heading" className="text-label leading-[1.55] font-medium">
        On this page
      </h2>
      <ul className="mt-1 lg:mt-[9px] lg:flex lg:flex-col lg:gap-2 lg:border-l lg:border-rule lg:py-1">
        {items.map((i) => {
          const current = active === i.id;
          return (
            <li key={i.id}>
              <a
                href={`#${i.id}`}
                aria-current={current ? "location" : undefined}
                className={cn(
                  "flex h-11 items-center text-body text-cobalt hover:underline",
                  "lg:-ml-px lg:h-[25px] lg:border-l-2 lg:border-transparent lg:pl-[15px]",
                  current &&
                    "lg:border-ink lg:font-medium lg:text-ink lg:hover:no-underline",
                )}
              >
                {i.heading}
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

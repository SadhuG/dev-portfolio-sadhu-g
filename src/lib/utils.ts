import { clsx, type ClassValue } from "clsx";
import { extendTailwindMerge } from "tailwind-merge";

// The site's own type scale (globals.css @theme --text-*). Without this, tailwind-merge
// reads `text-label` as a colour and drops it whenever `text-ink` or `text-cobalt` follows.
const twMerge = extendTailwindMerge({
  extend: {
    theme: {
      text: [
        "display",
        "display-lg",
        "h2",
        "h2-lg",
        "h3",
        "h3-lg",
        "h4",
        "h4-lg",
        "lead",
        "lead-lg",
        "body",
        "label",
      ],
    },
  },
});

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

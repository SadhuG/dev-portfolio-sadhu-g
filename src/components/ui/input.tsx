import * as React from "react";
import { cn } from "@/lib/utils";

// Field as drawn in Figma: white, 1 px #CDD2D8, 4 px corners, 52 px tall.
function Input({ className, type, ...props }: React.ComponentProps<"input">) {
  return (
    <input
      type={type}
      data-slot="input"
      className={cn(
        "h-[52px] w-full min-w-0 rounded-sm border border-[#cdd2d8] bg-white px-4 text-body text-ink outline-none placeholder:text-[#8d8a84]",
        "focus-visible:border-cobalt focus-visible:ring-1 focus-visible:ring-cobalt focus-visible:outline-none",
        "aria-invalid:border-destructive",
        className,
      )}
      {...props}
    />
  );
}

export { Input };

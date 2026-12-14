import { cva, type VariantProps } from "class-variance-authority";
import { Slot } from "radix-ui";
import * as React from "react";
import { cn } from "@/lib/utils";

// Buttons as drawn in Figma: 4 px corners, 16 px Geist Medium, 46 px tall.
const buttonVariants = cva(
  "inline-flex shrink-0 items-center justify-center gap-2 rounded-sm text-label font-medium whitespace-nowrap transition-colors disabled:pointer-events-none disabled:opacity-60",
  {
    variants: {
      variant: {
        primary: "bg-cobalt text-white hover:bg-[#1f3be6]",
        outline: "border border-ink text-ink hover:bg-white",
        current: "border-2 border-cobalt text-cobalt",
        link: "text-cobalt underline-offset-4 hover:underline",
      },
      size: {
        default: "h-[46px] px-5",
        nav: "h-11 px-4 lg:h-[46px] lg:px-5",
        wide: "h-[50px] w-full px-5",
        submit: "h-12 w-full px-5 lg:h-[46px] lg:w-auto",
        bare: "h-auto p-0",
      },
    },
    defaultVariants: { variant: "primary", size: "default" },
  },
);

function Button({
  className,
  variant,
  size,
  asChild = false,
  ...props
}: React.ComponentProps<"button"> &
  VariantProps<typeof buttonVariants> & { asChild?: boolean }) {
  const Comp = asChild ? Slot.Root : "button";
  return (
    <Comp
      data-slot="button"
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  );
}

export { Button, buttonVariants };

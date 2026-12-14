"use client";

import { useRef, useState } from "react";
import { Command } from "cmdk";
import { Check, ChevronDown } from "lucide-react";
import { Popover } from "radix-ui";
import {
  countries,
  defaultCountry,
  findCountry,
  scoreCountry,
  type CountryCode,
} from "@/lib/contact/countries";
import { cn } from "@/lib/utils";

type Props = {
  value: CountryCode;
  onChange: (iso: CountryCode) => void;
  /** Called after a pick, so typing can carry on in the number field. */
  onPicked?: () => void;
};

const pinned = findCountry(defaultCountry);
const rest = countries.filter((c) => c.iso !== defaultCountry);

/**
 * The country code beside the phone number. A searchable list: type a
 * country ("ger"), its code ("de") or its dialling code ("+49" or "49").
 */
export function CountryPicker({ value, onChange, onPicked }: Props) {
  const [open, setOpen] = useState(false);
  const picked = useRef(false);
  const current = findCountry(value);

  function pick(iso: CountryCode) {
    onChange(iso);
    picked.current = true;
    setOpen(false);
  }

  const item = (c: (typeof countries)[number]) => (
    <Command.Item
      key={c.iso}
      value={c.iso}
      onSelect={() => pick(c.iso)}
      className="flex cursor-pointer items-center gap-3 rounded-sm px-3 py-2.5 text-body text-ink data-[selected=true]:bg-vellum"
    >
      <span className="min-w-0 flex-1 truncate">{c.name}</span>
      <span className="text-graphite tabular-nums">+{c.dial}</span>
      <Check
        aria-hidden
        className={cn(
          "size-4 shrink-0 text-cobalt",
          c.iso !== value && "invisible",
        )}
      />
    </Command.Item>
  );

  return (
    <Popover.Root open={open} onOpenChange={setOpen}>
      <Popover.Trigger
        type="button"
        aria-label={`Country code: ${current.name} +${current.dial}`}
        className="-mx-1.5 flex h-9 shrink-0 cursor-pointer items-center gap-1 rounded-sm px-1.5 text-body text-ink tabular-nums hover:bg-vellum focus-visible:outline-2 focus-visible:outline-cobalt"
      >
        +{current.dial}
        <ChevronDown aria-hidden className="size-4 text-graphite" />
      </Popover.Trigger>
      <Popover.Portal>
        <Popover.Content
          aria-label="Choose a country code"
          align="start"
          sideOffset={14}
          collisionPadding={20}
          onCloseAutoFocus={(e) => {
            // After a pick, carry on in the number field instead of the button.
            if (picked.current && onPicked) {
              e.preventDefault();
              onPicked();
            }
            picked.current = false;
          }}
          className="z-50 w-[min(340px,calc(100vw-40px))] overflow-hidden rounded-[6px] border border-[#cdd2d8] bg-white shadow-[0_12px_32px_rgb(20_26_36/0.12),0_1px_3px_rgb(20_26_36/0.08)]"
        >
          <Command loop label="Choose a country code" filter={scoreCountry}>
            <Command.Input
              autoFocus
              placeholder="Search country or code"
              className="h-12 w-full border-b border-rule bg-transparent px-4 text-body text-ink outline-none placeholder:text-[#8d8a84]"
            />
            <Command.List className="max-h-[min(300px,45vh)] overflow-y-auto overscroll-contain p-1.5">
              <Command.Empty className="px-3 py-4 text-body text-graphite">
                No country matches that.
              </Command.Empty>
              {item(pinned)}
              <Command.Separator className="my-1.5 h-px bg-rule" />
              {rest.map(item)}
            </Command.List>
          </Command>
        </Popover.Content>
      </Popover.Portal>
    </Popover.Root>
  );
}

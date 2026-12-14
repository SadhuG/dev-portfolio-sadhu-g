"use client";

import { useRef, useState } from "react";
import { contactCopy, sentCopy } from "@/content/contact";
import type { EnquiryInput } from "@/lib/contact/schema";
import type { SendResult } from "@/lib/contact/send";
import { cn } from "@/lib/utils";
import { ContactForm } from "./contact-form";
import { NextSteps } from "./next-steps";
import { SentSummary } from "./sent-summary";

/**
 * Contact block used on the homepage (h2) and on /contact (h1).
 * After sending it swaps in place to the Sent state: same URL, no new page.
 */
export function ContactSection({
  asPage = false,
  send,
}: {
  asPage?: boolean;
  /** Injected in tests. */
  send?: (values: EnquiryInput) => Promise<SendResult>;
}) {
  const [sent, setSent] = useState<EnquiryInput | null>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const Heading = asPage ? "h1" : "h2";

  function onSent(values: EnquiryInput) {
    setSent(values);
    requestAnimationFrame(() => {
      headingRef.current?.focus();
      headingRef.current?.scrollIntoView?.({ block: "start" });
    });
  }

  return (
    <section
      id={asPage ? undefined : "contact"}
      aria-labelledby="contact-title"
      className={cn(
        "wrap grid grid-cols-[minmax(0,1fr)] gap-8 lg:grid-cols-[minmax(0,1fr)_640px] lg:grid-rows-[auto_1fr] lg:gap-x-10 lg:gap-y-[72px]",
        asPage
          ? "pt-8 pb-24 lg:pt-[120px] lg:pb-[128px]"
          : "pt-[152px] pb-16 lg:pt-[200px] lg:pb-[128px]",
      )}
    >
      <div className="flex flex-col gap-3 lg:gap-6">
        <Heading
          id="contact-title"
          ref={headingRef}
          tabIndex={-1}
          className="max-w-[480px] text-h2 font-medium outline-none lg:-ml-0.5 lg:text-h2-lg"
        >
          {sent ? (
            <>
              {sentCopy.heading[0]}
              <br />
              {sentCopy.heading[1]}
            </>
          ) : (
            contactCopy.heading
          )}
        </Heading>
        <p className="max-w-[416px] text-lead text-graphite lg:text-lead-lg">
          {sent ? sentCopy.intro : contactCopy.intro}
        </p>
      </div>

      {sent ? (
        <>
          <div className="lg:col-start-1 lg:row-start-2 lg:max-w-[312px]">
            <NextSteps sent headingLevel={asPage ? "h2" : "h3"} />
          </div>
          <div className="lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:pt-2">
            <SentSummary values={sent} />
          </div>
        </>
      ) : (
        <>
          <div className="lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:pt-2">
            <ContactForm onSent={onSent} {...(send ? { send } : {})} />
          </div>
          <div className="pt-2 lg:col-start-1 lg:row-start-2 lg:max-w-[312px] lg:pt-0">
            <NextSteps headingLevel={asPage ? "h2" : "h3"} />
          </div>
        </>
      )}
    </section>
  );
}

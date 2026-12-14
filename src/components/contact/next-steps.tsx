import { contactCopy, sentCopy } from "@/content/contact";
import { cn } from "@/lib/utils";

const marker =
  "flex size-7 shrink-0 items-center justify-center rounded-full text-[13px] font-medium";

/** "What happens next": three steps, or four with live status once the message is sent. */
export function NextSteps({
  sent = false,
  headingLevel = "h2",
}: {
  sent?: boolean;
  headingLevel?: "h2" | "h3";
}) {
  const Heading = headingLevel;
  const steps = sent
    ? [sentCopy.done, ...contactCopy.steps]
    : contactCopy.steps;
  return (
    <div className="flex flex-col gap-6">
      <Heading className="text-h4 font-medium lg:text-h4-lg">
        {contactCopy.nextHeading}
      </Heading>
      <ol className="flex flex-col gap-6">
        {steps.map((step, i) => {
          const isDone = sent && i === 0;
          const isNext = sent && i === 1;
          return (
            <li key={step.title} className="flex gap-4">
              <span
                aria-hidden
                className={cn(
                  marker,
                  isDone && "bg-cobalt text-white",
                  isNext && "bg-marker",
                  !isDone && !isNext && "border border-[#b9bec5]",
                )}
              >
                {isDone ? (
                  <svg width="10" height="8" viewBox="0 0 10 8" fill="none">
                    <path
                      d="M1 4l2.6 2.6L9 1"
                      stroke="currentColor"
                      strokeWidth="1.75"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                ) : (
                  i + 1
                )}
              </span>
              <div className="flex flex-col gap-0.5">
                <p className="flex flex-wrap items-baseline gap-x-2 text-label font-medium">
                  <span>{step.title}</span>
                  {isDone && (
                    <span className="text-body font-normal text-graphite">
                      {sentCopy.done.status}
                    </span>
                  )}
                  {isNext && (
                    <span className="text-body font-medium">
                      {sentCopy.next}
                    </span>
                  )}
                </p>
                <p className="text-body text-graphite">{step.text}</p>
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}

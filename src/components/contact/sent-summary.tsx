import { sentCopy } from "@/content/contact";
import { email } from "@/content/site";
import { fullPhone } from "@/lib/contact/countries";
import type { EnquiryInput } from "@/lib/contact/schema";

/** The white "What you sent" card shown after sending. */
export function SentSummary({ values }: { values: EnquiryInput }) {
  const l = sentCopy.labels;
  const rows: [string, string][] = [
    [l.name, values.name],
    [l.email, values.email],
    ...(values.phone.trim()
      ? ([[l.phone, fullPhone(values.country, values.phone)]] as [
          string,
          string,
        ][])
      : []),
    [l.company, values.company],
    [l.fit, values.fit],
    [l.services, values.services.join(", ")],
    [l.message, values.message],
  ];
  return (
    <section
      aria-labelledby="sent-summary"
      className="rounded-[6px] bg-white p-5 lg:p-8"
    >
      <h2 id="sent-summary" className="text-h4 font-medium lg:text-h4-lg">
        {sentCopy.summaryHeading}
      </h2>
      <dl className="mt-4">
        {rows.map(([label, value]) => (
          <div
            key={label}
            className="flex flex-col gap-0.5 border-b border-rule py-3 lg:flex-row lg:gap-6"
          >
            <dt className="text-body text-graphite lg:w-40 lg:shrink-0">
              {label}
            </dt>
            <dd className="text-body break-words whitespace-pre-line">
              {value}
            </dd>
          </div>
        ))}
      </dl>
      <p className="mt-5 text-body text-graphite">
        {sentCopy.addMore}{" "}
        <a
          href={`mailto:${email}`}
          className="font-medium text-cobalt hover:underline"
        >
          {email}
        </a>
      </p>
    </section>
  );
}

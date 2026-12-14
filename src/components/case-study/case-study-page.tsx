import Link from "next/link";
import { ResponsiveImage } from "@/components/site/responsive-image";
import { StartProjectLink } from "@/components/site/start-project-link";
import { nextCaseStudy, type CaseStudy } from "@/content/case-studies";
import { services } from "@/content/home";
import { cn } from "@/lib/utils";

/** One template for every case study (Figma: "Case study / … – Desktop" and "– Phone"). */
export function CaseStudyPage({ study }: { study: CaseStudy }) {
  const next = nextCaseStudy(study.slug);
  return (
    <main>
      <Header study={study} />
      <Section title="The brief" first>
        <p className="text-lead lg:text-lead-lg">{study.brief}</p>
      </Section>
      <WhatIDid study={study} />
      <Screens study={study} />
      <Outcome study={study} />
      <Ending study={study} />
      <NextProject study={study} next={next} />
    </main>
  );
}

function Header({ study }: { study: CaseStudy }) {
  return (
    <header className="wrap pt-8 lg:pt-20">
      <h1 className="text-display font-medium lg:-ml-0.5 lg:text-display-lg">
        {study.name}
      </h1>
      <p className="mt-4 font-mono text-[13px] leading-[1.45] lg:mt-5">
        {study.label}
      </p>
      <p className="mt-6 max-w-[640px] text-lead lg:mt-8 lg:text-lead-lg">
        {study.intro}
      </p>
      <p className="mt-3 max-w-[640px] text-body text-graphite">{study.note}</p>
      <dl className="mt-10 grid border-t border-rule lg:mt-[51px] lg:grid-cols-4 lg:gap-8 lg:pt-5">
        {study.facts.map((f) => (
          <div
            key={f.label}
            className={cn(
              "grid grid-cols-[108px_minmax(0,1fr)] border-b border-rule py-3 lg:flex lg:flex-col lg:border-0 lg:py-0",
              // Figma gives the link row extra air on phone so the link isn't crowded by the rule above.
              f.href && "pt-[22px] lg:pt-0",
            )}
          >
            <dt className="text-body text-graphite">{f.label}</dt>
            <dd className="text-body">
              {f.href ? (
                <a
                  href={f.href}
                  className="text-cobalt underline decoration-1 underline-offset-[3px] hover:decoration-2"
                  target="_blank"
                  rel="noreferrer"
                >
                  {f.value}
                </a>
              ) : (
                <span className="font-medium">{f.value}</span>
              )}
              {f.extra && (
                <span
                  className={cn(
                    "block text-graphite lg:mt-0",
                    f.href && "mt-2",
                  )}
                >
                  {f.extra}
                </span>
              )}
            </dd>
          </div>
        ))}
      </dl>
      <div className="mt-8 lg:mt-[33px]">
        <ResponsiveImage {...study.main} priority className="rounded-sm" />
      </div>
    </header>
  );
}

/** A ruled section: heading on the left, content in the 640 px column on the right. */
function Section({
  title,
  aside,
  children,
  after,
  first,
  className,
}: {
  title: string;
  first?: boolean;
  className?: string;
  aside?: React.ReactNode;
  children: React.ReactNode;
  after?: React.ReactNode;
}) {
  return (
    <section
      className={cn(
        "wrap mt-16",
        first ? "lg:mt-20" : "lg:mt-[120px]",
        className,
      )}
    >
      <div className="border-t border-rule pt-8 pb-0 lg:pt-12">
        <div className="lg:grid lg:grid-cols-[minmax(0,1fr)_640px] lg:gap-10">
          <div className="lg:max-w-[420px]">
            <h2 className="text-h3 font-medium lg:text-h3-lg">{title}</h2>
            {aside}
          </div>
          <div className="mt-4 lg:mt-1">{children}</div>
        </div>
        {after}
      </div>
    </section>
  );
}

function WhatIDid({ study }: { study: CaseStudy }) {
  return (
    <Section
      title="What I did"
      after={
        <ul className="mt-8 grid gap-4 lg:mt-11 lg:grid-cols-3 lg:gap-6">
          {study.didImages.map((p) => (
            <li key={p.desktop}>
              <ResponsiveImage
                {...p}
                sizes="(min-width: 1024px) 368px, 100vw"
                className="rounded-sm"
              />
            </li>
          ))}
        </ul>
      }
    >
      <ul className="flex flex-col gap-5 pt-2 lg:gap-7 lg:pt-0">
        {study.did.map((d) => (
          <li key={d.title}>
            <h3 className="text-[20px] leading-[1.35] font-medium">
              {d.title}
            </h3>
            <p className="mt-1 text-body text-graphite lg:mt-[7px]">{d.text}</p>
          </li>
        ))}
      </ul>
    </Section>
  );
}

function Screens({ study }: { study: CaseStudy }) {
  return (
    <section className="wrap mt-16 lg:mt-[120px]">
      <div className="border-t border-rule pt-8 lg:pt-12">
        <h2 className="text-h3 font-medium lg:text-h3-lg">Screens</h2>
        <p className="mt-2 max-w-[560px] text-body text-graphite lg:mt-3">
          {study.screensSubline}
        </p>
        <div className="mt-6 flex flex-col gap-8 lg:mt-[38px] lg:gap-[41px]">
          {study.screenRows.map((row, r) => (
            <div
              key={r}
              className={cn(row.part && (r > 0 ? "mt-4 lg:mt-6" : "lg:mt-7"))}
            >
              {row.part && (
                <p className="mb-3 font-mono text-[13px] leading-[1.45] lg:mb-[17px]">
                  {row.part}
                </p>
              )}
              <ul className="grid gap-8 lg:grid-cols-[752fr_368fr]">
                {row.items.map((item) => (
                  <li
                    key={item.desktop}
                    className={cn(item.span === "full" && "lg:col-span-2")}
                  >
                    <figure>
                      <ResponsiveImage
                        desktop={item.desktop}
                        phone={item.phone}
                        alt={item.alt}
                        sizes={
                          item.span === "full"
                            ? "(min-width: 1024px) 1152px, 100vw"
                            : item.span === "wide"
                              ? "(min-width: 1024px) 752px, 100vw"
                              : "(min-width: 1024px) 368px, 100vw"
                        }
                        className="rounded-sm"
                      />
                      <figcaption className="mt-3 font-mono text-[13px] leading-[1.45]">
                        {item.caption}
                      </figcaption>
                    </figure>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Outcome({ study }: { study: CaseStudy }) {
  const rows = [
    ["Delivered", study.outcome.delivered],
    [study.outcome.forBusinessLabel, study.outcome.forBusiness],
    ["For visitors", study.outcome.forVisitors],
  ] as const;
  return (
    <Section title="Outcome" className="lg:mt-24">
      <dl className="flex flex-col gap-6 pt-2 lg:gap-7 lg:pt-0">
        {rows.map(([label, text]) => (
          <div
            key={label}
            className="flex flex-col gap-1 lg:flex-row lg:gap-10"
          >
            <dt className="text-body text-graphite lg:w-[200px] lg:shrink-0 lg:pt-[3px]">
              {label}
            </dt>
            <dd className="text-lead lg:max-w-[400px] lg:text-lead-lg">
              {text}
            </dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}

function Ending({ study }: { study: CaseStudy }) {
  return (
    <section className="wrap mt-20 lg:mt-[120px]">
      <div className="border-t border-rule pt-8 lg:grid lg:grid-cols-[minmax(0,1fr)_640px] lg:gap-10 lg:pt-12">
        <div className="lg:max-w-[440px]">
          <h2 className="text-h3 font-medium lg:text-h3-lg">
            {study.ending.heading}
          </h2>
          <p className="mt-3 text-lead text-graphite lg:mt-4 lg:text-lead-lg">
            {study.ending.body}
          </p>
          <StartProjectLink className="mt-6 lg:mt-8" />
        </div>
        <ul className="mt-12 lg:mt-0">
          {services.map((s, i) => {
            const used = (study.ending.used as readonly string[]).includes(
              s.id,
            );
            return (
              <li
                key={s.id}
                className={cn(
                  i > 0 && "mt-5 border-t border-rule pt-5 lg:mt-6 lg:pt-6",
                )}
              >
                <div className="flex flex-col items-start gap-3 lg:flex-row lg:items-center lg:justify-between lg:gap-4">
                  <h3 className="text-[20px] leading-[1.35] font-medium">
                    {s.title}
                  </h3>
                  {used && (
                    <span className="rounded-sm bg-marker px-2 py-1 font-mono text-[13px] leading-[1.45]">
                      Used in this project
                    </span>
                  )}
                </div>
                {/* Figma widens the one-line tools description to 620 so it stays on one line. */}
                <p
                  className={cn(
                    "mt-2 text-body text-graphite lg:mt-1.5",
                    s.id === "tools" ? "max-w-[620px]" : "max-w-[560px]",
                  )}
                >
                  {s.description}
                </p>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

function NextProject({ study, next }: { study: CaseStudy; next: CaseStudy }) {
  return (
    <section
      aria-labelledby="next-project"
      className="wrap mt-[70px] lg:mt-[104px]"
    >
      {/* Fixed height on desktop: in Figma the scene starts 144px below "Next project" however long the line is. */}
      <div className="lg:grid lg:h-[144px] lg:grid-cols-[minmax(0,1fr)_544px] lg:gap-10">
        <h2 id="next-project" className="text-body text-graphite">
          Next project
        </h2>
        <div className="mt-2 lg:mt-0">
          <p className="text-lead text-graphite lg:text-lead-lg">
            {next.nextLine}
          </p>
          <Link
            href={`/work/${next.slug}`}
            className="mt-3.5 flex h-11 w-fit items-center text-label font-medium text-cobalt hover:underline lg:mt-4 lg:h-auto"
          >
            Read the case study<span className="sr-only">: {next.name}</span>
          </Link>
        </div>
      </div>
      <Link
        href={`/work/${next.slug}`}
        aria-label={`${next.name} case study`}
        className="block overflow-hidden rounded-t-sm lg:h-[520px]"
      >
        <ResponsiveImage {...study.nextScene} />
      </Link>
    </section>
  );
}

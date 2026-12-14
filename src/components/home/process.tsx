import { ResponsiveImage } from "@/components/site/responsive-image";
import type { ImagePath } from "@/content/images";
import { process } from "@/content/home";
import { SectionHeading } from "./section-heading";

export function Process() {
  const { weekly } = process;
  return (
    <section
      id="process"
      aria-labelledby="process-title"
      className="wrap pt-[88px] lg:pt-[160px]"
    >
      <SectionHeading
        id="process-title"
        title={process.title}
        subtitle={process.subtitle}
      />
      <ol className="mt-8 grid gap-10 lg:mt-[61px] lg:grid-cols-4 lg:gap-8">
        {process.steps.map((step, i) => (
          <li key={step.title}>
            <ResponsiveImage
              desktop={
                `/images/home/process-${step.img}-desktop.webp` as ImagePath
              }
              phone={`/images/home/process-${step.img}-phone.webp` as ImagePath}
              alt={step.alt}
              sizes="(min-width: 1024px) 264px, 100vw"
              className="rounded-sm"
            />
            <h3 className="mt-5 flex gap-[10px] text-h4 font-medium lg:mt-6 lg:text-h4-lg">
              <span className="text-graphite">{i + 1}</span>
              {step.title}
            </h3>
            <p className="mt-2 text-body text-graphite lg:mt-[10px] lg:max-w-[248px]">
              {step.description}
            </p>
          </li>
        ))}
      </ol>

      <div className="mt-16 flex flex-col gap-6 lg:mt-14 lg:flex-row lg:justify-between lg:gap-10">
        <div className="flex flex-col gap-4 lg:max-w-[448px]">
          <h3 className="text-h3 font-medium lg:text-h3-lg">{weekly.title}</h3>
          <p className="text-lead text-graphite lg:text-lead-lg">
            {weekly.text}
          </p>
        </div>
        <figure
          aria-label="An example weekly update"
          className="flex flex-col gap-5 rounded-[6px] bg-white px-5 pt-6 pb-3 shadow-[0_12px_32px_rgb(20_26_36/0.08),0_1px_3px_rgb(20_26_36/0.06)] lg:w-[640px] lg:shrink-0 lg:px-8 lg:py-7"
        >
          <div className="flex items-baseline justify-between gap-4">
            <p className="text-[20px] leading-[1.25] font-medium tracking-[-0.01em] lg:text-h4-lg">
              {weekly.note.heading}
            </p>
            <p className="text-body text-graphite">{weekly.note.from}</p>
          </div>
          <hr className="border-rule" />
          <dl className="flex flex-col gap-5">
            {(
              [
                ["Done", weekly.note.done, false],
                ["Next", weekly.note.next, false],
                ["From you", weekly.note.fromYou, true],
              ] as const
            ).map(([label, text, marked]) => (
              <div
                key={label}
                className="flex flex-col gap-0.5 lg:flex-row lg:gap-6"
              >
                <dt className="text-body text-graphite lg:w-28 lg:shrink-0">
                  {label}
                </dt>
                <dd
                  className={
                    marked
                      ? "self-start rounded-sm bg-marker px-2 py-0.5 text-body font-medium"
                      : "text-body"
                  }
                >
                  {text}
                </dd>
              </div>
            ))}
          </dl>
          <p className="flex h-11 items-center text-label font-medium text-cobalt lg:h-auto">
            {weekly.note.link}
          </p>
        </figure>
      </div>
    </section>
  );
}

import Link from "next/link";
import { ResponsiveImage } from "@/components/site/responsive-image";
import { workIntro, workRows } from "@/content/home";
import { cn } from "@/lib/utils";
import { SectionHeading } from "./section-heading";

export function Work() {
  return (
    <section
      id="work"
      aria-labelledby="work-title"
      className="wrap pt-20 lg:pt-40"
    >
      <SectionHeading
        id="work-title"
        title={workIntro.title}
        subtitle={workIntro.subtitle}
      />
      <ul className="mt-8 flex flex-col gap-16 lg:mt-[61px] lg:gap-[120px]">
        {workRows.map((row, i) => (
          <li
            key={row.slug}
            className={cn(
              "flex flex-col gap-6 lg:flex-row lg:items-end lg:gap-10",
              i % 2 === 1 && "lg:flex-row-reverse",
            )}
          >
            <Link
              href={`/work/${row.slug}`}
              className="block lg:w-[760px] lg:shrink"
              tabIndex={-1}
            >
              <ResponsiveImage
                desktop={row.desktop}
                phone={row.phone}
                alt={row.alt}
                sizes="(min-width: 1024px) 760px, 100vw"
                className="rounded-sm"
              />
            </Link>
            <div className="flex flex-col gap-7 lg:w-[352px] lg:shrink-0">
              <div className="flex flex-col gap-3">
                <h3 className="text-h3 font-medium lg:text-h3-lg">
                  {row.name}
                </h3>
                <p className="text-body text-graphite">{row.tag}</p>
                <p className="text-lead text-graphite lg:text-lead-lg">
                  {row.description}
                </p>
              </div>
              <div className="flex flex-col gap-4">
                <p className="rounded-sm bg-marker px-3 py-2 text-body leading-[1.4] font-medium text-ink">
                  {row.lead}
                </p>
                <p className="text-body text-graphite">
                  <span className="font-medium text-ink">
                    {row.services.split(": ")[0]}:
                  </span>{" "}
                  {row.services.split(": ").slice(1).join(": ")}
                </p>
              </div>
              <Link
                href={`/work/${row.slug}`}
                className="flex h-11 items-center self-start text-label font-medium text-cobalt hover:underline lg:h-auto"
              >
                Read the case study<span className="sr-only">: {row.name}</span>
              </Link>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}

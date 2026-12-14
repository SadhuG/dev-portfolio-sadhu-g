import Link from "next/link";
import { ResponsiveImage } from "@/components/site/responsive-image";
import { agencyBand, services, servicesTitle } from "@/content/home";
import { SectionHeading } from "./section-heading";

export function Services() {
  return (
    <section
      id="services"
      aria-labelledby="services-title"
      className="wrap pt-24 lg:pt-[160px]"
    >
      <SectionHeading id="services-title" title={servicesTitle} />
      <ul className="mt-8 grid gap-12 lg:mt-[53px] lg:grid-cols-3 lg:gap-6">
        {services.map((s) => (
          <li key={s.id}>
            <ResponsiveImage
              desktop={s.desktop}
              phone={s.phone}
              alt={s.alt}
              sizes="(min-width: 1024px) 368px, 100vw"
              className="rounded-sm"
            />
            <h3 className="mt-5 text-h4 font-medium lg:mt-[26px] lg:text-h4-lg">
              {s.title}
            </h3>
            <p className="mt-2 text-body text-graphite lg:max-w-[352px]">
              {s.description}
            </p>
          </li>
        ))}
      </ul>
      <div className="mt-12 flex flex-col gap-2 rounded-sm bg-white px-5 pt-6 pb-3 lg:mt-16 lg:flex-row lg:items-center lg:justify-between lg:gap-10 lg:px-10 lg:py-8">
        <div className="flex max-w-[720px] flex-col gap-2">
          <h3 className="text-h4 font-medium lg:text-h4-lg">
            {agencyBand.heading}
          </h3>
          <p className="text-lead text-graphite lg:text-lead-lg">
            {agencyBand.text}
          </p>
        </div>
        <Link
          href="/contact"
          className="flex h-11 items-center self-start text-label font-medium text-cobalt hover:underline lg:h-auto lg:self-center"
        >
          {agencyBand.link}
        </Link>
      </div>
    </section>
  );
}

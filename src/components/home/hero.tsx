import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { ResponsiveImage } from "@/components/site/responsive-image";
import { StartProjectLink } from "@/components/site/start-project-link";
import { hero } from "@/content/home";
import { email } from "@/content/site";

export function Hero() {
  return (
    <section className="wrap pt-8 lg:pt-[52px]">
      <h1 className="text-display font-medium lg:-ml-[5px] lg:text-display-lg">
        {hero.headline[0]} <br className="hidden lg:block" />
        {hero.headline[1]}
      </h1>
      <p className="mt-5 max-w-[640px] text-lead text-graphite lg:mt-[42px] lg:text-lead-lg">
        {hero.subtitle}
      </p>
      <div className="mt-7 flex flex-wrap gap-3 lg:mt-8">
        <StartProjectLink />
        <a
          href={`mailto:${email}`}
          className={buttonVariants({ variant: "outline" })}
        >
          {email}
        </a>
      </div>
      <div className="mt-10 flex flex-col gap-8 lg:mt-14 lg:grid lg:grid-cols-[696fr_432fr] lg:gap-6">
        {hero.scenes.map((s) => (
          <Link key={s.slug} href={`/work/${s.slug}`} className="group block">
            <ResponsiveImage
              desktop={s.desktop}
              phone={s.phone}
              alt={s.alt}
              priority
              sizes="(min-width: 1024px) 700px, 100vw"
              className="rounded-sm"
            />
            <p className="mt-4 text-label font-medium group-hover:text-cobalt">
              {s.name}
            </p>
            <p className="mt-1 text-body text-graphite">{s.line}</p>
          </Link>
        ))}
      </div>
    </section>
  );
}

import { ResponsiveImage } from "@/components/site/responsive-image";
import { about } from "@/content/home";

export function About() {
  return (
    <section
      id="about"
      aria-labelledby="about-title"
      className="wrap flex flex-col gap-8 pt-24 lg:flex-row lg:items-center lg:gap-24 lg:pt-[160px]"
    >
      <div className="lg:w-[448px] lg:shrink-0">
        <ResponsiveImage
          desktop="/images/home/about-halftone-desktop.webp"
          phone="/images/home/about-halftone-phone.webp"
          alt={about.alt}
          sizes="(min-width: 1024px) 448px, 100vw"
          className="rounded-sm"
        />
      </div>
      <div className="flex max-w-[560px] flex-col gap-4 lg:gap-6">
        <h2
          id="about-title"
          className="text-h2 font-medium lg:-ml-0.5 lg:text-h2-lg"
        >
          {about.heading}
        </h2>
        {about.paragraphs.map((p) => (
          <p key={p} className="text-lead text-graphite lg:text-lead-lg">
            {p}
          </p>
        ))}
      </div>
    </section>
  );
}

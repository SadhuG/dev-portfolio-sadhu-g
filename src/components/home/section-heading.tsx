import { cn } from "@/lib/utils";

/** Section title (64/34) with an optional subtitle on the right on desktop. */
export function SectionHeading({
  title,
  subtitle,
  id,
  className,
}: {
  title: string;
  subtitle?: string;
  id?: string;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "lg:flex lg:items-end lg:justify-between lg:gap-10",
        className,
      )}
    >
      <h2 id={id} className="text-h2 font-medium lg:-ml-0.5 lg:text-h2-lg">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-3 text-lead text-graphite lg:mt-0 lg:max-w-[340px] lg:text-lead-lg">
          {subtitle}
        </p>
      )}
    </div>
  );
}

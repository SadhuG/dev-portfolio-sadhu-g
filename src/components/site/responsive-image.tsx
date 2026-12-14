import { getImageProps } from "next/image";
import { imageSizes, type ImagePath } from "@/content/images";
import { cn } from "@/lib/utils";

type Props = {
  /** Phone export (shown below 1024 px). */
  phone: ImagePath;
  /** Desktop export. */
  desktop: ImagePath;
  alt: string;
  /** Rendered width in CSS px on desktop and phone, for the browser's size choice. */
  sizes?: string;
  priority?: boolean;
  className?: string;
};

/** One <picture>: the phone crop on phones, the desktop crop from 1024 px. Only one file downloads. */
export function ResponsiveImage({
  phone,
  desktop,
  alt,
  sizes,
  priority,
  className,
}: Props) {
  // Next 16: with art direction, keep lazy loading (only the matching source downloads) and
  // mark the LCP image with fetchPriority instead of the deprecated `priority`.
  // Quality stays at Next 16's default (75); anything else needs images.qualities in next.config.
  const common = {
    alt,
    sizes: sizes ?? "(min-width: 1024px) 1152px, 100vw",
    fetchPriority: priority ? ("high" as const) : undefined,
  };
  const {
    props: { srcSet: desktopSet },
  } = getImageProps({ ...common, src: desktop, ...imageSizes[desktop] });
  const {
    props: { srcSet: phoneSet, ...rest },
  } = getImageProps({ ...common, src: phone, ...imageSizes[phone] });
  return (
    <picture>
      <source
        media="(min-width: 1024px)"
        srcSet={desktopSet}
        sizes={common.sizes}
      />
      <source srcSet={phoneSet} sizes={common.sizes} />
      {/* The width/height attributes come from the phone file, so reserve each crop's own shape
          per breakpoint; otherwise desktop reserves the phone shape and jumps when a lazy image loads. */}
      <img
        {...rest}
        alt={alt}
        style={
          {
            "--ar-phone": `${imageSizes[phone].width} / ${imageSizes[phone].height}`,
            "--ar-desktop": `${imageSizes[desktop].width} / ${imageSizes[desktop].height}`,
          } as React.CSSProperties
        }
        className={cn(
          "aspect-(--ar-phone) h-auto w-full lg:aspect-(--ar-desktop)",
          className,
        )}
      />
    </picture>
  );
}

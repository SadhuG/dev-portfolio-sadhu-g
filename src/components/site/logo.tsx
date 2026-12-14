import Image from "next/image";
import Link from "next/link";

/** SadhuG wordmark: 141×28 on desktop, 120×24 on phones (Figma "Logo" instance). */
export function Logo({ variant = "cobalt" }: { variant?: "cobalt" | "white" }) {
  return (
    <Link href="/" aria-label="SadhuG, home" className="inline-flex shrink-0">
      <Image
        src={`/brand/sadhug-logo-${variant}.svg`}
        alt=""
        width={423}
        height={84}
        loading="eager"
        className="h-6 w-auto lg:h-7"
      />
    </Link>
  );
}

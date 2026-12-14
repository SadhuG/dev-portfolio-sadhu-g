import type { Metadata } from "next";

/** Vercel serves the site on www (sadhug.in redirects there), so links and the sitemap use it too. */
export const siteUrl = "https://www.sadhug.in";

const openGraph = {
  type: "website",
  siteName: "SadhuG",
  locale: "en_IN",
} as const;

/** Canonical address plus full Open Graph data for one page (Next replaces openGraph per page, it doesn't merge). */
export function pageMeta(
  path: string,
  images?: NonNullable<Metadata["openGraph"]>["images"],
): Pick<Metadata, "alternates" | "openGraph"> {
  return {
    alternates: { canonical: path },
    openGraph: { ...openGraph, url: path, ...(images ? { images } : {}) },
  };
}

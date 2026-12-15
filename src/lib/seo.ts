import type { Metadata } from "next";
import type { CaseStudy } from "@/content/case-studies";
import { services } from "@/content/home";
import { email, socials } from "@/content/site";

/** Vercel serves the site on www (sadhug.in redirects there), so links and the sitemap use it too. */
export const siteUrl = "https://www.sadhug.in";

export const siteDescription =
  "I design and build websites, landing pages and custom tools for studios, agencies and small businesses, so the right clients find you, trust what they see and get in touch.";

const openGraph = {
  type: "website",
  siteName: "SadhuG",
  locale: "en_IN",
} as const;

type OgImages = NonNullable<Metadata["openGraph"]>["images"];

/** The site-wide share card (src/app/opengraph-image.png). Pages that set their own openGraph lose it unless it's passed again. */
const defaultOgImage = {
  url: "/opengraph-image.png",
  width: 1200,
  height: 630,
  alt: "SadhuG: websites designed and built by Sudhansh Singh",
};

/** Canonical address plus full Open Graph data for one page (Next replaces openGraph per page, it doesn't merge). */
export function pageMeta(
  path: string,
  images: OgImages = [defaultOgImage],
): Pick<Metadata, "alternates" | "openGraph"> {
  return {
    alternates: { canonical: path },
    openGraph: { ...openGraph, url: path, images },
  };
}

/** 1200×630 JPG share card for a case study. Designed in Figma (Brand kit page, "Project card" component) and exported here; JPG because LinkedIn and WhatsApp skip WebP. */
export function caseStudyOgImage(study: CaseStudy) {
  return {
    url: `/images/work/${study.slug}/og.jpg`,
    width: 1200,
    height: 630,
    alt: study.main.alt,
  };
}

// ---- Structured data (schema.org JSON-LD) ----
// Tells Google and AI answer engines who runs the site, what they offer and
// which page is which project. Everything here repeats facts already on the site.

const ids = {
  website: `${siteUrl}/#website`,
  person: `${siteUrl}/#person`,
  business: `${siteUrl}/#business`,
};

const person = {
  "@type": "Person",
  "@id": ids.person,
  name: "Sudhansh Singh",
  alternateName: "SadhuG",
  url: siteUrl,
  email: `mailto:${email}`,
  jobTitle: "Web designer and developer",
  description:
    "Designs websites and software and writes the code that runs them, for businesses directly and with agencies as a partner.",
  address: { "@type": "PostalAddress", addressCountry: "IN" },
  knowsAbout: [
    "Web design",
    "Web development",
    "Landing pages",
    "Logo and brand identity",
    "CRM and custom software",
    "Figma",
    "Framer",
    "Webflow",
    "Next.js",
    "TypeScript",
    "Tailwind CSS",
  ],
  sameAs: socials.map((s) => s.href),
  worksFor: { "@id": ids.business },
};

const business = {
  "@type": "Organization",
  "@id": ids.business,
  name: "SadhuG",
  url: siteUrl,
  logo: `${siteUrl}/apple-icon.png`,
  image: `${siteUrl}/opengraph-image.png`,
  email,
  description: siteDescription,
  founder: { "@id": ids.person },
  sameAs: socials.map((s) => s.href),
  makesOffer: services.map((s) => ({
    "@type": "Offer",
    itemOffered: {
      "@type": "Service",
      name: s.title,
      description: s.description,
      provider: { "@id": ids.business },
    },
  })),
};

const website = {
  "@type": "WebSite",
  "@id": ids.website,
  url: siteUrl,
  name: "SadhuG",
  description: siteDescription,
  inLanguage: "en-IN",
  publisher: { "@id": ids.business },
};

export function homeJsonLd() {
  return {
    "@context": "https://schema.org",
    "@graph": [website, person, business],
  };
}

export function caseStudyJsonLd(study: CaseStudy) {
  const url = `${siteUrl}/work/${study.slug}`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CreativeWork",
        "@id": `${url}#work`,
        url,
        name: `${study.name} case study`,
        headline: study.intro,
        description: study.metaDescription,
        image: `${siteUrl}${caseStudyOgImage(study).url}`,
        creator: { "@id": ids.person },
        isPartOf: { "@id": ids.website },
        keywords: study.facts
          .filter((f) => ["Scope", "Industry"].includes(f.label))
          .map((f) => f.value)
          .join(", "),
        inLanguage: "en-IN",
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: siteUrl },
          { "@type": "ListItem", position: 2, name: study.name, item: url },
        ],
      },
      // Repeated so the creator reference resolves on this page alone.
      person,
    ],
  };
}

/** Safe for a <script> tag: "<" can't close it early. */
export function serializeJsonLd(data: object) {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

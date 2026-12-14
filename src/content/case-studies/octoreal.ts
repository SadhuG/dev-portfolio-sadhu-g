import type { ImagePath } from "../images";
import type { CaseStudy } from "./types";

const img = (n: string) => ({
  desktop: `/images/work/octoreal/${n}-desktop.webp` as ImagePath,
  phone: `/images/work/octoreal/${n}-phone.webp` as ImagePath,
});

export const octoreal = {
  slug: "octoreal",
  name: "Octoreal",
  label: "Partner agency",
  intro: "A logo, brand and website for a design and development agency.",
  note: "Octoreal is the agency I partner with, the team behind the Om Jewellers project. I designed its logo and brand kit, and I’m designing and building its new website.",
  facts: [
    { label: "Scope", value: "Logo and brand kit, website" },
    { label: "Role", value: "Design and build" },
    { label: "Industry", value: "Design and development agency" },
    {
      label: "Status",
      value: "Work in progress",
      extra: "The site goes live soon",
    },
  ],
  main: {
    ...img("main"),
    alt: "The Octoreal website on a laptop and a phone.",
  },
  brief:
    "Octoreal designs and builds websites, SaaS products, internal tools and AI integrations. It needed a logo and a brand kit to keep everything it puts out consistent, and a website that says plainly what it builds and how a project runs, with a new version for clients to try every Friday.",
  did: [
    {
      title: "Logo",
      text: "A lowercase wordmark, octoreal, that reads clearly on light and dark backgrounds.",
    },
    {
      title: "Brand kit",
      text: "Colours, type and simple rules for using the logo: five colours from deep navy to coral, and Inter for type.",
    },
    {
      title: "Website",
      text: "A home page with the services, recent work and how a project runs, with a new version to try every Friday, and a start-a-project page where new clients describe their project in a fill-in-the-blanks sentence. Designed for phone and desktop.",
    },
  ],
  didImages: [
    { ...img("did-1"), alt: "The octoreal wordmark on light and dark." },
    { ...img("did-2"), alt: "Octoreal’s five colours and Inter type." },
    {
      ...img("did-3"),
      alt: "The weekly plan card from the Octoreal home page.",
    },
  ],
  screensSubline:
    "Real screenshots, desktop and phone, of the site as it stands now.",
  screenRows: [
    {
      items: [
        {
          ...img("screen-1"),
          span: "wide",
          caption: "Home page, desktop",
          alt: "The Octoreal home page on desktop.",
        },
        {
          ...img("screen-2"),
          span: "narrow",
          caption: "Home page, phone: the opening and the services",
          alt: "The opening and the services of the Octoreal home page on two phones.",
        },
      ],
    },
    {
      items: [
        {
          ...img("screen-3"),
          span: "wide",
          caption: "Home page, desktop: a new version to try every Friday",
          alt: "The weekly process section of the Octoreal home page on desktop.",
        },
        {
          ...img("screen-4"),
          span: "narrow",
          caption: "Recent work and the weekly process, phone",
          alt: "Recent work and the weekly process on two phones.",
        },
      ],
    },
  ],
  outcome: {
    delivered:
      "So far: the logo, the brand kit and the website’s design. The site is being built now and goes live soon.",
    forBusinessLabel: "For the business",
    forBusiness:
      "A website that carries Octoreal’s way of working: plain about what the team builds, showing real client work like Om Jewellers, and walking a new lead through how a project runs week by week, so they can trust the team before the first conversation.",
    forVisitors:
      "Once the site is live: a short form where they describe their project by completing one sentence.",
  },
  ending: {
    heading: "Running an agency like Octoreal?",
    body: "This project used two of my three services.",
    used: ["websites", "brand"],
  },
  nextLine: "A logo, brand and website for a design and development agency.",
  nextScene: {
    ...img("next"),
    alt: "The Landon & Co website on a laptop and a phone.",
  },
  metaDescription:
    "A logo, brand kit and website for Octoreal, a design and development agency, designed and built by Sudhansh Singh.",
} satisfies CaseStudy;

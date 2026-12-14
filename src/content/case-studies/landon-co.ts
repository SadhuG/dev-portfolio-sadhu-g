import type { ImagePath } from "../images";
import type { CaseStudy } from "./types";

const img = (n: string) => ({
  desktop: `/images/work/landon-co/${n}-desktop.webp` as ImagePath,
  phone: `/images/work/landon-co/${n}-phone.webp` as ImagePath,
});

export const landon = {
  slug: "landon-co",
  name: "Landon & Co",
  label: "Self-initiated, fictional studio",
  intro: "A brand and website for an architecture and interior studio.",
  note: "Landon & Co is a studio I invented to show a full brand and website, end to end. Its name, projects and quotes are made up.",
  facts: [
    { label: "Scope", value: "Logo and brand kit, website" },
    { label: "Role", value: "Design and build" },
    { label: "Industry", value: "Architecture and interior design" },
    {
      label: "Test link",
      value: "test.sadhug.in/landon",
      href: "https://test.sadhug.in/landon",
      extra: "Live site deploying soon",
    },
  ],
  main: {
    ...img("main"),
    alt: "The Landon & Co website on a laptop and a phone.",
  },
  brief:
    "A small architecture and interior studio wins work through its built projects. Its website has to show those projects properly, with their facts and drawings, explain how the studio works from the first drawing to the finished space, and make it easy to get in touch.",
  did: [
    {
      title: "Logo",
      text: "A full wordmark, LANDON & CO., and a compact plus mark, +L&Co, for the places where the full name won’t fit.",
    },
    {
      title: "Brand kit",
      text: "Colours, type and simple rules for using the logo, so the website and everything else the studio puts out looks like one business.",
    },
    {
      title: "Website",
      text: "Home, Projects, Services, Process, Studio and Contact, designed for phone and desktop. Projects come first, because a studio like this wins work by showing what it has built.",
    },
    {
      title: "Project pages",
      text: "Each project shows its location, size and services, plus drawings that open full size.",
    },
    {
      title: "Enquiry form",
      text: "Name, email, phone, the service needed and a message. Asking for the service up front tells the studio what each enquiry is about before it replies.",
    },
  ],
  didImages: [
    {
      ...img("did-1"),
      alt: "The LANDON & CO. wordmark and the +L&Co plus mark.",
    },
    { ...img("did-2"), alt: "Landon & Co’s colours and type." },
    { ...img("did-3"), alt: "A close-up of the Landon & Co enquiry form." },
  ],
  screensSubline: "Real screenshots, desktop and phone.",
  screenRows: [
    {
      items: [
        {
          ...img("screen-1"),
          span: "wide",
          caption: "Homepage, desktop",
          alt: "The Landon & Co homepage on desktop.",
        },
        {
          ...img("screen-2"),
          span: "narrow",
          caption: "Project page and enquiry form, phone",
          alt: "A project page and the enquiry form on two phones.",
        },
      ],
    },
    {
      items: [
        {
          ...img("screen-3"),
          span: "full",
          caption: "Project page, desktop, the whole scroll in four parts",
          alt: "A full project page on desktop, cut into four parts.",
        },
      ],
    },
  ],
  outcome: {
    delivered:
      "A logo, a brand kit and a full website, designed and built by me. It runs on a test link while the live site is deployed.",
    forBusinessLabel: "For the studio",
    forBusiness:
      "A place to show every project with its facts and drawings, and enquiries that already say which service the client needs.",
    forVisitors:
      "Browse homes and commercial spaces, open a project’s drawings full size, and send an enquiry from the Start a project button on any page.",
  },
  ending: {
    heading: "Running a studio like Landon & Co?",
    body: "This project used two of my three services.",
    used: ["websites", "brand"],
  },
  nextLine: "A brand and website for an architecture and interior studio.",
  nextScene: {
    ...img("next"),
    alt: "Om Jewellers’ CRM on a laptop and its website on a phone.",
  },
  metaDescription:
    "A logo, brand kit and website for Landon & Co, a fictional architecture and interior studio, designed and built by Sudhansh Singh.",
} satisfies CaseStudy;

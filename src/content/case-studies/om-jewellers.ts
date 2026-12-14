import type { ImagePath } from "../images";
import type { CaseStudy } from "./types";

const img = (n: string) => ({
  desktop: `/images/work/om-jewellers/${n}-desktop.webp` as ImagePath,
  phone: `/images/work/om-jewellers/${n}-phone.webp` as ImagePath,
});

export const om = {
  slug: "om-jewellers",
  name: "Om Jewellers",
  label: "With Octoreal, as white-label partner",
  intro: "A bilingual website and a WhatsApp CRM for a family jeweller.",
  note: "Om Jewellers has served Jagdalpur for 23 years. As Octoreal’s white-label partner, I designed the website and the CRM, built the CRM and managed the project.",
  facts: [
    { label: "Scope", value: "Website and WhatsApp CRM" },
    { label: "Role", value: "Design, CRM build, project management" },
    { label: "Industry", value: "Jewellery retail" },
    { label: "Timeline", value: "Website & CRM: eight weeks" },
  ],
  main: {
    ...img("main"),
    alt: "The Om Jewellers website on a laptop and a phone.",
  },
  brief:
    "Om Jewellers has served Jagdalpur for 23 years, with years of customer records kept on paper. The family wanted one place to keep every customer and send festival offers on WhatsApp, and a website that introduces them and helps customers find their new shop on Palace Road, in Hindi and English.",
  did: [
    {
      title: "Website",
      text: "A bilingual site in Hindi and English: a letter from the family, seven collections on one page, and directions to the new shop on Palace Road.",
    },
    {
      title: "WhatsApp CRM",
      text: "Years of paper records, typed into one customer list with birthdays and anniversaries. Staff pick a date, add a photo and write an offer, and the CRM sends it on WhatsApp.",
    },
    {
      title: "Project management",
      text: "I ran both projects for Octoreal, from the first plan to delivery in eight weeks.",
    },
  ],
  didImages: [
    { ...img("did-1"), alt: "The family letter on the Om Jewellers website." },
    {
      ...img("did-2"),
      alt: "The seven collections on the Om Jewellers website.",
    },
    { ...img("did-3"), alt: "The CRM’s festival offer form." },
  ],
  screensSubline:
    "Real screenshots, desktop and phone. The CRM is shown with sample data.",
  screenRows: [
    {
      part: "Part 1: Website",
      items: [
        {
          ...img("screen-1"),
          span: "wide",
          caption: "Website, desktop: the seven collections",
          alt: "The seven collections on the Om Jewellers website, desktop.",
        },
        {
          ...img("screen-2"),
          span: "narrow",
          caption: "Website, phone",
          alt: "The Om Jewellers website on two phones.",
        },
      ],
    },
    {
      part: "Part 2: WhatsApp CRM",
      items: [
        {
          ...img("screen-3"),
          span: "wide",
          caption: "CRM dashboard, desktop, with sample data",
          alt: "The CRM dashboard with customer and promotion counts, sample data.",
        },
        {
          ...img("screen-4"),
          span: "narrow",
          caption: "Customer list and team roles",
          alt: "The CRM’s customer list and team roles, sample data.",
        },
      ],
    },
  ],
  outcome: {
    delivered:
      "A bilingual website, live at omjewellersjdp.com, and a WhatsApp CRM that shop staff run, with the owner keeping an eye on it.",
    forBusinessLabel: "For the business",
    forBusiness:
      "Years of paper records in one customer list, and birthday, anniversary and festival offers sent on WhatsApp.",
    forVisitors:
      "The family’s story, seven collections and the way to the new shop, in Hindi and English.",
  },
  ending: {
    heading: "Running a jewellery business like Om Jewellers?",
    body: "This project used two of my three services.",
    used: ["websites", "tools"],
  },
  nextLine: "A bilingual website and a WhatsApp CRM for a family jeweller.",
  nextScene: {
    ...img("next"),
    alt: "The Octoreal website on a laptop and a phone.",
  },
  metaDescription:
    "A bilingual website and a WhatsApp CRM for Om Jewellers, a family jeweller in Jagdalpur, built with Octoreal as white-label partner.",
} satisfies CaseStudy;

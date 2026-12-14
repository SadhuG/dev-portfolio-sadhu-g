import type { ImagePath } from "./images";

// Copy from Figma "Homepage / Desktop D" (10287:1773), word for word.

export const hero = {
  headline: ["A website as good as", "the work behind it."],
  subtitle:
    "I design and build websites, landing pages and custom tools with the same care you put into your own work, so the right clients find you, trust what they see and get in touch.",
  scenes: [
    {
      slug: "landon-co",
      name: "Landon & Co",
      line: "Logo, brand kit and website",
      desktop: "/images/home/hero-landon-desktop.webp",
      phone: "/images/home/hero-landon-phone.webp",
      alt: "The Landon & Co website open on a laptop.",
    },
    {
      slug: "octoreal",
      name: "Octoreal",
      line: "Logo, brand and website",
      desktop: "/images/home/hero-octoreal-desktop.webp",
      phone: "/images/home/hero-octoreal-phone.webp",
      alt: "The Octoreal website open on a phone.",
    },
  ],
} as const;

export const workIntro = {
  title: "From sketch to launch",
  subtitle:
    "Brands, websites and software, each one designed and built by me. Every project opens a short case study.",
};

export type WorkRow = {
  slug: string;
  name: string;
  tag: string;
  description: string;
  lead: string;
  services: string;
  desktop: ImagePath;
  phone: ImagePath;
  alt: string;
};

export const workRows: WorkRow[] = [
  {
    slug: "landon-co",
    name: "Landon & Co",
    tag: "Self-initiated, fictional studio",
    description: "A brand and website for an architecture and interior studio.",
    lead: "The enquiry form asks which service a client needs, so every enquiry arrives already sorted.",
    services: "Services: Logo and brand kit, website",
    desktop: "/images/home/work-landon-desktop.webp",
    phone: "/images/home/work-landon-phone.webp",
    alt: "Landon & Co’s enquiry page on a laptop, its homepage on a phone, and its brand card.",
  },
  {
    slug: "om-jewellers",
    name: "Om Jewellers",
    tag: "With Octoreal, as white-label partner",
    description:
      "A bilingual website and a WhatsApp CRM for a family jeweller.",
    lead: "Years of paper records, now one customer list that sends festival offers.",
    services:
      "Services: Website design, CRM design and build, project management",
    desktop: "/images/home/work-om-desktop.webp",
    phone: "/images/home/work-om-phone.webp",
    alt: "The Om Jewellers website on a laptop and a phone.",
  },
  {
    slug: "octoreal",
    name: "Octoreal",
    tag: "Partner agency",
    description:
      "A logo, brand and website for a design and development agency.",
    lead: "New clients describe their project in a fill-in-the-blanks sentence.",
    services: "Services: Logo, brand, website",
    desktop: "/images/home/work-octoreal-desktop.webp",
    phone: "/images/home/work-octoreal-phone.webp",
    alt: "The Octoreal website on a laptop and a phone.",
  },
];

export type ServiceId = "websites" | "tools" | "brand";

export const services: {
  id: ServiceId;
  title: string;
  description: string;
  desktop: ImagePath;
  phone: ImagePath;
  alt: string;
}[] = [
  {
    id: "websites",
    title: "Websites and landing pages",
    description:
      "A site that shows your work at its best and makes enquiring easy. A landing page for each campaign you run, and enquiry forms that ask the right questions up front.",
    desktop: "/images/home/service-websites-desktop.webp",
    phone: "/images/home/service-websites-phone.webp",
    alt: "A website on a laptop and a phone.",
  },
  {
    id: "tools",
    title: "Custom tools and software",
    description:
      "CRMs, trackers and dashboards built around the way your team already works.",
    desktop: "/images/home/service-tools-desktop.webp",
    phone: "/images/home/service-tools-phone.webp",
    alt: "A CRM dashboard in a browser window.",
  },
  {
    id: "brand",
    title: "Logo and brand kit",
    description:
      "A logo plus a simple guide to colours, type and how to use them, so everything you put out looks like one business.",
    desktop: "/images/home/service-brand-desktop.webp",
    phone: "/images/home/service-brand-phone.webp",
    alt: "Octoreal’s logo on two cards, with its type and five colours.",
  },
];

export const servicesTitle = "What I can do for you";

export const agencyBand = {
  heading: "Working with an agency?",
  text: "I can build under your name, join your team on a project, or work on your own site and tools.",
  link: "Tell me about your agency",
};

export const process = {
  title: "How we work together",
  subtitle: "What you see at each step, from the first call to launch.",
  steps: [
    {
      title: "Plan",
      description:
        "A call and a short brief, then a written plan of what we’ll build.",
      img: "plan",
      alt: "A one-page project plan listing pages, features and handover.",
    },
    {
      title: "Design",
      description:
        "Wireframes, then finished screens. You see the whole design before anything is built, with two rounds of changes.",
      img: "design",
      alt: "A wireframe beside the finished screen, tagged “Changes: round 1 of 2”.",
    },
    {
      title: "Build",
      description:
        "Built for phone and desktop, on a simple test link you can click through.",
      img: "build",
      alt: "A site on a phone with its test link, test.sadhug.in/landon.",
    },
    {
      title: "Launch",
      description:
        "It goes live, I walk you through it, and I fix anything that comes up for 30 days.",
      img: "launch",
      alt: "The live site in a browser, tagged “Live, with 30 days of fixes”.",
    },
  ],
  weekly: {
    title: "An update every week",
    text: "Every week you get a short update: what’s done, what’s next, and anything I need from you.",
    note: {
      heading: "Week 3 update",
      from: "From Sudhansh",
      done: "Home and project pages are on your test link, ready to click through.",
      next: "The enquiry form, then the phone layout.",
      fromYou: "Final photos for two projects, by Tuesday.",
      link: "Open the test link",
    },
  },
} as const;

export const about = {
  heading: "Hi, I’m Sudhansh.",
  paragraphs: [
    "I design websites and software, and I write the code that runs them. I work with businesses directly, and with agencies as a partner behind their team.",
    "One person from the first sketch to the live site, so nothing gets lost between design and build.",
    "I design in Figma and build in Framer, Webflow, or Next.js with TypeScript and Tailwind.",
  ],
  alt: "An abstract halftone print in ink, cobalt and one yellow dot.",
};

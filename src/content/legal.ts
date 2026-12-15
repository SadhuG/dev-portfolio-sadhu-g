// Copy from Figma (/privacy, /how-i-work, /terms). These are the user's decided terms; keep word for word.

export type LegalPage = {
  slug: "privacy" | "how-i-work" | "terms";
  title: string;
  lead: string;
  updated: string;
  metaDescription: string;
  sections: { id: string; heading: string; body: string[] }[];
};

const updated = "Last updated December 2026";

export const privacy: LegalPage = {
  slug: "privacy",
  title: "Privacy policy",
  lead: "I collect only what you send me through the form, plus anonymous page counts. No cookies.",
  updated,
  metaDescription:
    "What sadhug.in collects, why, who handles it, and how long it is kept.",
  sections: [
    {
      id: "who-i-am",
      heading: "Who I am",
      body: [
        "Sudhansh Singh, working as SadhuG, based in India. Write to hello@sadhug.in.",
      ],
    },
    {
      id: "the-law",
      heading: "The law this follows",
      body: [
        "India’s Digital Personal Data Protection Act, 2023 (the DPDP Act).",
      ],
    },
    {
      id: "what-the-form-collects",
      heading: "What the form collects",
      body: [
        "Your name, email, phone if you add it, studio or company, what you need, and your message.",
      ],
    },
    {
      id: "how-i-use-it",
      heading: "How I use it",
      body: [
        "Only to reply to you and prepare for our call. Never sold, never used for ads.",
      ],
    },
    {
      id: "who-handles-it",
      heading: "Who handles it for me",
      body: ["Formspree receives form messages on my behalf, as a processor."],
    },
    {
      id: "cookies-and-analytics",
      heading: "Cookies and analytics",
      body: [
        "No cookies. Page counts and page load times come from cookieless analytics that don’t identify you.",
      ],
    },
    {
      id: "how-long-i-keep-it",
      heading: "How long I keep it",
      body: [
        "Enquiries are deleted 12 months after our last message. If we work together, invoices and project emails are kept for at least as long as the law requires, and may be kept longer for my own records.",
      ],
    },
    {
      id: "your-requests",
      heading: "Your requests",
      body: [
        "To see, correct or delete your details, write to hello@sadhug.in.",
      ],
    },
    {
      id: "changes",
      heading: "Changes to this policy",
      body: ["The date at the top shows the latest version."],
    },
  ],
};

export const howIWork: LegalPage = {
  slug: "how-i-work",
  title: "Terms of business",
  lead: "How I work, in plain words. Every proposal I send uses these same terms.",
  updated,
  metaDescription:
    "How Sudhansh Singh (SadhuG) works: proposals, revisions, payments, ownership, fixes, cancellation and liability.",
  sections: [
    {
      id: "scope-and-proposals",
      heading: "Scope and proposals",
      body: [
        "Every project starts with a written proposal: what I’ll build, and by when.",
      ],
    },
    {
      id: "how-we-work",
      heading: "How we work",
      body: ["A clear plan, then an update from me every week."],
    },
    {
      id: "revisions",
      heading: "Revisions",
      body: [
        "The design phase includes two rounds of changes. Anything beyond that is quoted separately.",
      ],
    },
    {
      id: "payments",
      heading: "Payments",
      body: [
        "When invoices go out and when they’re due is set in each proposal.",
      ],
    },
    {
      id: "who-owns-the-work",
      heading: "Who owns the work",
      body: [
        "You own the work once it’s paid in full. I can still show it in my portfolio and write or talk about it, leaving out anything private.",
      ],
    },
    {
      id: "your-logins-and-data",
      heading: "Your logins and data",
      body: [
        "I keep your logins, files and customer data private and use them only for your project. Once the project is finished, including the 30 days of fixes, I delete your logins and customer data.",
      ],
    },
    {
      id: "fixes-after-launch",
      heading: "Fixes after launch",
      body: ["For 30 days after launch, I fix bugs in what I built."],
    },
    {
      id: "cancellation",
      heading: "Cancellation",
      body: [
        "If you cancel a project, you pay for the work done so far or 50% of the quoted price, whichever is higher. If I can’t finish a project, I refund what you’ve paid for the work I haven’t delivered.",
      ],
    },
    {
      id: "liability",
      heading: "Liability",
      body: [
        "Handover happens only once everything is fully tested and you’re happy with it. Before handover, the most I’m liable for is what you’ve paid me for the project.",
        "After handover, I’m not liable if something stops working, though I still fix bugs for the first 30 days, as above. At any time, I’m not liable for lost business or other indirect losses, for outages in services I don’t control, like hosting, or for content you supply.",
      ],
    },
    {
      id: "governing-law",
      heading: "Governing law",
      body: [
        "These terms follow the laws of India. Any dispute goes to the courts in Jaipur, Rajasthan.",
      ],
    },
    {
      id: "changes",
      heading: "Changes to these terms",
      body: ["The date at the top shows the latest version."],
    },
  ],
};

export const terms: LegalPage = {
  slug: "terms",
  title: "Terms of service",
  lead: "The rules for using this website. Project work is covered by the terms of business.",
  updated,
  metaDescription: "The rules for using sadhug.in.",
  sections: [
    {
      id: "using-this-site",
      heading: "Using this site",
      body: ["Browse it, share it and link to it freely."],
    },
    {
      id: "who-owns-the-content",
      heading: "Who owns the content",
      body: [
        "The words, designs and code here are mine, unless credited otherwise.",
      ],
    },
    {
      id: "links",
      heading: "Links to other sites",
      body: ["I’m not responsible for the sites I link to."],
    },
    {
      id: "no-warranty",
      heading: "No warranty",
      body: [
        "I keep the site accurate and running, but can’t promise it’s always error-free.",
      ],
    },
    {
      id: "governing-law",
      heading: "Governing law",
      body: [
        "These terms follow the laws of India. Any dispute goes to the courts in Jaipur, Rajasthan.",
      ],
    },
    {
      id: "changes",
      heading: "Changes to these terms",
      body: ["The date at the top shows the latest version."],
    },
  ],
};

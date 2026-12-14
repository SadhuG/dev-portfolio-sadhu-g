// Copy from Figma (Homepage contact section, /contact Sent). Drafted lines are marked.

export const contactCopy = {
  heading: "Tell me about your project.",
  intro: "A few details now help me send you a useful first reply.",
  nextHeading: "What happens next",
  steps: [
    {
      title: "I reply within a day",
      text: "A personal note, with a few questions if I need them.",
    },
    {
      title: "We talk it through",
      text: "A call about your business, what you need, and what can wait.",
    },
    {
      title: "We get started",
      text: "A clear plan and contract, then an update from me every week.",
    },
  ],
  submit: "Send it over",
  sending: "Sending…", // drafted
  failed: "Your message didn’t send. Please try again, or email me at", // drafted
} as const;

export const sentCopy = {
  heading: ["Thanks.", "It’s with me."],
  intro: "Your project details have reached me. Here’s what happens from here.",
  done: {
    title: "Your message reached me",
    status: "Done",
    text: "Sent just now. Nothing more needed from you yet.",
  },
  next: "Next",
  summaryHeading: "What you sent",
  addMore: "Something to add? Email",
  labels: {
    name: "Name",
    email: "Email",
    phone: "Phone",
    company: "Studio or company",
    fit: "You are",
    services: "Services",
    message: "Project",
  },
} as const;

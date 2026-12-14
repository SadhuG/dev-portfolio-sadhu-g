export const email = "hello@sadhug.in";

/** Section links. On the homepage they jump; elsewhere they go to the homepage section. */
export const sectionNav = [
  { label: "Work", id: "work" },
  { label: "Services", id: "services" },
  { label: "Process", id: "process" },
  { label: "About", id: "about" },
] as const;

export const socials = [
  { label: "LinkedIn", href: "https://www.linkedin.com/in/sudhu-g/" },
  { label: "GitHub", href: "https://github.com/SadhuG" },
  { label: "X", href: "https://x.com/iamsudhug" },
] as const;

export const legalLinks = [
  { label: "Privacy policy", href: "/privacy" },
  { label: "Terms of business", href: "/how-i-work" },
  { label: "Terms of service", href: "/terms" },
] as const;

export function sectionHref(id: string, onHome: boolean) {
  return onHome ? `#${id}` : `/#${id}`;
}

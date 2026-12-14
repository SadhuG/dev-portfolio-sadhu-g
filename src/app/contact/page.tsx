import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import { ContactSection } from "@/components/contact/contact-section";

export const metadata: Metadata = {
  title: "Start a project",
  description:
    "Tell me about your project. A few details now help me send you a useful first reply.",
  ...pageMeta("/contact"),
};

export default function ContactPage() {
  return (
    <main>
      <ContactSection asPage />
    </main>
  );
}

import type { Metadata } from "next";
import { ContactSection } from "@/components/contact/contact-section";

export const metadata: Metadata = {
  title: "Start a project",
  description:
    "Tell me about your project. A few details now help me send you a useful first reply.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <main>
      <ContactSection asPage />
    </main>
  );
}

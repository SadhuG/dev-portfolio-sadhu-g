import type { Metadata } from "next";
import { LegalLayout } from "@/components/legal/legal-layout";
import { terms } from "@/content/legal";

export const metadata: Metadata = {
  title: terms.title,
  description: terms.metaDescription,
  alternates: { canonical: "/terms" },
};

export default function Page() {
  return <LegalLayout page={terms} />;
}

import type { Metadata } from "next";
import { LegalLayout } from "@/components/legal/legal-layout";
import { privacy } from "@/content/legal";

export const metadata: Metadata = {
  title: privacy.title,
  description: privacy.metaDescription,
  alternates: { canonical: "/privacy" },
};

export default function Page() {
  return <LegalLayout page={privacy} />;
}

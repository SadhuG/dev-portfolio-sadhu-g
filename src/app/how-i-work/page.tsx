import type { Metadata } from "next";
import { LegalLayout } from "@/components/legal/legal-layout";
import { howIWork } from "@/content/legal";

export const metadata: Metadata = {
  title: howIWork.title,
  description: howIWork.metaDescription,
  alternates: { canonical: "/how-i-work" },
};

export default function Page() {
  return <LegalLayout page={howIWork} />;
}

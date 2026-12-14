import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import { LegalLayout } from "@/components/legal/legal-layout";
import { terms } from "@/content/legal";

export const metadata: Metadata = {
  title: terms.title,
  description: terms.metaDescription,
  ...pageMeta("/terms"),
};

export default function Page() {
  return <LegalLayout page={terms} />;
}

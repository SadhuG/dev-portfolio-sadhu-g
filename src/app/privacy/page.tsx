import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import { LegalLayout } from "@/components/legal/legal-layout";
import { privacy } from "@/content/legal";

export const metadata: Metadata = {
  title: privacy.title,
  description: privacy.metaDescription,
  ...pageMeta("/privacy"),
};

export default function Page() {
  return <LegalLayout page={privacy} />;
}

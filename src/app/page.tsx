import { ContactSection } from "@/components/contact/contact-section";
import { About } from "@/components/home/about";
import { Hero } from "@/components/home/hero";
import { Process } from "@/components/home/process";
import { Services } from "@/components/home/services";
import { Work } from "@/components/home/work";
import type { Metadata } from "next";
import { JsonLd } from "@/components/site/json-ld";
import { homeJsonLd, pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta("/");

export default function Home() {
  return (
    <main>
      <JsonLd data={homeJsonLd()} />
      <Hero />
      <Work />
      <Services />
      <Process />
      <About />
      <ContactSection />
    </main>
  );
}

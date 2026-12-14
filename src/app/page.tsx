import { ContactSection } from "@/components/contact/contact-section";
import { About } from "@/components/home/about";
import { Hero } from "@/components/home/hero";
import { Process } from "@/components/home/process";
import { Services } from "@/components/home/services";
import { Work } from "@/components/home/work";

export default function Home() {
  return (
    <main>
      <Hero />
      <Work />
      <Services />
      <Process />
      <About />
      <ContactSection />
    </main>
  );
}

import { HeroSection } from "@/components/landing/HeroSection";
import { ExamplesSection } from "@/components/landing/ExamplesSection";
import { ContactSection } from "@/components/landing/ContactSection";
import { Footer } from "@/components/landing/Footer";

export default function Home() {
  return (
    <main className="flex-1">
      <HeroSection />
      <ExamplesSection />
      <ContactSection />
      <Footer />
    </main>
  );
}

import { AboutSection } from "@/components/AboutSection";
import { Hero } from "@/components/Hero";
import { OurWorkSection } from "@/components/OurWorkSection";
import { ProcessSection } from "@/components/ProcessSection";
import { ScrollToTop } from "@/components/ScrollToTop";
import { ServicesSection } from "@/components/ServicesSection";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { StatsBanner } from "@/components/StatsBanner";

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main>
        <Hero />
        <AboutSection />
        <StatsBanner />
        <ServicesSection />
        <ProcessSection />
        <OurWorkSection />
      </main>
      <SiteFooter />
      <ScrollToTop />
    </>
  );
}

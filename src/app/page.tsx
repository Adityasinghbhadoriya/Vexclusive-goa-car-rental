import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { HeroSection } from "@/components/sections/hero-section";
import { HighlightsSection } from "@/components/sections/highlights-section";
import { FleetSection } from "@/components/sections/fleet-section";
import { StatsSection } from "@/components/sections/stats-section";
import { ProcessSection } from "@/components/sections/process-section";
import { ServicesSection } from "@/components/sections/services-section";
import { DeliverySection } from "@/components/sections/delivery-section";
import { DestinationsSection } from "@/components/sections/destinations-section";
import { ReviewsSection } from "@/components/sections/reviews-section";
import { FaqSection } from "@/components/sections/faq-section";

export default function Home() {
  return (
    <>
      <a
        href="#top"
        className="fixed top-4 left-4 z-[70] -translate-y-24 rounded-full bg-white px-4 py-2 text-sm text-ink shadow-card focus:translate-y-0"
      >
        Skip to content
      </a>
      <SiteHeader />
      <main id="top" tabIndex={-1} className="scroll-target">
        <HeroSection />
        <HighlightsSection />
        <FleetSection />
        <StatsSection />
        <ProcessSection />
        <ServicesSection />
        <DeliverySection />
        <DestinationsSection />
        <ReviewsSection />
        <FaqSection />
      </main>
      <SiteFooter />
    </>
  );
}

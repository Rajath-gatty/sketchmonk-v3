import { SiteFooter, SiteNav } from "./components/site-chrome";
import { AutomationSection } from "./home/sections/automation-section";
import { CapabilitiesSection } from "./home/sections/capabilities-section";
import { DomainsSection } from "./home/sections/domains-section";
import { EngagementSection } from "./home/sections/engagement-section";
import { FinalCtaSection } from "./home/sections/final-cta-section";
import { HeroSection } from "./home/sections/hero-section";
import { ProofSection } from "./home/sections/proof-section";
import { TestimonialsSection } from "./home/sections/testimonials-section";
import { TrustMetricsSection } from "./home/sections/trust-metrics-section";

export default function Home() {
  return (
    <main className="min-h-screen overflow-hidden bg-background text-foreground">
      <SiteNav />
      <HeroSection />
      <CapabilitiesSection />
      <AutomationSection />
      <ProofSection />
      <DomainsSection />
      <TrustMetricsSection />
      <TestimonialsSection />
      <EngagementSection />
      <FinalCtaSection />
      <SiteFooter />
    </main>
  );
}

import { CapabilitiesSection } from "./home/sections/capabilities-section";
import { DomainsSection } from "./home/sections/domains-section";
import { EngagementSection } from "./home/sections/engagement-section";
import { FinalCtaSection } from "./home/sections/final-cta-section";
import { HeroSection } from "./home/sections/hero-section";
import { PartnersSection } from "./home/sections/partners-section";
import { ProofSection } from "./home/sections/proof-section";
import RevealTextSection from "./home/sections/reveal-text-section";
import { TrustMetricsSection } from "./home/sections/trust-metrics-section";

export default function Home() {
  return (
    <main className="min-h-screen overflow-hidden bg-background text-foreground">
      <HeroSection />
      <CapabilitiesSection />
      {/* <AutomationSection /> */}
      <RevealTextSection text="We design and build AI systems that power real-time decisions for government and commercial enterprises across APAC — from command centers to factory floors." />
      <ProofSection />
      <DomainsSection />
      <TrustMetricsSection />
      <PartnersSection />
      {/* <TestimonialsSection /> */}
      <EngagementSection />
      <FinalCtaSection />
    </main>
  );
}

import { JsonLd } from "./components/page-sections";
import { pageMetadata } from "./content/metadata";
import { websiteSchema } from "./content/schema";
import { CapabilitiesSection } from "./home/sections/capabilities-section";
import { DomainsSection } from "./home/sections/domains-section";
import { EngagementSection } from "./home/sections/engagement-section";
import { FinalCtaSection } from "./home/sections/final-cta-section";
import { HeroSection } from "./home/sections/hero-section";
import { PartnersSection } from "./home/sections/partners-section";
import { ProofSection } from "./home/sections/proof-section";
import RevealTextSection from "./home/sections/reveal-text-section";
import { TrustMetricsSection } from "./home/sections/trust-metrics-section";

export const metadata = pageMetadata({
  path: "/",
  title: "Sketchmonk | Mission-Critical Engineering & AI Automation",
  description:
    "Product engineering, Defensive modernization, AI implementation. Forward deployed engineering team for cybersecurity, defence and legacy modernization.",
  ogDescription:
    "Serious technology products for high-stakes operations across defence, cyber security, AI automation, robotics, and enterprise systems.",
});

export default function Home() {
  return (
    <main className="min-h-screen overflow-hidden bg-background text-foreground">
      <JsonLd data={websiteSchema()} />
      <HeroSection />
      <CapabilitiesSection />
      {/* <AutomationSection /> */}
      <RevealTextSection text="We design and build AI systems that power real-time decisions for government and commercial enterprises across APAC — from command centers to factory floors" />
      <ProofSection />
      <DomainsSection />
      <TrustMetricsSection />
      <PartnersSection />
      {/* <TestimonialsSection /> */}
      <EngagementSection />
      <FinalCtaSection copy="We don't deliver projects and walk away. Our engineers sit with yours until it's in production." />
    </main>
  );
}

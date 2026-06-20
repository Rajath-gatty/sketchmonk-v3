export type Industry = {
  slug: string;
  title: string;
  eyebrow: string;
  description: string;
  metadataTitle: string;
  metadataDescription: string;
  systems: string[];
  projects: string[];
  relatedSolutions: string[];
  faqs: { question: string; answer: string }[];
};

export const industries: Industry[] = [
  {
    slug: "defence",
    title: "Defence and public-sector systems",
    eyebrow: "High-stakes domain",
    description:
      "Mission-critical software interfaces, dashboards, robotics control surfaces, and secure workflows for high-stakes teams.",
    metadataTitle: "Defence Technology Software Partner | Sketchmonk",
    metadataDescription:
      "Sketchmonk builds mission-critical product interfaces, secure dashboards, robotics control surfaces, and operational software for defence-sector contexts.",
    systems: [
      "Operational dashboards",
      "Robotics control interfaces",
      "Role-based workflow tools",
      "Simulation and reporting surfaces",
    ],
    projects: ["DRDO", "ANSCER Robotics"],
    relatedSolutions: ["defence-systems", "cyber-security"],
    faqs: [
      {
        question: "Does Sketchmonk work in defence technology?",
        answer:
          "Sketchmonk has named defence-sector proof through DRDO and keeps public copy intentionally high-level for sensitive work.",
      },
    ],
  },
  {
    slug: "manufacturing",
    title: "Manufacturing operations",
    eyebrow: "Industrial systems",
    description:
      "Manufacturing operations software for monitoring, automation, analytics, reporting, and production workflow visibility.",
    metadataTitle: "Manufacturing Operations Software | Sketchmonk",
    metadataDescription:
      "Sketchmonk builds manufacturing operations dashboards, industrial monitoring interfaces, reporting systems, and automation workflows.",
    systems: [
      "Production monitoring dashboards",
      "Industrial automation interfaces",
      "Alerting and reporting workflows",
      "Facility and process visibility tools",
    ],
    projects: ["IOPEX Technologies", "ANSCER Robotics"],
    relatedSolutions: ["enterprise-platforms", "ai-automation"],
    faqs: [
      {
        question: "Can Sketchmonk build manufacturing operations software?",
        answer:
          "Yes. Sketchmonk builds monitoring dashboards, automation interfaces, reporting systems, and workflow tools for manufacturing and industrial operations.",
      },
    ],
  },
  {
    slug: "retail",
    title: "Retail and commerce",
    eyebrow: "Consumer systems",
    description:
      "Retail and commerce platforms covering catalog, checkout, mobile shopping, order tracking, subscriptions, and operations dashboards.",
    metadataTitle: "Retail Technology and Commerce Platforms | Sketchmonk",
    metadataDescription:
      "Sketchmonk builds retail technology, e-commerce platforms, mobile commerce experiences, checkout flows, and operations dashboards.",
    systems: [
      "E-commerce storefronts",
      "Mobile shopping applications",
      "Checkout and payment flows",
      "Inventory and order management dashboards",
    ],
    projects: ["Damensch", "CULT.FIT"],
    relatedSolutions: ["enterprise-platforms"],
    faqs: [
      {
        question: "Does Sketchmonk build retail platforms?",
        answer:
          "Yes. Sketchmonk builds retail and commerce platforms, including e-commerce experiences, mobile shopping, checkout, and operations tools.",
      },
    ],
  },
  {
    slug: "healthcare",
    title: "Healthcare platforms",
    eyebrow: "Critical access",
    description:
      "Healthcare product systems for appointment booking, consultations, patient records, prescriptions, payments, and provider workflows.",
    metadataTitle: "Healthcare Platform Development | Sketchmonk",
    metadataDescription:
      "Sketchmonk builds healthcare platforms, telemedicine workflows, patient portals, consultation booking, prescriptions, and provider dashboards.",
    systems: [
      "Telemedicine platforms",
      "Patient and provider portals",
      "Prescription and records workflows",
      "Appointment and payment systems",
    ],
    projects: ["QuickDok", "ANSCER Robotics"],
    relatedSolutions: ["enterprise-platforms"],
    faqs: [
      {
        question: "Can Sketchmonk build telemedicine products?",
        answer:
          "Yes. QuickDok is a Sketchmonk healthcare platform example covering discovery, booking, video consultation, prescriptions, records, and payments.",
      },
    ],
  },
  {
    slug: "fintech",
    title: "FinTech product systems",
    eyebrow: "Secure finance",
    description:
      "FinTech product experiences for wallets, trading, payments, KYC, analytics, dashboards, and secure mobile workflows.",
    metadataTitle: "FinTech Product Engineering | Sketchmonk",
    metadataDescription:
      "Sketchmonk builds FinTech product systems including wallets, trading experiences, KYC flows, payment workflows, analytics, and dashboards.",
    systems: [
      "Trading and wallet applications",
      "KYC and onboarding flows",
      "Payment and transaction dashboards",
      "Portfolio and analytics interfaces",
    ],
    projects: ["PocketBits", "Paisa"],
    relatedSolutions: ["cyber-security", "enterprise-platforms"],
    faqs: [
      {
        question: "Does Sketchmonk build FinTech products?",
        answer:
          "Yes. Sketchmonk has FinTech experience across cryptocurrency trading, wallet flows, KYC-oriented onboarding, and financial dashboards.",
      },
    ],
  },
];

export function getIndustry(slug: string) {
  return industries.find((industry) => industry.slug === slug);
}


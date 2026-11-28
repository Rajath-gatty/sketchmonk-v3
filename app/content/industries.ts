export type NumberStat = {
  label: string;
  value: string;
  description: string;
};

export type ResultsBanner = {
  heading: string;
  backgroundColor: string;
};

export type Industry = {
  slug: string;
  title: string;
  eyebrow: string;
  description: string;
  metadataTitle: string;
  metadataDescription: string;
  systems: string[];
  numbers?: NumberStat[];
  projects: string[];
  // Slug strings link to /solutions/{slug}; objects allow custom labels/links (e.g. projects).
  relatedSolutions: (string | { label: string; href: string })[];
  faqs: { question: string; answer: string }[];
  resultsBanner?: ResultsBanner;
};

export const industries: Industry[] = [
  {
    slug: "defence",
    title: "Defense & National Security",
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
    numbers: [
      { label: "A", value: "200 hours \u2192 15 seconds", description: "Reduction in operational data review time" },
      { label: "B", value: "57\u201373%", description: "Faster mission planning cycles" },
      { label: "C", value: "22%", description: "Reduction in system downtime" },
      { label: "D", value: "96%", description: "Projected automation coverage by 2026" },
      { label: "E", value: "94%", description: "Reduction in manual reporting overhead" },
    ],
    resultsBanner: {
      heading: "AI-POWERED CAPABILITIES WITH TRANSFORMATIVE RESULTS",
      backgroundColor: "#8b7d6b",
    },
    projects: ["DRDO", "ANSCER Robotics"],
    relatedSolutions: [
      "cyber-security",
      { label: "DRDO", href: "/projects/drdo" },
      { label: "Operational Software", href: "/solutions/business-solutions" },
    ],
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
    title: "Critical Infrastructure & Smart Manufacturing",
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
    numbers: [
      { label: "A", value: "200 hours \u2192 15 seconds", description: "Reduction in mBOM approval time" },
      { label: "B", value: "57\u201373%", description: "Faster contract review cycles" },
      { label: "C", value: "22%", description: "Reduction in late orders" },
      { label: "D", value: "96%", description: "Projected backlog clearance by November 2026" },
      { label: "E", value: "94%", description: "Reduction in monthly material planning time" },
    ],
    resultsBanner: {
      heading: "INTELLIGENT AUTOMATION DRIVING OPERATIONAL EXCELLENCE",
      backgroundColor: "#6b7d8b",
    },
    projects: ["IOPEX Technologies", "ANSCER Robotics"],
    relatedSolutions: ["business-solutions", "ai-automation"],
    faqs: [
      {
        question: "Can Sketchmonk build manufacturing operations software?",
        answer:
          "Yes. Sketchmonk builds monitoring dashboards, automation interfaces, reporting systems, and workflow tools for manufacturing and industrial operations.",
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
    numbers: [
      { label: "A", value: "48 hours \u2192 3 minutes", description: "Reduction in appointment scheduling time" },
      { label: "B", value: "62\u201378%", description: "Faster patient onboarding cycles" },
      { label: "C", value: "31%", description: "Reduction in missed appointments" },
      { label: "D", value: "98%", description: "Projected digital records adoption" },
      { label: "E", value: "89%", description: "Reduction in prescription processing time" },
    ],
    resultsBanner: {
      heading: "PRECISION SYSTEMS BUILT FOR PATIENT-FIRST OUTCOMES",
      backgroundColor: "#7b8b6b",
    },
    projects: ["QuickDok", "ANSCER Robotics"],
    relatedSolutions: ["business-solutions"],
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
    numbers: [
      { label: "A", value: "120 hours → 8 seconds", description: "Reduction in KYC verification time" },
      { label: "B", value: "45–68%", description: "Faster transaction settlement cycles" },
      { label: "C", value: "27%", description: "Reduction in failed transactions" },
      { label: "D", value: "99%", description: "Projected uptime for trading systems" },
      { label: "E", value: "91%", description: "Reduction in manual compliance checks" },
    ],
    resultsBanner: {
      heading: "SECURE FINANCIAL SYSTEMS WITH MEASURABLE IMPACT",
      backgroundColor: "#6b6b8b",
    },
    projects: ["PocketBits", "Paisa"],
    relatedSolutions: ["cyber-security", "business-solutions"],
    faqs: [
      {
        question: "Does Sketchmonk build FinTech products?",
        answer:
          "Yes. Sketchmonk has FinTech experience across cryptocurrency trading, wallet flows, KYC-oriented onboarding, and financial dashboards.",
      },
    ],
  },
];

export const industries2 = [
  {
    slug: "medtech",
    title: "MedTech & Healthcare Engineering",
    eyebrow: "Precision and care",
    description:
      "Medical technology platforms, hardware-software interfaces, patient systems, and clinical workflows where reliability is non-negotiable.",
    metadataTitle: "MedTech & Healthcare Product Engineering | Sketchmonk",
    metadataDescription:
      "Sketchmonk builds MedTech product systems, patient interfaces, clinical workflows, hardware-software integrations, and reliable medical technology platforms.",
    systems: [
      "Medical device control surfaces",
      "Clinical workflow dashboards",
      "Patient data and history interfaces",
      "Hardware-software integration layers",
    ],
    projects: ["QuickDok", "ANSCER Robotics"],
    relatedSolutions: ["cyber-security", "business-solutions"],
    faqs: [
      {
        question: "Does Sketchmonk build FinTech products?",
        answer:
          "Yes. Sketchmonk has FinTech experience across cryptocurrency trading, wallet flows, KYC-oriented onboarding, and financial dashboards.",
      },
    ],
  },
  {
    slug: "education",
    title: "Education & Corporate Training",
    eyebrow: "Learning & Growth",
    description:
      "Educational platforms, learning management systems (LMS), course delivery pipelines, skill assessment tools, and corporate training environments.",
    metadataTitle: "Education & Corporate Training Product Engineering | Sketchmonk",
    metadataDescription:
      "Sketchmonk builds educational platforms, LMS interfaces, corporate training systems, learning dashboards, skill assessment tools, and course delivery workflows.",
    systems: [
      "Learning and course delivery platforms",
      "LMS admin and learner interfaces",
      "Skill assessment and certification workflows",
      "Corporate training and onboarding systems",
    ],
    projects: ["PocketBits", "Paisa"],
    relatedSolutions: ["cyber-security", "business-solutions"],
    faqs: [
      {
        question: "Can Sketchmonk build educational platforms and LMS products?",
        answer:
          "Yes. Sketchmonk builds educational platforms, LMS interfaces, corporate training systems, learning dashboards, skill assessment tools, and course delivery workflows.",
      },
    ],
  },
  {
    slug: "health",
    title: "Health & Wellness",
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
    relatedSolutions: ["cyber-security", "business-solutions"],
    faqs: [
      {
        question: "Can Sketchmonk build health and wellness products?",
        answer:
          "Yes. Sketchmonk builds health & wellness products, fitness tracking interfaces, wellness program platforms, lifestyle applications, and personal health systems.",
      },
    ],
  },
  {
    slug: "retail",
    title: "Retail & Commerce",
    eyebrow: "Commerce Ecosystem",
    description:
      "E-commerce platforms, retail applications, customer engagement tools, inventory management interfaces, and omnichannel commerce systems.",
    metadataTitle: "Retail & Commerce Product Engineering | Sketchmonk",
    metadataDescription:
      "Sketchmonk builds retail & commerce products including e-commerce platforms, retail applications, customer engagement tools, inventory management systems, and omnichannel commerce solutions.",
    systems: [
      "E-commerce platforms",
      "Retail & POS applications",
      "Customer loyalty and engagement systems",
      "Inventory management interfaces",
      "Omnichannel commerce solutions",
    ],
    projects: ["PocketBits", "Paisa"],
    relatedSolutions: ["cyber-security", "ecommerce-solutions"],
    faqs: [
      {
        question: "Can Sketchmonk build retail and commerce products?",
        answer:
          "Yes. Sketchmonk builds retail & commerce products including e-commerce platforms, retail applications, customer engagement tools, inventory management systems, and omnichannel commerce solutions.",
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
    relatedSolutions: ["cyber-security", "business-solutions"],
    faqs: [
      {
        question: "Does Sketchmonk build FinTech products?",
        answer:
          "Yes. Sketchmonk has FinTech experience across cryptocurrency trading, wallet flows, KYC-oriented onboarding, and financial dashboards.",
      },
    ],
  },
]

export function getIndustry(slug: string): Industry | undefined {
 const res = industries.find((industry) => industry.slug === slug);
 if(!res) {
    return industries2.find((industry) => industry.slug === slug) as Industry | undefined;
 }
 return res;
}


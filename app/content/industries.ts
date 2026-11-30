export type NumberStat = {
  label: string;
  value: string;
  description: string;
};

export type ResultsBanner = {
  heading: string;
  backgroundColor: string;
};

export type IndustrySystem = {
  title: string;
  description: string;
};

export type Industry = {
  slug: string;
  title: string;
  eyebrow: string;
  description: string;
  metadataTitle: string;
  metadataDescription: string;
  // Each card on the industry page: a system type and one line about it.
  systems: IndustrySystem[];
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
      {
        title: "Operational dashboards",
        description:
          "Live views of assets, status and alerts, built so operators can read the situation at a glance and act under pressure.",
      },
      {
        title: "Robotics control interfaces",
        description:
          "Control and telemetry surfaces for robotic and unmanned systems, with clear states, safe overrides and minimal training load.",
      },
      {
        title: "Role-based workflow tools",
        description:
          "Workflows that show each role only what it needs, with access control and audit trails for sensitive operations.",
      },
      {
        title: "Simulation and reporting surfaces",
        description:
          "Training, simulation and after-action reporting tools that turn exercises and field data into usable reports.",
      },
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
      {
        title: "Production monitoring dashboards",
        description:
          "Real-time views of lines, machines and output, so supervisors spot slowdowns and stoppages as they happen.",
      },
      {
        title: "Industrial automation interfaces",
        description:
          "HMI-style screens for automated equipment that keep controls, readings and fault states easy to understand.",
      },
      {
        title: "Alerting and reporting workflows",
        description:
          "Alerts routed to the right person, with escalation rules and shift, quality and compliance reports built in.",
      },
      {
        title: "Facility and process visibility tools",
        description:
          "One view across plants, assets and processes, connecting sensor, ERP and maintenance data.",
      },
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
      {
        title: "Telemedicine platforms",
        description:
          "Video consultations with doctor discovery, scheduling, prescriptions and follow-ups in a single patient journey.",
      },
      {
        title: "Patient and provider portals",
        description:
          "Self-service portals for patients, and focused workspaces for doctors, clinics and support staff.",
      },
      {
        title: "Prescription and records workflows",
        description:
          "Digital prescriptions and health records that stay accurate, searchable and shareable with the right people.",
      },
      {
        title: "Appointment and payment systems",
        description:
          "Booking, reminders, rescheduling and payments that cut no-shows and front-desk work.",
      },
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
      {
        title: "Trading and wallet applications",
        description:
          "Trading screens and wallets that show live market data clearly and keep every transaction secure.",
      },
      {
        title: "KYC and onboarding flows",
        description:
          "Identity verification and onboarding that meet compliance needs without losing customers along the way.",
      },
      {
        title: "Payment and transaction dashboards",
        description:
          "Transaction monitoring, reconciliation and dispute views for finance and operations teams.",
      },
      {
        title: "Portfolio and analytics interfaces",
        description:
          "Portfolio, performance and risk views that turn financial data into decisions.",
      },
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

export const industries2: Industry[] = [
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
      {
        title: "Medical device control surfaces",
        description:
          "Interfaces for medical devices that put safety, clarity and correct operation first.",
      },
      {
        title: "Clinical workflow dashboards",
        description:
          "Dashboards that follow how clinical teams actually work, from intake and triage to treatment and discharge.",
      },
      {
        title: "Patient data and history interfaces",
        description:
          "Patient records and histories organized so clinicians find what matters quickly.",
      },
      {
        title: "Hardware-software integration layers",
        description:
          "Software that connects devices, sensors and hospital systems reliably and securely.",
      },
    ],
    projects: ["QuickDok", "ANSCER Robotics"],
    relatedSolutions: ["cyber-security", "business-solutions"],
    faqs: [
      {
        question: "Does Sketchmonk build MedTech and healthcare products?",
        answer:
          "Yes. Sketchmonk builds MedTech product systems, patient interfaces, clinical workflows, hardware-software integrations, and reliable medical technology platforms.",
      },
    ],
  },
  {
    slug: "education",
    title: "Education & Corporate Training",
    eyebrow: "Learning & Growth",
    description:
      "Educational platforms, learning management systems (LMS), course delivery pipelines, skill assessment tools, and corporate training environments.",
    metadataTitle: "Education & Corporate Training Software | Sketchmonk",
    metadataDescription:
      "Sketchmonk builds educational platforms, LMS interfaces, corporate training systems, learning dashboards, skill assessment tools, and course delivery workflows.",
    systems: [
      {
        title: "Learning and course delivery platforms",
        description:
          "Platforms for publishing and delivering courses across web and mobile, at any scale.",
      },
      {
        title: "LMS admin and learner interfaces",
        description:
          "Admin tools for building and managing programs, and learner views that keep people moving forward.",
      },
      {
        title: "Skill assessment and certification workflows",
        description:
          "Assessments, scoring and certification flows that show what people can actually do.",
      },
      {
        title: "Corporate training and onboarding systems",
        description:
          "Onboarding and compliance training for organizations, with progress tracking for managers.",
      },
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
    slug: "retail",
    title: "Retail & Commerce",
    eyebrow: "Commerce Ecosystem",
    description:
      "E-commerce platforms, retail applications, customer engagement tools, inventory management interfaces, and omnichannel commerce systems.",
    metadataTitle: "Retail & Commerce Product Engineering | Sketchmonk",
    metadataDescription:
      "Sketchmonk builds retail and commerce products: e-commerce platforms, retail apps, customer engagement tools, inventory systems and omnichannel commerce.",
    systems: [
      {
        title: "E-commerce platforms",
        description:
          "Storefronts, catalogs, checkout and order tracking built to convert and to scale.",
      },
      {
        title: "Retail & POS applications",
        description:
          "Point-of-sale and in-store apps that keep billing, stock and customers in sync.",
      },
      {
        title: "Customer loyalty and engagement systems",
        description:
          "Loyalty programs, offers and personalised engagement that bring customers back.",
      },
      {
        title: "Inventory management interfaces",
        description:
          "Stock, warehouse and replenishment tools that keep inventory accurate across locations.",
      },
      {
        title: "Omnichannel commerce solutions",
        description:
          "One commerce system across online, in-store and marketplace channels.",
      },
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
];

/** Every industry with a page at /industries/{slug}. */
export const allIndustries: Industry[] = [...industries, ...industries2];

export function getIndustry(slug: string): Industry | undefined {
  return allIndustries.find((industry) => industry.slug === slug);
}


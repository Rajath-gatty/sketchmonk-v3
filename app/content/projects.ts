export type Project = {
  slug: string;
  client: string;
  title: string;
  sector: string;
  summary: string;
  challenge: string;
  contribution: string[];
  capabilities: string[];
  relatedSolutions: string[];
  heroImage: string;
  liveTitle?: string;
  featured: boolean;
  featuredWork?: boolean;
};

export const projects: Project[] = [
  {
    slug: "security-orchestrations-tool",
    client: "Security Orchestrations Tool",
    title: "Security orchestration product",
    sector: "Cyber Security",
    summary: "A public featured-work signal from the live Sketchmonk projects page for security orchestration tooling.",
    challenge: "Security teams need orchestration surfaces that help them move from signal to response with clear context and reduced operational delay.",
    contribution: [
      "Security workflow product thinking",
      "Operational dashboard and response-flow design",
      "Cyber security product interface patterns",
    ],
    capabilities: ["Security orchestration", "Incident response workflows", "Cyber security dashboards"],
    relatedSolutions: ["cyber-security", "ai-automation"],
    heroImage: "/media/projects/security-orchestrations-tool.png",
    featured: true,
    featuredWork: true,
  },
  {
    slug: "dex",
    client: "DEX",
    title: "Decentralized exchange product experience",
    sector: "FinTech",
    summary: "A public featured-work signal from the live Sketchmonk projects page for a DEX product experience.",
    challenge: "Trading products need fast comprehension, secure flows, and clear transaction state visibility.",
    contribution: [
      "Trading and exchange product UX",
      "Secure account and transaction flow planning",
      "Financial product interface patterns",
    ],
    capabilities: ["FinTech product design", "Secure transaction flows", "Trading interfaces"],
    relatedSolutions: ["cyber-security", "business-solutions"],
    heroImage: "/media/projects/dex.png",
    featured: true,
    featuredWork: true,
  },
  {
    slug: "cultsport-campaign-website",
    client: "Cultsport",
    title: "Campaign website",
    sector: "Fitness and commerce",
    summary: "A public featured-work signal from the live Sketchmonk projects page for a Cultsport campaign website.",
    challenge: "Campaign websites need strong brand clarity, fast performance, and user flows that convert attention into action.",
    contribution: [
      "Campaign website experience",
      "Responsive interface design",
      "Conversion-oriented page flow",
    ],
    capabilities: ["Bespoke websites", "Campaign experiences", "Consumer product UX"],
    relatedSolutions: ["bespoke-websites", "ecommerce-solutions"],
    heroImage: "/media/project-consumer-platform-photo.png",
    featured: true,
    featuredWork: true,
  },
  {
    slug: "financial-management-solution",
    client: "Financial Management Solution",
    title: "Financial management product",
    sector: "Business solutions",
    summary: "A public featured-work signal from the live Sketchmonk projects page for financial management software.",
    challenge: "Finance operations software needs reliable workflows, clear reporting, and secure data handling.",
    contribution: [
      "Business workflow product design",
      "Financial dashboard patterns",
      "Operational reporting experience",
    ],
    capabilities: ["Business applications", "Financial workflows", "Operational dashboards"],
    relatedSolutions: ["business-solutions", "saas-products"],
    heroImage: "/media/project-enterprise-platform-photo.png",
    featured: true,
    featuredWork: true,
  },
  {
    slug: "drdo",
    client: "DRDO",
    title: "Defence-sector product engineering",
    sector: "Defence",
    summary:
      "DRDO reflects Sketchmonk's experience with high-stakes product engineering in defence-sector contexts.",
    challenge:
      "Public copy stays intentionally high-level and focuses on capability in mission-critical product design, secure interfaces, and operational software.",
    contribution: [
      "Mission-critical interface thinking",
      "Secure product workflow design",
      "Operational software planning for sensitive environments",
    ],
    capabilities: ["Defence systems", "Secure interfaces", "Operational dashboards"],
    relatedSolutions: ["defence-systems", "cyber-security"],
    heroImage: "/media/project-defence-operations.png",
    featured: true,
  },
  {
    slug: "eventus",
    client: "Eventus",
    title: "Enterprise product delivery",
    sector: "Enterprise",
    summary:
      "Eventus reflects Sketchmonk's enterprise product delivery experience across scalable workflows and production-ready product systems.",
    challenge:
      "Enterprise product teams need clarity across users, workflows, integrations, and delivery milestones.",
    contribution: [
      "Product discovery and workflow mapping",
      "Interface systems for enterprise users",
      "Engineering support for deployable product increments",
    ],
    capabilities: ["Enterprise platforms", "AI automation", "Product engineering"],
    relatedSolutions: ["enterprise-platforms", "ai-automation"],
    heroImage: "/media/project-enterprise-platform-photo.png",
    featured: true,
  },
  {
    slug: "anscer-robotics",
    client: "ANSCER Robotics",
    title: "Autonomous Mobile Robots control interface",
    sector: "Robotics",
    summary:
      "Tablet-based robot control and monitoring experiences for Autonomous Mobile Robots used in hospital and industrial logistics.",
    challenge:
      "Robotics operators need real-time control, telemetry, task visibility, and safety states in a compact operational interface.",
    contribution: [
      "Robot control interface design",
      "Real-time monitoring dashboard patterns",
      "Operational telemetry and task-flow UX",
    ],
    capabilities: ["Robotics interfaces", "Operational telemetry", "Industrial automation"],
    relatedSolutions: ["defence-systems", "enterprise-platforms"],
    heroImage: "/media/project-robotics-telemetry-photo.png",
    featured: true,
  },
  {
    slug: "pocketbits",
    client: "PocketBits",
    title: "Cryptocurrency exchange platform",
    sector: "FinTech",
    summary:
      "Mobile trading, secure wallet experiences, real-time market data, and KYC-oriented product flows for a cryptocurrency exchange.",
    challenge:
      "Financial products need security, fast comprehension, real-time data, and smooth onboarding without losing trust.",
    contribution: [
      "Mobile app UI/UX design",
      "Trading and wallet experience patterns",
      "KYC and secure account flow design",
    ],
    capabilities: ["FinTech product design", "Secure flows", "Mobile platforms"],
    relatedSolutions: ["cyber-security", "enterprise-platforms"],
    heroImage: "/media/project-fintech-console-photo.png",
    featured: true,
  },
  {
    slug: "cultfit",
    client: "CULT.FIT",
    title: "Fitness and wellness product experience",
    sector: "Fitness and wellness",
    summary:
      "User experience improvements for workout tracking, class bookings, trainer discovery, and fitness engagement.",
    challenge:
      "Consumer wellness products need fast booking, motivating feedback loops, and clear progress visibility.",
    contribution: [
      "UX improvements for booking and engagement",
      "Feature design support",
      "Mobile product flow refinement",
    ],
    capabilities: ["Consumer product UX", "Mobile applications", "Engagement systems"],
    relatedSolutions: ["enterprise-platforms"],
    heroImage: "/media/project-consumer-platform-photo.png",
    featured: true,
  },
  {
    slug: "quickdok",
    client: "QuickDok",
    title: "Telemedicine platform",
    sector: "Healthcare",
    summary:
      "A healthcare access platform covering doctor discovery, appointment booking, video consultations, prescriptions, records, and payments.",
    challenge:
      "Healthcare platforms must help patients and providers complete critical workflows with clarity, trust, and low friction.",
    contribution: [
      "Healthcare product design",
      "Mobile and web platform workflows",
      "Consultation, prescription, records, and payment flows",
    ],
    capabilities: ["Healthcare platforms", "Critical access workflows", "Mobile and web engineering"],
    relatedSolutions: ["enterprise-platforms"],
    heroImage: "/media/project-healthcare-workflow-photo.png",
    featured: true,
  },
];

export const supportingProjects = [
  {
    client: "Damensch",
    sector: "Retail",
    title: "Fashion commerce platform",
    description: "E-commerce product experience, catalog, checkout, order tracking, and mobile commerce patterns.",
  },
  {
    client: "BlockWiz",
    sector: "Blockchain",
    title: "NFT marketplace",
    description: "Web3 interface, wallet connection, marketplace listing, minting flows, and smart contract interaction surfaces.",
  },
  {
    client: "IOPEX Technologies",
    sector: "Industrial Automation",
    title: "Industrial monitoring system",
    description: "Real-time monitoring, data visualization, reporting, alerts, and control surfaces for process automation.",
  },
  {
    client: "Superfone",
    sector: "Business communication",
    title: "Communication platform",
    description: "Virtual numbers, call routing, analytics, CRM integration, and team communication workflows.",
  },
  {
    client: "Greatone",
    sector: "SaaS",
    title: "Cloud business platform",
    description: "Multi-tenant SaaS architecture, user management, dashboards, billing, and configurable workflows.",
  },
] as const;

export const projectVisuals: Record<string, string> = Object.fromEntries(
  projects.map((project) => [project.slug, project.heroImage]),
);

export const supportingProjectVisuals: Record<string, string> = {
  Damensch: "/media/project-consumer-platform-photo.png",
  BlockWiz: "/media/project-fintech-console-photo.png",
  "IOPEX Technologies": "/media/project-robotics-telemetry-photo.png",
  Superfone: "/media/project-enterprise-platform-photo.png",
  Greatone: "/media/project-enterprise-platform-photo.png",
};

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}


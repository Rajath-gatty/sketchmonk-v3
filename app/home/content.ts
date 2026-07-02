export {
  metrics,
  priorityDomains,
  secondaryDomains,
  testimonials,
  trustLogos,
} from "../content/site";

export type Metric = {
  value: string;
  label: string;
};

export type Capability = {
  eyebrow: string;
  title: string;
  description: string;
};

export type ProofCard = {
  client: string;
  sector: string;
  title: string;
  description: string;
  signal: string;
};

export type Testimonial = {
  quote: string;
  person: string;
  role: string;
  label: string;
};

export const navItems = ["Work", "Capabilities", "AI Automation", "Industries", "Testimonials"];

export const capabilities: Capability[] = [
  {
    eyebrow: "Defence",
    title: "Mission software for high-stakes teams",
    description:
      "Product strategy, interface systems, and engineering support for teams building technology where clarity and reliability matter.",
  },
  {
    eyebrow: "Cyber Security",
    title: "Cyber-resilient product platforms",
    description:
      "Secure workflows, role-aware interfaces, audit-friendly dashboards, and product architectures shaped around sensitive operations.",
  },
  {
    eyebrow: "Artificial Intelligence",
    title: "AI-centered automation programs",
    description:
      "Private AI workflows, decision interfaces, internal tools, and agentic systems that connect intelligence to daily operations.",
  },
  {
    eyebrow: "Robotics",
    title: "Control interfaces and operational telemetry",
    description:
      "Robotics dashboards, real-time monitoring surfaces, and operator experiences for complex physical and industrial systems.",
  },
];

export const proofCards: ProofCard[] = [
  {
    client: "DRDO",
    sector: "Defence",
    title: "Mission-critical defence product systems",
    description:
      "Defence-sector work included carefully, with public details kept high-level where project specifics are sensitive.",
    signal: "Defence sector",
  },
  {
    client: "Eventus",
    sector: "Enterprise",
    title: "Enterprise product delivery",
    description:
      "Enterprise product work that can expand into a fuller case study as project details are approved.",
    signal: "Enterprise platform",
  },
  {
    client: "ANSCER Robotics",
    sector: "Robotics",
    title: "Autonomous mobile robot control",
    description:
      "Tablet-based robot control and monitoring experiences for hospital and industrial logistics workflows.",
    signal: "Robotics control",
  },
  {
    client: "IOPEX Technologies",
    sector: "Industrial Automation",
    title: "Real-time industrial monitoring",
    description:
      "Enterprise control surfaces, data visualization, and monitoring systems for manufacturing and process automation.",
    signal: "Industrial monitoring",
  },
  {
    client: "PocketBits",
    sector: "Fintech",
    title: "Cryptocurrency exchange platform",
    description:
      "Mobile trading, secure wallet experiences, real-time market data, and KYC-oriented product flows.",
    signal: "FinTech product",
  },
  {
    client: "QuickDok",
    sector: "Healthcare",
    title: "Telemedicine product platform",
    description:
      "Consultation booking, video care, prescriptions, health records, and payment workflows for healthcare access.",
    signal: "Healthcare platform",
  },
];

export const automationItems = [
  "Private AI workflows",
  "Agentic task routing",
  "Decision dashboards",
  "Process automation",
  "Operational reporting",
  "Enterprise integrations",
];

export const engagementSteps = [
  "Strategic discovery",
  "Product architecture",
  "Interface and workflow design",
  "Full-stack engineering",
  "Deployment and operational support",
];

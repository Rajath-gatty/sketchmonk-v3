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

export const trustLogos = [
  "DRDO",
  "Eventus",
  "CULT.FIT",
  "ANSCER Robotics",
  "PocketBits",
  "Damensch",
  "BlockWiz",
  "QuickDok",
];

export const metrics: Metric[] = [
  { value: "13+", label: "years building digital products" },
  { value: "300+", label: "clients served globally" },
  { value: "25+", label: "product, design, and engineering specialists" },
  { value: "4.8/5", label: "average client satisfaction" },
  { value: "60%", label: "repeat business" },
];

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

export const priorityDomains = ["Defence", "Cyber security", "Artificial intelligence", "Robotics and automation"];

export const secondaryDomains = ["Manufacturing", "Consumer retail", "Fintech", "Healthcare", "E-commerce", "SaaS"];

export const proofCards: ProofCard[] = [
  {
    client: "DRDO",
    sector: "Defence",
    title: "Named defence-sector client proof",
    description:
      "Included as a high-stakes trust signal while keeping the first public version concise and careful about sensitive project specifics.",
    signal: "Priority 01",
  },
  {
    client: "Eventus",
    sector: "Enterprise",
    title: "Enterprise product delivery",
    description:
      "A named client signal for serious product work, ready to expand into a fuller case study as project details are approved.",
    signal: "Client proof",
  },
  {
    client: "ANSCER Robotics",
    sector: "Robotics",
    title: "Autonomous mobile robot control",
    description:
      "Tablet-based robot control and monitoring experiences for hospital and industrial logistics workflows.",
    signal: "Robotics interface",
  },
  {
    client: "IOPEX Technologies",
    sector: "Industrial Automation",
    title: "Real-time industrial monitoring",
    description:
      "Enterprise control surfaces, data visualization, and monitoring systems for manufacturing and process automation.",
    signal: "Operational systems",
  },
  {
    client: "PocketBits",
    sector: "Fintech",
    title: "Cryptocurrency exchange platform",
    description:
      "Mobile trading, secure wallet experiences, real-time market data, and KYC-oriented product flows.",
    signal: "Secure finance",
  },
  {
    client: "QuickDok",
    sector: "Healthcare",
    title: "Telemedicine product platform",
    description:
      "Consultation booking, video care, prescriptions, health records, and payment workflows for healthcare access.",
    signal: "Critical access",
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

export const testimonials: Testimonial[] = [
  {
    quote: "Joined them as a client, ended up as a friend.",
    person: "Mohit Ahuja",
    role: "Marketing Director, Cultsport",
    label: "Long-term trust",
  },
  {
    quote:
      "SketchMonk surpassed all expectations. Their creativity is unparalleled and their attention to detail impeccable.",
    person: "Rishabh Java",
    role: "getpaisa.co",
    label: "Product quality",
  },
  {
    quote:
      "They created something that I had in mind exactly, perhaps even better. Their experience helped fine tune the product.",
    person: "Sanu Kurien",
    role: "Plasma",
    label: "Product clarity",
  },
  {
    quote:
      "It has been 2 years working with Fazil and team. Very professional, easy to work with and very responsive.",
    person: "Rupal Gupta",
    role: "Operations Manager, Intellero",
    label: "Partnership",
  },
];

export const engagementSteps = [
  "Strategic discovery",
  "Product architecture",
  "Interface and workflow design",
  "Full-stack engineering",
  "Deployment and operational support",
];

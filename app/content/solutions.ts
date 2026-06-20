export type Solution = {
  slug: string;
  title: string;
  eyebrow: string;
  description: string;
  metadataTitle: string;
  metadataDescription: string;
  summary: string;
  whatWeBuild: string[];
  principles: string[];
  proof: string[];
  faqs: { question: string; answer: string }[];
  relatedProjects: string[];
};

export const solutions: Solution[] = [
  {
    slug: "ai-automation",
    title: "AI-Centered Automation",
    eyebrow: "AI operations",
    description:
      "AI-centered automation systems that connect data, workflow logic, human review, and production operations.",
    metadataTitle: "AI Automation Solutions | Sketchmonk",
    metadataDescription:
      "Sketchmonk builds private AI workflows, internal copilots, decision dashboards, and agentic automation systems for enterprise teams.",
    summary:
      "Sketchmonk builds AI-centered automation for teams that need intelligence connected to real workflows, permissions, and operating rhythms.",
    whatWeBuild: [
      "Private AI workflows and internal copilots",
      "Decision support interfaces for operational teams",
      "Agentic task routing with human approval checkpoints",
      "Knowledge interfaces over internal documents and process data",
      "Automation dashboards for reporting, escalation, and follow-through",
    ],
    principles: [
      "Human review stays visible where judgment matters",
      "Data context is explicit and auditable",
      "Automation improves operational speed without hiding risk",
      "Interfaces are designed around repeatable decisions",
    ],
    proof: ["Eventus", "IOPEX Technologies", "Greatone", "Superfone"],
    relatedProjects: ["eventus", "iopex", "greatone"],
    faqs: [
      {
        question: "Does Sketchmonk build AI automation products?",
        answer:
          "Yes. Sketchmonk builds AI-centered automation systems including private workflows, decision dashboards, internal copilots, agentic task routing, and enterprise integrations.",
      },
      {
        question: "Can Sketchmonk connect AI to existing business systems?",
        answer:
          "Yes. Sketchmonk designs automation layers that connect process logic, internal data, reporting, and existing enterprise systems with clear permissions and review flows.",
      },
    ],
  },
  {
    slug: "defence-systems",
    title: "Defence Systems",
    eyebrow: "High-stakes software",
    description:
      "Software interfaces, dashboards, robotics control surfaces, and workflow systems for defence-adjacent and high-stakes environments.",
    metadataTitle: "Defence Systems Software | Sketchmonk",
    metadataDescription:
      "Sketchmonk designs and engineers mission-critical interfaces, robotics dashboards, secure workflows, and operational software for defence-sector contexts.",
    summary:
      "Sketchmonk supports defence-sector and high-stakes teams with software interfaces that prioritize clarity, reliability, and fast comprehension.",
    whatWeBuild: [
      "Mission dashboards and operational command surfaces",
      "Secure product interfaces for role-based teams",
      "Robotics control and monitoring interfaces",
      "Simulation, workflow, and reporting tools",
      "Data visualization for complex operating environments",
    ],
    principles: [
      "Critical states must be readable immediately",
      "Sensitive details stay protected by role and context",
      "Every interface should support confident action under pressure",
      "Public copy stays careful when project details are sensitive",
    ],
    proof: ["DRDO", "ANSCER Robotics"],
    relatedProjects: ["drdo", "anscer-robotics"],
    faqs: [
      {
        question: "Does Sketchmonk have defence-sector experience?",
        answer:
          "Yes. DRDO is included as a named defence-sector trust signal, and public copy stays intentionally high-level where details are sensitive.",
      },
      {
        question: "What does Sketchmonk build for defence contexts?",
        answer:
          "Sketchmonk focuses on software: mission interfaces, dashboards, workflow tools, robotics control surfaces, and operational product systems.",
      },
    ],
  },
  {
    slug: "cyber-security",
    title: "Cyber Security Product Engineering",
    eyebrow: "Secure operations",
    description:
      "Cyber security product interfaces, SOC dashboards, investigation workflows, risk platforms, and secure reporting systems.",
    metadataTitle: "Cyber Security Product Engineering | Sketchmonk",
    metadataDescription:
      "Sketchmonk builds cyber security product interfaces, SOC dashboards, analyst workflows, alert triage, risk platforms, and secure product systems.",
    summary:
      "Sketchmonk builds cyber security product interfaces that help analysts, operators, and leaders move from signal to action with evidence intact.",
    whatWeBuild: [
      "Cyber security product interfaces",
      "SOC monitoring and alert triage dashboards",
      "Threat investigation and evidence workflows",
      "Risk reporting and executive visibility layers",
      "Role-based access and secure operational interfaces",
    ],
    principles: [
      "Reduce noise before adding more panels",
      "Preserve evidence trails and decision context",
      "Design for analyst speed and escalation clarity",
      "Keep sensitive actions explicit and auditable",
    ],
    proof: ["anlyzCyberal", "PocketBits", "Enterprise platforms"],
    relatedProjects: ["pocketbits", "eventus"],
    faqs: [
      {
        question: "Does Sketchmonk build cyber security products?",
        answer:
          "Yes. Sketchmonk builds cyber security product interfaces, analyst workflows, SOC dashboards, alert triage systems, and secure product platforms.",
      },
      {
        question: "What makes Sketchmonk useful for cyber products?",
        answer:
          "Sketchmonk combines product design and engineering so cyber teams can turn complex signals into clear workflows, decision paths, and reporting surfaces.",
      },
    ],
  },
  {
    slug: "enterprise-platforms",
    title: "Enterprise Platforms",
    eyebrow: "Operational systems",
    description:
      "Secure web and mobile platforms for teams that need scalable workflows, dashboards, integrations, and product operations.",
    metadataTitle: "Enterprise Platform Development | Sketchmonk",
    metadataDescription:
      "Sketchmonk builds secure web and mobile platforms, SaaS products, admin systems, operations dashboards, APIs, and workflow tools.",
    summary:
      "Sketchmonk builds secure web and mobile platforms that help organizations run workflows, connect systems, and operate products at scale.",
    whatWeBuild: [
      "SaaS products and multi-tenant platforms",
      "Admin systems and operations dashboards",
      "Customer portals and mobile product experiences",
      "API-backed workflows and enterprise integrations",
      "Reporting, analytics, and internal tooling",
    ],
    principles: [
      "Start with the operating model before the interface",
      "Build for maintainability and clear ownership",
      "Make admin workflows fast, legible, and resilient",
      "Design for scale without losing everyday usability",
    ],
    proof: ["Greatone", "IOPEX Technologies", "Superfone", "Damensch"],
    relatedProjects: ["eventus", "quickdok", "pocketbits"],
    faqs: [
      {
        question: "Does Sketchmonk build enterprise platforms?",
        answer:
          "Yes. Sketchmonk builds secure web and mobile platforms, SaaS products, admin systems, operations dashboards, integrations, and workflow tools.",
      },
      {
        question: "Can Sketchmonk work with existing engineering teams?",
        answer:
          "Yes. Sketchmonk can own full product delivery or collaborate with existing teams across discovery, design, architecture, engineering, and deployment.",
      },
    ],
  },
];

export function getSolution(slug: string) {
  return solutions.find((solution) => solution.slug === slug);
}


export type SolutionItem = {
  title: string;
  description: string;
};

export type SolutionModule = SolutionItem & {
  image: string;
};

export type Solution = {
  slug: string;
  aliases?: string[];
  sourceUrl?: string;
  title: string;
  eyebrow: string;
  description: string;
  metadataTitle: string;
  metadataDescription: string;
  summary: string;
  heroImage: string;
  rationale: {
    title: string;
    copy: string;
  };
  offerings: SolutionItem[];
  serviceModules?: SolutionModule[];
  priorities: SolutionItem[];
  whyChoose: SolutionItem[];
  featuredWorks: SolutionItem[];
  proof: string[];
  faqs: { question: string; answer: string }[];
  relatedProjects: string[];
};

export const solutions: Solution[] = [
  {
    slug: "ai-automation",
    sourceUrl: "https://sketchmonk.tech/services/ai-and-automation",
    title: "Automation Done Right",
    eyebrow: "AI and automation",
    description:
      "We build advanced AI agentic solutions that align with your niche and business needs.",
    metadataTitle: "AI Automation Solutions | Sketchmonk",
    metadataDescription:
      "Sketchmonk builds AI agentic solutions, intelligent process automation, AI-powered analytics, computer vision tools, and custom AI products.",
    summary:
      "Designed to work within your context, our AI and automation solutions drive efficiency, innovation, and measurable growth.",
    heroImage: "/media/services/ai-automation/ai-robo.png",
    rationale: {
      title: "Why Automate",
      copy: "We design and develop intelligent AI-driven products and automation platforms that feature learning systems that evolve with your organization's needs.",
    },
    offerings: [
      {
        title: "AI-Powered Analytics",
        description:
          "Data that thinks ahead through forecasting and pattern recognition.",
      },
      {
        title: "Intelligent Process Automation",
        description: "Smarter workflows with less repetitive effort.",
      },
      {
        title: "Computer Vision Solutions",
        description:
          "Tools that recognize, track, and interpret visuals in real time.",
      },
      {
        title: "Custom AI Solutions",
        description:
          "AI built for your business DNA, ecosystem, and measurable outcomes.",
      },
    ],
    serviceModules: [
      {
        title: "AI-Powered Analytics",
        description:
          "We build AI-driven analytics that turn raw data into actionable insights. Forecasting and pattern recognition help businesses act with clarity.",
        image: "/media/services/ai-automation/ai-01.png",
      },
      {
        title: "Intelligent Process Automation",
        description:
          "We design automation workflows powered by AI to cut repetitive tasks. Our builds enhance efficiency, scalability, and adaptability.",
        image: "/media/services/ai-automation/ai-connection.png",
      },
      {
        title: "Computer Vision Solutions",
        description:
          "We Build computer vision tools that recognize, track, and interpret visuals in real time. Our collaboration with DRDO highlights impact in defense innovation.",
        image: "/media/services/ai-automation/ai-connection.png",
      },
      {
        title: "Custom AI Solutions",
        description:
          "We develop tailored AI solutions to fit unique ecosystems. Every build is flexible, integration-ready, and focused on measurable impact.",
        image: "/media/services/ai-automation/ai-robo.png",
      },
    ],
    priorities: [
      {
        title: "Accuracy by Design",
        description:
          "Every system we build is crafted with precision and reliability, embedding accuracy at the core to deliver consistent and trustworthy outcomes.",
      },
      {
        title: "Scalability",
        description:
          "We design our solutions to grow alongside your business, ensuring they handle increasing demands and complexity with ease.",
      },
      {
        title: "Automation First",
        description:
          "Our builds focus on automating repetitive workflows from the start, freeing your teams to concentrate on innovation and strategy.",
      },
      {
        title: "Ethical AI",
        description:
          "We embed fairness, transparency, and compliance into every build, ensuring responsible AI systems that align with ethical standards.",
      },
    ],
    whyChoose: [
      {
        title: "Expertise You Can Trust",
        description:
          "5+ years of experience building AI and automation platforms across industries.",
      },
      {
        title: "Proven Results",
        description:
          "Trusted by global partners to deliver scalable, intelligent solutions.",
      },
      {
        title: "Scalable Partnership",
        description:
          "From MVPs to enterprise-grade systems, Sketchmonk builds alongside teams for long-term success.",
      },
    ],
    featuredWorks: [
      {
        title: "AI Face Recognition",
        description:
          "A public featured-work signal for AI-driven recognition experiences.",
      },
      {
        title: "Workflow Automation for Security Organization",
        description:
          "Automation workflow proof connected to security operations.",
      },
    ],
    proof: ["Eventus", "IOPEX Technologies", "Greatone", "Superfone"],
    faqs: [
      {
        question: "Does Sketchmonk build AI automation products?",
        answer:
          "Yes. Sketchmonk builds AI-centered automation systems, agentic workflows, analytics dashboards, computer vision tools, and custom AI products.",
      },
      {
        question: "Can Sketchmonk connect AI to existing business systems?",
        answer:
          "Yes. Sketchmonk designs automation layers around existing process logic, internal data, reporting, and business systems with clear review flows.",
      },
    ],
    relatedProjects: [
      "eventus",
      "security-orchestrations-tool",
      "financial-management-solution",
    ],
  },
  {
    slug: "cyber-security",
    sourceUrl:
      "https://sketchmonk.tech/services/cybersecurity-product-development",
    title: "AI Cybersecurity Products for Resilient Growth",
    eyebrow: "Cyber security",
    description:
      "We build AI-enabled cyber security products, analyst workflows, and secure operational platforms for teams that need clarity under pressure.",
    metadataTitle: "AI Cybersecurity Product Engineering | Sketchmonk",
    metadataDescription:
      "Sketchmonk builds AI cybersecurity products, SOC dashboards, threat investigation workflows, secure reporting systems, and risk platforms.",
    summary:
      "Sketchmonk helps cyber teams turn complex signals into resilient products, faster decisions, and secure workflows.",
    heroImage: "/media/services/cyber-security/cyber-service-new.png",
    rationale: {
      title: "Why Cyber Resilience",
      copy: "Security products need more than dashboards. We design systems that preserve evidence, reduce noise, and help teams act with confidence.",
    },
    offerings: [
      {
        title: "SOC Dashboards",
        description:
          "Operational views that make alerts, status, and escalation paths easier to read.",
      },
      {
        title: "Threat Investigation Workflows",
        description:
          "Structured flows for evidence review, triage, and response coordination.",
      },
      {
        title: "Risk Platforms",
        description:
          "Secure reporting layers that connect technical signals to business context.",
      },
      {
        title: "AI Security Interfaces",
        description:
          "AI-assisted product experiences that help analysts prioritize and act.",
      },
    ],
    serviceModules: [
      {
        title: "Orchestrations and Automation",
        description:
          "SOC tools that automate incident response, reduce response time, and help security teams move from signal to action.",
        image: "/media/services/cyber-security/cyber-11.png",
      },
      {
        title: "AI-Powered Intelligence",
        description:
          "Threat intelligence platforms with optimized interfaces for real-time monitoring, intelligent detection, and actionable dashboards.",
        image: "/media/services/cyber-security/cyber-11.png",
      },
      {
        title: "Risk Monitoring and Compliance",
        description:
          "Risk monitoring and compliance products that help teams defend proactively against emerging threats.",
        image: "/media/services/cyber-security/cyber-hand-connection.png",
      },
    ],
    priorities: [
      {
        title: "Signal Clarity",
        description:
          "Prioritize meaningful security information before adding more panels.",
      },
      {
        title: "Auditability",
        description:
          "Keep decisions, permissions, and evidence trails visible and traceable.",
      },
      {
        title: "Analyst Speed",
        description:
          "Design workflows that reduce friction across triage, escalation, and review.",
      },
      {
        title: "Secure Foundations",
        description:
          "Build interfaces and platforms with role-based controls and operational safety.",
      },
    ],
    whyChoose: [
      {
        title: "Security Product Focus",
        description:
          "We understand the product demands behind cyber workflows, dashboards, and investigations.",
      },
      {
        title: "Careful Public Copy",
        description:
          "Sensitive project details stay high-level while still communicating capability.",
      },
      {
        title: "Design and Engineering Together",
        description:
          "Sketchmonk connects UX clarity with robust implementation for complex security systems.",
      },
    ],
    featuredWorks: [
      {
        title: "Security Orchestrations Tool",
        description:
          "A workflow platform signal for security operations and coordinated response.",
      },
      {
        title: "Cyber Product Interfaces",
        description:
          "Public-facing proof for analyst-focused dashboards and security workflows.",
      },
    ],
    proof: ["anlyzCyberal", "PocketBits", "Eventus"],
    faqs: [
      {
        question: "Does Sketchmonk build cyber security products?",
        answer:
          "Yes. Sketchmonk builds cyber security product interfaces, SOC dashboards, analyst workflows, alert triage systems, and secure reporting platforms.",
      },
      {
        question: "Can Sketchmonk work on sensitive security products?",
        answer:
          "Yes. Sketchmonk keeps public copy careful while designing secure, role-aware workflows for high-stakes product environments.",
      },
    ],
    relatedProjects: ["security-orchestrations-tool", "pocketbits", "eventus"],
  },
  {
    slug: "business-solutions",
    aliases: ["enterprise-platforms"],
    sourceUrl: "https://sketchmonk.tech/services/business-solution",
    title: "Solutions Tailored for Visionaries",
    eyebrow: "Business solutions",
    description:
      "We build scalable business platforms, dashboards, portals, and workflow systems for teams turning ambitious ideas into operational products.",
    metadataTitle: "Business Solutions and Enterprise Platforms | Sketchmonk",
    metadataDescription:
      "Sketchmonk builds tailored business solutions, enterprise platforms, SaaS workflows, admin systems, dashboards, portals, and integrations.",
    summary:
      "Sketchmonk turns business vision into reliable product systems that support teams, customers, and day-to-day operations.",
    heroImage: "/media/services/business-solutions/business-chart.png",
    rationale: {
      title: "Why Tailored Platforms",
      copy: "Generic tools rarely match how a growing organization actually works. We shape platforms around workflows, roles, reporting, and scale.",
    },
    offerings: [
      {
        title: "Enterprise Platforms",
        description:
          "Secure web and mobile systems for teams, customers, and operations.",
      },
      {
        title: "Admin Systems",
        description:
          "Internal tools that make approvals, reporting, and management faster.",
      },
      {
        title: "Workflow Products",
        description:
          "Digital systems that connect process logic, data, and follow-through.",
      },
      {
        title: "Business Dashboards",
        description:
          "Decision surfaces that keep performance, status, and activity visible.",
      },
    ],
    serviceModules: [
      {
        title: "Unified Business Platforms",
        description:
          "Scalable platforms that unify operations, data, and workflows so teams can make smarter decisions with less friction.",
        image: "/media/services/business-solutions/bs-10.png",
      },
      {
        title: "Smarter Workflow Automation",
        description:
          "Automation systems that streamline departmental processes, reduce manual effort, and minimize operational errors.",
        image: "/media/services/business-solutions/business-chart.png",
      },
      {
        title: "Intelligent Engagement Tools",
        description:
          "AI-driven engagement tools, from analytics to guided interactions, that help businesses strengthen customer relationships.",
        image: "/media/services/business-solutions/bs-10.png",
      },
      {
        title: "Tailored Business Applications",
        description:
          "Flexible applications designed around unique business needs and ready to adapt as the organization grows.",
        image: "/media/services/business-solutions/business-chart.png",
      },
    ],
    priorities: [
      {
        title: "Operational Fit",
        description:
          "Start with how teams actually work before designing the interface.",
      },
      {
        title: "Maintainability",
        description:
          "Build systems with clear ownership, stable patterns, and long-term change in mind.",
      },
      {
        title: "Role Clarity",
        description:
          "Give each user the right level of access, visibility, and action.",
      },
      {
        title: "Scale Readiness",
        description:
          "Prepare platforms for more users, more workflows, and more complexity.",
      },
    ],
    whyChoose: [
      {
        title: "Product Strategy Included",
        description:
          "We connect business goals to the product structure needed to support them.",
      },
      {
        title: "End-to-End Delivery",
        description:
          "Sketchmonk can support discovery, design, architecture, build, and launch.",
      },
      {
        title: "Built for Real Teams",
        description:
          "Interfaces are designed for repeat use, not just first impressions.",
      },
    ],
    featuredWorks: [
      {
        title: "Financial Management Solution",
        description:
          "A business platform signal for structured workflows and reporting.",
      },
      {
        title: "Enterprise Operations Platforms",
        description:
          "Public proof for scalable portals, dashboards, and internal systems.",
      },
    ],
    proof: ["Greatone", "IOPEX Technologies", "Superfone", "Damensch"],
    faqs: [
      {
        question: "Does Sketchmonk build enterprise business platforms?",
        answer:
          "Yes. Sketchmonk builds business platforms, admin systems, dashboards, portals, workflow tools, and integrations for growing teams.",
      },
      {
        question: "Can existing enterprise links still resolve?",
        answer:
          "Yes. The enterprise-platforms alias resolves to this business solutions content.",
      },
    ],
    relatedProjects: ["financial-management-solution", "eventus", "quickdok"],
  },
  {
    slug: "saas-products",
    sourceUrl: "https://sketchmonk.tech/services/building-saas-products",
    title: "Build SaaS Products That Power the Future",
    eyebrow: "SaaS products",
    description:
      "We design and engineer SaaS products with scalable architecture, clear onboarding, reliable billing flows, and product experiences built for growth.",
    metadataTitle: "SaaS Product Development | Sketchmonk",
    metadataDescription:
      "Sketchmonk builds SaaS products, multi-tenant platforms, dashboards, subscription flows, onboarding systems, APIs, and admin tools.",
    summary:
      "Sketchmonk helps teams shape SaaS ideas into usable, scalable, and maintainable product platforms.",
    heroImage: "/media/services/saas-products/saas-01.png",
    rationale: {
      title: "Why SaaS Needs Product Depth",
      copy: "SaaS success depends on more than features. We align onboarding, roles, workflows, data, and long-term product operations from the start.",
    },
    offerings: [
      {
        title: "Multi-Tenant Platforms",
        description:
          "Architecture and interfaces built for organizations, users, and permissions.",
      },
      {
        title: "Product Dashboards",
        description:
          "Workspaces that make customer activity, metrics, and actions easy to manage.",
      },
      {
        title: "Subscription Workflows",
        description:
          "Plans, billing states, and access flows designed around customer clarity.",
      },
      {
        title: "Admin and API Systems",
        description:
          "Operational tools and integrations that keep SaaS products manageable.",
      },
    ],
    serviceModules: [
      {
        title: "Cloud-Native AI Platforms",
        description:
          "Robust SaaS platforms built for availability, performance, and AI-driven optimization at scale.",
        image: "/media/services/business-solutions/bs-10.png",
      },
      {
        title: "Smart Customer Experience SaaS",
        description:
          "SaaS experiences that use AI to personalize workflows, improve adoption, and keep users moving through the product.",
        image: "/media/services/saas-products/saas-01.png",
      },
      {
        title: "Custom AI SaaS Applications",
        description:
          "AI-powered SaaS applications designed to adapt to unique business needs, integrations, and operating models.",
        image: "/media/services/business-solutions/bs-10.png",
      },
    ],
    priorities: [
      {
        title: "User Activation",
        description:
          "Help new users reach useful outcomes quickly through focused onboarding.",
      },
      {
        title: "Product Scalability",
        description:
          "Plan for more customers, features, data, and operational complexity.",
      },
      {
        title: "Clear Permissions",
        description:
          "Keep accounts, teams, roles, and ownership understandable.",
      },
      {
        title: "Reliable Iteration",
        description:
          "Build a product foundation that can evolve without constant rewrites.",
      },
    ],
    whyChoose: [
      {
        title: "SaaS Thinking",
        description:
          "We design around activation, retention, operations, and long-term product value.",
      },
      {
        title: "Full-Stack Delivery",
        description:
          "Sketchmonk connects UX, frontend, backend, dashboards, and integrations.",
      },
      {
        title: "Launch and Scale Support",
        description:
          "From MVPs to maturing platforms, we build with the next stage in mind.",
      },
    ],
    featuredWorks: [
      {
        title: "DEX",
        description:
          "A public SaaS product signal for scalable platform experiences.",
      },
      {
        title: "Customer and Admin Portals",
        description:
          "Proof of SaaS workflows across users, teams, and operations.",
      },
    ],
    proof: ["Superfone", "Quickdok", "Greatone", "IOPEX Technologies"],
    faqs: [
      {
        question: "Does Sketchmonk build SaaS products from scratch?",
        answer:
          "Yes. Sketchmonk can support SaaS discovery, design, architecture, engineering, dashboards, integrations, and launch workflows.",
      },
      {
        question: "Can Sketchmonk improve an existing SaaS platform?",
        answer:
          "Yes. Sketchmonk can redesign workflows, improve onboarding, modernize interfaces, and extend product architecture for existing SaaS products.",
      },
    ],
    relatedProjects: ["dex", "quickdok", "eventus"],
  },
  {
    slug: "ed-tech",
    sourceUrl: "https://sketchmonk.tech/services/ed-tech",
    title: "AI-Powered Learning For a Smarter Future",
    eyebrow: "EdTech",
    description:
      "We build learning platforms, AI-assisted education products, dashboards, and content workflows that support learners, educators, and operators.",
    metadataTitle: "AI EdTech Product Development | Sketchmonk",
    metadataDescription:
      "Sketchmonk builds AI-powered EdTech platforms, learning dashboards, student portals, educator tools, content workflows, and education product systems.",
    summary:
      "Sketchmonk creates education products that make learning experiences clearer, smarter, and easier to manage.",
    heroImage: "/media/services/ed-tech/ed-tech.png",
    rationale: {
      title: "Why Smarter Learning Products",
      copy: "Education products need to support motivation, progress, content quality, and operational control. We shape platforms around those everyday needs.",
    },
    offerings: [
      {
        title: "Learning Platforms",
        description:
          "Student and educator experiences for courses, cohorts, and progress.",
      },
      {
        title: "AI Study Tools",
        description:
          "Assisted learning experiences for practice, review, and personalization.",
      },
      {
        title: "Educator Dashboards",
        description:
          "Visibility into activity, outcomes, content, and learner support.",
      },
      {
        title: "Content Workflows",
        description:
          "Systems for publishing, organizing, and managing learning material.",
      },
    ],
    serviceModules: [
      {
        title: "Intelligent Learning Systems",
        description:
          "AI-driven platforms that personalize lessons in real time around each learner's pace, style, and progress.",
        image: "/media/services/ed-tech/ed-01.png",
      },
      {
        title: "Virtual and Hybrid Classrooms",
        description:
          "Connected classroom systems with interactive tools for real-time collaboration between educators and students.",
        image: "/media/services/ed-tech/ed-tech.png",
      },
      {
        title: "Gamified and Immersive Learning",
        description:
          "Interactive learning products that use game mechanics and immersive patterns to keep learners engaged.",
        image: "/media/services/ed-tech/ed-01.png",
      },
    ],
    priorities: [
      {
        title: "Learner Clarity",
        description:
          "Make next steps, progress, and outcomes easy to understand.",
      },
      {
        title: "Personalization",
        description:
          "Use AI thoughtfully to adapt support without overwhelming learners.",
      },
      {
        title: "Educator Control",
        description:
          "Give teaching teams practical tools to manage content and intervention.",
      },
      {
        title: "Accessible Experiences",
        description:
          "Design learning products that are readable, responsive, and inclusive.",
      },
    ],
    whyChoose: [
      {
        title: "Human-Centered AI",
        description:
          "We use AI to support learning behavior, not replace thoughtful education design.",
      },
      {
        title: "Platform Experience",
        description:
          "Sketchmonk builds the dashboards, portals, and workflows education products need.",
      },
      {
        title: "Designed for Adoption",
        description:
          "Interfaces are shaped for repeated use by learners, teachers, and operations teams.",
      },
    ],
    featuredWorks: [
      {
        title: "AI Learning Experiences",
        description:
          "Product signals for personalized education and learner progress.",
      },
      {
        title: "Education Dashboards",
        description:
          "Public proof for managing content, cohorts, and learning activity.",
      },
    ],
    proof: ["Learning product platforms", "AI-assisted workflows"],
    faqs: [
      {
        question: "Does Sketchmonk build EdTech platforms?",
        answer:
          "Yes. Sketchmonk builds learning platforms, student portals, educator dashboards, AI study tools, and content management workflows.",
      },
      {
        question: "Can AI be included in the learning experience?",
        answer:
          "Yes. Sketchmonk can design AI-assisted learning features for personalization, practice, review, recommendations, and operational support.",
      },
    ],
    relatedProjects: ["dex", "quickdok"],
  },
  {
    slug: "health-tech",
    sourceUrl: "https://sketchmonk.tech/services/health-tech",
    title: "Building the Future of Healthcare",
    eyebrow: "HealthTech",
    description:
      "We build healthcare platforms, patient and provider workflows, appointment systems, dashboards, and secure product experiences for modern care.",
    metadataTitle: "HealthTech Product Development | Sketchmonk",
    metadataDescription:
      "Sketchmonk builds healthcare platforms, patient portals, provider dashboards, appointment workflows, secure health product systems, and care experiences.",
    summary:
      "Sketchmonk helps healthcare teams create secure, usable product systems for care delivery, coordination, and operations.",
    heroImage: "/media/services/health-tech/doctor.png",
    rationale: {
      title: "Why Healthcare Products Need Care",
      copy: "Healthcare software must balance clarity, trust, privacy, and operational detail. We design systems that support patients, providers, and care teams.",
    },
    offerings: [
      {
        title: "Patient Portals",
        description:
          "Simple interfaces for appointments, updates, records, and care access.",
      },
      {
        title: "Provider Dashboards",
        description:
          "Clinical and operational views that help teams manage activity.",
      },
      {
        title: "Care Workflows",
        description:
          "Digital flows for scheduling, intake, follow-up, and coordination.",
      },
      {
        title: "Secure Health Platforms",
        description:
          "Product systems designed around privacy, roles, and reliability.",
      },
    ],
    serviceModules: [
      {
        title: "Smart Health Care Solutions",
        description:
          "AI-powered platforms for virtual consultations, remote monitoring, patient engagement, and digital care journeys.",
        image: "/media/services/health-tech/health-app.png",
      },
      {
        title: "Predictive Health Insights",
        description:
          "AI models that analyze patient data to forecast risks, recommend treatments, and support proactive care.",
        image: "/media/services/health-tech/doctor.png",
      },
      {
        title: "Automated Healthcare Solutions",
        description:
          "Workflow automation for scheduling, billing, reporting, and operational tasks so providers can focus on care.",
        image: "/media/services/health-tech/health-app.png",
      },
    ],
    priorities: [
      {
        title: "Trust and Clarity",
        description:
          "Make sensitive actions understandable for patients and care teams.",
      },
      {
        title: "Workflow Reliability",
        description:
          "Support scheduling, intake, and follow-up without unnecessary friction.",
      },
      {
        title: "Privacy Awareness",
        description:
          "Keep access, visibility, and sensitive data handling front of mind.",
      },
      {
        title: "Responsive Access",
        description:
          "Design experiences that work across devices and care contexts.",
      },
    ],
    whyChoose: [
      {
        title: "Care-Aware Product Design",
        description:
          "We shape interfaces around real healthcare moments and user confidence.",
      },
      {
        title: "Secure Platform Thinking",
        description:
          "Sketchmonk builds with roles, data sensitivity, and workflow continuity in mind.",
      },
      {
        title: "Operational Depth",
        description:
          "We support the dashboards and back-office tools behind patient experiences.",
      },
    ],
    featuredWorks: [
      {
        title: "Quickdok",
        description:
          "A healthcare product signal for appointments and care workflows.",
      },
      {
        title: "Provider Workflow Systems",
        description:
          "Proof for dashboards, portals, and operational healthcare experiences.",
      },
    ],
    proof: ["Quickdok", "Healthcare workflow systems"],
    faqs: [
      {
        question: "Does Sketchmonk build healthcare software?",
        answer:
          "Yes. Sketchmonk builds healthcare platforms, patient portals, provider dashboards, appointment systems, and care workflow products.",
      },
      {
        question: "Can Sketchmonk design secure health product workflows?",
        answer:
          "Yes. Sketchmonk designs role-aware, privacy-conscious product experiences for sensitive healthcare workflows.",
      },
    ],
    relatedProjects: ["quickdok"],
  },
  {
    slug: "ecommerce-solutions",
    sourceUrl: "https://sketchmonk.tech/services/ecommerce-solution",
    title: "From Idea to Checkout, We Build It All",
    eyebrow: "Ecommerce",
    description:
      "We build ecommerce experiences, storefronts, checkout flows, product catalogs, campaign sites, and operational tools that help brands sell online.",
    metadataTitle: "Ecommerce Solution Development | Sketchmonk",
    metadataDescription:
      "Sketchmonk builds ecommerce storefronts, checkout flows, product catalogs, campaign websites, customer experiences, and commerce operations tools.",
    summary:
      "Sketchmonk helps brands move from ecommerce idea to polished buying experience with the systems behind it.",
    heroImage: "/media/services/ecommerce-solutions/e-commerce.png",
    rationale: {
      title: "Why Commerce Needs Flow",
      copy: "Every ecommerce detail affects trust and conversion. We design the path from discovery to checkout so customers can move with confidence.",
    },
    offerings: [
      {
        title: "Storefront Experiences",
        description:
          "Product-led shopping interfaces that make browsing and buying easier.",
      },
      {
        title: "Checkout Flows",
        description:
          "Conversion-focused flows for cart, payment, confirmation, and recovery.",
      },
      {
        title: "Campaign Websites",
        description:
          "Launch-ready pages that support offers, product drops, and brand moments.",
      },
      {
        title: "Commerce Operations",
        description:
          "Admin tools and integrations for catalogs, orders, customers, and reporting.",
      },
    ],
    serviceModules: [
      {
        title: "Custom Online Stores",
        description:
          "Online stores that match the brand, streamline product discovery, and improve conversion with intuitive shopping flows.",
        image: "/media/services/ecommerce-solutions/e-com-01.png",
      },
      {
        title: "AI-Powered Shopping Journeys",
        description:
          "Smart search, recommendations, and personalization patterns that increase engagement and sales.",
        image: "/media/services/ecommerce-solutions/e-commerce.png",
      },
      {
        title: "Smart Inventory and Orders",
        description:
          "Automated stock and order systems that track activity in real time, streamline fulfillment, and reduce errors.",
        image: "/media/services/ecommerce-solutions/e-com-01.png",
      },
    ],
    priorities: [
      {
        title: "Conversion Clarity",
        description:
          "Keep product value, pricing, actions, and checkout steps obvious.",
      },
      {
        title: "Brand Trust",
        description:
          "Create buying experiences that feel polished, consistent, and credible.",
      },
      {
        title: "Mobile First",
        description:
          "Design commerce flows for fast decisions on smaller screens.",
      },
      {
        title: "Operational Control",
        description:
          "Support the teams managing products, campaigns, orders, and reporting.",
      },
    ],
    whyChoose: [
      {
        title: "Idea to Launch",
        description:
          "Sketchmonk can support strategy, design, build, integrations, and rollout.",
      },
      {
        title: "Conversion-Minded UX",
        description:
          "We focus on the customer journey as much as the visual polish.",
      },
      {
        title: "Commerce Systems",
        description:
          "We build the backend workflows that keep ecommerce experiences running.",
      },
    ],
    featuredWorks: [
      {
        title: "Cultsport Campaign Website",
        description:
          "A campaign commerce signal for branded product experiences.",
      },
      {
        title: "Product Discovery and Checkout",
        description:
          "Public proof for shopping flows from browsing through purchase.",
      },
    ],
    proof: ["Cultsport", "Damensch", "Brand campaign platforms"],
    faqs: [
      {
        question: "Does Sketchmonk build ecommerce websites?",
        answer:
          "Yes. Sketchmonk builds ecommerce storefronts, campaign websites, product catalogs, checkout flows, and commerce operations tools.",
      },
      {
        question: "Can Sketchmonk improve checkout conversion?",
        answer:
          "Yes. Sketchmonk can redesign browsing, cart, checkout, and recovery flows to reduce friction and improve customer confidence.",
      },
    ],
    relatedProjects: ["cultsport-campaign-website", "cultfit"],
  },
  {
    slug: "bespoke-websites",
    sourceUrl: "https://sketchmonk.tech/services/bespoke-website",
    title: "Websites That Work. User flows That Convert.",
    eyebrow: "Bespoke websites",
    description:
      "We design and build bespoke websites, campaign pages, product narratives, and conversion-focused user flows for brands that need more than a template.",
    metadataTitle: "Bespoke Website Design and Development | Sketchmonk",
    metadataDescription:
      "Sketchmonk builds bespoke websites, marketing sites, campaign pages, product storytelling pages, conversion flows, and responsive web experiences.",
    summary:
      "Sketchmonk creates websites that communicate clearly, feel distinctive, and guide users toward meaningful action.",
    heroImage: "/media/services/bespoke-websites/bespoke-01.png",
    rationale: {
      title: "Why Bespoke Websites",
      copy: "A high-performing website needs sharp messaging, strong visual direction, fast interaction, and flows built around real user intent.",
    },
    offerings: [
      {
        title: "Brand Websites",
        description:
          "Distinctive web experiences that explain who you are and why it matters.",
      },
      {
        title: "Campaign Pages",
        description:
          "Focused pages for launches, offers, products, and market moments.",
      },
      {
        title: "Product Storytelling",
        description:
          "Narrative-led pages that make complex products easier to understand.",
      },
      {
        title: "Conversion Flows",
        description:
          "User journeys designed around inquiry, signup, purchase, or lead capture.",
      },
    ],
    serviceModules: [
      {
        title: "Custom Design, Zero Templates",
        description:
          "One-of-a-kind website systems shaped around the brand, audience, and conversion goal instead of generic templates.",
        image: "/media/services/bespoke-websites/bespoke-02.png",
      },
      {
        title: "Mobile-First and Future-Ready",
        description:
          "Responsive websites optimized for speed, accessibility, and performance from mobile through desktop.",
        image: "/media/services/bespoke-websites/bespoke-01.png",
      },
      {
        title: "Optimized for Speed and Search",
        description:
          "Clean, scalable web builds with performance and SEO foundations that help pages load quickly and rank stronger.",
        image: "/media/services/bespoke-websites/bespoke-02.png",
      },
    ],
    priorities: [
      {
        title: "Message First",
        description:
          "Clarify the offer before decorating the interface.",
      },
      {
        title: "Responsive Craft",
        description:
          "Make pages feel intentional across desktop, tablet, and mobile.",
      },
      {
        title: "Performance Awareness",
        description:
          "Balance rich visuals with speed, readability, and stable layouts.",
      },
      {
        title: "Conversion Focus",
        description:
          "Shape content and interaction around the next useful user action.",
      },
    ],
    whyChoose: [
      {
        title: "Strategy Meets Craft",
        description:
          "Sketchmonk combines content structure, UX, visual design, and engineering.",
      },
      {
        title: "Built Beyond Templates",
        description:
          "Each website is shaped around the brand, audience, and business goal.",
      },
      {
        title: "Launch-Ready Execution",
        description:
          "We build responsive, maintainable pages ready for real-world use.",
      },
    ],
    featuredWorks: [
      {
        title: "Cultsport Campaign Website",
        description:
          "A public website signal for launch-focused storytelling and conversion.",
      },
      {
        title: "Brand and Product Websites",
        description:
          "Proof of bespoke web experiences across products, campaigns, and companies.",
      },
    ],
    proof: ["Cultsport", "Damensch", "Superfone", "Greatone"],
    faqs: [
      {
        question: "Does Sketchmonk build custom websites?",
        answer:
          "Yes. Sketchmonk builds bespoke websites, campaign pages, product storytelling pages, and conversion-focused web experiences.",
      },
      {
        question: "Can Sketchmonk handle both design and development?",
        answer:
          "Yes. Sketchmonk supports messaging, UX, visual design, responsive frontend development, and launch execution.",
      },
    ],
    relatedProjects: ["cultsport-campaign-website", "cultfit", "eventus"],
  },
];

export function getSolution(slug: string) {
  return solutions.find(
    (solution) => solution.slug === slug || solution.aliases?.includes(slug),
  );
}

import type { ContactService } from "../components/contact-form-fields";
import type { CtaQuestionnaire } from "../components/page-sections";
import { company } from "./site";

export type SolutionItem = {
  title: string;
  description: string;
  eyebrow?: string;
  image?: string;
  slug?: string;
  // Small tag chips rendered under the card description.
  tags?: string[];
};

// Long-form case section (e.g. a recent security advisory) shown before the FAQs.
export type SolutionAdvisory = {
  title: string;
  copy: string;
  label: string;
  headline: string;
  meta: string;
  summary: string;
  lessonTitle: string;
  lesson: string;
  approachTitle: string;
  approach: string[];
  cta?: { label: string; href: string };
  reference?: { label: string; href: string };
  closing?: string;
  disclaimer?: string;
};

export type SolutionModule = SolutionItem & {
  image: string;
};

export type Solution = {
  slug: string;
  // Pre-selected in the contact form when arriving from this solution's CTA
  contactService?: ContactService;
  // Screening questionnaire shown beside the consultation CTA
  questionnaire?: CtaQuestionnaire;
  title: string;
  innerPageTitle?: string;
  eyebrow: string;
  description: string;
  buildTitle?: string;
  buildDescription?: string;
  metadataTitle: string;
  metadataDescription: string;
  summary: string;
  heroImage: string;
  rationale: {
    title: string;
    copy: string;
    // Short callout shown in a box beside the rationale copy
    note?: string;
  };
  offerings: SolutionItem[];
  serviceModules?: SolutionModule[];
  principleTitle?: string;
  principlesDescription?: string;
  teamWorkTitle?: string;
  teamWorkDescription?: string; 
  priorities: SolutionItem[];
  whyChoose: SolutionItem[];
  featuredWorkDescription?:string;
  featuredWorks: SolutionItem[];
  // Hides the "Related Proof" carousel on the solution's detail page.
  hideRelatedProof?: boolean;
  proofTitle?:string;
  proofSubtitle?:string;
  proof?: string[];
  advisory?: SolutionAdvisory;
  faqs: { question: string; answer: string }[];
  // Slug strings link to /projects/{slug}; objects allow custom labels/links.
  relatedProjects: (string | { label: string; href: string })[];
};

export const solutions: Solution[] = [
  {
    slug: "ai-automation",
    contactService: "AI and Automation",
    // The questionnaire opens on the business owner path: 10 questions
    questionnaire: {
      title: "Get started with your AI Transformation",
      copy: "Quick 10 questions to get started.",
      href: "/aitransformationqa",
      label: "Start the questionnaire",
    },
    title: "Intelligence That Executes",
    eyebrow: "AI and automation",
    description:
      "We build AI-powered systems, autonomous workflows, and agentic platforms that reduce operational friction and accelerate decision-making.",
    buildDescription: "We build AI-powered systems that transform information into action, automate repetitive work, and help organizations operate with greater speed, accuracy, and confidence.",
    metadataTitle: "AI Automation Solutions | Sketchmonk",
    metadataDescription:
      "Sketchmonk builds AI agentic solutions, intelligent process automation, AI-powered analytics, computer vision tools, and custom AI products.",
    summary: `Designed to work within your context, our AI and automation solutions drive efficiency, innovation, and measurable growth. ${company.description}`,
    heroImage: "/media/services/ai-automation/ai-hero.jpg",
    rationale: {
      title: "Why AI & Automation",
      copy: "Organizations are generating more data, managing more complexity, and making more decisions than ever before. Traditional software captures information. Intelligent systems help teams act on it. \n\n At Sketchmonk, we design and engineer AI-powered products, autonomous workflows, and decision-support systems that integrate into real operations. From analytics and automation to computer vision and custom AI platforms, our solutions are built to reduce friction, increase visibility, and create measurable business impact.",
    },
    offerings: [
      {
        title: "AI Agents & Workflows",
        description:
          "AI agents and automated workflows that act as extensions of your team—reducing repetitive work and accelerating execution.",
      },
      {
        title: "Decision Intelligence",
        description: "AI powered analytics and decision support systems that surface relevant patterns, predict outcomes, and turn data into strategic clarity.",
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
        eyebrow: "Security Operations Platforms",
        title: "Built for Detection, Investigation, and Response",
        description:
          "We design and engineer platforms that help security teams manage incidents, correlate signals, automate investigations, and accelerate response across complex environments.",
        image: "/media/services/ai-automation/ai-01.png",
      },
      {
        eyebrow: "Threat Intelligence Systems",
        title: "Intelligence That Drives Action",
        description:
          "We build threat intelligence and advisory platforms that aggregate, enrich, and operationalize security data. Designed for analysts who need context, visibility, and actionable insights.",
        image: "/media/services/ai-automation/image-2.webp",
      },
      {
        eyebrow: "Governance, Risk & Compliance",
        title: "Visibility Across Risk and Compliance",
        description:
          "We build GRC systems that centralize risk management, compliance workflows, audit readiness, policy management, and organizational oversight in a single operational platform.",
        image: "/media/services/ai-automation/image-3.webp",
      },
      {
        eyebrow: "Secure Software & AI Infrastructure",
        title: "Built for the AI Era",
        description:
          "We develop platforms that help organizations secure software supply chains, verify dependencies, reduce vulnerabilities, and deploy trusted AI-native applications with confidence.",
        image: "/media/services/ai-automation/image-3.webp",
      }
    ],
    principlesDescription: "Every system is shaped around the principles that determine whether AI succeeds in production environments—not just in demonstrations.",
    teamWorkDescription: "AI projects fail when they focus on models instead of operations. We combine product strategy, system design, and engineering execution to build solutions that teams can actually adopt and scale.",
    priorities: [
      {
        title: "Accuracy by Design",
        description:
          "Reliable outputs begin with reliable foundations. We engineer systems with validation, monitoring, and feedback mechanisms that improve confidence and decision quality over time.",
      },
      {
        title: "Built to Scale",
        description:
          "Our platforms are designed to grow alongside operational demands, supporting larger datasets, more users, and increasingly complex workflows without compromising performance.",
      },
      {
        title: "Automation First",
        description:
          "Automation is not an add-on. We identify repetitive processes and build intelligence directly into workflows, reducing manual effort while improving consistency and speed.",
      },
      {
        title: "Responsible AI",
        description:
          "Transparency, governance, fairness, and security are considered from the start. We build AI systems that organizations can trust, deploy, and operate responsibly.",
      },
    ],
    whyChoose: [
      {
        title: "Product & Engineering Expertise",
        description:
          "Experience building AI-powered platforms, operational systems, and intelligent workflows across enterprise, cybersecurity, manufacturing, commerce, and emerging technology sectors",
      },
      {
        title: "Systems Built for Real Use",
        description:
          "We focus on deployment, usability, and measurable outcomes—not prototypes that never leave the lab.",
      },
      {
        title: "Long-Term Technology Partner",
        description:
          "From early validation and MVPs to enterprise-scale deployments, we work alongside organizations as products evolve, teams grow, and requirements become more complex.",
      },
    ],
    featuredWorkDescription: "Operational challenges translated into intelligent systems, automation, and measurable outcomes.",
    featuredWorks: [
      {
        title: "Fort AI ",
        description:
          "Defined the mission. Built Fort AI. A product security guards can run.",
        image: '/media/projects/fortai.jpg',
        slug: "/projects/ai-and-automation"
      },
      {
        title: "DRDO - DYSL",
        description:
          "Productized shared concept into field-deployed AI for national security. Classified capability.",
        image: '/media/projects/drdo.png',
        slug: "/projects/drdo-dysl-ai"
      },
      {
        title: "EzKart",
        description:
          "Commerce platform for small retailers",
        image: '/media/projects/ezkart.webp'
      },
    ],
    // proof: ["Eventus", "IOPEX Technologies", "Greatone", "Superfone"],
    faqs: [
      {
        question: "Can Sketchmonk integrate AI with existing business systems?",
        answer:
          "Yes. We build AI and automation layers that integrate with existing software, operational workflows, databases, reporting systems, and enterprise platforms while maintaining visibility, control, and governance.",
      },
      {
        question: "Can Sketchmonk build custom AI solutions for specific industries?",
        answer:
          "Yes. Every organization operates within a unique environment. We develop industry-specific AI systems for sectors including cybersecurity, manufacturing, healthcare, education, commerce, and enterprise operations.",
      },
      {
        question: "How do you ensure AI systems remain reliable?",
        answer: "We combine data engineering, validation workflows, human review mechanisms, monitoring, and continuous improvement processes to ensure AI systems remain accurate, transparent, and dependable in production environments",
      },
      {
        question: "Do you work with startups as well as enterprises?",
        answer: "Yes. We partner with founders validating new ideas, growth-stage companies scaling products, and enterprise teams modernizing operations through AI and automation.",
      },
      {
        question: "What types of AI systems does Sketchmonk build?",
        answer: "Our work includes AI agents, workflow automation, predictive analytics, decision intelligence platforms, computer vision systems, recommendation engines, knowledge assistants, and custom machine learning applications",
      },
      {
        question: "Do your engineers work with our team?",
        answer: `Yes. That is how we work, we embed. ${company.description} On AI work, they sit with the people who run the workflows being automated, so the system fits how your team already operates.`,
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
    contactService: "Cybersecurity Products",
    title: "Security Built Into Operations",
    innerPageTitle: "Cybersecurity Systems Built for Real Operations",
    eyebrow: "Cyber security",
    description:
      "We build cybersecurity platforms, analyst workflows, intelligence systems, and secure products designed for environments where visibility and response matter.",
    buildDescription: "We build cybersecurity products, intelligence platforms, and operational systems designed for analysts, operators, compliance teams, and security leaders.",
    metadataTitle: "AI Cybersecurity Product Engineering | Sketchmonk",
    metadataDescription:
      "Sketchmonk builds AI cybersecurity products, SOC dashboards, threat investigation workflows, secure reporting systems, and risk platforms.",
    summary: `Sketchmonk designs and engineers cybersecurity platforms, intelligence systems, and operational workflows that help security teams detect faster, investigate deeper, and respond with confidence. ${company.description}`,
    heroImage: "/media/services/cyber-security/hero-bg.avif",
    rationale: {
      title: "Why Cyber Resilience Matters",
    copy: "Modern security teams are overwhelmed by alerts, fragmented tooling, and increasingly sophisticated threats. Visibility alone is no longer enough. <br /><br /> We build cybersecurity products that transform security data into operational intelligence. From threat detection and investigation to compliance and response, our platforms help teams reduce noise, preserve context, accelerate decisions, and operate effectively under pressure. <br /><br /> Our experience spans security operations, threat intelligence, risk and compliance, secure software supply chains, and AI-enabled security workflows used by organizations where reliability is non-negotiable.",
    },
    principleTitle: "Engineering Principles",
    principlesDescription: "Security products operate in environments where accuracy, visibility, and trust directly impact outcomes.",
    offerings: [
      {
        title: "Threat Intelligence Platforms",
        description:
          "Platforms that consolidate threat data, alerts, and context into unified views that accelerate detection and response.",
      },
      {
        title: "Security Operations Workflows",
        description:
          "Design and engineering of response workflows, incident management systems, and operational playbooks that reduce noise and sharpen focus.",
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
        title: "Orchestrations & Automation",
        description:
          "We build SOC tools for major players that automate incident response. Deployed at leading cybersecurity companies. Reduces response times from hours to minutes.",
        image: "/media/services/cyber-security/image-1.webp",
      },
      {
        title: "AI-Powered Intelligence",
        description:
          "We build threat intelligence platforms with optimized interfaces for real-time monitoring. Our AI solutions deliver intelligent detection and actionable insights through intuitive dashboards.",
        image: "/media/services/cyber-security/image-2.webp",
      },
      {
        title: "Risk Monitoring and Compliance",
        description:
          "Engineering & crafting risk monitoring & compliance tools that proactively defend against emerging threats and ensure regulatory compliance.",
        image: "/media/services/cyber-security/image-3.webp",
      },
    ],
    priorities: [
      {
        title: "Security by Design",
        description:
          "Security is embedded into architecture, workflows, permissions, and data flows from the beginning—not added later as a feature.",
      },
      {
        title: "Operational Clarity",
        description:
          "Security teams work under pressure. We design interfaces and workflows that surface the right information at the right time, reducing noise and improving response effectiveness.",
      },
      {
        title: "Trust Through Control",
        description:
          "Role-based access, auditability, governance controls, and secure collaboration are designed into every platform to support accountability and operational oversight.",
      },
      {
        title: "Built for Compliance",
        description:
          "Our systems align with industry frameworks, security standards, and regulatory requirements while maintaining usability for the teams operating them every day.",
      },
    ],
    teamWorkDescription: "Building cybersecurity products requires more than software development. It requires understanding how analysts investigate threats, how operators respond to incidents, and how organizations manage risk at scale.",
    whyChoose: [
      {
        title: "Experience Across Security Domains",
        description:
          "Experience contributing to products spanning security operations, threat intelligence, governance, risk and compliance, secure software infrastructure, and AI-enabled security workflows.",
      },
      {
        title: "Built for Security Teams",
        description:
          "Platforms designed around analyst workflows, operational visibility, investigation speed, and decision-making under pressure.",
      },
      {
        title: "Long-Term Product Partnership",
        description:
          "From early product strategy and interface design to engineering and continuous evolution, we help security products scale with growing operational demands.",
      },
    ],featuredWorkDescription: "Cybersecurity platforms, intelligence systems, and operational products built for security-first organizations.",
    featuredWorks: [
      {
        title: "Anlyz x Trend Micro",
        description:
          "Reimagined Anlyz usability with Trend Micro. Co-built under pressure. Led to acquisition.",
        image: '/media/projects/analyz-micro.avif',
        slug: '/projects/anlyz-x-trend-micro'
      },
      {
        title: "Threat X",
        description:
          "Advanced threat Intelligence system designed & developed.",
        image: '/media/projects/threatx.jpg',
      },
      {
        title: "Eventus",
        description:
          "Co-engineered new modules. Optimized performance, usability, and experience for Events Security.",
        image: '/media/projects/eventus.jpeg',
        slug: '/projects/eventus'
      },
    ],
    proofTitle: "Experience Across the Security Ecosystem",
    proofSubtitle: "Organizations, products, and operating environments connected to our cybersecurity work.",
    proof: ["anlyzCyberal", "PocketBits", "Eventus"],
    faqs: [
      {
        question: "Does Sketchmonk build cybersecurity products?",
        answer:
          "Yes. We design and engineer cybersecurity products including SIEM platforms, SOAR systems, threat intelligence solutions, governance, risk and compliance platforms, secure software infrastructure, and analyst-focused operational workflows.",
      },
      {
        question: "Can Sketchmonk work on sensitive or confidential security products?",
        answer:
          "Yes. Many security products operate within environments where confidentiality, controlled access, and operational security are critical. We regularly design and build systems with secure workflows, role-aware experiences, and restricted information exposure.",
      },
      {
        question: "Do you build products for security operations teams?",
        answer:
          "Yes. We have experience building platforms used for threat detection, investigation, intelligence analysis, incident response, compliance management, and security operations.",
      },
      {
        question: "Can Sketchmonk build AI-enabled cybersecurity platforms?",
        answer:
          "Yes. We build AI-assisted security products that improve threat analysis, automate repetitive workflows, enrich intelligence, surface anomalies, and help teams respond faster to emerging threats.",
      },
      {
        question: "What makes Sketchmonk different from a typical software development company?",
        answer:
          "We combine cybersecurity domain understanding, product thinking, user experience design, and engineering execution. The result is software that is not only secure and scalable, but also usable by the teams who depend on it every day.",
      },
      {
        question: "Do your engineers work with our team?",
        answer: `Yes. That is how we work, we embed. ${company.description} On security work, they follow your access rules and work alongside your analysts and engineers.`,
      },
    ],
    relatedProjects: [
      "security-orchestrations-tool",
      "pocketbits",
      "eventus",
      { label: "SaaS", href: "/solutions/saas-products" },
    ],
  },
  {
    slug: "saas-products",
    contactService: "Building SaaS Products",
    title: "Software Built to Scale",
    innerPageTitle: "SaaS Products Built to Scale",
    eyebrow: "SaaS products",
    description:
      "We design and engineer SaaS platforms with resilient architecture, intuitive experiences, and operational foundations built for growth.",
    buildDescription: "We design and engineer SaaS platforms that balance usability, scalability, and operational reliability. From AI-native products to enterprise-grade platforms, every system is built to evolve with the business behind it.",
    metadataTitle: "SaaS Product Development | Sketchmonk",
    metadataDescription:
      "Sketchmonk builds SaaS products, multi-tenant platforms, dashboards, subscription flows, onboarding systems, APIs, and admin tools.",
    summary:
      "Sketchmonk designs and engineers SaaS platforms that transform ideas into durable products. Built for adoption, operational efficiency, and long-term growth from day one.",
    heroImage: "/media/services/saas-products/saas-01.png",
    rationale: {
      title: "Why SaaS Requires More Than Features",
      copy: "Successful SaaS products are not defined by feature count. They succeed through clear workflows, intuitive onboarding, scalable architecture, reliable operations, and a product experience users return to every day. <br /><br /> We help teams move beyond feature delivery by designing complete product systems aligning user experience, business logic, infrastructure, data, and operational workflows into platforms built for sustainable growth.",
    },
    offerings: [
      {
        title: "Multi-Tenant Platforms",
        description:
          "Architecture and interfaces built for organizations, users, and permissions.",
      },
      {
        title: "Product Operations Dashboards",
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
        eyebrow: "AI-Native SaaS Platforms",
        title: "Software Built Around Intelligence",
        description:
          "We build modern SaaS platforms that combine cloud-native architecture with AI capabilities, enabling organizations to automate workflows, uncover insights, and create intelligent product experiences.",
        image: "/media/services/saas-products/image-1.webp"
      },
      {
        eyebrow: "Customer Experience Platforms",
        title: "Products People Actually Use",
        description:
          "Adoption is as important as functionality. We design customer-facing SaaS experiences that simplify complexity, reduce friction, and create clear paths from onboarding to long-term engagement.",
        image: "/media/services/saas-products/image-2.webp"
      },
      {
        eyebrow: "Custom SaaS Applications",
        title: "Built Around Your Business Model",
        description:
          "Every SaaS product operates within a unique market and workflow. We engineer custom platforms tailored to business requirements, operational needs, and long-term product vision.",
        image: "/media/services/saas-products/image-3.webp"
      },
    ],
    principleTitle: "Product Principles",
    principlesDescription: "The strongest SaaS products combine usability, scalability, and operational discipline. These principles guide every platform we build.",
    priorities: [
      {
        title: "Experience-Led Design",
        description:
          "Powerful software should remain intuitive. We design workflows, interfaces, and interactions that reduce complexity and accelerate user adoption.",
      },
      {
        title: "Architecture for Growth",
        description:
          "Products evolve. Our platforms are designed to support expanding customer bases, growing datasets, new capabilities, and increasing operational complexity.",
      },
      {
        title: "Intelligence Where It Matters",
        description:
          "AI is integrated where it creates measurable value—from automation and recommendations to decision support and operational insights.",
      },
      {
        title: "Security & Reliability",
        description:
          "Security, compliance, performance, and availability are considered from the beginning, ensuring products remain trusted as they scale.",
      },
    ],
    teamWorkTitle: "Why Teams Build With Sketchmonk",
    teamWorkDescription: "Building a successful SaaS product requires more than engineering capacity. It requires product thinking, technical depth, and the ability to create experiences users adopt.",
    whyChoose: [
      {
        title: "Product-First Thinking",
        description:
          "We approach every engagement as a product challenge, aligning business goals, user needs, and technical execution into a coherent system.",
      },
      {
        title: "Built for Your Business",
        description:
          "No templates. No generic frameworks. Every platform is designed around the workflows, constraints, and opportunities unique to your organization.",
      },
      {
        title: "Designed to Evolve",
        description:
          "The systems we build are structured for long-term growth, supporting new features, integrations, services, and operational requirements as products mature.",
      },
    ],
    featuredWorkDescription: "SaaS platforms, operational systems, and product ecosystems built across industries and growth stages.",
    featuredWorks: [
      {
        title: "Garagzy",
        description:
          "The operating system for garages worldwide. Standardized. Scalable. Built to run the business behind every bay.",
        image: '/media/projects/garagzy.jpeg',
      },
      {
        title: "Sportdesk",
        description:
          "Sports academy management in one platform. Courses, coaches, athletes, court bookings and venues, run from a single admin dashboard.",
        image: '/media/projects/sportsdesk.jpg',
      },
      {
        title: "Get Paisa",
        description:
          "Paisa is a UAE-based fintech company that focuses on earned salary/wages.",
        image: '/media/projects/garagzy.jpeg',
      },
    ],
    proof: ["Superfone", "Quickdok", "Greatone", "IOPEX Technologies"],
    faqs: [
      {
        question: "Does Sketchmonk build SaaS products from scratch?",
        answer:
          "Yes. We support the entire product lifecycle—from discovery and product strategy to design, architecture, engineering, integrations, launch, and ongoing evolution.",
      },
      {
        question: "Can Sketchmonk improve an existing SaaS platform?",
        answer:
          "Yes. We help organizations modernize product experiences, improve onboarding, streamline workflows, extend architecture, and introduce new capabilities without disrupting existing operations.",
      },
      {
        question: "Can Sketchmonk build AI-enabled SaaS products?",
        answer:
          "Yes. We design and engineer AI-native SaaS platforms that incorporate automation, analytics, intelligent workflows, recommendation systems, and operational intelligence.",
      },
      {
        question: "What types of SaaS products do you build?",
        answer:
          "Our experience spans enterprise software, operational platforms, analytics products, workflow systems, industry-specific SaaS applications, customer portals, and AI-powered platforms.",
      },
            {
        question: "How does Sketchmonk approach scalability?",
        answer:
          "We design platforms with growth in mind from the beginning, ensuring infrastructure, architecture, data models, and product workflows can support increasing users, data volumes, and business complexity.",
      },
            {
        question: "What makes Sketchmonk different from traditional SaaS development firms?",
        answer:
          "We combine product strategy, operational design, engineering execution, and deep experience creating software that is not only scalable, but genuinely usable. Our focus is building products that organizations can operate, grow, and depend on over time.",
      },
    ],
    relatedProjects: ["dex", "quickdok", "eventus"],
  },
   {
    slug: "business-solutions",
    contactService: "Business Solutions",
    hideRelatedProof: true,
    title: "Operating Systems Layer Of An Organization",
    innerPageTitle: "Systems That Run the Enterprise",
    eyebrow: "Operational Software",
    description:
      "We build the systems organizations use to operate, coordinate, monitor, and make decisions.",
    metadataTitle: "Business Solutions and Enterprise Platforms | Sketchmonk",
    metadataDescription:
      "Sketchmonk builds tailored business solutions, enterprise platforms, SaaS workflows, admin systems, dashboards, portals, and integrations.",
    summary:
      "Sketchmonk designs and engineers operational platforms that connect people, processes, and data into systems organizations can scale and rely on.",
    heroImage: "/media/services/business-solutions/business-chart.png",
    rationale: {
      title: "Why Organizations Need Tailored Systems",
      copy: "As organizations grow, operations become fragmented across spreadsheets, disconnected tools, manual processes, and legacy software. Information becomes harder to access, decisions become slower, and execution becomes less predictable. </br></br> We build operational platforms that bring workflows, data, reporting, and decision-making into a unified system. Designed around how teams actually work, these platforms improve visibility, reduce complexity, and support growth without increasing operational friction.",
    },
    buildDescription: "We build operational software that helps organizations coordinate work, manage information, automate processes, and maintain visibility across the business.",
    offerings: [
      {
        eyebrow: "Enterprise Operating Platforms",
        title: "A Single Source of Operational Truth",
        description:
          "We design platforms that unify business processes, operational data, reporting, and decision-making into a connected ecosystem. Built to improve visibility, accountability, and execution across teams.",
      },
      {
        eyebrow: "Workflow & Process Systems",
        title: "Operations Without Bottlenecks",
        description:
          "We engineer workflow systems that standardize processes, automate approvals, reduce manual effort, and improve consistency across departments and business functions.",
      },
      {
        eyebrow: "Customer & Partner Portals",
        title: "Connected Experiences Beyond the Organization",
        description:
          "We build secure portals that enable customers, vendors, partners, and stakeholders to access information, complete workflows, and collaborate through a unified experience.",
      },
      {
        eyebrow: "Custom Business Applications",
        title: "Built Around How Your Organization Operates",
        description:
          "When off-the-shelf software becomes a constraint, we develop custom platforms tailored to unique workflows, operational requirements, and long-term business objectives.",
      },
    ],
    principleTitle: "System Principles",
    principlesDescription: "Every platform is designed to support the realities of day-to-day operations while remaining adaptable as organizations evolve.",
    serviceModules: [
      {
        title: "Operationally Aligned",
        description:
          "The best systems reflect how organizations actually work. We design around existing workflows, responsibilities, and decision-making processes rather than forcing teams to adapt to software limitations.",
        image: "/media/services/business-solutions/image-1.webp",
      },
      {
        title: "Built for Growth",
        description:
          "Organizations change. Teams expand, processes mature, and operational complexity increases. Our platforms are designed to support growth without requiring constant reinvention.",
        image: "/media/services/business-solutions/image-2.webp",
      },
      {
        title: "Connected by Design",
        description:
          "Modern businesses rely on multiple systems. We build platforms that integrate seamlessly with existing tools, services, and data sources to create a unified operational environment.",
        image: "/media/services/business-solutions/image-3.webp",
      },
      {
        title: "Visibility & Control",
        description:
          "Effective operations require clarity. We design systems that provide leaders and teams with the information, oversight, and control necessary to make confident decisions.",
        image: "/media/services/business-solutions/image-4.webp",
      },
    ],
    teamWorkTitle: "Why Organizations Partner With Sketchmonk",
    teamWorkDescription: "Operational software succeeds when technology, workflows, and user experience work together. We bring product thinking, systems design, and engineering expertise to environments where execution matters.",
    priorities: [
      {
        title: "We Think Beyond Features",
        description:
          "We focus on how organizations operate, identifying bottlenecks, inefficiencies, and opportunities before translating them into software systems.",
      },
      {
        title: "Experience Across Complex Operations",
        description:
          "From enterprise platforms and workflow systems to operational dashboards and industry-specific products, we have experience designing software for organizations with evolving operational demands.",
      },
      {
        title: "Design That Drives Adoption",
        description:
          "Even the most powerful platform fails if people avoid using it. Our design roots help ensure systems remain intuitive, efficient, and aligned with everyday work.",
      },
       {
        title: "Built as Long-Term Infrastructure",
        description:
          "We create systems designed to become part of the organization's operational foundation, supporting future growth, integrations, and new capabilities over time.",
      },
    ],
    whyChoose: [
       {
        title: "We Think Beyond Features",
        description:
          "We focus on how organizations operate, identifying bottlenecks, inefficiencies, and opportunities before translating them into software systems.",
      },
      {
        title: "Experience Across Complex Operations",
        description:
          "From enterprise platforms and workflow systems to operational dashboards and industry-specific products, we have experience designing software for organizations with evolving operational demands.",
      },
      {
        title: "Design That Drives Adoption",
        description:
          "Even the most powerful platform fails if people avoid using it. Our design roots help ensure systems remain intuitive, efficient, and aligned with everyday work.",
      },
       {
        title: "Built as Long-Term Infrastructure",
        description:
          "We create systems designed to become part of the organization's operational foundation, supporting future growth, integrations, and new capabilities over time.",
      },
    ],
    featuredWorks: [
      {
        title: "Financial Management Solution",
        description:
          "A business platform signal for structured workflows and reporting.",
      },
      {
        title: "Quality Analysis Tool",
        description:
          "Public proof for scalable portals, dashboards, and internal systems.",
      },
    ],
    // proof: ["Greatone", "IOPEX Technologies", "Superfone", "Damensch"],
    faqs: [
      {
        question: "Does Sketchmonk build enterprise business platforms?",
        answer:
          "Yes. We design and engineer enterprise platforms, operational dashboards, workflow systems, portals, and custom business applications that support day-to-day operations and long-term growth.",
      },
      {
        question: "Can Sketchmonk replace disconnected internal tools and spreadsheets?",
        answer:
          "Yes. We frequently build centralized operational platforms that consolidate fragmented processes, reporting, approvals, and business workflows into a unified system.",
      },
           {
        question: "Can Sketchmonk integrate with our existing software stack?",
        answer:
          "Yes. Our platforms are designed to integrate with existing business systems, third-party services, databases, ERPs, CRMs, and internal tools while maintaining operational continuity.",
      },
           {
        question: "Do you build industry-specific operational software?",
        answer:
          "Yes. We create custom systems tailored to the workflows, requirements, and operational challenges unique to each industry and organization.",
      },
           {
        question: "How do you ensure teams actually adopt the software?",
        answer:
          "Adoption begins with understanding how people work. We combine product strategy, operational design, and user experience principles to create systems that are intuitive, efficient, and aligned with real-world workflows.",
      },
    ],
    relatedProjects: ["financial-management-solution", "eventus", "quickdok"],
  },
  {
    slug: "defensive-modernization",
    contactService: "Cybersecurity Products",
    questionnaire: {
      title: "Get started with your Defensive Modernization Sprint",
      copy: "28 questions, about 20 minutes, to scope your sprint.",
      href: "/defensivemodernisationqa",
      label: "Start the questionnaire",
    },
    hideRelatedProof: true,
    title: "Transforming Legacy Debt into Secure Architecture",
    innerPageTitle:
      "Defensive Modernization: Transforming Legacy Debt into Secure Architecture",
    eyebrow: "Defensive Modernization",
    description:
      "We help organizations modernize aging software, reduce architectural risk, and build secure, maintainable systems.",
    metadataTitle: "Defensive Modernization | Sketchmonk",
    metadataDescription:
      "Product engineering, Defensive modernization, AI implementation. Forward deployed engineering team for cybersecurity, defence and legacy modernization.",
    summary:
      "We help organizations modernize aging software, reduce architectural risk, and build secure, maintainable systems without losing sight of the operations that depend on them.",
    heroImage: "/media/solutions/defensive-modernization.png",
    rationale: {
      title: "Security Starts With the Systems You Already Run",
      note: "Our engineers work alongside your IT and security team for the 14-day sprint, then stay through the fixes.",
      copy: "Legacy software can carry years of accumulated technical debt, unsupported dependencies, outdated frameworks, and architectural decisions that make security harder to maintain. As threats evolve, these weaknesses can become operational liabilities.<br /><br />Modernization is more than replacing old code. It means understanding the existing system, identifying exposure, strengthening its foundations, and evolving the architecture to support secure, reliable operations.<br /><br />Sketchmonk combines software engineering, security-minded architecture, and product design to help organizations move from fragile legacy systems toward maintainable, resilient software—through targeted remediation, incremental upgrades, or deeper architectural transformation.",
    },
    buildTitle: "Modernization Systems Built for Security and Continuity",
    buildDescription:
      "We help organizations assess, strengthen, and modernize software systems to reduce technical debt, address security exposure, and establish a more resilient foundation for future development.",
    offerings: [
      {
        eyebrow: "Legacy Application Modernization",
        title: "Modernize Without Losing What Works",
        description:
          "We assess aging applications, outdated frameworks, and tightly coupled architectures to identify risk and prioritize improvements. From targeted refactoring to platform migration, we help preserve essential business logic while improving maintainability and security.",
        tags: ["Application Refactoring", "Legacy Platform Migration"],
      },
      {
        eyebrow: "Secure Architecture & Dependency Remediation",
        title: "Reduce Exposure at the Foundation",
        description:
          "We help teams identify vulnerable dependencies, unsupported components, insecure configurations, and architectural weaknesses. We prioritize remediation based on risk and build more maintainable foundations for ongoing security updates.",
        tags: ["Dependency & Framework Modernization", "Secure Architecture Reviews"],
      },
      {
        eyebrow: "Cloud & Infrastructure Modernization",
        title: "Built for Resilience and Control",
        description:
          "We modernize deployment environments, application infrastructure, and software delivery workflows to improve isolation, observability, reliability, and operational control.",
        tags: ["Infrastructure Modernization", "Secure Deployment Pipelines"],
      },
      {
        eyebrow: "Security-Driven Engineering & Hardening",
        title: "Security Embedded in the Engineering Lifecycle",
        description:
          "We strengthen applications through secure coding practices, access-control improvements, configuration hardening, validation, and security testing—integrating defensive measures into how software is built and maintained.",
        tags: ["Application Hardening", "Secure Development Workflows"],
      },
    ],
    principleTitle: "Modernization Without Compromising What Matters",
    principlesDescription:
      "Modernization must reduce risk without introducing unnecessary disruption. Every engagement is guided by the technical, security, and operational requirements of the system being transformed.",
    priorities: [
      {
        title: "Security by Architecture",
        description:
          "We address weaknesses at the architectural level, strengthening trust boundaries, access controls, dependency management, and application security rather than relying on isolated fixes.",
      },
      {
        title: "Incremental Transformation",
        description:
          "Not every system needs a complete rewrite. We prioritize high-impact improvements, modernize components in stages, and preserve essential business functionality wherever practical.",
      },
      {
        title: "Maintainability by Design",
        description:
          "We build on supported technologies, clear architectural patterns, automated testing, and maintainable codebases that make future updates safer and more predictable.",
      },
      {
        title: "Continuity Through Change",
        description:
          "Modernization should support the business, not interrupt it. We plan migrations, validation, integration, and deployment around operational dependencies and acceptable downtime.",
      },
    ],
    teamWorkTitle: "Engineering for What Comes Next",
    teamWorkDescription:
      "Modernizing software requires more than replacing outdated technology. It requires understanding the system, its users, its risks, and the consequences of getting the transformation wrong.<br /><br />Sketchmonk brings product design, software engineering, and security-minded thinking together to help organizations make informed modernization decisions.",
    whyChoose: [
      {
        title: "Product and Architecture Thinking",
        description:
          "We consider the complete system—from business logic and integrations to interfaces and infrastructure—before deciding what needs to change.",
      },
      {
        title: "Design That Preserves Usability",
        description:
          "Modernization should improve the experience, not simply change the technology underneath it. Our design expertise helps preserve familiar workflows while making systems clearer and more effective.",
      },
      {
        title: "Engineering With Security in Mind",
        description:
          "We integrate secure development practices, dependency awareness, validation, and risk-based remediation into the modernization lifecycle.",
      },
      {
        title: "A Partner Beyond Migration",
        description:
          "We help teams build a foundation for continued improvement, with software designed to be maintained, extended, and secured as requirements evolve.",
      },
    ],
    featuredWorks: [],
    // PHP2Shell case section: only rendered on this solution's page.
    advisory: {
      title: "When a Security Advisory Becomes an Architecture Question",
      copy: "Security incidents and vulnerability disclosures expose a recurring challenge: organizations can only respond effectively when they understand what their systems run, which components they depend on, and how quickly they can remediate weaknesses.",
      label: "Recent security advisory",
      headline: "PHP2Shell: When the Runtime Becomes the Risk",
      meta: "October 2026 · CVE-2026-109618 and CVE-2026-109619",
      summary:
        "The recently disclosed PHP2Shell vulnerabilities affect PHP's runtime itself. The flaws can enable unauthenticated remote code execution on vulnerable systems, prompting security agencies to urge organizations to identify exposed installations and apply the relevant security updates.",
      lessonTitle: "The modernization lesson",
      lesson:
        "Updating application code alone may not address vulnerabilities in the underlying runtime, operating environment, or dependencies. Organizations need visibility into their software estate, a reliable patching process, and a plan for migrating unsupported components.",
      approachTitle: "How Sketchmonk approaches the challenge",
      approach: [
        "Identify legacy runtimes, unsupported components, and exposed dependencies.",
        "Prioritize remediation based on exposure, severity, and operational impact.",
        "Upgrade or replace vulnerable components and validate system behavior.",
        "Strengthen architecture and maintenance workflows to reduce future risk.",
      ],
      cta: { label: "Know more", href: "/php2shell" },
      reference: {
        label: "Singapore Cyber Security Agency — PHP2Shell advisory",
        href: "https://www.csa.gov.sg/alerts-and-advisories/alerts/al-2026-151/",
      },
      closing:
        "This is one example of why defensive modernization matters. The broader challenge extends to outdated frameworks, vulnerable dependencies, insecure configurations, end-of-life operating systems, and architectural weaknesses that make remediation increasingly difficult.",
      disclaimer:
        "PHP2Shell is an example of the current threat landscape, not a claim that Sketchmonk discovered or remediated these vulnerabilities for a client.",
    },
    faqs: [
      {
        question: "What is defensive modernization?",
        answer:
          "Defensive modernization is the process of improving existing software architecture, dependencies, infrastructure, and development practices to reduce security exposure, technical debt, and operational risk while preserving essential business functionality.",
      },
      {
        question: "Can Sketchmonk modernize legacy software without rebuilding everything?",
        answer:
          "Yes. Depending on the system's condition and requirements, we can recommend targeted remediation, incremental refactoring, framework upgrades, component replacement, or a broader architectural transformation. A complete rewrite is not always necessary.",
      },
      {
        question: "Can you help address newly disclosed vulnerabilities such as PHP2Shell?",
        answer:
          "We can support technical assessments, dependency and runtime reviews, remediation planning, application upgrades, and modernization work. The immediate response depends on the affected environment and should follow the relevant vendor's security guidance. Where compromise is suspected, incident response and forensic investigation may also be required.",
      },
      {
        question: "How do you modernize systems that cannot afford downtime?",
        answer:
          "We assess dependencies, operational constraints, and migration risks before selecting an approach. Where feasible, staged deployments, parallel environments, compatibility testing, and rollback planning can reduce disruption. The appropriate strategy depends on the architecture and service requirements.",
      },
      {
        question: "Do you replace unsupported technologies?",
        answer:
          "Where necessary, yes. We evaluate whether an unsupported component can be safely upgraded, migrated, isolated temporarily, or replaced. The goal is to reduce risk while maintaining a practical path toward a supportable architecture.",
      },
      {
        question: "How does Sketchmonk approach security during modernization?",
        answer:
          "We consider security throughout the process—from architecture and dependency assessment to implementation, testing, deployment, and ongoing maintenance. Specific controls and validation activities are tailored to the system's risks and requirements.",
      },
      {
        question: "Can you work with our existing engineering and security teams?",
        answer:
          "Yes. That is how we work, we embed. Our engineers work alongside your internal engineering, IT, and security teams to assess the current environment, prioritize work, modernize selected components, and establish a sustainable path for future improvements.",
      },
    ],
    relatedProjects: [],
  },
  {
    slug: "training-and-learning",
    contactService: "Ed Tech",
    hideRelatedProof: true,
    title: "Systems That Turn Knowledge Into Capability",
    innerPageTitle: "Systems That Turn Knowledge Into Capability",
    eyebrow: "Training & Learning Systems",
    description:
      "Sketchmonk designs and engineers learning platforms, training ecosystems, simulation technologies, and AI-assisted knowledge systems that help organizations develop skills, improve readiness, and scale expertise.",
    metadataTitle: "Systems That Turn Knowledge Into Capability | Sketchmonk",
    metadataDescription:
      "Sketchmonk designs and engineers learning platforms, training ecosystems, simulation tools and AI-assisted knowledge systems that build skills and readiness.",
    summary:
      "Sketchmonk designs and engineers operational platforms that connect people, processes, and data into systems organizations can scale and rely on.",
    heroImage: "/media/solutions/training-and-learning.webp",
    rationale: {
      title: "Why Modern Learning Requires Better Systems",
      copy: "Learning today extends far beyond classrooms and course libraries. Organizations need systems that support training, knowledge transfer, assessment, engagement, and operational readiness across diverse environments. </br></br> We build learning and training platforms that connect content, simulation, collaboration, analytics, and administration into unified experiences. Whether supporting students, employees, operators, or specialized training programs, our systems are designed to improve outcomes while remaining intuitive to use and easy to manage.",
    },
    buildDescription: "We build learning platforms, training systems, simulation experiences, and operational tools that help organizations develop skills, transfer knowledge, and improve performance.",
    offerings: [
      {
        eyebrow: "Learning & Knowledge Platforms",
        title: "Learning Designed Around the Individual",
        description:
          "We build modern learning systems that personalize content, track progress, and adapt experiences around learner needs. From structured courses to AI-assisted knowledge delivery, our platforms help organizations scale learning effectively.",
      },
      {
        eyebrow: "Training & Collaboration Platforms",
        title: "Connected Learning Beyond the Classroom",
        description:
          "We design virtual and hybrid training environments that enable collaboration, instruction, assessments, and knowledge sharing across distributed teams and learning communities.",
      },
      {
        eyebrow: "Simulation & Readiness Systems",
        title: "Learning Through Experience",
        description:
          "We build simulation-driven training environments that help users develop practical skills, improve preparedness, and gain experience through immersive and interactive scenarios.",
      },
      {
        eyebrow: "Engagement & Performance Systems",
        title: "Designed to Improve Participation",
        description:
          "We create interactive learning experiences that increase engagement through gamification, progress tracking, rewards, and performance-driven feedback loops.",
      },
    ],
    principleTitle: "What Makes Learning Systems Effective",
    principlesDescription: "Successful learning platforms balance engagement, usability, operational efficiency, and adaptability. These principles guide every training and education system we build.",
    serviceModules: [
      {
        eyebrow: "Learning & Knowledge Platforms",
        title: "Learning Designed Around the Individual",
        description:
          "We build modern learning systems that personalize content, track progress, and adapt experiences around learner needs. From structured courses to AI-assisted knowledge delivery, our platforms help organizations scale learning effectively.",
        image: "/media/services/business-solutions/image-1.webp",
      },
      {
        eyebrow: "Training & Collaboration Platforms",
        title: "Connected Learning Beyond the Classroom",
        description:
          "We design virtual and hybrid training environments that enable collaboration, instruction, assessments, and knowledge sharing across distributed teams and learning communities.",
        image: "/media/services/business-solutions/image-2.webp",
      },
      {
        eyebrow: "Simulation & Readiness Systems",
        title: "Learning Through Experience",
        description:
          "We build simulation-driven training environments that help users develop practical skills, improve preparedness, and gain experience through immersive and interactive scenarios.",
        image: "/media/services/business-solutions/image-3.webp",
      },
      {
        eyebrow: "Engagement & Performance Systems",
        title: "Designed to Improve Participation",
        description:
          "We create interactive learning experiences that increase engagement through gamification, progress tracking, rewards, and performance-driven feedback loops.",
        image: "/media/services/business-solutions/image-4.webp",
      },
    ],

    teamWorkTitle: "Why Organizations Partner With Sketchmonk",
    teamWorkDescription: "Training systems succeed when technology, experience design, and operational goals work together. We combine product thinking, engineering expertise, and design excellence to create platforms that deliver measurable learning outcomes.",
    priorities: [
      {
        title: "Built for Long-Term Growth",
        description:
          "Learning programs evolve. Our platforms are designed to support growing user bases, expanding content libraries, new training requirements, and changing organizational needs.",
      },
      {
        title: "Designed for Adoption",
        description:
          "The most valuable platform is the one people actually use. We create intuitive experiences that reduce complexity and encourage consistent participation across learners, instructors, and administrators.",
      },
      {
        title: "Privacy, Security & Trust",
        description:
          "Training and education systems often manage sensitive information. We engineer secure platforms that protect user data while supporting compliance and operational reliability.",
      },
       {
        title: "Ready for Emerging Learning Models",
        description:
          "AI, simulation technologies, immersive environments, and automation are changing how organizations develop skills. We build systems prepared to evolve alongside these shifts.",
      },
    ],
    whyChoose: [
       {
        title: "Experience Across Learning Environments",
        description:
          "From learning management systems and training platforms to simulation experiences and knowledge systems, we understand the technology behind modern learning.",
      },
      {
        title: "Designed for Real Users",
        description:
          "Our design heritage helps ensure learners, instructors, and administrators can navigate complex systems with clarity and confidence.",
      },
      {
        title: "Built for Evolution",
        description:
          "Training needs change over time. We create flexible platforms that can expand with new content, technologies, user groups, and operational requirements.",
      }
    ],
    featuredWorks: [
      {
        title: "Financial Management Solution",
        description:
          "A business platform signal for structured workflows and reporting.",
      },
      {
        title: "Quality Analysis Tool",
        description:
          "Public proof for scalable portals, dashboards, and internal systems.",
      },
    ],
    // proof: ["Greatone", "IOPEX Technologies", "Superfone", "Damensch"],
    faqs: [
      {
        question: "Does Sketchmonk build learning and training platforms?",
        answer:
          "Yes. We design and engineer learning management systems, training platforms, simulation environments, knowledge portals, educator tools, and operational systems that support learning at scale.",
      },
      {
        question: "Can AI be integrated into learning experiences?",
        answer:
          "Yes. We build AI-assisted features that support personalization, recommendations, assessments, tutoring experiences, knowledge discovery, and learner support workflows.",
      },
           {
        question: "Does Sketchmonk build simulation-based training systems?",
        answer:
          "Yes. We have experience designing training and simulation experiences that help users develop skills, improve preparedness, and gain practical experience through interactive environments.",
      },
      {
        question: "Can you modernize an existing learning platform?",
        answer:
          "Yes. We help organizations improve user experience, modernize technology stacks, introduce AI capabilities, streamline administration, and expand learning functionality.",
      },
      {
        question: "Who are these systems built for?",
        answer:
          "Our platforms support educational institutions, enterprises, training organizations, specialized workforce programs, and environments where knowledge transfer, skill development, and operational readiness are critical.",
      },
    ],
    relatedProjects: ["financial-management-solution", "eventus", "quickdok"],
  },
  {
    slug: "healthcare-and-wellness",
    contactService: "Health Tech",
    hideRelatedProof: true,
    title: "Systems for Health, Performance, and Well-Being",
    innerPageTitle: "Systems for Health, Performance, and Well-Being",
    eyebrow: "Healthcare & Wellness",
    description:
      "Sketchmonk designs and engineers healthcare, wellness, and performance platforms that improve experiences, support training, and help organizations deliver better outcomes through technology.",
    metadataTitle: "Health and Wellness | Sketchmonk",
    metadataDescription:
      "Sketchmonk designs and engineers healthcare, wellness and performance platforms that improve experiences, support training and deliver better outcomes.",
    summary:
      "Sketchmonk designs and engineers operational platforms that connect people, processes, and data into systems organizations can scale and rely on.",
    heroImage: "/media/solutions/healthcare.webp",
    rationale: {
      title: "Why Health & Wellness Systems Need Better Design",
      copy: "Healthcare and wellness organizations operate at the intersection of people, processes, and outcomes. Whether supporting patients, practitioners, trainers, or athletes, the systems behind these experiences must be intuitive, reliable, and easy to adopt. </br></br> We build platforms that simplify complex journeys, improve engagement, support training, and create meaningful interactions between organizations and the people they serve. From healthcare experiences to wellness ecosystems and performance-focused solutions, our products are designed around real-world usage.",
    },
    buildDescription: "We build healthcare, wellness, training, and performance platforms that improve engagement, streamline operations, and create better user experiences.",
    offerings: [
      {
        eyebrow: "Healthcare Experience Platforms",
        title: "Designed Around People",
        description:
          "We create patient-facing applications, healthcare portals, and digital experiences that improve accessibility, communication, engagement, and service delivery across healthcare environments.",
      },
      {
        eyebrow: "Wellness & Performance Platforms",
        title: "Supporting Health Beyond Treatment",
        description:
          "We build wellness ecosystems, coaching platforms, fitness applications, and performance-focused products that help organizations deliver personalized experiences and measurable outcomes.",
      },
      {
        eyebrow: "Training & Simulation Systems",
        title: "Learning Through Experience",
        description:
          "We design training platforms and simulation-driven experiences that help users develop skills, improve preparedness, and interact with complex environments through intuitive digital systems.",
      },
      {
        eyebrow: "Specialized Interfaces & Digital Products",
        title: "Built for Complex Environments",
        description:
          "From medical technologies to specialized equipment and operational tools, we design interfaces that simplify complexity and improve usability in high-stakes environments.",
      },
    ],
    principleTitle: "What Makes Health Products Successful",
    principlesDescription: "Effective healthcare and wellness platforms balance usability, trust, engagement, and operational efficiency. These principles guide every system we build.",
    serviceModules: [
       {
        eyebrow: "Healthcare Experience Platforms",
        title: "Designed Around People",
        description:
          "We create patient-facing applications, healthcare portals, and digital experiences that improve accessibility, communication, engagement, and service delivery across healthcare environments.",
        image: "/media/services/business-solutions/image-1.webp",
      },
      {
        eyebrow: "Wellness & Performance Platforms",
        title: "Supporting Health Beyond Treatment",
        description:
          "We build wellness ecosystems, coaching platforms, fitness applications, and performance-focused products that help organizations deliver personalized experiences and measurable outcomes.",
        image: "/media/services/business-solutions/image-2.webp",
      },
      {
        eyebrow: "Training & Simulation Systems",
        title: "Learning Through Experience",
        description:
          "We design training platforms and simulation-driven experiences that help users develop skills, improve preparedness, and interact with complex environments through intuitive digital systems.",
        image: "/media/services/business-solutions/image-3.webp",
      },
      {
        eyebrow: "Specialized Interfaces & Digital Products",
        title: "Built for Complex Environments",
        description:
          "From medical technologies to specialized equipment and operational tools, we design interfaces that simplify complexity and improve usability in high-stakes environments.",
        image: "/media/services/business-solutions/image-4.webp",
      },
    ],
    teamWorkTitle: "Why Organizations Partner With Sketchmonk",
    teamWorkDescription: "Healthcare and wellness products succeed when technology, user experience, and operational goals work together. We bring product thinking, design expertise, and engineering execution to create systems people trust and enjoy using.",
    priorities: [
      {
        title: "Human-Centered Experiences",
        description:
          "People interact with health systems during important moments. We prioritize clarity, accessibility, and intuitive workflows that reduce friction and increase confidence.",
      },
      {
        title: "Engagement That Lasts",
        description:
          "Whether supporting patients, learners, athletes, or wellness communities, sustained engagement is critical. We design experiences that encourage participation and long-term use.",
      },
      {
        title: "Privacy, Trust & Reliability",
        description:
          "Health-related systems require strong security, privacy controls, and dependable performance. We build platforms that protect information while maintaining ease of use.",
      },
       {
        title: "Designed for Evolving Needs",
        description:
          "Healthcare, wellness, and performance industries continue to evolve. Our platforms are built to accommodate new technologies, changing requirements, and growing user expectations.",
      },
    ],
    whyChoose: [
       {
        title: "Experience Beyond Traditional Healthcare",
        description:
          "Our work spans healthcare experiences, wellness ecosystems, training platforms, performance-focused products, and specialized digital interfaces.",
      },
      {
        title: "Design That Improves Adoption",
        description:
          "Complex systems become valuable only when people use them. Our design-led approach helps ensure products remain intuitive, engaging, and effective.",
      },
      {
        title: "Engineering Built for Scale",
        description:
          "Whether serving patients, practitioners, coaches, or large communities, our systems are engineered to support growth without compromising reliability.",
      },
       {
        title: "Long-Term Product Thinking",
        description:
          "We build platforms that can evolve alongside organizations, supporting future capabilities, integrations, and changing operational requirements.",
      },
    ],
    featuredWorks: [
      {
        title: "Financial Management Solution",
        description:
          "A business platform signal for structured workflows and reporting.",
      },
      {
        title: "Quality Analysis Tool",
        description:
          "Public proof for scalable portals, dashboards, and internal systems.",
      },
    ],
    // proof: ["Greatone", "IOPEX Technologies", "Superfone", "Damensch"],
    faqs: [
      {
        question: "Does Sketchmonk build healthcare and wellness platforms?",
        answer:
          "Yes. We design and engineer healthcare products, wellness platforms, patient experiences, training systems, and performance-focused digital solutions.",
      },
      {
        question: "Can Sketchmonk improve healthcare customer experiences?",
        answer:
          "Yes. We create digital experiences that improve engagement, simplify journeys, and make healthcare services easier to access and manage.",
      },
           {
        question: "Do you build products for wellness and sports organizations?",
        answer:
          "Yes. We build platforms for wellness businesses, training organizations, fitness programs, sports academies, and performance-focused environments.",
      },
      {
        question: "Can Sketchmonk design specialized healthcare interfaces?",
        answer:
          "Yes. We have experience designing specialized interfaces and training systems that simplify complex workflows and improve usability in technical environments.",
      },
      {
        question: "How do you approach privacy and security?",
        answer:
          "We build systems with strong privacy controls, secure architectures, and responsible data practices while maintaining a seamless user experience.",
      },
      {
        question: "Can these platforms integrate with existing systems?",
        answer:
          "Yes. Our products are designed to integrate with existing tools, data sources, and operational workflows to create connected experiences without disrupting current operations.",
      },
    ],
    relatedProjects: ["financial-management-solution", "eventus", "quickdok"],
  },
  {
    slug: "ecommerce-solutions",
    contactService: "Ecommerce Solution",
    hideRelatedProof: true,
    title: "Technology That Powers Modern Commerce",
    innerPageTitle: "Systems That Move Commerce Forward",
    eyebrow: "Commerce Systems",
    description:
      "We build commerce platforms, retail ecosystems, operational tools, and AI-enabled systems that connect inventory, fulfillment, logistics, customer experiences, and business operations.",
    metadataTitle: "Technology That Powers Modern Commerce | Sketchmonk",
    metadataDescription:
      "Sketchmonk builds commerce platforms, retail ecosystems and AI-enabled operations tools that connect inventory, fulfillment, logistics and customer experience.",
    summary:
      "Sketchmonk designs and engineers commerce platforms, marketplace ecosystems, supply chain solutions, and AI-powered operational systems that help organizations manage products, orders, logistics, and customer experiences at scale.",
    heroImage: "/media/solutions/commerce-system.webp",
    rationale: {
      title: "Why Modern Commerce Needs Better Systems",
      copy: "Commerce today extends far beyond online storefronts. Organizations must coordinate inventory, suppliers, fulfillment, logistics, customer journeys, and operational decisions across multiple channels and markets. </br></br> We build commerce systems that connect these moving parts into a unified platform. From customer-facing experiences to operational infrastructure, our products improve visibility, reduce friction, and help businesses scale efficiently.",
    },
    buildDescription: "We build commerce platforms, operational systems, and intelligent workflows that support the complete journey from product discovery to fulfillment and customer retention.",
    offerings: [
      {
        eyebrow: "Enterprise Operating Platforms",
        title: "Commerce Platforms",
        description:
          "We design platforms that unify business processes, operational data, reporting, and decision-making into a connected ecosystem. Built to improve visibility, accountability, and execution across teams.",
      },
      {
        eyebrow: "Workflow & Process Systems",
        title: "Supply Chain & Logistics Systems",
        description:
          "We engineer workflow systems that standardize processes, automate approvals, reduce manual effort, and improve consistency across departments and business functions.",
      },
      {
        eyebrow: "Customer & Partner Portals",
        title: "Connected Experiences Beyond the Organization",
        description:
          "We build secure portals that enable customers, vendors, partners, and stakeholders to access information, complete workflows, and collaborate through a unified experience.",
      },
      {
        eyebrow: "Custom Business Applications",
        title: "Built Around How Your Organization Operates",
        description:
          "When off-the-shelf software becomes a constraint, we develop custom platforms tailored to unique workflows, operational requirements, and long-term business objectives.",
      },
    ],
    principleTitle: "What Makes Commerce Systems Successful",
    principlesDescription: "Commerce platforms succeed when customer experiences, operations, and business intelligence work together. These principles guide every commerce system we build.",
    serviceModules: [
      {
        eyebrow: "Commerce & Marketplace Platforms",
        title: "Built for Buying, Selling, and Growth",
        description:
          "We design and engineer ecommerce platforms, B2B commerce systems, retail marketplaces, and digital ecosystems that support transactions, product management, and customer engagement.",
        image: "/media/services/business-solutions/image-1.webp",
      },
      {
        eyebrow: "Supply Chain & Logistics Systems",
        title: "Visibility Across the Value Chain",
        description:
          "We build software that helps organizations manage inventory, suppliers, warehousing, logistics, fulfillment, and operational workflows through connected systems and real-time insights.",
        image: "/media/services/business-solutions/image-2.webp",
      },
      {
        eyebrow: "AI-Powered Commerce Operations",
        title: "Intelligence Where Decisions Happen",
        description:
          "We develop AI-enabled systems that help businesses forecast demand, optimize inventory, automate workflows, identify trends, and improve operational efficiency across commerce environments.",
        image: "/media/services/business-solutions/image-3.webp",
      },
      {
        eyebrow: "Customer Experience & Retail Systems",
        title: "Designed Around the Customer Journey",
        description:
          "We create customer-facing experiences, retail platforms, loyalty systems, and engagement tools that improve conversion, retention, and overall customer satisfaction.",
        image: "/media/services/business-solutions/image-4.webp",
      },
    ],
    teamWorkTitle: "Why Organizations Partner With Sketchmonk",
    teamWorkDescription: "Commerce technology succeeds when operations, customer experience, and software engineering come together. We help organizations build systems that support growth while remaining efficient and easy to use.",
    priorities: [
      {
        title: "Built Around Operations",
        description:
          "The strongest commerce platforms support the realities of inventory, fulfillment, logistics, and day-to-day business operations—not just transactions",
      },
      {
        title: "Designed for Growth",
        description:
          "As businesses expand into new products, markets, and channels, platforms must scale without increasing complexity. Our systems are designed to support long-term growth.",
      },
      {
        title: "Connected by Design",
        description:
          "Commerce depends on data flowing across multiple systems. We build platforms that integrate seamlessly with existing tools, partners, and operational infrastructure.",
      },
       {
        title: "Intelligence Through Visibility",
        description:
          "Better decisions require better information. We design systems that surface meaningful insights across inventory, orders, customers, logistics, and performance metrics.",
      },
    ],
    whyChoose: [
       {
        title: "Experience Across Commerce Ecosystems",
        description:
          "From ecommerce platforms and marketplaces to supply chain systems and operational software, we understand the complexity behind modern commerce.",
      },
      {
        title: "Beyond the Storefront",
        description:
          "We don't just build customer-facing experiences. We design the operational systems that support inventory, fulfillment, logistics, reporting, and business performance.",
      },
      {
        title: "Design That Drives Adoption",
        description:
          "Whether used by customers, operators, vendors, or administrators, our systems are designed to remain intuitive even as complexity grows.",
      },
       {
        title: "Built for Long-Term Evolution",
        description:
          "Commerce changes constantly. We create flexible platforms that can adapt to new business models, technologies, integrations, and operational requirements.",
      },
    ],
    featuredWorks: [
      {
        title: "Financial Management Solution",
        description:
          "A business platform signal for structured workflows and reporting.",
      },
      {
        title: "Quality Analysis Tool",
        description:
          "Public proof for scalable portals, dashboards, and internal systems.",
      },
    ],
    // proof: ["Greatone", "IOPEX Technologies", "Superfone", "Damensch"],
    faqs: [
      {
        question: "Does Sketchmonk build ecommerce and marketplace platforms?",
        answer:
          "Yes. We design and engineer ecommerce systems, B2B commerce platforms, retail marketplaces, and customer-facing digital experiences that support buying and selling at scale.",
      },
      {
        question: "Can Sketchmonk build supply chain and logistics software?",
        answer:
          "Yes. We develop platforms that help organizations manage inventory, suppliers, fulfillment, warehousing, logistics, and operational workflows through connected systems.",
      },
           {
        question: "Can AI be integrated into commerce operations?",
        answer:
          "Yes. We build AI-powered features for demand forecasting, inventory optimization, operational automation, customer insights, recommendations, and decision support.",
      },
           {
        question: "Can Sketchmonk modernize an existing commerce platform?",
        answer:
          "Yes. We help organizations improve user experience, modernize technology, streamline operations, introduce AI capabilities, and extend platform functionality.",
      },
           {
        question: "Do you build systems beyond customer-facing storefronts?",
        answer:
          "Yes. Much of our work focuses on the operational side of commerce, including inventory management, logistics workflows, supplier coordination, reporting systems, and business intelligence platforms.",
      },
      {
        question: "Can these systems integrate with existing business tools?",
        answer:
          "Yes. Our platforms are designed to integrate with ERPs, CRMs, payment systems, logistics providers, inventory tools, and other business-critical systems to create a unified commerce ecosystem.",
      },
    ],
    relatedProjects: ["financial-management-solution", "eventus", "quickdok"],
  },
  // 
  // -----------------------------------------------------------------------------------------------------------------------------------------------
  // {
  //   slug: "health-tech",
  //   title: "Building the Future of Healthcare",
  //   eyebrow: "HealthTech",
  //   description:
  //     "We build healthcare platforms, patient and provider workflows, appointment systems, dashboards, and secure product experiences for modern care.",
  //   metadataTitle: "HealthTech Product Development | Sketchmonk",
  //   metadataDescription:
  //     "Sketchmonk builds healthcare platforms, patient portals, provider dashboards, appointment workflows, secure health product systems, and care experiences.",
  //   summary:
  //     "Sketchmonk helps healthcare teams create secure, usable product systems for care delivery, coordination, and operations.",
  //   heroImage: "/media/services/health-tech/doctor.png",
  //   rationale: {
  //     title: "Why Healthcare Products Need Care",
  //     copy: "Healthcare software must balance clarity, trust, privacy, and operational detail. We design systems that support patients, providers, and care teams.",
  //   },
  //   offerings: [
  //     {
  //       title: "Patient Portals",
  //       description:
  //         "Simple interfaces for appointments, updates, records, and care access.",
  //     },
  //     {
  //       title: "Provider Dashboards",
  //       description:
  //         "Clinical and operational views that help teams manage activity.",
  //     },
  //     {
  //       title: "Care Workflows",
  //       description:
  //         "Digital flows for scheduling, intake, follow-up, and coordination.",
  //     },
  //     {
  //       title: "Secure Health Platforms",
  //       description:
  //         "Product systems designed around privacy, roles, and reliability.",
  //     },
  //   ],
  //   serviceModules: [
  //     {
  //       title: "Smart Health Care Solutions",
  //       description:
  //         "AI-powered platforms for virtual consultations, remote monitoring, patient engagement, and digital care journeys.",
  //       image: "/media/services/health-tech/image-1.webp",
  //     },
  //     {
  //       title: "Predictive Health Insights",
  //       description:
  //         "AI-driven models that analyze patient data to forecast risks and recommend treatments. Built to support proactive care and improve health outcomes.",
  //       image: "/media/services/health-tech/image-2.webp",
  //     },
  //     {
  //       title: "Automated Healthcare Solutions",
  //       description:
  //         "Automated workflows for scheduling, billing, and reporting. Built to cut errors, save time, and let providers focus on delivering better patient care.",
  //       image: "/media/services/health-tech/image-3.webp",
  //     },
  //   ],
  //   priorities: [
  //     {
  //       title: "User-Centric Design",
  //       description:
  //         "We build solutions around user journeys, making them accessible, intuitive, and engaging. Our platforms empower users to actively manage their healthcare",
  //     },
  //     {
  //       title: "Clinical Accuracy",
  //       description:
  //         "Every build ensures data precision and compliance with medical standards. We reduce errors and improve trust through reliable outcomes.",
  //     },
  //     {
  //       title: "Secure Interoperability",
  //       description:
  //         "Our systems connect seamlessly while protecting sensitive patient data. Built-in safeguards keep care delivery secure and compliant.",
  //     },
  //     {
  //       title: "Scalable Innovation",
  //       description:
  //         "We future-proof solutions to grow with evolving healthcare needs. Every build adapts to new technologies and innovations.",
  //     },
  //   ],
  //   whyChoose: [
  //     {
  //       title: "Healthcare Precision",
  //       description:
  //         "Proven expertise in crafting solutions tailored to clinical workflows and patient needs.",
  //     },
  //     {
  //       title: "Data-Driven Outcomes",
  //       description:
  //         "AI-powered insights that improve decision-making and drive better health results.",
  //     },
  //     {
  //       title: "Secure & Scalable",
  //       description:
  //         "Compliant, future-ready platforms designed to grow with evolving healthcare demands.",
  //     },
  //   ],
  //   featuredWorks: [
  //     {
  //       title: "Quickdok",
  //       description:
  //         "A healthcare product signal for appointments and care workflows.",
  //     },
  //     {
  //       title: "Provider Workflow Systems",
  //       description:
  //         "Proof for dashboards, portals, and operational healthcare experiences.",
  //     },
  //   ],
  //   proof: ["Quickdok", "Healthcare workflow systems"],
  //   faqs: [
  //     {
  //       question: "Does Sketchmonk build healthcare software?",
  //       answer:
  //         "Yes. Sketchmonk builds healthcare platforms, patient portals, provider dashboards, appointment systems, and care workflow products.",
  //     },
  //     {
  //       question: "Can Sketchmonk design secure health product workflows?",
  //       answer:
  //         "Yes. Sketchmonk designs role-aware, privacy-conscious product experiences for sensitive healthcare workflows.",
  //     },
  //   ],
  //   relatedProjects: ["quickdok"],
  // },
  // {
  //   slug: "ecommerce-solutions",
  //   title: "Commerce Beyond the Storefront",
  //   eyebrow: "Commerce & Retail",
  //   description:
  //     "We build ecommerce ecosystems, operational tooling, and customer experiences that connect discovery, conversion, and fulfillment",
  //   metadataTitle: "Ecommerce Solution Development | Sketchmonk",
  //   metadataDescription:
  //     "Sketchmonk builds ecommerce storefronts, checkout flows, product catalogs, campaign websites, customer experiences, and commerce operations tools.",
  //   summary:
  //     "Sketchmonk helps brands move from ecommerce idea to polished buying experience with the systems behind it.",
  //   heroImage: "/media/services/ecommerce-solutions/e-commerce.png",
  //   rationale: {
  //     title: "Why Commerce Needs Flow",
  //     copy: "Every ecommerce detail affects trust and conversion. We design the path from discovery to checkout so customers can move with confidence.",
  //   },
  //   offerings: [
  //     {
  //       title: "Commerce Platforms",
  //       description:
  //         "End-to-end platforms that power brand storytelling, discovery, conversion, and retention.",
  //     },
  //     {
  //       title: "Checkout & Conversion Systems",
  //       description:
  //         "Conversion-focused flows for cart, payment, confirmation, and recovery.",
  //     },
  //     {
  //       title: "Campaign Websites",
  //       description:
  //         "Launch-ready pages that support offers, product drops, and brand moments.",
  //     },
  //     {
  //       title: "Commerce Operations",
  //       description:
  //         "Admin tools and integrations for catalogs, orders, customers, and reporting.",
  //     },
  //   ],
  //   serviceModules: [
  //     {
  //       title: "Custom Online Stores",
  //       description:
  //         "We build custom online stores that match your brand, streamline shopping, and boost conversions with intuitive design.",
  //       image: "/media/services/ecommerce-solutions/image-1.webp",
  //     },
  //     {
  //       title: "AI-Powered Shopping Journeys",
  //       description:
  //         "We build smart shopping experiences with AI-driven search and recommendations that increase engagement and sales.",
  //       image: "/media/services/ecommerce-solutions/image-2.webp",
  //     },
  //     {
  //       title: "Smart Inventory and Orders",
  //       description:
  //         "We build automated stock and order systems that track in real time, streamline fulfillment, and cut errors.",
  //       image: "/media/services/ecommerce-solutions/image-3.webp",
  //     },
  //   ],
  //   priorities: [
  //     {
  //       title: "Engaging Shopping Experiences",
  //       description:
  //         "We build customer journeys that make browsing simple and enjoyable, while turning visits into repeat sales through intuitive design and personalization.",
  //     },
  //     {
  //       title: "Sales-Driven Performance",
  //       description:
  //         "Fast load times, smooth navigation, and frictionless checkouts - we prioritize performance that directly drives higher conversions and customer loyalty.",
  //     },
  //     {
  //       title: "Efficient Operations",
  //       description:
  //         "From inventory tracking to order fulfillment, we design smart systems that reduce errors and keep your business running seamlessly.",
  //     },
  //     {
  //       title: "Global Trust & Security",
  //       description:
  //         "We build with multi-currency support, global scalability, and enterprise-grade security to help you expand confidently while protecting your customers.",
  //     },
  //   ],
  //   whyChoose: [
  //     {
  //       title: "Trusted Expertise",
  //       description:
  //         "Proven track record in crafting custom e-commerce platforms tailored to every business.",
  //     },
  //     {
  //       title: "Results That Scale",
  //       description:
  //         "From launch to enterprise growth, we deliver solutions that grow with you.",
  //     },
  //     {
  //       title: "Innovation Built-In",
  //       description:
  //         "AI, automation, and smart workflows power every store we build.",
  //     },
  //   ],
  //   featuredWorks: [
  //     {
  //       title: "Cultsport Campaign Website",
  //       description:
  //         "A campaign commerce signal for branded product experiences.",
  //     },
  //     {
  //       title: "Product Discovery and Checkout",
  //       description:
  //         "Public proof for shopping flows from browsing through purchase.",
  //     },
  //   ],
  //   proof: ["Cultsport", "Damensch", "Brand campaign platforms"],
  //   faqs: [
  //     {
  //       question: "Does Sketchmonk build ecommerce websites?",
  //       answer:
  //         "Yes. Sketchmonk builds ecommerce storefronts, campaign websites, product catalogs, checkout flows, and commerce operations tools.",
  //     },
  //     {
  //       question: "Can Sketchmonk improve checkout conversion?",
  //       answer:
  //         "Yes. Sketchmonk can redesign browsing, cart, checkout, and recovery flows to reduce friction and improve customer confidence.",
  //     },
  //   ],
  //   relatedProjects: ["cultsport-campaign-website", "cultfit"],
  // },
  // {
  //   slug: "bespoke-websites",
  //   title: "Websites That Work. User flows That Convert.",
  //   eyebrow: "Bespoke websites",
  //   description:
  //     "We design and build bespoke websites, campaign pages, product narratives, and conversion-focused user flows for brands that need more than a template.",
  //   metadataTitle: "Bespoke Website Design and Development | Sketchmonk",
  //   metadataDescription:
  //     "Sketchmonk builds bespoke websites, marketing sites, campaign pages, product storytelling pages, conversion flows, and responsive web experiences.",
  //   summary:
  //     "Sketchmonk creates websites that communicate clearly, feel distinctive, and guide users toward meaningful action.",
  //   heroImage: "/media/services/bespoke-websites/bespoke-01.png",
  //   rationale: {
  //     title: "Why Bespoke Websites",
  //     copy: "A high-performing website needs sharp messaging, strong visual direction, fast interaction, and flows built around real user intent.",
  //   },
  //   offerings: [
  //     {
  //       title: "Brand Websites",
  //       description:
  //         "Distinctive web experiences that explain who you are and why it matters.",
  //     },
  //     {
  //       title: "Campaign Pages",
  //       description:
  //         "Focused pages for launches, offers, products, and market moments.",
  //     },
  //     {
  //       title: "Product Storytelling",
  //       description:
  //         "Narrative-led pages that make complex products easier to understand.",
  //     },
  //     {
  //       title: "Conversion Flows",
  //       description:
  //         "User journeys designed around inquiry, signup, purchase, or lead capture.",
  //     },
  //   ],
  //   serviceModules: [
  //     {
  //       title: "Custom Design, Zero Templates",
  //       description:
  //         "Forget generic templates-every website we design is a one-of-a-kind digital identity. Your brand, vision, and goals drive every element of the experience.",
  //       image: "/media/services/bespoke-websites/image-1.webp",
  //     },
  //     {
  //       title: "Mobile-First and Future-Ready",
  //       description:
  //         "Our websites are responsive by default and optimized for speed, accessibility, and performance. From mobile to desktop, your brand always looks and works flawlessly.",
  //       image: "/media/services/bespoke-websites/image-2.webp",
  //     },
  //     {
  //       title: "Optimized for Speed and Search",
  //       description:
  //         "We build with performance and SEO in mind-clean code, lightning-fast load times, and a structure that helps your website rank higher and grow stronger.",
  //       image: "/media/services/bespoke-websites/image-3.webp",
  //     },
  //   ],
  //   priorities: [
  //     {
  //       title: "Scalable Foundations",
  //       description:
  //         "We build websites with flexible architecture that can adapt as your business grows. From new features to rising traffic, your site stays reliable and ready for the future.",
  //     },
  //     {
  //       title: "User-Centered Design",
  //       description:
  //         "Every detail is designed for clarity, simplicity, and impact. Smooth navigation and intuitive flows keep users engaged while guiding them toward action.",
  //     },
  //     {
  //       title: "Security by Default",
  //       description:
  //         "Your website is protected from the start with modern security and compliance practices. We ensure safe data handling and resilience against evolving threats.",
  //     },
  //     {
  //       title: "Performance-Driven Builds",
  //       description:
  //         "Speed, SEO, and reliability are built into every project. With clean code and optimized structure, your website ranks higher and delivers a seamless experience.",
  //     },
  //   ],
  //   whyChoose: [
  //     {
  //       title: "Future-Ready Websites",
  //       description:
  //         "Our builds are designed with scalability, adaptability, and the latest tech-ensuring your website grows alongside your business.",
  //     },
  //     {
  //       title: "Proven Design Expertise",
  //       description:
  //         "With years of cross-industry experience, we bring best practices in design, UX, and development to craft websites that truly perform.",
  //     },
  //     {
  //       title: "Trusted Digital Partner",
  //       description:
  //         "We go beyond delivery-acting as your ongoing partner for innovation, updates, and continuous improvement.",
  //     },
  //   ],
  //   featuredWorks: [
  //     {
  //       title: "Cultsport Campaign Website",
  //       description:
  //         "A public website signal for launch-focused storytelling and conversion.",
  //     },
  //     {
  //       title: "Brand and Product Websites",
  //       description:
  //         "Proof of bespoke web experiences across products, campaigns, and companies.",
  //     },
  //   ],
  //   proof: ["Cultsport", "Damensch", "Superfone", "Greatone"],
  //   faqs: [
  //     {
  //       question: "Does Sketchmonk build custom websites?",
  //       answer:
  //         "Yes. Sketchmonk builds bespoke websites, campaign pages, product storytelling pages, and conversion-focused web experiences.",
  //     },
  //     {
  //       question: "Can Sketchmonk handle both design and development?",
  //       answer:
  //         "Yes. Sketchmonk supports messaging, UX, visual design, responsive frontend development, and launch execution.",
  //     },
  //   ],
  //   relatedProjects: ["cultsport-campaign-website", "cultfit", "eventus"],
  // },
  // {
  //   slug: "health-tech",
  //   title: "Technology for Better Care Delivery",
  //   eyebrow: "Healthcare",
  //   description:
  //     "We build healthcare platforms, clinical workflows, patient experiences, and secure systems designed for providers, operators, and modern care teams",
  //   metadataTitle: "Manufacturing Product Development | Sketchmonk",
  //   metadataDescription:
  //     "Sketchmonk builds healthcare platforms, patient portals, provider dashboards, appointment workflows, secure health product systems, and care experiences.",
  //   summary:
  //     "Sketchmonk helps healthcare teams create secure, usable product systems for care delivery, coordination, and operations.",
  //   heroImage: "/media/services/health-tech/doctor.png",
  //   rationale: {
  //     title: "Why Healthcare Products Need Care",
  //     copy: "Healthcare software must balance clarity, trust, privacy, and operational detail. We design systems that support patients, providers, and care teams.",
  //   },
  //   offerings: [
  //     {
  //       title: "Patient Experience Platforms",
  //       description:
  //         "Simple interfaces for appointments, updates, records, and care access.",
  //     },
  //     {
  //       title: "Clinical Operations Dashboards",
  //       description:
  //         "Clinical and operational views that help teams manage activity.",
  //     },
  //     {
  //       title: "Care Workflows",
  //       description:
  //         "Digital flows for scheduling, intake, follow-up, and coordination.",
  //     },
  //     {
  //       title: "Secure Health Platforms",
  //       description:
  //         "Product systems designed around privacy, roles, and reliability.",
  //     },
  //   ],
  //   serviceModules: [
  //     {
  //       title: "Smart Health Care Solutions",
  //       description:
  //         "AI-powered platforms for virtual consultations, remote monitoring, patient engagement, and digital care journeys.",
  //       image: "/media/services/health-tech/image-1.webp",
  //     },
  //     {
  //       title: "Predictive Health Insights",
  //       description:
  //         "AI-driven models that analyze patient data to forecast risks and recommend treatments. Built to support proactive care and improve health outcomes.",
  //       image: "/media/services/health-tech/image-2.webp",
  //     },
  //     {
  //       title: "Automated Healthcare Solutions",
  //       description:
  //         "Automated workflows for scheduling, billing, and reporting. Built to cut errors, save time, and let providers focus on delivering better patient care.",
  //       image: "/media/services/health-tech/image-3.webp",
  //     },
  //   ],
  //   priorities: [
  //     {
  //       title: "User-Centric Design",
  //       description:
  //         "We build solutions around user journeys, making them accessible, intuitive, and engaging. Our platforms empower users to actively manage their healthcare",
  //     },
  //     {
  //       title: "Clinical Accuracy",
  //       description:
  //         "Every build ensures data precision and compliance with medical standards. We reduce errors and improve trust through reliable outcomes.",
  //     },
  //     {
  //       title: "Secure Interoperability",
  //       description:
  //         "Our systems connect seamlessly while protecting sensitive patient data. Built-in safeguards keep care delivery secure and compliant.",
  //     },
  //     {
  //       title: "Scalable Innovation",
  //       description:
  //         "We future-proof solutions to grow with evolving healthcare needs. Every build adapts to new technologies and innovations.",
  //     },
  //   ],
  //   whyChoose: [
  //     {
  //       title: "Healthcare Precision",
  //       description:
  //         "Proven expertise in crafting solutions tailored to clinical workflows and patient needs.",
  //     },
  //     {
  //       title: "Data-Driven Outcomes",
  //       description:
  //         "AI-powered insights that improve decision-making and drive better health results.",
  //     },
  //     {
  //       title: "Secure & Scalable",
  //       description:
  //         "Compliant, future-ready platforms designed to grow with evolving healthcare demands.",
  //     },
  //   ],
  //   featuredWorks: [
  //     {
  //       title: "Quickdok",
  //       description:
  //         "A healthcare product signal for appointments and care workflows.",
  //     },
  //     {
  //       title: "Provider Workflow Systems",
  //       description:
  //         "Proof for dashboards, portals, and operational healthcare experiences.",
  //     },
  //   ],
  //   proof: ["Quickdok", "Healthcare workflow systems"],
  //   faqs: [
  //     {
  //       question: "Does Sketchmonk build healthcare software?",
  //       answer:
  //         "Yes. Sketchmonk builds healthcare platforms, patient portals, provider dashboards, appointment systems, and care workflow products.",
  //     },
  //     {
  //       question: "Can Sketchmonk design secure health product workflows?",
  //       answer:
  //         "Yes. Sketchmonk designs role-aware, privacy-conscious product experiences for sensitive healthcare workflows.",
  //     },
  //   ],
  //   relatedProjects: ["quickdok"],
  // },
];

export function getSolution(slug: string) {
  return solutions.find(
    (solution) => solution.slug === slug,
  );
}

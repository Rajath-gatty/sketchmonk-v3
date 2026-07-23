export type SolutionItem = {
  title: string;
  description: string;
  image?: string;
  slug?: string;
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
  proof?: string[];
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
    heroImage: "/media/services/ai-automation/ai-hero.jpg",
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
        image: "/media/services/ai-automation/image-2.webp",
      },
      {
        title: "Computer Vision Solutions",
        description:
          "We Build computer vision tools that recognize, track, and interpret visuals in real time. Our collaboration with DRDO highlights impact in defense innovation.",
        image: "/media/services/ai-automation/image-3.webp",
      },
      {
        title: "Custom AI Solutions",
        description:
          "We develop tailored AI solutions to fit unique ecosystems. Every build is flexible, integration-ready, and focused on measurable impact.",
        image: "/media/services/ai-automation/image-4.webp",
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
        image: '/media/projects/fortai.jpg'
      },
    ],
    // proof: ["Eventus", "IOPEX Technologies", "Greatone", "Superfone"],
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
    heroImage: "/media/services/cyber-security/hero-bg.avif",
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
        title: "Security-Centric Design",
        description:
          "We embed security into the foundation of our software-secure coding, risk mitigation, and proactive vulnerability handling from day one.",
      },
      {
        title: "Access Control",
        description:
          "Strong authentication and role-based access ensure only the right people access sensitive data, minimizing insider and external risks.",
      },
      {
        title: "Data Encryption",
        description:
          "End-to-end encryption safeguards critical information in storage and transit, protecting confidentiality and integrity at all times.",
      },
      {
        title: "Compliance & Standards",
        description:
          "Our solutions align with global security frameworks and regulatory requirements, helping your business stay compliant while building customer trust.",
      },
    ],
    whyChoose: [
      {
        title: "Expertise You Can Trust",
        description:
          "Building Cybersecurity Solutions for Fortune 500 Companies",
      },
      {
        title: "Proven Results",
        description:
          "Trusted by thousands for daily security operations",
      },
      {
        title: "Scalable Partnership",
        description:
          "Enterprise-grade solutions, build without compromise.",
      },
    ],
    featuredWorks: [
      {
        title: "Anlyz x Trend Micro",
        description:
          "Reimagined Analyz X usability with Trend Micro. Co-built under pressure. Led to acquisition",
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
      {
        question: "Can Sketchmonk work on sensitive security products?",
        answer:
          "Yes. Sketchmonk keeps public copy careful while designing secure, role-aware workflows for high-stakes product environments.",
      },
    ],
    relatedProjects: ["security-orchestrations-tool", "pocketbits", "eventus"],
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
          "Robust SaaS platforms built for high availability, performance, and AI-driven optimization.",
        image: "/media/services/saas-products/image-1.webp"
      },
      {
        title: "Smart Customer Experience SaaS",
        description:
          "We combine experience and efficiency to turn your ideas into scalable MVPs, delivering results faster without compromising quality.",
        image: "/media/services/saas-products/image-2.webp"
      },
      {
        title: "Custom AI SaaS Applications",
        description:
          "We help you build AI-powered SaaS solutions, thoughtfully designed to adapt to your unique business needs.",
        image: "/media/services/saas-products/image-3.webp"
      },
    ],
    priorities: [
      {
        title: "AI-Enhanced Design",
        description:
          "We blend human-centered UX with AI-driven personalization to ensure intuitive interfaces that adapt to user behavior, boosting adoption and satisfaction.",
      },
      {
        title: "Product Scalability",
        description:
          "Plan for more customers, features, data, and operational complexity.",
      },
      {
        title: "Future-Proof Scalability",
        description:
          "Built on cloud-native foundations, our SaaS grows effortlessly with your business. AI predicts demand, auto-optimizes resources, and ensures peak performance at every stage.",
      },
      {
        title: "Seamless AI Integration",
        description:
          "Our platforms connect easily with your existing systems through APIs and embedded AI models, enabling smarter workflows without disrupting your current ecosystem.",
      },
      {
        title: "Security & Trust by AI",
        description: "Security is woven into every layer. From compliance and encryption to AI-driven threat detection, we safeguard your SaaS so you can innovate with confidence."
      }
    ],
    whyChoose: [
      {
        title: "First Movers in AI",
        description:
          "We are among the earliest tech companies to adopt AI, leveraging it to deliver smarter, faster, and more innovative solutions.",
      },
      {
        title: "Custom Builds, Not Templates",
        description:
          "Every business idea and solution is unique. We approach everything with attention to detail and never cut corners to create a one-size-fits-all approach.",
      },
      {
        title: "Designed to Evolve",
        description:
          "The products we build are well-architected and designed to return as scalable microservices, ensuring flexibility, reusability, and long-term efficiency.",
      },
    ],
    featuredWorks: [
      {
        title: "Garagzy",
        description:
          "The operating system for garages worldwide. Standardized. Scalable. Built to run the business behind every bay.",
        image: '/media/projects/garagzy.jpeg',
      },
      {
        title: "SportDex",
        description:
          "The operating system for garages worldwide. Standardized. Scalable. Built to run the business behind every bay.",
        image: '/media/projects/garagzy.jpeg',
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
        title: "Enterprise Platforms",
        description:
          "We build scalable platforms that unify operations, data, and workflows. Our solutions enable smarter decision-making and seamless business integration.",
        image: "/media/services/business-solutions/image-1.webp",
      },
      {
        title: "Workflow Automation",
        description:
          "Automate repetitive tasks and streamline processes across departments. Reduce manual effort, minimize errors, and improve overall efficiency.",
        image: "/media/services/business-solutions/image-2.webp",
      },
      {
        title: "Customer Engagement Tools",
        description:
          "Boost customer interactions with AI-driven tools that personalize experiences. From chatbots to analytics, we help businesses strengthen relationships.",
        image: "/media/services/business-solutions/image-3.webp",
      },
      {
        title: "Custom Business Applications",
        description:
          "We design and develop applications tailored to unique business needs. Flexible and future-ready, they adapt as your organization grows.",
        image: "/media/services/business-solutions/image-4.webp",
      },
    ],
    priorities: [
      {
        title: "Business-Centric Design",
        description:
          "We build solutions tailored to your workflows, KPIs, and long-term goals. Every product is designed to fit your business context and drive measurable outcomes.",
      },
      {
        title: "Scalability",
        description:
          "We engineer solutions that grow with your team, processes, and customers. Our builds are designed to handle increasing demand while ensuring consistent performance.",
      },
      {
        title: "Integration Ready",
        description:
          "We create platforms that connect seamlessly with your existing tools and systems. This reduces friction, speeds up adoption, and boosts efficiency across workflows.",
      },
    ],
    whyChoose: [
      {
        title: "Proven Expertise",
        description:
          "15+ Years of experience delivering workflow, automation, and enterprise-grade solutions.",
      },
      {
        title: "Results You Can Measure",
        description:
          "Crafting result-driven solutions that deliver measurable impact.",
      },
      {
        title: "Collaborative Approach",
        description:
          "We build alongside you, ensuring solutions that truly fit your needs.",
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
          "Sketchmonk builds AI-driven platforms that personalize lessons in real time, tailoring content to each learner’s pace and style. This ensures deeper engagement and better learning outcomes.",
        image: "/media/services/ed-tech/image-1.webp",
      },
      {
        title: "Virtual and Hybrid Classrooms",
        description:
          "Seamless virtual and hybrid classrooms built to help educators and students connect anywhere, with interactive tools enabling real-time collaboration.",
        image: "/media/services/ed-tech/image-2.webp",
      },
      {
        title: "Gamified and Immersive Learning",
        description:
          "Engaging platforms with gamification and interactivity designed to transform learning into a fun and memorable journey.",
        image: "/media/services/ed-tech/image-3.webp",
      },
    ],
    priorities: [
      {
        title: "Scalable Architecture",
        description:
          "Our approach ensures platforms are built for future growth. Every build is engineered to handle more users, more data, and evolving needs - without compromising speed or performance.",
      },
      {
        title: "Seamless User Experience",
        description:
          "We craft intuitive interfaces that simplify complex learning journeys. By focusing on engagement, learners stay motivated while educators can manage platforms with ease.",
      },
      {
        title: "Data Security & Privacy",
        description:
          "Strong safeguards are implemented to protect learner information and institutional data. Each build follows global compliance standards, ensuring trust and confidentiality.",
      },
      {
        title: "Continuous Innovation",
        description:
          "Our solutions evolve with industry trends by adopting emerging technologies like AI, AR, and automation - ensuring long-term relevance and impact.",
      },
    ],
    whyChoose: [
      {
        title: "Future-Ready Solutions",
        description:
          "Platforms built for scalability, innovation, and adaptability.",
      },
      {
        title: "Proven Expertise",
        description:
          "Experience across multiple industries, applying best practices in design and security.",
      },
      {
        title: "Trusted Partnership",
        description:
          "From concept to deployment, we act as your technology partner, ensuring continuous innovation.",
      },
    ],
    featuredWorks: [
      {
        title: "Fuski",
        description:
          "Product signals for personalized education and learner progress.",
        image: '/media/projects/garagzy.jpeg',
      },
      {
        title: "Sleepscoring",
        description:
          "Public proof for managing content, cohorts, and learning activity.",
        image: '/media/projects/garagzy.jpeg',
      },
      {
        title: "Iskool",
        description:
          "Public proof for managing content, cohorts, and learning activity.",
        image: '/media/projects/garagzy.jpeg',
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
  // {
  //   slug: "health-tech",
  //   sourceUrl: "https://sketchmonk.tech/services/health-tech",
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
          "We build custom online stores that match your brand, streamline shopping, and boost conversions with intuitive design.",
        image: "/media/services/ecommerce-solutions/image-1.webp",
      },
      {
        title: "AI-Powered Shopping Journeys",
        description:
          "We build smart shopping experiences with AI-driven search and recommendations that increase engagement and sales.",
        image: "/media/services/ecommerce-solutions/image-2.webp",
      },
      {
        title: "Smart Inventory and Orders",
        description:
          "We build automated stock and order systems that track in real time, streamline fulfillment, and cut errors.",
        image: "/media/services/ecommerce-solutions/image-3.webp",
      },
    ],
    priorities: [
      {
        title: "Engaging Shopping Experiences",
        description:
          "We build customer journeys that make browsing simple and enjoyable, while turning visits into repeat sales through intuitive design and personalization.",
      },
      {
        title: "Sales-Driven Performance",
        description:
          "Fast load times, smooth navigation, and frictionless checkouts - we prioritize performance that directly drives higher conversions and customer loyalty.",
      },
      {
        title: "Efficient Operations",
        description:
          "From inventory tracking to order fulfillment, we design smart systems that reduce errors and keep your business running seamlessly.",
      },
      {
        title: "Global Trust & Security",
        description:
          "We build with multi-currency support, global scalability, and enterprise-grade security to help you expand confidently while protecting your customers.",
      },
    ],
    whyChoose: [
      {
        title: "Trusted Expertise",
        description:
          "Proven track record in crafting custom e-commerce platforms tailored to every business.",
      },
      {
        title: "Results That Scale",
        description:
          "From launch to enterprise growth, we deliver solutions that grow with you.",
      },
      {
        title: "Innovation Built-In",
        description:
          "AI, automation, and smart workflows power every store we build.",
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
  // {
  //   slug: "bespoke-websites",
  //   sourceUrl: "https://sketchmonk.tech/services/bespoke-website",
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
  {
    slug: "manufacturing-tech",
    sourceUrl: "https://sketchmonk.tech/services/manufacturing-tech",
    title: "Building the Future of Manufacturing",
    eyebrow: "Manufacturing",
    description:
      "We build healthcare platforms, patient and provider workflows, appointment systems, dashboards, and secure product experiences for modern care.",
    metadataTitle: "Manufacturing Product Development | Sketchmonk",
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
        image: "/media/services/health-tech/image-1.webp",
      },
      {
        title: "Predictive Health Insights",
        description:
          "AI-driven models that analyze patient data to forecast risks and recommend treatments. Built to support proactive care and improve health outcomes.",
        image: "/media/services/health-tech/image-2.webp",
      },
      {
        title: "Automated Healthcare Solutions",
        description:
          "Automated workflows for scheduling, billing, and reporting. Built to cut errors, save time, and let providers focus on delivering better patient care.",
        image: "/media/services/health-tech/image-3.webp",
      },
    ],
    priorities: [
      {
        title: "User-Centric Design",
        description:
          "We build solutions around user journeys, making them accessible, intuitive, and engaging. Our platforms empower users to actively manage their healthcare",
      },
      {
        title: "Clinical Accuracy",
        description:
          "Every build ensures data precision and compliance with medical standards. We reduce errors and improve trust through reliable outcomes.",
      },
      {
        title: "Secure Interoperability",
        description:
          "Our systems connect seamlessly while protecting sensitive patient data. Built-in safeguards keep care delivery secure and compliant.",
      },
      {
        title: "Scalable Innovation",
        description:
          "We future-proof solutions to grow with evolving healthcare needs. Every build adapts to new technologies and innovations.",
      },
    ],
    whyChoose: [
      {
        title: "Healthcare Precision",
        description:
          "Proven expertise in crafting solutions tailored to clinical workflows and patient needs.",
      },
      {
        title: "Data-Driven Outcomes",
        description:
          "AI-powered insights that improve decision-making and drive better health results.",
      },
      {
        title: "Secure & Scalable",
        description:
          "Compliant, future-ready platforms designed to grow with evolving healthcare demands.",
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
];

export function getSolution(slug: string) {
  return solutions.find(
    (solution) => solution.slug === slug || solution.aliases?.includes(slug),
  );
}

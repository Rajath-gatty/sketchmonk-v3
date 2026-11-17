export type Project = {
  slug: string;
  client: string;
  title: string;
  sector: string;
  summary: string;
  challenge: string;
  contribution: string[];
  capabilities: string[];
  // Slug strings link to /solutions/{slug}; objects allow custom labels/links.
  relatedSolutions: (string | { label: string; href: string })[];
  heroImage: string;
  liveTitle?: string;
  featured: boolean;
  featuredWork?: boolean;
  press?: ProjectPress;
};

export type ProjectPress = {
  title: string;
  copy: string[];
  image: string;
  imageAlt: string;
  imageWidth: number;
  imageHeight: number;
  source: string;
  href: string;
  linkLabel: string;
};

export const projects: Project[] = [
  {
    slug: "drdo-dysl-ai",
    client: "DRDO - DYSL - AI",
    title: "Defence-sector product engineering",
    sector: "Defence",
    summary:
      "Productized shared concept into field-deployed AI for national security. Classified capability.",
    challenge:
      "Public copy stays intentionally high-level and focuses on capability in mission-critical product design, secure interfaces, and operational software.",
    contribution: [
      "Mission-critical interface thinking",
      "Secure product workflow design",
      "Operational software planning for sensitive environments",
    ],
    capabilities: [
      "Defence systems",
      "Secure interfaces",
      "Operational dashboards",
    ],
    relatedSolutions: [
      "cyber-security",
      { label: "AI Automation", href: "/solutions/ai-automation" },
      { label: "Operational Software", href: "/solutions/business-solutions" },
      { label: "SaaS", href: "/solutions/saas-products" },
    ],
    heroImage: "/media/projects/drdo.png",
    featured: true,
    press: {
      title:
        "From concept to national TV: Our DRDO-DYSL project featured on Doordarshan",
      copy: [
        "Sketchmonk partnered hands-on with DRDO-DYSL to design and develop the face recognition system.",
        "For this Category A technology, Sketchmonk delivered face recognition algorithm optimization, smart workflows, and end-to-end productization. Collaborating across teams, we built a robust, mission-critical, military-grade system and solution at lightning speed.",
        "Proud to be part of innovation that serves and protects our nation.",
      ],
      image: "/media/drdo-dysl-instagram.jpeg",
      imageAlt:
        "DD News Instagram reel featuring the DRDO Young Scientist Lab face recognition system under disguise",
      imageWidth: 1280,
      imageHeight: 1120,
      source: "DD News · Instagram",
      href: "https://www.instagram.com/reel/DU3rxY8EoW3/",
      linkLabel: "Watch on Instagram",
    },
  },
  {
    slug: "cleanstart",
    client: "Cleanstart",
    title: "Security orchestration product",
    sector: "Cyber Security",
    summary:
      "Co-built cybersecurity product with CleanStart. Engineered for speed. Delivered clean, Optimised performance intuitive UX.",
    challenge:
      "Security teams need orchestration surfaces that help them move from signal to response with clear context and reduced operational delay.",
    contribution: [
      "Security workflow product thinking",
      "Operational dashboard and response-flow design",
      "Cyber security product interface patterns",
    ],
    capabilities: [
      "Security orchestration",
      "Incident response workflows",
      "Cyber security dashboards",
    ],
    relatedSolutions: ["cyber-security", "ai-automation"],
    heroImage: "/media/projects/security-orchestrations-tool.png",
    featured: true,
    featuredWork: true,
  },
  {
    slug: "anlyz-x-trend-micro",
    client: "Anlyz x Trend Micro",
    title: "Security orchestration product",
    sector: "Cyber Security",
    summary:
      "Reimagined Analyz X usability with Trend Micro. Co-built under pressure. Led to acquisition",
    challenge:
      "Security teams need orchestration surfaces that help them move from signal to response with clear context and reduced operational delay.",
    contribution: [
      "Security workflow product thinking",
      "Operational dashboard and response-flow design",
      "Cyber security product interface patterns",
    ],
    capabilities: [
      "Security orchestration",
      "Incident response workflows",
      "Cyber security dashboards",
    ],
    relatedSolutions: ["cyber-security", "ai-automation"],
    heroImage: "/media/products/hero-bg.avif",
    featured: true,
    featuredWork: true,
  },
  {
    slug: "ai-and-automation",
    client: "Fort AI",
    title: "AI & Automation product experience",
    sector: "AI & Automation",
    summary:
      "Defined the mission. Built Fort AI. A product security guards can run.",
    challenge:
      "Security teams need orchestration surfaces that help them move from signal to response with clear context and reduced operational delay.",
    contribution: [
      "Security workflow product thinking",
      "Operational dashboard and response-flow design",
      "Cyber security product interface patterns",
    ],
    capabilities: [
      "Security orchestration",
      "Incident response workflows",
      "Cyber security dashboards",
    ],
    relatedSolutions: ["cyber-security", "ai-automation"],
    heroImage: "/media/projects/fortai.jpg",
    featured: true,
    featuredWork: true,
  },
  {
    slug: "drdo",
    client: "DRDO",
    title: "Defence-sector product engineering",
    sector: "Defence",
    summary:
      "Designed and deployed tactical support tool for combat units and training. Classified.",
    challenge:
      "Public copy stays intentionally high-level and focuses on capability in mission-critical product design, secure interfaces, and operational software.",
    contribution: [
      "Mission-critical interface thinking",
      "Secure product workflow design",
      "Operational software planning for sensitive environments",
    ],
    capabilities: [
      "Defence systems",
      "Secure interfaces",
      "Operational dashboards",
    ],
    relatedSolutions: [
      "cyber-security",
      { label: "AI Automation", href: "/solutions/ai-automation" },
      { label: "Operational Software", href: "/solutions/business-solutions" },
      { label: "SaaS", href: "/solutions/saas-products" },
    ],
    heroImage: "/media/projects/drdo2.jpg",
    featured: true,
    press: {
      title: "Featured in Business Standard",
      copy: [
        "Our project with DRDO: The Smart Helmet. Sketchmonk partnered with Team DYSL on the design and development.",
        "Infused hardware and software technology with advanced workflows that support battle-ready training, simulation and combat operations.",
        "Honored to work on technology that serves the nation.",
      ],
      image: "/media/drdo-youtube.jpeg",
      imageAlt:
        "Business Standard video on DRDO's AI-powered smart helmet and facial recognition system at AI Impact Summit 2026",
      imageWidth: 1600,
      imageHeight: 980,
      source: "Business Standard · YouTube",
      href: "https://www.youtube.com/watch?v=k3i9kSBZOB0",
      linkLabel: "Watch on YouTube",
    },
  },
  {
    slug: "eventus",
    client: "Eventus",
    title: "Eventus Cyber Security Platform",
    sector: "Cyber Security",
    summary:
      "Co-engineered new modules. Optimized performance, usability, and experience for Events Security.",
    challenge:
      "Enterprise product teams need clarity across users, workflows, integrations, and delivery milestones.",
    contribution: [
      "Product discovery and workflow mapping",
      "Interface systems for enterprise users",
      "Engineering support for deployable product increments",
    ],
    capabilities: [
      "Enterprise platforms",
      "AI automation",
      "Product engineering",
    ],
    relatedSolutions: ["business-solutions", "ai-automation"],
    heroImage: "/media/projects/eventus.jpeg",
    featured: true,
  },
   
];

export const supportingProjects = [
    {
      client: "Dechen x Lear corporation",
      title: "Dechen x Lear corporation",
      sector: "Manufacturing",
      description:
        "Co-created inventory app for Lear. Zebra and RFID powered. Saved millions",
    }, 
   {
    client: "Threat X",
    title: "Threat X",
    sector: "Cyber Security",
    description:
      "Advanced threat Intelligence system designed & developed. ",
  },
  {
    client: "Analyzers",
    title: "Analyzers",
    sector: "Cyber Security",
    description:
      "An Open source platform designed to analzye rogue URL’s and Malware’s",
  }, 
    {
    client: "Confidential",
    title: "Confidential",
    sector: "Cyber Security",
    description:
      "Risk & compliance decision infrastructure. Deployed where exposure isn’t an option. Designed in stealth. Operational under pressure.",
  }, 
    {
    client: "Garagzy",
    title: "Garagzy",
    sector: "Manufacturing",
    description:
      "The operating system for garages worldwide. Standardized. Scalable. Built to run the business behind every bay.",
  }, 
    {
    client: "Anscer Robotics",
    title: "Anscer Robotics",
    sector: "Manufacturing & Robotics",
    description:
      "Robot fleet command, re-engineered. Streamlined UX to turn complex operations into decisive, repeatable action.",
  }, 
    {
    client: "Panda Terminal",
    title: "Panda Terminal",
    sector: "FinTech",
    description:
      "Cross-venue execution and analytics. CEX and DEX unified. Hyperliquid-native depth. One terminal. Total visibility.",
  }, 
    {
    client: "Ezkart",
    title: "Ezkart",
    sector: "AI & Automation",
    description:
      "Commerce re-imagined. AI agents and automation replacing friction with decisions. Built for scale, not experiments.",
  }, 
  {
    client: "DEX",
    title: "Decentralized exchange product experience",
    sector: "FinTech",
    description:
      "A public featured-work signal from the live Sketchmonk projects page for a DEX product experience.",
  },
  {
    client: "Cultsport",
    title: "Campaign website",
    sector: "Fitness and commerce",
    description:
      "A public featured-work signal from the live Sketchmonk projects page for a Cultsport campaign website.",
  },
  {
    client: "Damensch",
    sector: "Retail",
    title: "Fashion commerce platform",
    description:
      "E-commerce product experience, catalog, checkout, order tracking, and mobile commerce patterns.",
  },
  // {
  //   client: "Financial Management Solution",
  //   title: "Financial management product",
  //   sector: "Business solutions",
  //   description:
  //     "A public featured-work signal from the live Sketchmonk projects page for financial management software.",
  // },
  // {
  //   client: "PocketBits",
  //   title: "Cryptocurrency exchange platform",
  //   sector: "FinTech",
  //   description:
  //     "Mobile trading, secure wallet experiences, real-time market data, and KYC-oriented product flows for a cryptocurrency exchange.",
  // },
  // {
  //   client: "CULT.FIT",
  //   title: "Fitness and wellness product experience",
  //   sector: "Fitness and wellness",
  //   description:
  //     "User experience improvements for workout tracking, class bookings, trainer discovery, and fitness engagement.",
  // },
  // {
  //   client: "QuickDok",
  //   title: "Telemedicine platform",
  //   sector: "Healthcare",
  //   description:
  //     "A healthcare access platform covering doctor discovery, appointment booking, video consultations, prescriptions, records, and payments.",
  // },
  // {
  //   client: "BlockWiz",
  //   sector: "Blockchain",
  //   title: "NFT marketplace",
  //   description:
  //     "Web3 interface, wallet connection, marketplace listing, minting flows, and smart contract interaction surfaces.",
  // },
  // {
  //   client: "IOPEX Technologies",
  //   sector: "Industrial Automation",
  //   title: "Industrial monitoring system",
  //   description:
  //     "Real-time monitoring, data visualization, reporting, alerts, and control surfaces for process automation.",
  // },
  // {
  //   client: "Superfone",
  //   sector: "Business communication",
  //   title: "Communication platform",
  //   description:
  //     "Virtual numbers, call routing, analytics, CRM integration, and team communication workflows.",
  // },
  // {
  //   client: "Greatone",
  //   sector: "SaaS",
  //   title: "Cloud business platform",
  //   description:
  //     "Multi-tenant SaaS architecture, user management, dashboards, billing, and configurable workflows.",
  // },
] as const;

export const projectVisuals: Record<string, string> = Object.fromEntries(
  projects.map((project) => [project.slug, project.heroImage]),
);

export const supportingProjectVisuals: Record<string, string> = {
  "Threat X": "/media/projects/threatx.jpg",
  "Dechen x Lear corporation": "/media/products/lear.jpeg",
  "Anscer Robotics": "/media/projects/anscer-robotics.jpg",
  "Panda Terminal": "/media/projects/panda-terminal.webp",
  "Ezkart": "/media/projects/ezkart.webp",
  "DEX": "/media/projects/dex.webp",
  "Cultsport": "/media/projects/cultsport.jpg",
  "Financial Management Solution": "/media/project-fintech-console-photo.png",
  "Analyzers": "/media/products/analyze.jpeg",
  "Confidential": "/media/project-fintech-console-photo.png",
  "Garagzy": "/media/products/garagzy.jpeg",
  "PocketBits": "/media/project-fintech-console-photo.png",
  "CULT.FIT": "/media/project-fintech-console-photo.png",
  "QuickDok": "/media/project-fintech-console-photo.png",
  Damensch: "/media/project-consumer-platform-photo.png",
  BlockWiz: "/media/project-fintech-console-photo.png",
  "IOPEX Technologies": "/media/project-robotics-telemetry-photo.png",
  Superfone: "/media/project-enterprise-platform-photo.png",
  Greatone: "/media/project-enterprise-platform-photo.png",
};

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}

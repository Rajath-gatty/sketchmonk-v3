export type Project = {
  slug: string;
  client: string;
  title: string;
  sector: string;
  summary: string;
  // Case study: the problem, the approach (contribution) and the outcome.
  challenge: string;
  contribution: string[];
  outcome: string;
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
    title: "AI face recognition system",
    sector: "Defence",
    summary:
      "Productized a shared concept into field-deployed AI face recognition for national security. Classified capability.",
    challenge:
      "DRDO's Young Scientists Laboratory (DYSL) had a face recognition concept that needed to become a deployable system: one that identifies people reliably, including under disguise, and that operators can run in the field. The work is classified, so this summary stays high-level.",
    contribution: [
      "Face recognition algorithm optimization",
      "Smart workflows for field operators",
      "End-to-end productization, from shared concept to deployment",
    ],
    outcome:
      "A military-grade face recognition system for a Category A technology, delivered at speed and featured on DD News (Doordarshan).",
    capabilities: [
      "Applied AI and computer vision",
      "Defence systems",
      "Secure interfaces",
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
    title: "Security orchestration and playbook builder",
    sector: "Cyber Security",
    summary:
      "Co-built a cybersecurity product with Cleanstart. Engineered for speed, with optimized performance and a clean, intuitive UX.",
    challenge:
      "Responding to an incident means pulling case data, extracting indicators, enriching them and acting, often across several tools. Cleanstart's product had to let analysts build that response once as a playbook and run it every time.",
    contribution: [
      "Our team worked inside Cleanstart's product team, co-building the product with them",
      "Visual playbook builder for response workflows",
      "Case data, indicator extraction and enrichment steps",
      "Performance tuning for a fast, clean interface",
    ],
    outcome:
      "An orchestration product where analysts assemble, version and publish response playbooks in one workspace, co-built with the Cleanstart team.",
    capabilities: [
      "Security orchestration",
      "Playbook automation",
      "Incident response workflows",
    ],
    relatedSolutions: ["cyber-security", "ai-automation"],
    heroImage: "/media/projects/security-orchestrations-tool.png",
    featured: true,
    featuredWork: true,
  },
  {
    slug: "anlyz-x-trend-micro",
    client: "Anlyz x Trend Micro",
    title: "Security operations platform usability",
    sector: "Cyber Security",
    summary:
      "Reimagined Analyz X usability with Trend Micro. Co-built under pressure. Led to acquisition.",
    challenge:
      "Anlyz needed its security operations product to work for the analysts using it every day, and it had to get there on a tight timeline while working alongside Trend Micro.",
    contribution: [
      "Our team worked inside Anlyz's product team, alongside Trend Micro",
      "Usability overhaul of analyst case and alert workflows",
      "Interface patterns for security operations",
    ],
    outcome:
      "The reworked product carried Anlyz through to its acquisition by Trend Micro.",
    capabilities: [
      "Security operations",
      "Case management",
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
    title: "AI product for security guard teams",
    sector: "AI & Automation",
    summary:
      "Defined the mission. Built Fort AI. A product security guards can run.",
    challenge:
      "Physical security happens at gates and on patrol, done by guards on shift rather than analysts at desks. Fort AI needed a product those guards could run themselves, with AI taking on the routine work.",
    contribution: [
      "Defining the product mission and scope",
      "Guard-first interface design for use on shift",
      "AI-assisted workflows for on-site security",
    ],
    outcome:
      "Fort AI: an AI product built from the mission up, that security guards run themselves on the ground.",
    capabilities: [
      "AI automation",
      "Field workflows",
      "Physical security operations",
    ],
    relatedSolutions: ["cyber-security", "ai-automation"],
    heroImage: "/media/projects/fortai.jpg",
    featured: true,
    featuredWork: true,
  },
  {
    slug: "drdo",
    client: "DRDO",
    title: "Smart helmet for training and combat",
    sector: "Defence",
    summary:
      "Designed and deployed the Smart Helmet, a tactical support tool for combat units and training. Classified.",
    challenge:
      "Combat units needed a tactical support tool that works across training, simulation and live operations, combining helmet hardware with software soldiers can rely on under pressure. The work is classified, so this summary stays high-level.",
    contribution: [
      "Hardware and software integration",
      "Workflows for training, simulation and combat operations",
      "Design and development with Team DYSL",
    ],
    outcome:
      "Deployed for combat units and training, and featured by Business Standard at the AI Impact Summit 2026.",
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
      "Co-engineered new modules. Optimized performance, usability, and experience for Eventus Security.",
    challenge:
      "Eventus Security's platform needed new modules, and its existing alert and threat views needed to be faster and easier to use for the teams working in them every day.",
    contribution: [
      "Co-engineering new platform modules",
      "Performance optimization",
      "Usability and experience improvements to alert and reporting views",
    ],
    outcome:
      "New modules delivered alongside a faster, easier-to-use security platform for Eventus Security's teams.",
    capabilities: [
      "Cyber security platforms",
      "Performance engineering",
      "Product engineering",
    ],
    relatedSolutions: ["cyber-security", "business-solutions"],
    heroImage: "/media/projects/eventus.jpeg",
    featured: true,
  },
   
];

// Smaller projects without their own case study. `href` is the solution or
// industry page that covers that kind of work; the /projects card links to it.
export const supportingProjects = [
    {
      client: "Dechen x Lear corporation",
      href: "/industries/manufacturing",
      title: "Dechen x Lear corporation",
      sector: "Manufacturing",
      description:
        "Co-created an inventory app for Lear, powered by Zebra devices and RFID.",
    }, 
   {
    client: "Threat X",
    href: "/solutions/cyber-security",
    title: "Threat X",
    sector: "Cyber Security",
    description:
      "Advanced threat Intelligence system designed & developed. ",
  },
  {
    client: "Analyzers",
    href: "/solutions/cyber-security",
    title: "Analyzers",
    sector: "Cyber Security",
    description:
      "An open-source platform designed to analyze rogue URLs and malware.",
  }, 
    {
    client: "Confidential",
    href: "/solutions/cyber-security",
    title: "Confidential",
    sector: "Cyber Security",
    description:
      "Risk & compliance decision infrastructure. Deployed where exposure isn’t an option. Designed in stealth. Operational under pressure.",
  }, 
    {
    client: "Garagzy",
    href: "/solutions/saas-products",
    title: "Garagzy",
    sector: "Manufacturing",
    description:
      "The operating system for garages worldwide. Standardized. Scalable. Built to run the business behind every bay.",
  }, 
    {
    client: "Anscer Robotics",
    href: "/industries/manufacturing",
    title: "Anscer Robotics",
    sector: "Manufacturing & Robotics",
    description:
      "Robot fleet command, re-engineered. Streamlined UX to turn complex operations into decisive, repeatable action.",
  }, 
    {
    client: "Panda Terminal",
    href: "/industries/fintech",
    title: "Panda Terminal",
    sector: "FinTech",
    description:
      "Cross-venue execution and analytics. CEX and DEX unified. Hyperliquid-native depth. One terminal. Total visibility.",
  }, 
    {
    client: "Ezkart",
    href: "/solutions/ai-automation",
    title: "Ezkart",
    sector: "AI & Automation",
    description:
      "Commerce re-imagined. AI agents and automation replacing friction with decisions. Built for scale, not experiments.",
  }, 
  {
    client: "DEX",
    href: "/industries/fintech",
    title: "Decentralized exchange product experience",
    sector: "FinTech",
    description:
      "A public featured-work signal from the live Sketchmonk projects page for a DEX product experience.",
  },
  {
    client: "Cultsport",
    href: "/solutions/ecommerce-solutions",
    title: "Campaign website",
    sector: "Fitness and commerce",
    description:
      "A public featured-work signal from the live Sketchmonk projects page for a Cultsport campaign website.",
  },
  {
    client: "Damensch",
    href: "/solutions/ecommerce-solutions",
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

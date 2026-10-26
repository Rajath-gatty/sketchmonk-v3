export const siteUrl = "https://sketchmonk.tech";

export const company = {
  name: "Sketchmonk",
  legalName: "SketchMonk",
  founded: "2011",
  location: "Bangalore, Karnataka, India",
  email: "sales@sketchmonk.com",
  phone: "+91-888-411-5206",
  address: "Salarpuria Tower, Hosur Road, Koramangala, Bangalore 560034, India",
  logo: "/favicon.png",
  logoWordmark: "/logo-text.avif",
  logoIcon: "/logo-icon.avif",
  logo3d: "/logo-3d.avif",
  description:
    "Sketchmonk is a mission-critical product engineering company building AI automation, defence-sector software interfaces, cyber security products, robotics dashboards, and secure enterprise platforms.",
};

export const offices = [
  { label: "India", lines: [company.address] },
  { label: "UAE", lines: ["One Zabeel, Dubai, UAE", "Shams, Sharjah, UAE"] },
] as const;

export const shareImage = {
  url: `${siteUrl}${company.logo}`,
  width: 512,
  height: 512,
  type: "image/png",
  alt: "Sketchmonk Logo",
};

export const metrics = [
  { value: "16+", label: "Years building software systems" },
  { value: "300+", label: "Organizations served globally" },
  { value: "25+", label: "Product, design, and engineering specialists" },
  { value: "50+", label: "Platforms deployed across industries" },
  { value: "10+ Years", label: "Average long-term client partnership" },
] as const;

export const primaryNav = [
  { label: "Projects", href: "/projects" },
  { label: "Solutions", href: "/solutions" },
  { label: "Industries", href: "/industries" },
  { label: "About", href: "/about" },
] as const;

export const footerLinkGroups = [
  {
    title: "Company",
    links: [
      { label: "Home", href: "/" },
      { label: "About", href: "/about" },
      { label: "Blogs", href: "/blogs" },
      { label: "Contact Us", href: "/contact-us" },
      { label: "AI Content Index", href: "/ai-content-index" },
    ],
  },
  {
    title: "Solutions",
    links: [
      { label: "Solutions Overview", href: "/solutions" },
      { label: "AI Automation", href: "/solutions/ai-automation" },
      { label: "Cyber Security", href: "/solutions/cyber-security" },
      { label: "PHP2Shell", href: "/php2shell" },
      {
        label: "Business Solutions",
        href: "/solutions/business-solutions",
      },
      { label: "SaaS Products", href: "/solutions/saas-products" },
      {
        label: "Defensive Modernization",
        href: "/solutions/defensive-modernization",
      },
    ],
  },
  {
    title: "Industries",
    links: [
      { label: "Industries Overview", href: "/industries" },
      { label: "Defence", href: "/industries/defence" },
      { label: "Manufacturing", href: "/industries/manufacturing" },
      { label: "Retail", href: "/industries/retail" },
      { label: "Healthcare", href: "/industries/healthcare" },
      { label: "FinTech", href: "/industries/fintech" },
    ],
  },
  {
    title: "AI Resources",
    links: [
      { label: "LLMs.txt", href: "/llms.txt" },
      { label: "AI Services", href: "/ai-services.md" },
      { label: "AI Portfolio", href: "/ai-portfolio.md" },
      { label: "AI FAQ", href: "/ai-faq.md" },
      { label: "Static Content", href: "/static-content.md" },
    ],
  },
] as const;

export const priorityDomains = [
  "Defence",
  "Cyber security",
  "AI automation",
  "Manufacturing & Industrial automation",
] as const;

export const secondaryDomains = [
  // "Manufacturing",
  "Retail and commerce",
  "FinTech",
  "Healthcare",
  "Fitness and wellness",
  "SaaS",
] as const;

export const industriesPriority = [
  "Defence & National Security",
  "Cybersecurity & Threat Defense",
  "Critical Infrastructure & Smart Manufacturing",
  "Technology & SAAS",
  "GovTech & Public Safety"
] as const;

export const industriesSecondary = [
  "MedTech & Healthcare Engineering",
  "Education & Corporate Training",
  "Health & Wellness",
  "Retail & Commerce",
  "Fintech",
] as const;

export const trustLogos = [
  "DRDO",
  "Eventus",
  "CULT.FIT",
  "ANSCER Robotics",
  "PocketBits",
  "Damensch",
  "BlockWiz",
  "QuickDok",
] as const;

export const testimonials = [
    {
    name: "Kaushik B, Scientist DRDO- DYSL",
    quote:
      "High-stakes product engineering with public details kept intentionally focused and careful.",
    person: "Kaushik B, Scientist DRDO- DYSL",
    role: null
  },
  {
    quote:
      "Great team. Had a great experience building tech products with them. Very well recommended.",
    person: "Sriram Govindan",
    role: null,
  },
  {
    name: "Eventus",
    quote:
      "Enterprise product delivery across scalable workflows and production-ready product systems.",
    person: "Enterprise platform",
    role: null
  },
  {
    quote: "Joined them as a client, ended up as a friend.",
    person: "Mohit Ahuja",
    role: "Ex Head of marketing Cult",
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
  }
] as const;

export const publicRoutes = [
  "/",
  "/solutions",
  "/solutions/ai-automation",
  "/solutions/cyber-security",
  "/solutions/business-solutions",
  "/solutions/saas-products",
  "/solutions/defensive-modernization",
  "/solutions/ed-tech",
  "/solutions/health-tech",
  "/solutions/ecommerce-solutions",
  "/solutions/bespoke-websites",
  "/solutions/enterprise-platforms",
  "/projects",
  "/projects/security-orchestrations-tool",
  "/projects/dex",
  "/projects/cultsport-campaign-website",
  "/projects/financial-management-solution",
  "/projects/drdo",
  "/projects/eventus",
  "/projects/anscer-robotics",
  "/projects/pocketbits",
  "/projects/cultfit",
  "/projects/quickdok",
  "/industries",
  "/industries/defence",
  "/industries/manufacturing",
  "/industries/retail",
  "/industries/healthcare",
  "/industries/fintech",
  "/about",
  "/blogs",
  "/php2shell",
  "/ai-content-index",
  "/llms.txt",
  "/static-content.md",
  "/ai-services.md",
  "/ai-portfolio.md",
  "/ai-faq.md",
] as const;

export const team = [
  // {
  //   name: "Francisco Ho",
  //   role: "Director - APAC",
  //   image: "/media/team/person-1.webp",
  // },
  // {
  //   name: "Mohit Ahuja",
  //   role: "Director\nGrowth - UAE",
  //   image: "/media/team/person-2.webp",
  // },
  // {
  //   name: "Arun J",
  //   role: "Director - AI & Data\nEngineering - UAE",
  //   image: "/media/team/person-3.webp",
  // },
  {
    name: "Fazil VN",
    role: "Director - Strategy",
    image: "/media/team/person-4.webp",
  },
  {
    name: "Akshay R",
    role: "Director - Product manager",
    image: "/media/team/person-5.webp",
  },
  {
    name: "Midhun P",
    role: "Director - CTO",
    image: "/media/team/person-6.webp",
  },
  {
    name: "Arjun P",
    role: "Director - Solutions Architect",
    image: "/media/team/person-7.webp",
  },
] as const;

export const advisors = [
  {
    name: "Naresh Kurup",
    role: "Brand / Marketing Communications Strategist",
    image: "/media/advisors/naresh.png",
  },
  {
    name: "Rajesh Hariharan",
    role: "Dechen Consulting Group Inc.",
    image: "/media/advisors/rajesh.png",
  },
  {
    name: "Sriram Govindan",
    role: "Ex CEO - Anlyz (acquired by Trend Micro)\nCEO - Stealth Startup",
    image: "/media/advisors/sriram-govindan.png",
  },
  {
    name: "Bhageshvar Mohan",
    role: "CEO - Iterative Research\nCo-Founder - Roni Analytics",
    image: "/media/advisors/bhageshvar-mohan.png",
  },
] as const;
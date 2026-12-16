export const siteUrl = "https://sketchmonk.com";

export const company = {
  name: "Sketchmonk",
  legalName: "SketchMonk Private Limited",
  founded: "2011",
  location: "Bangalore, Karnataka, India",
  email: "sales@sketchmonk.com",
  phone: "+91-888-411-5206",
  address:
    "No 60, Tank Shore Road, EWS Colony, BTM Layout 2nd Stage, Bengaluru, Karnataka 560076, India",
  logo: "/favicon.png",
  logoWordmark: "/logo-text.avif",
  logoIcon: "/logo-icon.avif",
  logo3d: "/logo-3d.avif",
  description:
    "SketchMonk is a forward deployed engineering team. Our engineers join your product, security or defence team and stay until the result is live, whether that's a new platform, an AI system or a hardened stack.",
};

// The agreed address, phone and hours for each office (28 Nov 2026). The one
// source for the footer, the contact page and structured data, so the site
// shows the same NAP (name, address, phone) everywhere.
export const officeLocations = [
  {
    id: "office-in",
    label: "India",
    streetAddress: "No 60, Tank Shore Road, EWS Colony, BTM Layout 2nd Stage",
    locality: "Bengaluru",
    region: "Karnataka",
    postalCode: "560076",
    country: "IN",
    countryName: "India",
    telephone: company.phone,
    hours: "Mon–Fri, 8am–8pm IST",
    // The same hours as `hours`, in local time, for structured data.
    opens: "08:00",
    closes: "20:00",
  },
  {
    id: "office-ae",
    label: "UAE",
    streetAddress: "6.13, Za'abeel 1, Zaa'beel Palace St",
    locality: "Dubai",
    region: "Dubai",
    postalCode: null,
    country: "AE",
    countryName: "United Arab Emirates",
    telephone: "+971 58 546 5206",
    hours: "Mon–Fri, 8am–8pm GST",
    opens: "08:00",
    closes: "20:00",
  },
] as const;

export type OfficeLocation = (typeof officeLocations)[number];

/** An office's postal address as display lines: street, city, country. */
export function officeAddressLines(office: OfficeLocation) {
  const city = [office.locality, office.postalCode].filter(Boolean).join(" ");
  return [office.streetAddress, city, office.countryName];
}

/** Google Maps search for the office's street address. */
export function officeMapUrl(office: OfficeLocation) {
  const address = [
    office.streetAddress,
    office.locality,
    office.postalCode,
    office.countryName,
  ]
    .filter(Boolean)
    .join(", ");
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`;
}

/** "+91-888-411-5206" -> "tel:+918884115206" */
export function telephoneHref(telephone: string) {
  return `tel:${telephone.replace(/[^\d+]/g, "")}`;
}

/** Phone numbers are stored in mixed formats; show them with spaces. */
export function displayTelephone(telephone: string) {
  return telephone.replace(/-/g, " ");
}

// Official profiles elsewhere. The footer links to them and schema.org
// sameAs lists them.
export const socialLinks = [
  { label: "LinkedIn", href: "https://www.linkedin.com/company/sketchmonk" },
  { label: "Instagram", href: "https://www.instagram.com/sketchmonk_/" },
  { label: "YouTube", href: "https://www.youtube.com/@sketchmonk" },
  { label: "Clutch", href: "https://clutch.co/profile/sketchmonk" },
] as const;

export const socialProfiles = socialLinks.map((profile) => profile.href);

// Self-serve booking, offered beside the contact form's submit button
export const calendlyUrl = "https://calendly.com/sketchmonk-sales";

export const shareImage = {
  url: `${siteUrl}${company.logo}`,
  width: 512,
  height: 512,
  type: "image/png",
  alt: "Sketchmonk Logo",
};

// Worked out from company.founded so the "years" figure can't drift away
// from the founding year (2011 -> "15+" in 2026).
const yearsSinceFounding = new Date().getFullYear() - Number(company.founded);

export const metrics = [
  { value: `${yearsSinceFounding}+`, label: "Years building software systems" },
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

// Shown in the footer's bottom bar on every page.
export const legalLinks = [
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Terms and Conditions", href: "/terms-and-conditions" },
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

// Fixed HTML pages. Solution, project, industry and blog URLs are derived from
// their content (see app/content/routes.ts), so they can't drift out of date.
export const staticPageRoutes = [
  "/",
  "/solutions",
  "/projects",
  "/industries",
  "/about",
  "/blogs",
  "/php2shell",
  "/contact-us",
  "/ai-content-index",
  "/privacy-policy",
  "/terms-and-conditions",
] as const;

// Plain-text and Markdown files for AI agents. Linked from the AI content
// index and llms.txt, but kept out of the XML sitemap.
export const aiResourceRoutes = [
  "/llms.txt",
  "/static-content.md",
  "/ai-services.md",
  "/ai-portfolio.md",
  "/ai-faq.md",
] as const;

export type TeamMember = {
  // Anchor on /about (/about#<slug>) and the Person's schema.org @id.
  slug: string;
  name: string;
  role: string;
  image: string;
  // Optional until the business supplies them. The /about card and the Person
  // schema leave out whatever is missing.
  bio?: string;
  credentials?: readonly string[];
  linkedin?: string;
};

export const team: readonly TeamMember[] = [
  // {
  //   slug: "francisco-ho",
  //   name: "Francisco Ho",
  //   role: "Director - APAC",
  //   image: "/media/team/person-1.webp",
  // },
  // {
  //   slug: "mohit-ahuja",
  //   name: "Mohit Ahuja",
  //   role: "Director\nGrowth - UAE",
  //   image: "/media/team/person-2.webp",
  // },
  // {
  //   slug: "arun-j",
  //   name: "Arun J",
  //   role: "Director - AI & Data\nEngineering - UAE",
  //   image: "/media/team/person-3.webp",
  // },
  {
    slug: "fazil-vn",
    name: "Fazil VN",
    role: "Director - Strategy",
    image: "/media/team/person-4.webp",
  },
  {
    slug: "akshay-r",
    name: "Akshay R",
    role: "Director - Product manager",
    image: "/media/team/person-5.webp",
  },
  {
    slug: "midhun-p",
    name: "Midhun P",
    role: "Director - CTO",
    image: "/media/team/person-6.webp",
  },
  {
    slug: "arjun-p",
    name: "Arjun P",
    role: "Director - Solutions Architect",
    image: "/media/team/person-7.webp",
  },
];

/** /about anchor for a team member's profile card. */
export function teamMemberPath(member: TeamMember) {
  return `/about#${member.slug}`;
}

/** The team member a Strapi blog author refers to, matched by name. */
export function findTeamMember(name: string | null | undefined) {
  const key = name?.trim().toLowerCase();
  return key ? team.find((member) => member.name.toLowerCase() === key) : undefined;
}

export const advisors = [
  {
    name: "Sriram Govindan",
    role: "Security Consultant\nEx CEO - Anlyz (acquired by Trend Micro)",
    image: "/media/advisors/sriram-govindan.png",
  },
  {
    name: "Rajesh Hariharan",
    role: "Dechen Consulting Group Inc.",
    image: "/media/advisors/rajesh.png",
  },
  {
    name: "Bhageshvar Mohan",
    role: "CEO - Iterative Research\nCo-Founder - Roni Analytics",
    image: "/media/advisors/bhageshvar-mohan.png",
  },
  {
    name: "Naresh Kurup",
    role: "Brand / Marketing Communications Strategist",
    image: "/media/advisors/naresh.png",
  },
] as const;
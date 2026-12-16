// Shared schema.org (JSON-LD) building blocks, so every page describes the
// company, site and page trail the same way.
import {
  company,
  officeLocations,
  officeMapUrl,
  type OfficeLocation,
  siteUrl,
  socialProfiles,
  teamMemberPath,
  type TeamMember,
} from "./site";

export const organizationId = `${siteUrl}/#organization`;
export const websiteId = `${siteUrl}/#website`;

/** Points at the one full Organization node the root layout renders. */
export const organizationRef = { "@id": organizationId };

export const areaServedWorldwide = { "@type": "Place", name: "Worldwide" };

export function absoluteUrl(path: string) {
  return path === "/" ? siteUrl : `${siteUrl}${path}`;
}

export function organizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": organizationId,
    name: company.name,
    legalName: company.legalName,
    url: siteUrl,
    logo: `${siteUrl}${company.logo}`,
    foundingDate: company.founded,
    email: company.email,
    telephone: company.phone,
    description: company.description,
    knowsAbout: [
      "Defensive modernization",
      "Legacy PHP security",
      "AI implementation",
      "Cybersecurity product engineering",
      "Defence software",
    ],
    address: officeLocations.map((office) => ({
      "@type": "PostalAddress",
      name: `${company.name} ${office.label}`,
      streetAddress: office.streetAddress,
      addressLocality: office.locality,
      addressRegion: office.region,
      ...(office.postalCode ? { postalCode: office.postalCode } : {}),
      addressCountry: office.country,
    })),
    contactPoint: officeLocations.map((office) => ({
      "@type": "ContactPoint",
      contactType: "sales",
      telephone: office.telephone,
      email: company.email,
      availableLanguage: ["English"],
    })),
    sameAs: [...socialProfiles],
  };
}

/**
 * One office as a ProfessionalService, part of the Organization. Built from
 * officeLocations, the list /contact-us renders, so the markup matches the
 * visible address, phone and hours. Has no @context: wrap it in an @graph.
 */
export function officeSchema(office: OfficeLocation) {
  const url = absoluteUrl("/contact-us");

  return {
    "@type": "ProfessionalService",
    "@id": `${url}#${office.id}`,
    name: `${company.name} ${office.label}`,
    url,
    image: `${siteUrl}${company.logo}`,
    telephone: office.telephone,
    email: company.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: office.streetAddress,
      addressLocality: office.locality,
      addressRegion: office.region,
      ...(office.postalCode ? { postalCode: office.postalCode } : {}),
      addressCountry: office.country,
    },
    openingHoursSpecification: {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: office.opens,
      closes: office.closes,
    },
    hasMap: officeMapUrl(office),
    parentOrganization: organizationRef,
  };
}

/**
 * A team member as a schema.org Person tied to the Organization. The @id is
 * their /about anchor, so blog posts and /about describe the same person.
 * Has no @context: nest it, or wrap it in an @graph.
 */
export function personSchema(member: TeamMember) {
  const url = absoluteUrl(teamMemberPath(member));

  return {
    "@type": "Person",
    "@id": url,
    name: member.name,
    url,
    jobTitle: member.role.replace(/\s*\n\s*/g, ", "),
    image: absoluteUrl(member.image),
    ...(member.bio ? { description: member.bio } : {}),
    ...(member.credentials?.length
      ? {
          hasCredential: member.credentials.map((name) => ({
            "@type": "EducationalOccupationalCredential",
            name,
          })),
        }
      : {}),
    ...(member.linkedin ? { sameAs: [member.linkedin] } : {}),
    worksFor: organizationRef,
  };
}

/**
 * FAQPage for questions shown on the page. Pass the same list the page renders,
 * so the markup always matches the visible text. Null when there are none.
 */
export function faqPageSchema(
  faqs: readonly { question: string; answer: string }[],
  url: string,
) {
  if (!faqs.length) {
    return null;
  }

  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": `${url}#faq`,
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}

export function websiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": websiteId,
    name: company.name,
    url: siteUrl,
    publisher: organizationRef,
  };
}

/**
 * Home > … > current page. Pass the trail after Home; each step's path is
 * site-relative.
 */
export function breadcrumbSchema(trail: { name: string; path: string }[]) {
  const steps = [{ name: "Home", path: "/" }, ...trail];

  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: steps.map((step, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: step.name,
      item: absoluteUrl(step.path),
    })),
  };
}

// Shared schema.org (JSON-LD) building blocks, so every page describes the
// company, site and page trail the same way.
import { company, officeLocations, siteUrl, socialProfiles } from "./site";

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

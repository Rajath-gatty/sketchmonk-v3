import type { Metadata } from "next";
import { company, shareImage } from "./site";

type PageMetadataInput = {
  /** Site-relative path, e.g. "/about". Resolved against `metadataBase`. */
  path: string;
  title: string;
  description: string;
  /** Social-card wording, when it should differ from the page title/description. */
  ogTitle?: string;
  ogDescription?: string;
};

/**
 * Metadata for a page that should be indexed under its own URL.
 *
 * Next merges metadata shallowly, so a page that leaves out `alternates` or
 * `openGraph` inherits the root layout's — and every page would then claim the
 * homepage's canonical and og:url. Pages set both through this helper instead.
 */
export function pageMetadata({
  path,
  title,
  description,
  ogTitle = title,
  ogDescription = description,
}: PageMetadataInput): Metadata {
  return {
    title,
    description,
    alternates: {
      canonical: path,
    },
    openGraph: {
      title: ogTitle,
      description: ogDescription,
      url: path,
      siteName: company.name,
      images: [shareImage],
      type: "website",
    },
    twitter: {
      card: "summary",
      title: ogTitle,
      description: ogDescription,
      images: [shareImage],
    },
  };
}

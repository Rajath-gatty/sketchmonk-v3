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

// Longer titles and descriptions get cut off in search results.
const MAX_TITLE_LENGTH = 60;
const MAX_DESCRIPTION_LENGTH = 160;

/** Logs over-long titles and descriptions while developing; silent in production. */
function warnIfTooLong(path: string, title: string, description: string) {
  if (process.env.NODE_ENV === "production") {
    return;
  }

  if (title.length > MAX_TITLE_LENGTH) {
    console.warn(
      `[metadata] ${path}: title is ${title.length} characters (max ${MAX_TITLE_LENGTH}): "${title}"`,
    );
  }

  if (description.length > MAX_DESCRIPTION_LENGTH) {
    console.warn(
      `[metadata] ${path}: description is ${description.length} characters (max ${MAX_DESCRIPTION_LENGTH})`,
    );
  }
}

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
  warnIfTooLong(path, title, description);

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

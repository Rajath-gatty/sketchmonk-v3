import "server-only";
import {
  mediaUrl,
  plainText,
  strapiFetch,
  unwrap,
  type Blog,
  type BlogAuthor,
} from "./blogs";
import { absoluteUrl, organizationRef } from "./schema";

/**
 * Strapi Author collection: `${SERVER_URL}/authors?filters[slug][$eq]=<slug>`.
 *
 * Only authors with a slug get a page at /authors/<slug>. Give an author a
 * slug in the admin to publish their page; leave it empty to keep them
 * page-less (e.g. the generic "Sketchmonk Author").
 */

export type Author = BlogAuthor & { name: string; slug: string };

// avatar (media) and sameAs (repeatable component) are one level deep.
const POPULATE = "populate=*";
// Far more than the team will ever have; Strapi caps the limit at 100.
const MAX_AUTHORS = 100;

/** The author as a page-owning Author, or null when they have no slug. */
export function asAuthor(author: BlogAuthor | null | undefined): Author | null {
  const name = author?.name?.trim();
  const slug = author?.slug?.trim();

  return name && slug ? { ...author, name, slug } : null;
}

function toAuthor(raw: unknown): Author | null {
  return asAuthor(unwrap(raw) as BlogAuthor | null);
}

export async function getAuthors(): Promise<Author[]> {
  const data = await strapiFetch(
    `/authors?${POPULATE}&sort[0]=name:asc&pagination[limit]=${MAX_AUTHORS}`,
  );

  return (data?.data ?? [])
    .map(toAuthor)
    .filter((author): author is Author => author !== null);
}

export async function getAuthorBySlug(slug: string): Promise<Author | null> {
  const data = await strapiFetch(
    `/authors?filters[slug][$eq]=${encodeURIComponent(slug)}&${POPULATE}`,
  );

  return data?.data.length ? toAuthor(data.data[0]) : null;
}

export function authorPath(author: Author) {
  return `/authors/${author.slug}`;
}

/** The author's own profile URLs (LinkedIn, GitHub, …), valid and de-duplicated. */
export function authorProfileLinks(author: BlogAuthor) {
  const seen = new Set<string>();

  return (author.sameAs ?? []).flatMap((link) => {
    const url = link?.url?.trim();

    if (!url || !/^https?:\/\/\S+$/i.test(url) || seen.has(url)) {
      return [];
    }

    seen.add(url);
    return [{ label: link.platform?.trim() || "Profile", url }];
  });
}

/** The bio as plain text, for meta descriptions and schema.org. */
export function authorBioText(author: BlogAuthor, length?: number) {
  const text = author.bio ? plainText(author.bio) : "";

  return length && text.length > length
    ? `${text.slice(0, length).replace(/\s+\S*$/, "")}…`
    : text;
}

/** Posts credited to this author, in the order given. */
export function postsByAuthor(blogs: Blog[], author: Author) {
  return blogs.filter((blog) => blog.author?.slug?.trim() === author.slug);
}

/**
 * Whether search engines should index the author's page: it needs a bio or at
 * least one post. Drives both the page's robots tag and the sitemap.
 */
export function isAuthorIndexable(author: Author, blogs: Blog[]) {
  return !!author.bio?.trim() || postsByAuthor(blogs, author).length > 0;
}

/**
 * The author as a schema.org Person. The @id is their author page, so every
 * post they wrote and the page itself describe the same person.
 * Has no @context: nest it, or wrap it in an @graph.
 */
export function authorPersonSchema(author: Author) {
  const url = absoluteUrl(authorPath(author));
  const image = mediaUrl(author.avatar?.url);
  const description = authorBioText(author);
  const sameAs = authorProfileLinks(author).map((link) => link.url);

  return {
    "@type": "Person",
    "@id": url,
    name: author.name,
    url,
    ...(author.designation?.trim() ? { jobTitle: author.designation.trim() } : {}),
    ...(image ? { image } : {}),
    ...(description ? { description } : {}),
    ...(sameAs.length ? { sameAs } : {}),
    worksFor: organizationRef,
  };
}

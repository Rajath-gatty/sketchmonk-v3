import "server-only";

/**
 * Strapi blog data layer.
 *
 * Mirrors the old website's queries:
 *   list:   `${SERVER_URL}/blogs?populate=deep,6&...` (paged, see fetchAllBlogs)
 *   detail: `${SERVER_URL}/blogs?filters[slug][$eq]=<slug>&populate=deep,6`
 *
 * Env:
 *   SERVER_URL – Strapi REST base including `/api` (e.g. https://cms.example.com/api)
 *   CDN_URL    – optional prefix for relative media URLs (old site's `cdnUrl`).
 *                Falls back to the SERVER_URL origin.
 */

export type StrapiMedia = {
  url: string;
  alternativeText?: string | null;
  width?: number | null;
  height?: number | null;
};

export type BlogAuthor = {
  name?: string | null;
  designation?: string | null;
  avatar?: StrapiMedia | null;
};

export type BlogSection = Record<string, unknown> | string;

export type Blog = {
  id: number | string;
  slug: string;
  title: string;
  thumbnailImage?: StrapiMedia | null;
  bannerImage?: StrapiMedia | null;
  author?: BlogAuthor | null;
  sections?: BlogSection[] | null;
  createdAt?: string | null;
  updatedAt?: string | null;
  publishedAt?: string | null;
  [key: string]: unknown;
};

/** Lightweight shape passed to cards (keeps client payloads small). */
export type BlogSummary = {
  slug: string;
  title: string;
  excerpt: string;
  image: { src: string; alt: string } | null;
  authorName: string | null;
  date: string | null;
  readingMinutes: number;
};

const REVALIDATE_SECONDS = 300;
const POPULATE = "populate=deep,6";
// Strapi's default REST maxLimit; larger limits are silently capped to it.
const STRAPI_PAGE_SIZE = 100;

type StrapiList = {
  data: unknown[];
  meta?: { pagination?: { total?: number } };
};

function serverUrl() {
  return process.env.SERVER_URL?.replace(/\/+$/, "") ?? "";
}

async function strapiFetch(path: string): Promise<StrapiList | null> {
  const base = serverUrl();

  if (!base) {
    console.warn("[blogs] SERVER_URL is not set; skipping Strapi request.");
    return null;
  }

  try {
    const response = await fetch(`${base}${path}`, {
      next: { revalidate: REVALIDATE_SECONDS, tags: ["blogs"] },
    });

    if (!response.ok) {
      console.error(`[blogs] Strapi responded ${response.status} for ${path}`);
      return null;
    }

    const json = (await response.json()) as { data?: unknown; meta?: StrapiList["meta"] };
    return Array.isArray(json.data) ? { data: json.data, meta: json.meta } : null;
  } catch (error) {
    console.error("[blogs] Strapi request failed", error);
    return null;
  }
}

/**
 * Flattens Strapi v4 `{ data: { attributes } }` envelopes into plain objects so
 * the rest of the code can use the flat shape the old site relied on.
 */
function unwrap(value: unknown): unknown {
  if (Array.isArray(value)) {
    return value.map(unwrap);
  }

  if (!value || typeof value !== "object") {
    return value;
  }

  const record = value as Record<string, unknown>;

  if ("data" in record && Object.keys(record).length <= 2 && !("url" in record)) {
    return unwrap(record.data);
  }

  if (record.attributes && typeof record.attributes === "object") {
    return unwrap({ id: record.id, ...(record.attributes as object) });
  }

  return Object.fromEntries(
    Object.entries(record).map(([key, item]) => [key, unwrap(item)]),
  );
}

function toBlog(raw: unknown): Blog | null {
  const blog = unwrap(raw) as Partial<Blog> | null;

  if (!blog?.title) {
    return null;
  }

  return {
    ...blog,
    id: blog.id ?? blog.slug ?? blog.title,
    slug: String(blog.slug ?? blog.id),
    // Some CMS titles contain hard line breaks ("...for\nReact").
    title: String(blog.title).replace(/\s+/g, " ").trim(),
  } as Blog;
}

/**
 * Original authoring date. Several older posts were re-published later, so
 * `publishedAt` would reorder them; the old site listed by creation order.
 */
export function blogDate(blog: Blog) {
  return blog.createdAt ?? blog.publishedAt ?? blog.updatedAt ?? null;
}

function blogTime(blog: Blog) {
  const value = blogDate(blog);
  return value ? new Date(value).getTime() : 0;
}

/**
 * Every post, fetched in pages of STRAPI_PAGE_SIZE. A single request would cap
 * at 100 and silently drop the rest from the list, sitemap and static params.
 */
async function fetchAllBlogs(): Promise<unknown[]> {
  const all: unknown[] = [];

  for (let start = 0; ; start += STRAPI_PAGE_SIZE) {
    // A stable sort keeps offset pages from overlapping or skipping posts.
    const page = await strapiFetch(
      `/blogs?${POPULATE}&sort[0]=id:asc&pagination[start]=${start}&pagination[limit]=${STRAPI_PAGE_SIZE}`,
    );

    // On a failed later page, keep what loaded rather than emptying the blog.
    if (!page) {
      break;
    }

    all.push(...page.data);

    const total = page.meta?.pagination?.total;
    if (page.data.length < STRAPI_PAGE_SIZE || (total !== undefined && all.length >= total)) {
      break;
    }
  }

  return all;
}

export async function getBlogs(): Promise<Blog[]> {
  const data = await fetchAllBlogs();

  // Newest first (the old site reversed Strapi's ascending order).
  return data
    .map(toBlog)
    .filter((blog): blog is Blog => blog !== null)
    .reverse()
    .sort((a, b) => blogTime(b) - blogTime(a));
}

export async function getBlogBySlug(slug: string): Promise<Blog | null> {
  const data = await strapiFetch(
    `/blogs?filters[slug][$eq]=${encodeURIComponent(slug)}&${POPULATE}`,
  );

  return data?.data.length ? toBlog(data.data[0]) : null;
}

export function mediaUrl(url?: string | null) {
  if (!url) {
    return null;
  }

  if (/^https?:\/\//i.test(url) || url.startsWith("//")) {
    return url;
  }

  const prefix =
    process.env.CDN_URL?.replace(/\/+$/, "") ??
    (serverUrl() ? new URL(serverUrl()).origin : "");

  return `${prefix}${url.startsWith("/") ? "" : "/"}${url}`;
}

export function formatBlogDate(value?: string | null) {
  if (!value) {
    return null;
  }

  const date = new Date(value);

  return Number.isNaN(date.getTime())
    ? null
    : new Intl.DateTimeFormat("en-GB", {
        day: "numeric",
        month: "short",
        year: "numeric",
      }).format(date);
}

/* ------------------------------------------------------------------------ */
/* Section helpers – shared by the renderer, excerpts and reading time.      */
/* ------------------------------------------------------------------------ */

export const sectionHeadingKeys = [
  "title",
  "heading",
  "subTitle",
  "subtitle",
  "sectionTitle",
  "header",
] as const;

export const ignoredSectionKeys = new Set([
  "id",
  "__component",
  "createdAt",
  "updatedAt",
  "publishedAt",
  "locale",
]);

export function isMedia(value: unknown): value is StrapiMedia {
  return (
    !!value &&
    typeof value === "object" &&
    typeof (value as StrapiMedia).url === "string"
  );
}

/** Rich-text strings of a section, in field order (excluding headings). */
export function sectionBodies(section: BlogSection): string[] {
  if (typeof section === "string") {
    return [section];
  }

  return Object.entries(section)
    .filter(
      ([key, value]) =>
        typeof value === "string" &&
        value.trim() &&
        !ignoredSectionKeys.has(key) &&
        !(sectionHeadingKeys as readonly string[]).includes(key),
    )
    .map(([, value]) => value as string);
}

export function sectionHeading(section: BlogSection): string | null {
  if (typeof section === "string") {
    return null;
  }

  for (const key of sectionHeadingKeys) {
    const value = section[key];
    if (typeof value === "string" && value.trim()) {
      return value.trim();
    }
  }

  return null;
}

function plainText(markdown: string) {
  return markdown
    .replace(/<(script|style)[^>]*>[\s\S]*?<\/\1>/gi, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/!\[[^\]]*]\([^)]*\)/g, " ")
    .replace(/\[([^\]]*)]\([^)]*\)/g, "$1")
    .replace(/[#>*_`~|-]+/g, " ")
    .replace(/&nbsp;/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function blogPlainText(blog: Blog) {
  return (blog.sections ?? []).flatMap(sectionBodies).map(plainText).join(" ");
}

export function blogExcerpt(blog: Blog, length = 180) {
  const explicit = ["excerpt", "summary", "shortDescription", "description"]
    .map((key) => blog[key])
    .find((value): value is string => typeof value === "string" && !!value.trim());
  const text = plainText(explicit ?? blogPlainText(blog));

  return text.length > length
    ? `${text.slice(0, length).replace(/\s+\S*$/, "")}…`
    : text;
}

export function readingMinutes(blog: Blog) {
  const words = blogPlainText(blog).split(" ").filter(Boolean).length;
  return Math.max(1, Math.round(words / 220));
}

export function toBlogSummary(blog: Blog): BlogSummary {
  // Cards use the purpose-made thumbnail; the banner is a wide hero crop.
  const media = blog.thumbnailImage?.url ? blog.thumbnailImage : blog.bannerImage;
  const src = mediaUrl(media?.url);

  return {
    slug: blog.slug,
    title: blog.title,
    excerpt: blogExcerpt(blog),
    image: src ? { src, alt: media?.alternativeText || blog.title } : null,
    authorName: blog.author?.name ?? null,
    date: formatBlogDate(blogDate(blog)),
    readingMinutes: readingMinutes(blog),
  };
}

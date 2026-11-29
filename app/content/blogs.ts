import "server-only";
import { solutions } from "./solutions";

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
  // Optional short title (≤60 characters) for <title>. Posts without one use
  // `title`.
  seoTitle?: string | null;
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
// Safety stop for a misbehaving CMS (thousands of posts even at small batches).
const MAX_STRAPI_BATCHES = 200;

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
 * Every post, fetched in batches. A single request would cap at Strapi's
 * maxLimit and silently drop the rest from the list, sitemap and static params.
 *
 * Strapi may return fewer posts per batch than requested (its maxLimit can be
 * set below STRAPI_PAGE_SIZE), so a short batch doesn't mean the end. The loop
 * stops at Strapi's reported total, on an empty batch, or when a batch adds no
 * new posts (a server that ignores the offset).
 */
async function fetchAllBlogs(): Promise<unknown[]> {
  const posts = new Map<unknown, unknown>();

  for (let batch = 0; batch < MAX_STRAPI_BATCHES; batch += 1) {
    const start = posts.size;
    // A stable sort keeps offset batches from overlapping or skipping posts.
    const page = await strapiFetch(
      `/blogs?${POPULATE}&sort[0]=id:asc&pagination[start]=${start}&pagination[limit]=${STRAPI_PAGE_SIZE}`,
    );

    if (!page) {
      if (start === 0) {
        // No CMS configured or reachable: the blog shows its empty state.
        return [];
      }
      // Throw rather than publish a shortened list and sitemap. During ISR,
      // Next keeps serving the last complete version and retries later.
      throw new Error(
        `[blogs] Strapi batch at start=${start} failed; not returning a partial list`,
      );
    }

    const before = posts.size;
    for (const item of page.data) {
      posts.set((item as { id?: unknown }).id ?? item, item);
    }

    const total = page.meta?.pagination?.total;
    if (posts.size === before || (total !== undefined && posts.size >= total)) {
      return [...posts.values()];
    }
  }

  throw new Error(
    `[blogs] Stopped after ${MAX_STRAPI_BATCHES} Strapi batches without reaching the end`,
  );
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

// Old slug → new slug for posts renamed in Strapi. The blog page only uses this
// when Strapi has no post at the old slug, so an entry can ship before or after
// the rename. Keep old entries: links to the old URLs live on elsewhere.
const renamedBlogSlugs = new Map<string, string>([
  // Strapi's slug generator split "WordPress" into "word-press".
  [
    "file-inclusion-the-old-web-flaw-attackers-exploited-in-word-press-within-hours",
    "file-inclusion-the-old-web-flaw-attackers-exploited-in-wordpress-within-hours",
  ],
]);

/** The post's current slug if `slug` is one it was renamed from, else null. */
export function renamedBlogSlug(slug: string): string | null {
  return renamedBlogSlugs.get(slug) ?? null;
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

export type BlogSolutionLink = {
  label: string;
  href: string;
  description: string;
};

const php2shellLink: BlogSolutionLink = {
  label: "PHP2Shell risk assessment",
  href: "/php2shell",
  description:
    "Free risk assessment for WordPress, Laravel, Magento and other PHP sites exposed to the PHP2Shell takeover attack.",
};

const allSolutionsLink: BlogSolutionLink = {
  label: "All solutions",
  href: "/solutions",
  description:
    "AI automation, cyber security, SaaS, operational software and legacy modernization from Sketchmonk.",
};

function solutionLink(slug: string): BlogSolutionLink | null {
  const solution = solutions.find((item) => item.slug === slug);

  return solution
    ? {
        label: solution.eyebrow,
        href: `/solutions/${solution.slug}`,
        description: solution.description,
      }
    : null;
}

// Checked in order against a post's title and slug; the first two matches are
// shown. Strapi has no tags or categories, so the topic comes from the text.
const relatedSolutionRules: { pattern: RegExp; link: () => BlogSolutionLink | null }[] = [
  {
    pattern: /\bphp\b|legacy|moderni[sz]|rewrite|migration|cutover/i,
    link: () => solutionLink("defensive-modernization"),
  },
  {
    pattern: /\bphp\b|word ?press|laravel|magento/i,
    link: () => php2shellLink,
  },
  {
    pattern: /\bai\b|automation|agentic/i,
    link: () => solutionLink("ai-automation"),
  },
  {
    pattern: /security|cyber|\bsoc\b|vulnerab|attack|breach/i,
    link: () => solutionLink("cyber-security"),
  },
];

const MAX_RELATED_SOLUTIONS = 2;

/** Service pages a post links to; /solutions when no rule matches. */
export function relatedSolutions(blog: Pick<Blog, "title" | "slug">): BlogSolutionLink[] {
  const text = `${blog.title} ${blog.slug.replace(/-/g, " ")}`;
  const links = relatedSolutionRules
    .filter((rule) => rule.pattern.test(text))
    .map((rule) => rule.link())
    .filter((link): link is BlogSolutionLink => link !== null)
    .slice(0, MAX_RELATED_SOLUTIONS);

  return links.length ? links : [allSolutionsLink];
}

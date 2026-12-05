import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound, permanentRedirect } from "next/navigation";
import {
  FinalCta,
  JsonLd,
  PageShell,
  SectionIntro,
} from "../../components/page-sections";
import {
  asAuthor,
  authorPath,
  authorPersonSchema,
} from "../../content/authors";
import {
  blogDate,
  blogExcerpt,
  blogFaqs,
  blogMetaDescription,
  blogSeoTitle,
  blogSources,
  blogSummary,
  formatBlogDate,
  getBlogBySlug,
  getBlogs,
  mediaUrl,
  readingMinutes,
  relatedSolutions,
  renamedBlogSlug,
  toBlogSummary,
  type BlogSolutionLink,
} from "../../content/blogs";
import {
  breadcrumbSchema,
  faqPageSchema,
  organizationRef,
  personSchema,
} from "../../content/schema";
import {
  company,
  findTeamMember,
  shareImage,
  siteUrl,
  teamMemberPath,
} from "../../content/site";
import { BlogCard, BlogMeta, blogGridClassName } from "../blog-card";
import { BlogSections } from "../blog-sections";

type Props = {
  params: Promise<{ slug: string }>;
};

export const revalidate = 300;

export async function generateStaticParams() {
  // Prerender known posts; new slugs still render on demand (dynamicParams).
  const blogs = await getBlogs();
  return blogs.map((blog) => ({ slug: blog.slug }));
}

// Strapi has no post at this slug. A slug the post was renamed from gets a 308
// to the new URL; anything else is a 404.
function missingBlog(slug: string): never {
  const renamed = renamedBlogSlug(slug);

  if (renamed) {
    permanentRedirect(`/blogs/${renamed}`);
  }

  notFound();
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const blog = await getBlogBySlug(slug);

  if (!blog) {
    missingBlog(slug);
  }

  const description = blogMetaDescription(blog);
  // Strapi's optional seo.metaImage, else the post banner.
  const shareMedia = blog.seo?.metaImage?.url ? blog.seo.metaImage : blog.bannerImage;
  const image = mediaUrl(shareMedia?.url);

  return {
    // No "| Sketchmonk Blog" suffix: og:site_name already names the site, and
    // the post titles are long enough on their own. Strapi's optional
    // seo.metaTitle gives a shorter <title>; social cards keep the full title.
    title: blogSeoTitle(blog),
    description,
    alternates: {
      canonical: `/blogs/${blog.slug}`,
    },
    openGraph: {
      type: "article",
      title: blog.title,
      description,
      url: `${siteUrl}/blogs/${blog.slug}`,
      siteName: company.name,
      publishedTime: blog.publishedAt ?? undefined,
      modifiedTime: blog.updatedAt ?? undefined,
      authors: blog.author?.name ? [blog.author.name] : undefined,
      images: image
        ? [{ url: image, alt: shareMedia?.alternativeText || blog.title }]
        : undefined,
    },
    twitter: {
      card: image ? "summary_large_image" : "summary",
      images: image ? [image] : undefined,
    },
  };
}

export default async function BlogPage({ params }: Props) {
  const { slug } = await params;
  const [blog, allBlogs] = await Promise.all([getBlogBySlug(slug), getBlogs()]);

  if (!blog) {
    missingBlog(slug);
  }

  const url = `${siteUrl}/blogs/${blog.slug}`;
  const banner = mediaUrl(blog.bannerImage?.url);
  const avatar = mediaUrl(blog.author?.avatar?.url);
  const authorName = blog.author?.name ?? company.name;
  // Authors with a Strapi slug link to their /authors page and share its
  // Person @id. Others on the team fall back to their /about card.
  const pageAuthor = asAuthor(blog.author);
  const authorMember = pageAuthor ? undefined : findTeamMember(blog.author?.name);
  const authorHref = pageAuthor
    ? authorPath(pageAuthor)
    : authorMember
      ? teamMemberPath(authorMember)
      : undefined;
  const published = formatBlogDate(blogDate(blog));
  const updated = formatBlogDate(blog.updatedAt);
  const minutes = readingMinutes(blog);
  const summary = blogSummary(blog);
  const sources = blogSources(blog);
  const faqSchema = faqPageSchema(blogFaqs(blog), url);
  const solutionLinks = relatedSolutions(blog);
  const related = allBlogs
    .filter((item) => item.slug !== blog.slug)
    .slice(0, 3)
    .map(toBlogSummary);

  const facts = [
    { label: "Published", value: published },
    { label: "Updated", value: updated !== published ? updated : null },
    { label: "Reading time", value: `${minutes} min` },
  ].filter((fact): fact is { label: string; value: string } => !!fact.value);

  return (
    <PageShell>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BlogPosting",
          "@id": `${url}#article`,
          mainEntityOfPage: url,
          headline: blog.title,
          description: blogMetaDescription(blog),
          // Google wants an image on every article; fall back to the card
          // thumbnail, then the site's share image.
          image: banner ?? mediaUrl(blog.thumbnailImage?.url) ?? shareImage.url,
          // Same date the page shows as "Published" (see blogDate).
          datePublished: blogDate(blog) ?? undefined,
          dateModified: blog.updatedAt ?? undefined,
          // Authors with a page get their full profile (url, jobTitle,
          // sameAs, worksFor), as do team members matched by name. Other named
          // authors get a plain Person. Posts without an author are credited
          // to the company itself, not to a "Person" called Sketchmonk.
          author: pageAuthor
            ? authorPersonSchema(pageAuthor)
            : authorMember
              ? personSchema(authorMember)
              : blog.author?.name
              ? {
                  "@type": "Person",
                  name: blog.author.name,
                  ...(blog.author.designation ? { jobTitle: blog.author.designation } : {}),
                }
              : organizationRef,
          publisher: organizationRef,
          ...(sources.length
            ? {
                citation: sources.map((source) => ({
                  "@type": "CreativeWork",
                  name: source.title,
                  url: source.url,
                  ...(source.publisher
                    ? { publisher: { "@type": "Organization", name: source.publisher } }
                    : {}),
                })),
              }
            : {}),
        }}
      />
      {faqSchema ? <JsonLd data={faqSchema} /> : null}
      <JsonLd
        data={breadcrumbSchema([
          { name: "Blogs", path: "/blogs" },
          { name: blog.title, path: `/blogs/${blog.slug}` },
        ])}
      />

      <section className="page-hero-band bg-[#e8e8e5] text-[#20202c]">
        <div className="site-container border-t border-[#20202c]/28 pt-7">
          <nav
            aria-label="Breadcrumb"
            className="premium-reveal flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.28em]"
          >
            <Link
              href="/blogs"
              className="interactive-link text-[var(--signal-contrast)]"
            >
              Blogs
            </Link>
            <span aria-hidden="true" className="text-[#20202c]/32">
              /
            </span>
            <span aria-current="page" className="text-[#20202c]/56">
              Article
            </span>
          </nav>
          <h1 className="premium-reveal premium-delay-1 mt-6 max-w-5xl text-4xl font-normal leading-[1.04] tracking-tight text-[#20202c] sm:text-6xl lg:text-[4.6rem]">
            {blog.title}
          </h1>
          <div className="premium-reveal premium-delay-2 mt-10 flex flex-wrap items-center justify-between gap-6 border-t border-[#20202c]/16 pt-6">
            <AuthorBadge
              name={authorName}
              designation={blog.author?.designation}
              avatar={avatar}
              href={authorHref}
            />
            <BlogMeta date={published} readingMinutes={minutes} />
          </div>
        </div>
      </section>

      {banner ? (
        <section className="bg-[#e8e8e5]">
          <div className="site-container">
            <div
              className="premium-reveal premium-delay-3 premium-media relative overflow-hidden bg-[#101018]"
              style={{
                // Respect the uploaded banner's own ratio (Strapi banners are
                // wide, e.g. 1280×460) so nothing baked into it gets cropped.
                aspectRatio:
                  blog.bannerImage?.width && blog.bannerImage?.height
                    ? `${blog.bannerImage.width} / ${blog.bannerImage.height}`
                    : "16 / 8",
              }}
            >
              <Image
                src={banner}
                alt={blog.bannerImage?.alternativeText || blog.title}
                fill
                sizes="(max-width: 1280px) 100vw, 80rem"
                className="object-cover"
                priority
                unoptimized
              />
            </div>
          </div>
        </section>
      ) : null}

      <section className="section-band bg-[#e8e8e5] text-[#20202c]">
        <div className="site-container grid gap-12 lg:grid-cols-[minmax(0,1fr)_18rem] lg:gap-20">
          <article className="premium-reveal min-w-0 max-w-3xl">
            {blog.sections?.length ? (
              <>
                {summary ? (
                  // Answer-first lead (no-sections posts already show it below,
                  // via the excerpt).
                  <p className="mb-10 border-l-2 border-[var(--signal-contrast)] pl-6 text-xl leading-8 text-[#20202c]">
                    {summary}
                  </p>
                ) : null}
                <BlogSections sections={blog.sections} />
              </>
            ) : (
              <p className="text-lg leading-8 text-[#55555b]">
                {blogExcerpt(blog, 400)}
              </p>
            )}
            {sources.length ? <Sources sources={sources} /> : null}
            <RelatedSolutions links={solutionLinks} />
          </article>

          <aside className="h-fit lg:sticky lg:top-28">
            <div className="premium-stagger grid border-y border-[#20202c]/16">
              <div className="signal-tile border-b border-[#20202c]/16 bg-[#f0f0ef] p-5">
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[var(--signal-contrast)]">
                  Written by
                </p>
                <div className="mt-6">
                  <AuthorBadge
                    name={authorName}
                    designation={blog.author?.designation}
                    avatar={avatar}
                    href={authorHref}
                    size="lg"
                  />
                </div>
              </div>
              {facts.map((fact) => (
                <div
                  key={fact.label}
                  className="signal-tile flex items-baseline justify-between gap-4 border-b border-[#20202c]/16 bg-[#f0f0ef] p-5 last:border-b-0"
                >
                  <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#20202c]/56">
                    {fact.label}
                  </p>
                  <p className="text-right text-[#20202c]">{fact.value}</p>
                </div>
              ))}
            </div>
            <Link
              href="/blogs"
              className="interactive-lift motion-press mt-6 block border border-[#20202c] px-5 py-3 text-center text-xs font-semibold uppercase tracking-[0.16em] text-[#20202c] transition duration-300 hover:bg-[#20202c] hover:text-[#f4f4f1]"
            >
              &lt;- All blogs
            </Link>
          </aside>
        </div>
      </section>

      {related.length ? (
        <section className="section-band bg-[#e8e8e5] text-[#20202c]">
          <div className="site-container border-t border-[#20202c]/28 pt-7">
            <SectionIntro
              eyebrow=""
              title="More From The Blog"
              copy="Keep reading insights from our product, design, and engineering teams."
            />
            <div className={`premium-stagger mt-12 ${blogGridClassName}`}>
              {related.map((item) => (
                <BlogCard key={item.slug} blog={item} />
              ))}
            </div>
          </div>
        </section>
      ) : null}

      <FinalCta />
    </PageShell>
  );
}

// The primary sources the post cites (Strapi `sources`), also listed as the
// BlogPosting's citation.
function Sources({ sources }: { sources: ReturnType<typeof blogSources> }) {
  return (
    <section aria-labelledby="sources" className="mt-16 border-t border-[#20202c]/16 pt-8">
      <h2
        id="sources"
        className="text-xs font-semibold uppercase tracking-[0.22em] text-[var(--signal-contrast)]"
      >
        Sources
      </h2>
      <ol className="mt-6 grid list-decimal gap-3 pl-5 text-[#44444c] marker:text-[var(--signal-contrast)]">
        {sources.map((source) => (
          <li key={source.url} className="pl-1 leading-7">
            <a
              href={source.url}
              target="_blank"
              rel="noopener noreferrer"
              className="interactive-link text-[#20202c] underline decoration-1 underline-offset-4"
            >
              {source.title}
            </a>
            {source.publisher ? (
              <span className="text-[#626268]">, {source.publisher}</span>
            ) : null}
          </li>
        ))}
      </ol>
    </section>
  );
}

// Links the post to the service pages it relates to (see relatedSolutions).
function RelatedSolutions({ links }: { links: BlogSolutionLink[] }) {
  return (
    <section
      aria-labelledby="related-solutions"
      className="mt-16 border-t border-[#20202c]/16 pt-8"
    >
      <h2
        id="related-solutions"
        className="text-xs font-semibold uppercase tracking-[0.22em] text-[var(--signal-contrast)]"
      >
        {links.length > 1 ? "Related solutions" : "Related solution"}
      </h2>
      <div
        className={`mt-6 grid border-y border-[#20202c]/16 ${
          links.length > 1 ? "sm:grid-cols-2" : ""
        }`}
      >
        {links.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className="interactive-card premium-sheen motion-press group relative block h-full overflow-hidden border-b border-[#20202c]/16 bg-[#f0f0ef] p-6 transition duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] last:border-b-0 hover:bg-[#f7f7f4] sm:border-b-0 sm:[&:not(:last-child)]:border-r"
          >
            <h3 className="text-xl font-normal leading-tight text-[#20202c]">
              {link.label}
            </h3>
            <p className="mt-4 text-sm leading-6 text-[#626268]">
              {link.description}
            </p>
            <span className="premium-arrow mt-6 inline-block text-sm text-[#20202c]/38 transition duration-500 group-hover:text-[var(--signal-contrast)]">
              Explore -&gt;
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
}

function AuthorBadge({
  name,
  designation,
  avatar,
  href,
  size = "md",
}: {
  name: string;
  designation?: string | null;
  avatar: string | null;
  // Author profile (/authors/<slug> or /about#<slug>); the name becomes a
  // link when set.
  href?: string;
  size?: "md" | "lg";
}) {
  const dimension = size === "lg" ? 56 : 44;

  return (
    <div className="flex items-center gap-4">
      <div
        className="relative shrink-0 overflow-hidden rounded-full bg-[#20202c]"
        style={{ width: dimension, height: dimension }}
      >
        {avatar ? (
          // Decorative on purpose: the author's name is printed right beside it
          <Image
            src={avatar}
            alt=""
            fill
            sizes={`${dimension}px`}
            className="object-cover"
            unoptimized
          />
        ) : (
          <span
            aria-hidden="true"
            className="grid h-full w-full place-items-center text-sm font-semibold uppercase text-[#f4f4f1]"
          >
            {name.charAt(0)}
          </span>
        )}
      </div>
      <div>
        <p className="text-base text-[#20202c]">
          {href ? (
            <Link href={href} rel="author" className="interactive-link">
              {name}
            </Link>
          ) : (
            name
          )}
        </p>
        {designation ? (
          <p className="mt-1 text-sm text-[#626268]">{designation}</p>
        ) : null}
      </div>
    </div>
  );
}

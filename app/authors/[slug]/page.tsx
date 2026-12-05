import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  FinalCta,
  JsonLd,
  PageShell,
} from "../../components/page-sections";
import {
  authorBioText,
  authorPath,
  authorPersonSchema,
  authorProfileLinks,
  getAuthorBySlug,
  getAuthors,
  isAuthorIndexable,
  postsByAuthor,
} from "../../content/authors";
import { getBlogs, mediaUrl, toBlogSummary } from "../../content/blogs";
import { ProfileIcon } from "../../components/profile-icon";
import { pageMetadata } from "../../content/metadata";
import { absoluteUrl, breadcrumbSchema } from "../../content/schema";
import { company } from "../../content/site";
import { BlogCard, blogGridClassName } from "../../blogs/blog-card";
import { RichText } from "../../blogs/blog-sections";

type Props = {
  params: Promise<{ slug: string }>;
};

// Same cadence as the blog, so new posts and bio edits show up together.
export const revalidate = 300;

export async function generateStaticParams() {
  // Prerender known authors; new slugs still render on demand (dynamicParams).
  const authors = await getAuthors();
  return authors.map((author) => ({ slug: author.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const author = await getAuthorBySlug(slug);

  if (!author) {
    notFound();
  }

  const role = author.designation?.trim();
  const description =
    authorBioText(author, 160) ||
    `Articles by ${author.name}${role ? `, ${role}` : ""} at ${company.name}.`;
  const metadata = pageMetadata({
    path: authorPath(author),
    title: `${author.name}${role ? `, ${role}` : ""} | ${company.name}`,
    description,
  });

  // A profile with no bio and no posts has nothing for search to index yet.
  if (!isAuthorIndexable(author, await getBlogs())) {
    metadata.robots = { index: false, follow: true };
  }

  return metadata;
}

export default async function AuthorPage({ params }: Props) {
  const { slug } = await params;
  const [author, blogs] = await Promise.all([getAuthorBySlug(slug), getBlogs()]);

  if (!author) {
    notFound();
  }

  const path = authorPath(author);
  const url = absoluteUrl(path);
  const avatar = mediaUrl(author.avatar?.url);
  const role = author.designation?.trim();
  const bio = author.bio?.trim();
  const profiles = authorProfileLinks(author);
  const posts = postsByAuthor(blogs, author).map(toBlogSummary);

  return (
    <PageShell>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "ProfilePage",
          "@id": `${url}#profile`,
          url,
          name: author.name,
          mainEntity: authorPersonSchema(author),
          ...(author.createdAt ? { dateCreated: author.createdAt } : {}),
          ...(author.updatedAt ? { dateModified: author.updatedAt } : {}),
        }}
      />
      <JsonLd
        data={breadcrumbSchema([
          { name: "Blogs", path: "/blogs" },
          { name: author.name, path },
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
              Author
            </span>
          </nav>

          <div className="premium-reveal premium-delay-1 mt-8 flex flex-col gap-8 sm:flex-row sm:items-center">
            <div className="relative size-28 shrink-0 overflow-hidden rounded-full bg-[#20202c] sm:size-32">
              {avatar ? (
                <Image
                  src={avatar}
                  alt={author.avatar?.alternativeText?.trim() || author.name}
                  fill
                  sizes="128px"
                  className="object-cover"
                  priority
                  unoptimized
                />
              ) : (
                <span
                  aria-hidden="true"
                  className="grid h-full w-full place-items-center text-4xl font-semibold uppercase text-[#f4f4f1]"
                >
                  {author.name.charAt(0)}
                </span>
              )}
            </div>
            <div>
              <h1 className="text-4xl font-normal leading-[1.04] tracking-tight text-[#20202c] sm:text-6xl lg:text-[4.6rem]">
                {author.name}
              </h1>
              <p className="mt-4 text-lg text-[#55555b] sm:text-xl">
                {role ? `${role}, ` : ""}
                {company.name}
              </p>
            </div>
          </div>

          {profiles.length ? (
            <ul className="premium-reveal premium-delay-2 mt-10 flex flex-wrap gap-3 border-t border-[#20202c]/16 pt-6">
              {profiles.map((profile) => (
                <li key={profile.url}>
                  <a
                    href={profile.url}
                    target="_blank"
                    rel="me noopener noreferrer"
                    className="interactive-lift motion-press inline-flex items-center gap-3 border border-[#20202c] px-5 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#20202c] transition duration-300 hover:bg-[#20202c] hover:text-[#f4f4f1]"
                  >
                    <ProfileIcon platform={profile.label} />
                    {profile.label}
                  </a>
                </li>
              ))}
            </ul>
          ) : null}
        </div>
      </section>

      {bio ? (
        <section className="section-band bg-[#e8e8e5] text-[#20202c]">
          <div className="site-container border-t border-[#20202c]/28 pt-7">
            <h2 className="text-xs font-semibold uppercase tracking-[0.22em] text-[var(--signal-contrast)]">
              About {author.name}
            </h2>
            <div className="blog-prose mt-6 max-w-3xl">
              <RichText value={bio} />
            </div>
          </div>
        </section>
      ) : null}

      {posts.length ? (
        <section className="section-band bg-[#e8e8e5] text-[#20202c]">
          <div className="site-container border-t border-[#20202c]/28 pt-7">
            <p className="premium-reveal text-xs font-semibold uppercase tracking-[0.26em] text-[var(--signal-contrast)]">
              {posts.length} {posts.length === 1 ? "article" : "articles"}
            </p>
            <h2 className="premium-reveal premium-delay-1 mt-5 text-4xl font-normal leading-[1.06] tracking-tight text-[#20202c] sm:text-6xl">
              Articles by {author.name}
            </h2>
            <div className={`premium-stagger mt-12 ${blogGridClassName}`}>
              {posts.map((post) => (
                <BlogCard key={post.slug} blog={post} />
              ))}
            </div>
          </div>
        </section>
      ) : null}

      <FinalCta />
    </PageShell>
  );
}

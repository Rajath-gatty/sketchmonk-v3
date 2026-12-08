import Image from "next/image";
import Link from "next/link";
import {
  FinalCta,
  JsonLd,
  PageHero,
  PageShell,
  SectionIntro,
} from "../components/page-sections";
import { getBlogs, toBlogSummary, type BlogSummary } from "../content/blogs";
import { pageMetadata } from "../content/metadata";
import { breadcrumbSchema, organizationRef } from "../content/schema";
import { company, siteUrl } from "../content/site";
import { BlogCardAuthor, BlogMeta, stretchedLinkClassName } from "./blog-card";
import { BlogList } from "./blog-list";
import { paginateBlogs } from "./pagination";

// ISR: re-check Strapi for new/updated posts every 5 minutes.
export const revalidate = 300;

export const metadata = pageMetadata({
  path: "/blogs",
  title: "Sketchmonk Blog | Legacy Modernisation & App Security",
  description:
    "Sketchmonk articles on legacy PHP modernisation, application security, compliance and engineering software that has to keep running for years.",
});

export default async function BlogsPage() {
  const blogs = (await getBlogs()).map(toBlogSummary);
  const pagination = paginateBlogs(blogs, 1);
  const { featured } = pagination;

  return (
    <PageShell>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Blog",
          "@id": `${siteUrl}/blogs#blog`,
          url: `${siteUrl}/blogs`,
          name: `${company.name} Blog`,
          description: metadata.description,
          publisher: organizationRef,
          blogPost: blogs.slice(0, 20).map((blog) => ({
            "@type": "BlogPosting",
            headline: blog.title,
            url: `${siteUrl}/blogs/${blog.slug}`,
          })),
        }}
      />
      <JsonLd data={breadcrumbSchema([{ name: "Blogs", path: "/blogs" }])} />
      <PageHero
        eyebrow="Insights"
        title="Our Blogs"
        copy="Discover our latest insights from our expert team on product engineering, AI automation, design, and the systems that have to work."
      />

      {featured ? (
        <>
          <FeaturedBlog blog={featured} />
          {pagination.items.length ? (
            <section className="section-band bg-[#e8e8e5] text-[#20202c]">
              <div className="site-container border-t border-[#20202c]/28 pt-7">
                <SectionIntro
                  eyebrow=""
                  title="Latest Articles"
                  copy="Field notes, playbooks, and perspectives from the people building with our clients."
                />
                <div className="mt-12">
                  <BlogList page={1} pagination={pagination} />
                </div>
              </div>
            </section>
          ) : null}
        </>
      ) : (
        <EmptyState />
      )}

      <FinalCta />
    </PageShell>
  );
}

function FeaturedBlog({ blog }: { blog: BlogSummary }) {
  return (
    <section className="section-after-hero bg-[#e8e8e5] text-[#20202c]">
      <div className="site-container">
        <article
          className="premium-reveal interactive-card premium-sheen group grid border-y border-[#20202c]/16 bg-[#f0f0ef] transition duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-[#f7f7f4] lg:grid-cols-[minmax(0,1.18fr)_minmax(21rem,0.82fr)]"
        >
          <div className="premium-media relative min-h-[18rem] overflow-hidden bg-[#101018] sm:min-h-[24rem] lg:min-h-[32rem]">
            {blog.image ? (
              <Image
                src={blog.image.src}
                alt={blog.image.alt}
                fill
                sizes="(max-width: 1024px) 100vw, 62vw"
                className="object-cover"
                priority
                unoptimized
              />
            ) : (
              <div className="command-grid absolute inset-0" aria-hidden="true" />
            )}
            <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(16,16,24,0)_55%,rgba(16,16,24,0.55))]" />
            <span className="absolute left-5 top-5 bg-[#f4f4f1] px-3 py-2 text-[10px] font-semibold uppercase tracking-[0.22em] text-[#20202c] sm:left-6 sm:top-6">
              Latest
            </span>
          </div>

          <div className="flex flex-col p-6 sm:p-8 lg:p-10">
            <BlogMeta date={blog.date} readingMinutes={blog.readingMinutes} />
            <h2 className="mt-8 text-3xl font-normal leading-[1.08] tracking-tight text-[#20202c] sm:text-4xl lg:text-[2.75rem]">
              {/* Stretches over the card, so the author link can sit inside it */}
              <Link href={`/blogs/${blog.slug}`} className={stretchedLinkClassName}>
                {blog.title}
              </Link>
            </h2>
            {blog.excerpt ? (
              <p className="mt-6 line-clamp-4 text-lg leading-8 text-[#55555b]">
                {blog.excerpt}
              </p>
            ) : null}
            <div className="mt-auto flex flex-wrap items-center justify-between gap-6 pt-10">
              <BlogCardAuthor name={blog.authorName} href={blog.authorHref} />
              <span className="border border-[#20202c] px-5 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#20202c] transition duration-300 group-hover:bg-[#20202c] group-hover:text-[#f4f4f1]">
                Read blog
              </span>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}

function EmptyState() {
  return (
    <section className="section-after-hero bg-[#e8e8e5] text-[#20202c]">
      <div className="site-container">
        <div className="premium-reveal signal-tile border-y border-[#20202c]/16 bg-[#f0f0ef] p-8 sm:p-12">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[var(--signal-contrast)]">
            Coming soon
          </p>
          <h2 className="mt-8 max-w-2xl text-3xl font-normal leading-tight tracking-tight text-[#20202c] sm:text-4xl">
            New articles are on the way.
          </h2>
          <p className="mt-5 max-w-2xl leading-7 text-[#626268]">
            Our team is putting together fresh insights. Check back shortly.
          </p>
        </div>
      </div>
    </section>
  );
}

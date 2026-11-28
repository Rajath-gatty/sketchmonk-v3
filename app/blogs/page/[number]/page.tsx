import type { Metadata } from "next";
import { notFound, permanentRedirect } from "next/navigation";
import {
  FinalCta,
  JsonLd,
  PageHero,
  PageShell,
} from "../../../components/page-sections";
import { getBlogs, toBlogSummary } from "../../../content/blogs";
import { pageMetadata } from "../../../content/metadata";
import { breadcrumbSchema } from "../../../content/schema";
import { BlogList } from "../../blog-list";
import { blogPageHref, paginateBlogs, parseBlogPage } from "../../pagination";

type Props = {
  params: Promise<{ number: string }>;
};

// Same cadence as /blogs, so a new post shifts every page at once.
export const revalidate = 300;

export async function generateStaticParams() {
  const { pageCount } = paginateBlogs(await getBlogs(), 1);
  return Array.from({ length: pageCount - 1 }, (_, index) => ({
    number: String(index + 2),
  }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const page = parseBlogPage((await params).number);

  if (!page || page < 2) {
    return {};
  }

  return pageMetadata({
    path: blogPageHref(page),
    title: `Blogs – Page ${page} | Sketchmonk`,
    description: `Page ${page} of Sketchmonk's articles on product engineering, AI automation, design, and the systems that have to work.`,
  });
}

export default async function BlogsPageNumber({ params }: Props) {
  const page = parseBlogPage((await params).number);

  if (page === 1) {
    permanentRedirect("/blogs");
  }

  const blogs = (await getBlogs()).map(toBlogSummary);
  const pagination = page ? paginateBlogs(blogs, page) : null;

  if (!page || !pagination || page > pagination.pageCount || !pagination.items.length) {
    notFound();
  }

  return (
    <PageShell>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Blogs", path: "/blogs" },
          { name: `Page ${page}`, path: blogPageHref(page) },
        ])}
      />
      <PageHero
        eyebrow="Insights"
        title="Our Blogs"
        copy={`Page ${page} of ${pagination.pageCount}: earlier insights from our team on product engineering, AI automation, design, and the systems that have to work.`}
      />
      <section className="section-after-hero bg-[#e8e8e5] text-[#20202c]">
        <div className="site-container">
          <BlogList page={page} pagination={pagination} />
        </div>
      </section>
      <FinalCta />
    </PageShell>
  );
}

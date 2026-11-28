import Link from "next/link";
import type { BlogSummary } from "../content/blogs";
import { BlogCard, blogGridClassName } from "./blog-card";
import { blogPageHref, type paginateBlogs } from "./pagination";

const pageLinkClassName =
  "interactive-lift motion-press border border-[#20202c]/18 bg-[#f0f0ef] px-4 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-[#20202c] transition duration-300 hover:border-[var(--signal-contrast)] hover:text-[var(--signal-contrast)]";

/**
 * One page of posts plus real links to the other pages, so crawlers can reach
 * every post (a client-side "Load more" button has no URL to follow).
 */
export function BlogList({
  page,
  pagination: { items, pageCount, total, firstShown, lastShown },
}: {
  page: number;
  pagination: ReturnType<typeof paginateBlogs<BlogSummary>>;
}) {
  return (
    <>
      {/* New cards animate in on mount via .premium-stagger */}
      <div className={`premium-stagger ${blogGridClassName}`}>
        {items.map((blog) => (
          <BlogCard key={blog.slug} blog={blog} />
        ))}
      </div>

      <div className="mt-10 flex flex-col items-center gap-4">
        <p className="text-sm text-[#626268]">
          Showing {firstShown}–{lastShown} of {total} articles
        </p>
        {pageCount > 1 ? (
          <nav aria-label="Blog pages" className="flex flex-wrap justify-center gap-2">
            {page > 1 ? (
              <Link href={blogPageHref(page - 1)} rel="prev" className={pageLinkClassName}>
                Newer
              </Link>
            ) : null}
            {Array.from({ length: pageCount }, (_, index) => index + 1).map((number) =>
              number === page ? (
                <span
                  key={number}
                  aria-current="page"
                  className="border border-[#20202c] bg-[#20202c] px-4 py-3 text-xs font-semibold tracking-[0.18em] text-[#f4f4f1]"
                >
                  {number}
                </span>
              ) : (
                <Link
                  key={number}
                  href={blogPageHref(number)}
                  aria-label={`Page ${number}`}
                  className={pageLinkClassName}
                >
                  {number}
                </Link>
              ),
            )}
            {page < pageCount ? (
              <Link href={blogPageHref(page + 1)} rel="next" className={pageLinkClassName}>
                Older
              </Link>
            ) : null}
          </nav>
        ) : null}
      </div>
    </>
  );
}

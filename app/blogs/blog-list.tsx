"use client";

import { useState } from "react";
import type { BlogSummary } from "../content/blogs";
import { BlogCard, blogGridClassName } from "./blog-card";

const PAGE_SIZE = 9;

export function BlogList({ blogs }: { blogs: BlogSummary[] }) {
  const [visible, setVisible] = useState(PAGE_SIZE);
  const shown = blogs.slice(0, visible);
  const hasMore = visible < blogs.length;

  return (
    <>
      {/* New cards animate in on mount via .premium-stagger */}
      <div className={`premium-stagger ${blogGridClassName}`}>
        {shown.map((blog) => (
          <BlogCard key={blog.slug} blog={blog} />
        ))}
      </div>

      <div className="mt-10 flex flex-col items-center gap-4">
        <p className="text-sm text-[#626268]" aria-live="polite">
          Showing {shown.length} of {blogs.length} articles
        </p>
        {hasMore ? (
          <button
            type="button"
            onClick={() => setVisible((count) => count + PAGE_SIZE)}
            className="interactive-lift motion-press premium-sheen cursor-pointer border border-[#20202c]/18 bg-[#f0f0ef] px-6 py-4 text-xs font-semibold uppercase tracking-[0.18em] text-[#20202c] transition duration-300 hover:border-[var(--signal-contrast)] hover:text-[var(--signal-contrast)]"
          >
            Load more
          </button>
        ) : null}
      </div>
    </>
  );
}

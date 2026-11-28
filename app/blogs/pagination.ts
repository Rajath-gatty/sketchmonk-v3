// Page 1 (/blogs) shows the newest post as the featured hero plus the next
// BLOGS_PER_PAGE; each /blogs/page/[number] shows the next BLOGS_PER_PAGE.
export const BLOGS_PER_PAGE = 9;

export function paginateBlogs<T>(blogs: T[], page: number) {
  const [featured, ...rest] = blogs;
  const pageCount = Math.max(1, Math.ceil(rest.length / BLOGS_PER_PAGE));
  const start = (page - 1) * BLOGS_PER_PAGE;

  const items = rest.slice(start, start + BLOGS_PER_PAGE);

  return {
    featured: featured ?? null,
    items,
    pageCount,
    total: blogs.length,
    // 1-based positions for "Showing x–y"; the featured post is number 1.
    firstShown: page === 1 ? 1 : start + 2,
    lastShown: start + 1 + items.length,
  };
}

export function blogPageHref(page: number) {
  return page <= 1 ? "/blogs" : `/blogs/page/${page}`;
}

/** Parses a /blogs/page/[number] segment; null for anything that isn't 2, 3, … */
export function parseBlogPage(value: string) {
  return /^[1-9]\d*$/.test(value) ? Number(value) : null;
}

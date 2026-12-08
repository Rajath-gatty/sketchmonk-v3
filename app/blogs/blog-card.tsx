import Image from "next/image";
import Link from "next/link";
import type { BlogSummary } from "../content/blogs";

export const blogGridClassName =
  "grid border-y border-[#20202c]/16 md:grid-cols-2 xl:grid-cols-3";

export function BlogMeta({
  date,
  readingMinutes,
  className = "",
}: {
  date: string | null;
  readingMinutes: number;
  className?: string;
}) {
  return (
    <p
      className={`flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-semibold uppercase tracking-[0.22em] text-[var(--signal-contrast)] ${className}`}
    >
      {date ? <span>{date}</span> : null}
      {date ? (
        <span aria-hidden="true" className="h-px w-4 bg-current opacity-50" />
      ) : null}
      <span>{readingMinutes} min read</span>
    </p>
  );
}

/**
 * The byline on a card. Links to the author's page when they have one; sits
 * above the card's stretched title link (see BlogCard) so both stay clickable.
 */
export function BlogCardAuthor({
  name,
  href,
}: {
  name: string | null;
  href: string | null;
}) {
  const label = name ?? "Sketchmonk";

  if (!href) {
    return <span className="text-sm text-[#20202c]/64">{label}</span>;
  }

  return (
    <Link
      href={href}
      rel="author"
      className="interactive-link relative z-10 text-sm text-[#20202c]/64 hover:text-[var(--signal-contrast)]"
    >
      {label}
    </Link>
  );
}

/**
 * Makes a link cover its whole card: its ::after stretches over the nearest
 * positioned ancestor (the card). Lets a card hold a second link (the author)
 * without nesting <a> inside <a>.
 */
export const stretchedLinkClassName =
  "after:absolute after:inset-0 after:content-['']";

export const blogGridFourClassName =
  "grid border-y border-[#20202c]/16 md:grid-cols-2 xl:grid-cols-4";

// Right-border dividers have to match the grid's column count
const columnBorders = {
  3: "md:[&:nth-child(2n)]:border-r-0 xl:[&:nth-child(2n)]:border-r xl:[&:nth-child(3n)]:border-r-0",
  4: "md:[&:nth-child(2n)]:border-r-0 xl:[&:nth-child(2n)]:border-r xl:[&:nth-child(4n)]:border-r-0",
};

export function BlogCard({
  blog,
  linked = true,
  columns = 3,
}: {
  blog: BlogSummary;
  // Unlinked cards are display-only: no article link and no arrow
  linked?: boolean;
  columns?: 3 | 4;
}) {
  const baseClassName = `flex h-full flex-col border-b border-[#20202c]/16 bg-[#f0f0ef] p-5 md:border-r md:border-[#20202c]/16 ${columnBorders[columns]}`;
  const content = (
    <>
      <div className="premium-media relative aspect-[16/10] overflow-hidden bg-[#101018]">
        {blog.image ? (
          <Image
            src={blog.image.src}
            alt={blog.image.alt}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
            className="object-cover"
            unoptimized
          />
        ) : (
          <div className="command-grid absolute inset-0" aria-hidden="true" />
        )}
      </div>
      <BlogMeta
        className="mt-6"
        date={blog.date}
        readingMinutes={blog.readingMinutes}
      />
      <h3 className="mt-6 text-2xl font-normal leading-tight tracking-tight text-[#20202c]">
        {linked ? (
          <Link href={`/blogs/${blog.slug}`} className={stretchedLinkClassName}>
            {blog.title}
          </Link>
        ) : (
          blog.title
        )}
      </h3>
      {blog.excerpt ? (
        <p className="mt-4 line-clamp-3 leading-7 text-[#626268]">
          {blog.excerpt}
        </p>
      ) : null}
      <div className="mt-auto flex items-center justify-between gap-4 pt-8">
        <BlogCardAuthor name={blog.authorName} href={blog.authorHref} />
        {linked ? (
          <span
            aria-hidden="true"
            className="premium-arrow text-sm text-[#20202c]/38 transition duration-500 group-hover:text-[var(--signal-contrast)]"
          >
            -&gt;
          </span>
        ) : null}
      </div>
    </>
  );

  if (!linked) {
    return <article className={baseClassName}>{content}</article>;
  }

  // The title's link stretches over the card, so the whole card stays
  // clickable while the author name keeps its own link.
  return (
    <article
      className={`interactive-card premium-sheen motion-press group transition duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-[#f7f7f4] ${baseClassName}`}
    >
      {content}
    </article>
  );
}

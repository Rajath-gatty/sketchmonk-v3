import { Fragment } from "react";
import Image from "next/image";
import Markdown, { defaultUrlTransform, type Components } from "react-markdown";
import rehypeRaw from "rehype-raw";
import rehypeSanitize from "rehype-sanitize";
import remarkGfm from "remark-gfm";
import {
  BLOG_FAQ,
  BLOG_TABLE,
  type BlogSection,
  ignoredSectionKeys,
  isMedia,
  mediaUrl,
  sectionComponent,
  sectionFaq,
  sectionHeading,
  sectionHeadingKeys,
  sectionHeadingLevel,
  sectionTable,
  type StrapiMedia,
} from "../content/blogs";
import { siteUrl } from "../content/site";

const markdownComponents: Components = {
  // The page already owns the <h1>; demote any CMS h1 to keep one per page.
  h1: ({ children }) => <h2>{children}</h2>,
  a: ({ href, children }) => {
    const external = !!href && /^https?:\/\//i.test(href) && !href.startsWith(siteUrl);

    return (
      <a
        href={href}
        {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      >
        {children}
      </a>
    );
  },
};

/** Renders Strapi rich text (Markdown and/or HTML), sanitised. */
export function RichText({ value }: { value: string }) {
  return (
    <Markdown
      remarkPlugins={[remarkGfm]}
      rehypePlugins={[rehypeRaw, rehypeSanitize]}
      components={markdownComponents}
      urlTransform={(url, key) =>
        key === "src" ? (mediaUrl(url) ?? "") : defaultUrlTransform(url)
      }
    >
      {value}
    </Markdown>
  );
}

function SectionMedia({ media }: { media: StrapiMedia }) {
  const src = mediaUrl(media.url);

  if (!src) {
    return null;
  }

  return (
    <figure className="premium-media overflow-hidden bg-[#101018]">
      <Image
        src={src}
        alt={media.alternativeText ?? ""}
        width={media.width ?? 1600}
        height={media.height ?? 900}
        sizes="(max-width: 1024px) 100vw, 60vw"
        className="h-auto w-full"
        unoptimized
      />
    </figure>
  );
}

/** blog.table: a CSV block rendered as a real table. */
function SectionTable({
  table,
}: {
  table: NonNullable<ReturnType<typeof sectionTable>>;
}) {
  return (
    <table>
      {table.caption ? <caption>{table.caption}</caption> : null}
      {table.header ? (
        <thead>
          <tr>
            {table.header.map((cell, index) => (
              <th key={index} scope="col">
                {cell}
              </th>
            ))}
          </tr>
        </thead>
      ) : null}
      {table.rows.length ? (
        <tbody>
          {table.rows.map((row, rowIndex) => (
            <tr key={rowIndex}>
              {row.map((cell, index) => (
                <td key={index}>{cell}</td>
              ))}
            </tr>
          ))}
        </tbody>
      ) : null}
    </table>
  );
}

/**
 * blog.faq: an H2 and one H3 question per answer. The page's FAQPage JSON-LD
 * is built from the same items (blogFaqs), so markup matches what's shown.
 */
function SectionFaq({ faq }: { faq: NonNullable<ReturnType<typeof sectionFaq>> }) {
  return (
    <>
      <h2>{faq.title}</h2>
      {faq.items.map((item, index) => (
        <Fragment key={index}>
          <h3>{item.question}</h3>
          <RichText value={item.answer} />
        </Fragment>
      ))}
    </>
  );
}

function Section({ section, depth }: { section: BlogSection; depth: number }) {
  if (typeof section === "string") {
    return <RichText value={section} />;
  }

  // Table and FAQ blocks with nothing to show render nothing, rather than
  // falling through and printing their raw fields.
  const component = sectionComponent(section);

  if (component === BLOG_TABLE) {
    const table = sectionTable(section);
    return table ? <SectionTable table={table} /> : null;
  }

  if (component === BLOG_FAQ) {
    const faq = sectionFaq(section);
    return faq ? <SectionFaq faq={faq} /> : null;
  }

  const heading = sectionHeading(section);
  // Top-level blocks are H2 unless a blog.heading asks for H3; headings saved
  // before `level` existed have none and stay H2.
  const headingTag = depth === 0 ? (sectionHeadingLevel(section) ?? "h2") : "h3";

  // Fragment (not a wrapper) so headings, paragraphs and images from separate
  // dynamic-zone blocks (blog.heading / blog.paragraph / blog.image) flow as
  // siblings and share the prose spacing rules.
  return (
    <>
      {heading ? (
        headingTag === "h2" ? <h2>{heading}</h2> : <h3>{heading}</h3>
      ) : null}
      {Object.entries(section).map(([key, value]) => {
        if (
          ignoredSectionKeys.has(key) ||
          (sectionHeadingKeys as readonly string[]).includes(key) ||
          value == null
        ) {
          return null;
        }

        if (typeof value === "string") {
          return value.trim() ? <RichText key={key} value={value} /> : null;
        }

        if (isMedia(value)) {
          return <SectionMedia key={key} media={value} />;
        }

        if (Array.isArray(value)) {
          return value.map((item, index) =>
            isMedia(item) ? (
              <SectionMedia key={`${key}-${index}`} media={item} />
            ) : item && (typeof item === "object" || typeof item === "string") ? (
              <Section
                key={`${key}-${index}`}
                section={item as BlogSection}
                depth={depth + 1}
              />
            ) : null,
          );
        }

        if (typeof value === "object") {
          return (
            <Section key={key} section={value as BlogSection} depth={depth + 1} />
          );
        }

        return null;
      })}
    </>
  );
}

/** Generic renderer for the blog `sections` field (old site's <Markup />). */
export function BlogSections({ sections }: { sections: BlogSection[] }) {
  return (
    <div className="blog-prose">
      {sections.map((section, index) => (
        <Section key={index} section={section} depth={0} />
      ))}
    </div>
  );
}

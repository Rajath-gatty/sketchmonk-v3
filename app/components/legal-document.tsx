import Link from "next/link";
import type { ReactNode } from "react";
import type { LegalBlock, LegalDocument } from "../content/legal";
import { breadcrumbSchema } from "../content/schema";
import { siteUrl } from "../content/site";
import { JsonLd, PageHero, PageShell } from "./page-sections";

const linkClassName =
  "font-medium text-[var(--signal-contrast)] underline underline-offset-4 hover:opacity-70";

// Turns [label](href) and email addresses in the copy into links.
const INLINE_PATTERN = /\[([^\]]+)\]\(([^)\s]+)\)|([\w.+-]+@[\w-]+\.[\w.-]*\w)/g;

function renderInline(text: string): ReactNode[] {
  const nodes: ReactNode[] = [];
  let lastIndex = 0;

  for (const match of text.matchAll(INLINE_PATTERN)) {
    const [whole, label, href, email] = match;
    const index = match.index ?? 0;
    if (index > lastIndex) nodes.push(text.slice(lastIndex, index));

    if (email) {
      nodes.push(
        <a key={index} href={`mailto:${email}`} className={linkClassName}>
          {email}
        </a>,
      );
    } else if (href.startsWith("/")) {
      nodes.push(
        <Link key={index} href={href} className={linkClassName}>
          {label}
        </Link>,
      );
    } else {
      nodes.push(
        <a
          key={index}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className={linkClassName}
        >
          {label}
        </a>,
      );
    }

    lastIndex = index + whole.length;
  }

  if (lastIndex < text.length) nodes.push(text.slice(lastIndex));
  return nodes;
}

function Block({ block }: { block: LegalBlock }) {
  if (typeof block === "string") {
    return <p className="text-base leading-7 text-[#55555b]">{renderInline(block)}</p>;
  }

  return (
    <ul className="grid list-disc gap-2 pl-5 text-base leading-7 text-[#55555b] marker:text-[#20202c]/40">
      {block.list.map((item) => (
        <li key={item}>{renderInline(item)}</li>
      ))}
    </ul>
  );
}

export function LegalDocumentPage({ document }: { document: LegalDocument }) {
  return (
    <PageShell>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "WebPage",
          "@id": `${siteUrl}${document.path}#webpage`,
          url: `${siteUrl}${document.path}`,
          name: document.title,
          description: document.metadataDescription,
        }}
      />
      <JsonLd data={breadcrumbSchema([{ name: document.title, path: document.path }])} />
      <PageHero eyebrow={document.eyebrow} title={document.title} copy={document.summary} />
      <section className="bg-[#e8e8e5] pb-24">
        <div className="site-container">
          <p className="border-t border-[#20202c]/16 pt-6 text-sm text-[#68686d]">
            Last updated: {document.lastUpdated}
          </p>
          <div className="mt-12 grid max-w-3xl gap-12">
            {document.sections.map((section, index) => (
              <section key={section.heading} aria-labelledby={`section-${index + 1}`}>
                <h2
                  id={`section-${index + 1}`}
                  className="text-2xl font-normal leading-tight tracking-tight text-[#20202c] sm:text-3xl"
                >
                  {index + 1}. {section.heading}
                </h2>
                <div className="mt-5 grid gap-4">
                  {section.blocks.map((block, blockIndex) => (
                    <Block key={blockIndex} block={block} />
                  ))}
                </div>
              </section>
            ))}
          </div>
        </div>
      </section>
    </PageShell>
  );
}

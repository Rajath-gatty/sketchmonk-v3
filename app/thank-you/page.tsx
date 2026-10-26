import type { Metadata } from "next";
import Link from "next/link";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { Check } from "lucide-react";
import { BlogCard, blogGridFourClassName } from "../blogs/blog-card";
import { PageShell, SectionIntro } from "../components/page-sections";
import { getBlogs, toBlogSummary } from "../content/blogs";
import {
  THANK_YOU_SOURCE_HEADER,
  isThankYouSource,
  type ThankYouSource,
} from "./access";

export const metadata: Metadata = {
  title: "Thank You | Sketchmonk",
  robots: {
    index: false,
    follow: false,
  },
};

const CONTENT: Record<
  ThankYouSource,
  { eyebrow: string; title: string; copy: string; backHref: string; backLabel: string }
> = {
  contact: {
    eyebrow: "Inquiry Sent",
    title: "Thank you for reaching out.",
    copy: "Your inquiry has been received. We will come back to you in 6 hours.",
    backHref: "/projects",
    backLabel: "Explore our work",
  },
  php2shell: {
    eyebrow: "Assessment Request Received",
    title: "Thank you. Your assessment is on its way.",
    copy: "We will come back to you in 6 hours.",
    backHref: "/php2shell",
    backLabel: "Back to PHP2Shell",
  },
};

export default async function ThankYouPage() {
  // proxy.ts turns away visitors without a pass and always sets this header,
  // so it can't be supplied by the client; the check is a fallback.
  const source = (await headers()).get(THANK_YOU_SOURCE_HEADER);
  if (!isThankYouSource(source)) {
    redirect("/");
  }

  const content = CONTENT[source];
  const latestBlogs = (await getBlogs()).slice(0, 4).map(toBlogSummary);

  return (
    <PageShell>
      <section className="site-container flex min-h-[70vh] flex-col items-center justify-center py-20 text-center">
        <div className="premium-reveal text-emerald-600">
          <Check className="h-16 w-16 stroke-[3]" />
        </div>
        <p className="premium-reveal premium-delay-1 mt-8 text-xs font-semibold uppercase tracking-[0.28em] text-[var(--signal-contrast)]">
          {content.eyebrow}
        </p>
        <h1 className="premium-reveal premium-delay-1 mt-6 max-w-3xl text-4xl font-normal leading-[1.05] tracking-tight text-[#20202c] sm:text-5xl lg:text-6xl">
          {content.title}
        </h1>
        <p className="premium-reveal premium-delay-2 mt-6 max-w-xl text-base leading-7 text-[#55555b] sm:text-lg">
          {content.copy}
        </p>
        <p className="premium-reveal premium-delay-2 mt-3 max-w-xl text-base leading-7 text-[#55555b] sm:text-lg">
          Meanwhile, explore{" "}
          <Link
            href="/blogs"
            className="font-medium text-[#20202c] underline decoration-[#20202c]/30 underline-offset-4 transition hover:decoration-[#20202c]"
          >
            our blogs
          </Link>{" "}
          for insights from our product, design, and engineering teams.
        </p>
        <div className="premium-reveal premium-delay-2 mt-10 flex flex-col gap-3 sm:flex-row">
          <Link
            href="/"
            className="interactive-lift motion-press border border-[#20202c] bg-[#20202c] px-8 py-3.5 text-xs font-semibold uppercase tracking-wider text-[#f4f4f1] transition duration-300 hover:bg-transparent hover:text-[#20202c]"
          >
            Back to home
          </Link>
          <Link
            href={content.backHref}
            className="interactive-lift motion-press border border-[#20202c]/30 px-8 py-3.5 text-xs font-semibold uppercase tracking-wider text-[#20202c] transition duration-300 hover:border-[#20202c]"
          >
            {content.backLabel}
          </Link>
        </div>
      </section>

      {latestBlogs.length ? (
        <section className="section-band bg-[#e8e8e5] text-[#20202c]">
          <div className="site-container border-t border-[#20202c]/28 pt-7">
            <SectionIntro
              eyebrow="Insights"
              title="Latest From The Blog"
              copy="Insights from our product, design, and engineering teams."
            />
            <div className={`premium-stagger mt-12 ${blogGridFourClassName}`}>
              {latestBlogs.map((blog) => (
                <BlogCard key={blog.slug} blog={blog} columns={4} />
              ))}
            </div>
          </div>
        </section>
      ) : null}
    </PageShell>
  );
}

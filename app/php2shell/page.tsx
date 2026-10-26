import type { Metadata } from "next";
import Image from "next/image";
import {
  Radar,
  RefreshCw,
  ScanSearch,
  ShieldCheck,
  TriangleAlert,
  Wrench,
} from "lucide-react";
import { BlogCard, blogGridFourClassName } from "../blogs/blog-card";
import { JsonLd, PageShell, SectionIntro } from "../components/page-sections";
import { getBlogs, toBlogSummary } from "../content/blogs";
import { company, siteUrl } from "../content/site";
import AssessmentForm from "./assessment-form";
import AssessmentPopup from "./assessment-popup";

// ISR: keeps the latest-blogs section in step with Strapi, like /blogs
export const revalidate = 300;

const url = `${siteUrl}/php2shell`;

const description =
  "PHP2Shell lets attackers take over PHP websites without logging in. Get a free risk assessment for WordPress, Laravel, Magento and other PHP sites.";

const php2shellImage = {
  url: `${siteUrl}/php2shell.png`,
  width: 1376,
  height: 768,
  type: "image/png",
  alt: "PHP2Shell critical vulnerability warning",
};

export const metadata: Metadata = {
  title: "PHP2Shell Vulnerability – Free PHP Risk Assessment | Sketchmonk",
  description,
  alternates: {
    canonical: "/php2shell",
  },
  // Replaces the layout's openGraph and twitter objects, so siteName and type are repeated here
  openGraph: {
    title: "Neutralize PHP2Shell Risks Before Exploitation | Sketchmonk",
    description,
    url,
    siteName: company.name,
    type: "website",
    images: [php2shellImage],
  },
  twitter: {
    card: "summary_large_image",
    images: [php2shellImage],
  },
};

const risks = [
  {
    icon: TriangleAlert,
    title: "Impact",
    body: "Attackers don't need a password or login. Through CVE-2026-109618 and CVE-2026-109619, a single malicious request to your website can let them run their own code on your server and take control of your site and the data behind it. Most common PHP hosting setups are affected.",
  },
  {
    icon: Radar,
    title: "Active Exploitation",
    body: "This is already happening. Security teams at companies like Amazon and Cloudflare have seen attackers scanning for vulnerable websites and trying to break into them since the flaw was made public on October 21, 2026.",
  },
] as const;

const phases = [
  {
    number: "One",
    icon: ScanSearch,
    title: "Website Risk Assessment",
    action:
      "A version number alone cannot tell us whether your website is vulnerable. We safely assess your website's configuration and identify exposed systems and potential entry points.",
  },
  {
    number: "Two",
    icon: ShieldCheck,
    title: "PHP2Shell Threat Intelligence & Isolation",
    action:
      "We deploy rapid web application firewall (WAF) rule sets and microservice proxy shields to immediately block unauthenticated exploit payloads at your network boundary.",
  },
  {
    number: "Three",
    icon: Wrench,
    title: "Security Fixes & Stabilisation",
    action:
      "Older PHP versions may no longer receive official security updates. We apply available security updates and carefully assess alternatives for systems that can no longer be patched.",
  },
  {
    number: "Four",
    icon: RefreshCw,
    title: "Modernisation & Migration",
    action:
      "Relying on outdated technology makes security, maintenance and future growth harder. We gradually move vulnerable components to a modern, more secure and scalable technology platform.",
  },
] as const;

export default async function Php2ShellPage() {
  const latestBlogs = (await getBlogs()).slice(0, 4).map(toBlogSummary);

  return (
    <PageShell>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Service",
          "@id": `${url}#service`,
          name: "PHP2Shell Risk Mitigation & Migration",
          url,
          image: php2shellImage.url,
          provider: {
            "@type": "Organization",
            name: company.name,
            url: siteUrl,
          },
          areaServed: "Global",
          serviceType: "Vulnerability remediation and PHP to Node.js migration",
          description,
          offers: {
            "@type": "Offer",
            name: "Free PHP2Shell risk assessment",
            price: "0",
            priceCurrency: "USD",
            url: `${url}#assessment`,
          },
        }}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            {
              "@type": "ListItem",
              position: 1,
              name: "Home",
              item: siteUrl,
            },
            {
              "@type": "ListItem",
              position: 2,
              name: "PHP2Shell",
              item: url,
            },
          ],
        }}
      />

      {/* Hero: pulled up under the floating nav so the image runs full-bleed */}
      <section className="relative isolate -mt-24 flex min-h-[100svh] items-end overflow-hidden bg-[#0b0b0d] pb-20 pt-40 text-white sm:pb-24">
        <Image
          src="/media/php2shell-new.png"
          alt=""
          fill
          priority
          sizes="100vw"
          className="-z-30 object-cover object-[70%_center] lg:object-right"
        />
        <div className="absolute inset-0 -z-20 bg-[linear-gradient(90deg,rgba(8,8,10,0.94),rgba(8,8,10,0.82)_38%,rgba(8,8,10,0.35)_68%,rgba(8,8,10,0.2))]" />
        <div className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgba(8,8,10,0.7),transparent_30%,transparent_60%,rgba(8,8,10,0.92))]" />
        <div className="site-container">
          <p className="premium-reveal flex flex-wrap items-center gap-3 text-xs font-semibold uppercase tracking-[0.28em]">
            <span className="border border-red-400/40 bg-red-500/15 px-2.5 py-1 tracking-[0.2em] text-red-200">
              CVSS 9.2 · Critical
            </span>
          </p>
          <h1 className="premium-reveal premium-delay-1 mt-6 max-w-4xl text-5xl font-normal leading-[0.98] tracking-tight text-white sm:text-6xl lg:text-[5.4rem]">
            Neutralize PHP2Shell Risks & Protect your websites Before Exploitation
          </h1>
          <p className="premium-reveal premium-delay-2 mt-8 max-w-2xl text-lg leading-8 text-zinc-300 sm:text-xl">
            Critical vulnerabilities are exposing risks in legacy PHP environments apps or websities. Our structured approach helps identify security gaps, reduce immediate exposure, and plan a phased migration to modern Node.js architecture. Start with a free legacy PHP risk assessment.
          </p>
          <div className="premium-reveal premium-delay-2 mt-10 flex flex-col gap-5 sm:flex-row sm:items-center">
            <a
              href="#assessment"
              className="interactive-lift motion-press border border-red-600 bg-red-600 px-6 py-4 text-center text-sm font-semibold uppercase tracking-[0.18em] text-white transition hover:border-red-700 hover:bg-red-700"
            >
              Get Free Assessment
            </a>
            {/* <a
              href="https://www.php.net/archive/2026.php#2026-10-21-5"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center justify-center gap-2 text-sm font-medium text-white underline decoration-white/30 underline-offset-[6px] transition hover:text-[var(--signal)] hover:decoration-[var(--signal)]"
            >
              Read more about vulnerability
              <span className="premium-arrow" aria-hidden="true">
                -&gt;
              </span>
            </a> */}
          </div>
        </div>
      </section>

      {/* Risk summary */}
      <section className="bg-[#e8e8e5] py-24">
        <div className="site-container grid gap-12 border-t border-[#20202c]/28 pt-7 lg:grid-cols-[0.8fr_1.2fr] lg:items-start">
          <div>
            <h2 className="premium-reveal text-4xl font-normal leading-[1.06] tracking-tight text-[#20202c] sm:text-5xl">
              Your website is at severe <span className="text-red-600">risk</span> if
              it runs on <span className="text-red-600">PHP</span>
            </h2>
            <p className="premium-reveal premium-delay-1 mt-6 max-w-md text-base leading-7 text-[#626268]">
              WordPress, WooCommerce, Magento, Drupal, Joomla, Laravel, Symfony,
              CodeIgniter or a custom build: if your site runs on a PHP stack, it
              may already be exposed.
            </p>
            <a
              href="#assessment"
              className="interactive-lift motion-press mt-10 inline-block border border-red-600 bg-red-600 px-7 py-4 text-center text-sm font-semibold uppercase tracking-[0.18em] text-white transition duration-300 hover:border-red-700 hover:bg-red-700"
            >
              Get Free Assessment
            </a>
          </div>
          <div className="premium-stagger grid gap-px border border-[#20202c]/16 bg-[#20202c]/16 sm:grid-cols-2">
            {risks.map(({ icon: Icon, title, body }) => (
              <article key={title} className="bg-[#f0f0ef] p-7 sm:p-8">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-red-500/10 text-red-700">
                  <Icon className="h-6 w-6" strokeWidth={1.75} aria-hidden="true" />
                </div>
                <h3 className="mt-6 text-xl font-medium leading-snug text-[#20202c]">
                  {title}
                </h3>
                <p className="mt-3 text-sm leading-6 text-[#626268]">{body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Four-phase framework */}
      <section id="framework" className="scroll-mt-28 bg-[#e8e8e5] py-24">
        <div className="site-container">
          <div className="max-w-3xl">
            <p className="premium-reveal text-xs font-semibold uppercase tracking-[0.26em] text-[var(--signal-contrast)]">
              Core exclusive services
            </p>
            <h2 className="premium-reveal premium-delay-1 mt-5 text-4xl font-normal leading-[1.06] tracking-tight text-[#20202c] sm:text-6xl">
              Our Four-Phase PHP2Shell Mitigation Framework
            </h2>
          </div>
          <div className="premium-stagger mt-12 grid gap-y-12 border-y border-[#20202c]/16 bg-[#f0f0ef] px-2 py-12 sm:grid-cols-2 lg:grid-cols-4">
            {phases.map(({ number, icon: Icon, title, action }) => (
              <article
                key={number}
                className="group flex flex-col items-center px-4 text-center sm:px-6 sm:odd:border-r sm:odd:border-[#20202c]/12 lg:border-r lg:border-[#20202c]/12 lg:last:border-r-0"
              >
                <div className="flex h-20 w-20 items-center justify-center rounded-2xl bg-[var(--signal)] text-[var(--signal-contrast)] transition duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-1 group-hover:bg-[var(--signal-contrast)] group-hover:text-[#f4f4f1]">
                  <Icon className="h-9 w-9" strokeWidth={1.75} aria-hidden="true" />
                </div>
                <p className="mt-7 text-xs font-semibold uppercase tracking-[0.22em] text-[var(--signal-contrast)]">
                  Step {number}
                </p>
                <h3 className="mt-3 text-xl font-medium leading-snug text-[#20202c]">
                  {title}
                </h3>
                <p className="mt-6 text-sm leading-6 text-[#20202c]">{action}</p>
              </article>
            ))}
          </div>
          <div className="mt-12 flex justify-center">
            <a
              href="#assessment"
              className="interactive-lift motion-press border border-red-600 bg-red-600 px-7 py-4 text-center text-sm font-semibold uppercase tracking-[0.18em] text-white transition duration-300 hover:border-red-700 hover:bg-red-700"
            >
              Protect your website
            </a>
          </div>
        </div>
      </section>

      {/* Lead capture */}
      <section id="assessment" className="scroll-mt-28 bg-[#e8e8e5] py-24">
        <div className="site-container grid gap-12 border-t border-[#20202c]/28 pt-7 lg:grid-cols-[0.8fr_1.2fr] lg:items-start">
          <div className="lg:sticky lg:top-32">
            <p className="premium-reveal text-xs font-semibold uppercase tracking-[0.26em] text-[var(--signal-contrast)]">
              Audit request
            </p>
            <h2 className="premium-reveal premium-delay-1 mt-5 text-4xl font-normal leading-[1.06] tracking-tight text-[#20202c] sm:text-5xl">
              Initiate Your Infrastructure Remediation
            </h2>
          </div>
          <div className="premium-reveal premium-delay-1 interactive-card premium-sheen border border-[#20202c]/16 bg-[#f0f0ef] p-6 sm:p-10">
            <AssessmentForm />
          </div>
        </div>
      </section>

      <AssessmentPopup />

      {/* About the engineering lab */}
      <section className="section-cta-band bg-[#e8e8e5] text-[#20202c]">
        <div className="site-container border-t border-[#20202c]/28 pt-7">
          <div className="premium-sheen premium-reveal mt-6 grid gap-10 bg-[#20202c] p-7 text-[#f4f4f1] sm:p-10 lg:grid-cols-[0.8fr_1.2fr] lg:p-14">
            <div>
              <p className="mb-6 text-xs font-semibold uppercase tracking-[0.24em] text-[var(--signal)]">
                About the engineering lab
              </p>
              <h2 className="max-w-xl text-4xl font-normal leading-tight tracking-tight sm:text-6xl">
                Engineered Systems. Human Clarity.
              </h2>
            </div>
            <p className="self-end text-lg leading-8 text-[#d4d4d0]">
              At SketchMonk, we specialize in building digital infrastructure for
              high-stakes, high-security verticals—including Defense, FinTech, and
              AI Automation. We approach the global PHP2Shell emergency not with
              temporary network-level band-aids, but with definitive, unyielding
              software engineering standards designed to protect your data, secure
              your workflows, and permanently retire your legacy technical debt.
            </p>
          </div>
        </div>
      </section>
    </PageShell>
  );
}

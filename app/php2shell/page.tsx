import type { Metadata } from "next";
import Image from "next/image";
import { RefreshCw, ScanSearch, ShieldCheck, Wrench } from "lucide-react";
import { JsonLd, PageShell } from "../components/page-sections";
import { company, shareImage, siteUrl } from "../content/site";
import AssessmentForm from "./assessment-form";

const url = `${siteUrl}/php2shell`;

const description =
  "A CVSS 9.2 critical runtime flaw has rendered legacy web architecture unsafe. Sketchmonk isolates, fixes, and migrates vulnerable PHP infrastructure to modern, memory-safe Node.js environments.";

export const metadata: Metadata = {
  title: "PHP2Shell Risk Mitigation & PHP Migration | Sketchmonk",
  description,
  alternates: {
    canonical: "/php2shell",
  },
  openGraph: {
    title: "Neutralize PHP2Shell Risks Before Exploitation | Sketchmonk",
    description,
    url,
    images: [shareImage],
  },
};

const phases = [
  {
    number: "01",
    icon: ShieldCheck,
    title: "PHP2Shell Threat Intelligence & Isolation",
    problem:
      "The twin vulnerabilities allow unauthenticated attackers to execute arbitrary code (RCE) via manipulated memory-allocation and stale process states.",
    action:
      "We deploy rapid web application firewall (WAF) rule sets and microservice proxy shields to immediately block unauthenticated exploit payloads at your network boundary.",
  },
  {
    number: "02",
    icon: ScanSearch,
    title: "Deep-Vector Vulnerability Assessment",
    problem:
      "Automated version checking alone fails to detect whether your environment’s specific request-handling setups (like persistent worker processes or file upload forms) are exploitable.",
    action:
      "We execute simulated, non-disruptive heap-pressure probes to audit your entire runtime configuration, generating a definitive asset exposure matrix within 24 hours.",
  },
  {
    number: "03",
    icon: Wrench,
    title: "Runtime Emergency Fixing & Patching",
    problem:
      "Upstream maintainers have explicitly refused to release official security binaries for PHP 8.1 and older versions.",
    action:
      "For active supported versions (8.2+), we implement immediate, zero-downtime containerized updates. For legacy, unpatchable systems, we compile and implement minimal source-level backports to stabilize your existing servers safely.",
  },
  {
    number: "04",
    icon: RefreshCw,
    title: "Zero-Trust Architecture Migration",
    problem:
      "Continuous patching of a structural monolithic interpreter is an unsustainable, recurring technical debt liability.",
    action:
      "We execute an evolutionary stack migration. We decouple your vulnerable PHP endpoints and transition your infrastructure to an inherently memory-safe, highly scalable, asynchronous MERN Stack (MongoDB, Express, React, Node.js) ecosystem.",
  },
] as const;

export default function Php2ShellPage() {
  return (
    <PageShell>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Service",
          "@id": `${url}#service`,
          name: "PHP2Shell Risk Mitigation & Migration",
          provider: {
            "@type": "Organization",
            name: company.name,
            url: siteUrl,
          },
          areaServed: "Global",
          serviceType: "Vulnerability remediation and PHP to Node.js migration",
          description,
        }}
      />

      {/* Hero: pulled up under the floating nav so the image runs full-bleed */}
      <section className="relative isolate -mt-24 flex min-h-[100svh] items-end overflow-hidden bg-[#0b0b0d] pb-20 pt-40 text-white sm:pb-24">
        <Image
          src="/php2shell.png"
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
            Neutralize PHP2Shell Risks Before Exploitation
          </h1>
          <p className="premium-reveal premium-delay-2 mt-8 max-w-2xl text-lg leading-8 text-zinc-300 sm:text-xl">
            A CVSS 9.2 critical runtime flaw has rendered legacy web architecture
            unsafe. We provide an exclusive, end-to-end framework to isolate, fix,
            and systematically migrate vulnerable PHP infrastructure to modern,
            memory-safe Node.js environments.
          </p>
          <div className="premium-reveal premium-delay-2 mt-10 flex flex-col gap-5 sm:flex-row sm:items-center">
            <a
              href="#assessment"
              className="interactive-lift motion-press border border-white bg-white px-6 py-4 text-center text-sm font-semibold uppercase tracking-[0.18em] text-black transition hover:border-[var(--signal)] hover:bg-[var(--signal)] hover:text-[#20202c]"
            >
              Deploy Emergency Response Team
            </a>
            <a
              href="#framework"
              className="group inline-flex items-center justify-center gap-2 text-sm font-medium text-white underline decoration-white/30 underline-offset-[6px] transition hover:text-[var(--signal)] hover:decoration-[var(--signal)]"
            >
              View the PHP2Shell Migration Architecture Blueprint
              <span className="premium-arrow" aria-hidden="true">
                -&gt;
              </span>
            </a>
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
            {phases.map(({ number, icon: Icon, title, problem, action }) => (
              <article
                key={number}
                className="group flex flex-col items-center px-4 text-center sm:px-6 sm:odd:border-r sm:odd:border-[#20202c]/12 lg:border-r lg:border-[#20202c]/12 lg:last:border-r-0"
              >
                <div className="flex h-20 w-20 items-center justify-center rounded-2xl bg-[var(--signal)] text-[var(--signal-contrast)] transition duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-1 group-hover:bg-[var(--signal-contrast)] group-hover:text-[#f4f4f1]">
                  <Icon className="h-9 w-9" strokeWidth={1.75} aria-hidden="true" />
                </div>
                <p className="mt-7 text-xs font-semibold uppercase tracking-[0.22em] text-[var(--signal-contrast)]">
                  Phase {number}
                </p>
                <h3 className="mt-3 text-xl font-medium leading-snug text-[#20202c]">
                  {title}
                </h3>
                <dl className="mt-6 grid gap-5 text-sm">
                  <div>
                    <dt className="text-[0.7rem] font-bold uppercase tracking-[0.16em] text-[#20202c]/55">
                      The Problem
                    </dt>
                    <dd className="mt-1.5 leading-6 text-[#626268]">{problem}</dd>
                  </div>
                  <div>
                    <dt className="text-[0.7rem] font-bold uppercase tracking-[0.16em] text-[var(--signal-contrast)]">
                      Our Action
                    </dt>
                    <dd className="mt-1.5 leading-6 text-[#20202c]">{action}</dd>
                  </div>
                </dl>
              </article>
            ))}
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

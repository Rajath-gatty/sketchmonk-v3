import {
  automationItems,
  capabilities,
  engagementSteps,
  metrics,
  navItems,
  priorityDomains,
  proofCards,
  secondaryDomains,
  testimonials,
  trustLogos,
} from "./home/content";

export default function Home() {
  return (
    <main className="min-h-screen overflow-hidden bg-background text-foreground">
      <SiteNav />
      <Hero />
      <TrustMetrics />
      <Capabilities />
      <Domains />
      <Proof />
      <Automation />
      <Testimonials />
      <Engagement />
      <FinalCta />
    </main>
  );
}

function SiteNav() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-[#030405]/80 backdrop-blur-xl">
      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <a
          href="#top"
          className="font-mono text-sm uppercase tracking-[0.24em] text-white"
        >
          Sketchmonk
        </a>
        <div className="hidden items-center gap-7 text-sm text-zinc-300 lg:flex">
          {navItems.map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase().replaceAll(" ", "-")}`}
              className="transition hover:text-white"
            >
              {item}
            </a>
          ))}
        </div>
        <a
          href="#contact"
          className="border border-[var(--signal)] px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-[var(--signal)] transition hover:bg-[var(--signal)] hover:text-black"
        >
          Book Consultation
        </a>
      </nav>
    </header>
  );
}

function Hero() {
  return (
    <section
      id="top"
      className="command-grid relative isolate min-h-screen px-4 pb-20 pt-28 sm:px-6 lg:px-8 lg:pb-28 lg:pt-36"
    >
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgba(3,4,5,0.18),var(--background)_88%)]" />
      <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[1.02fr_0.98fr]">
        <div>
          <p className="mb-5 font-mono text-xs font-semibold uppercase tracking-[0.28em] text-[var(--signal)]">
            Mission-critical product engineering
          </p>
          <h1 className="max-w-5xl text-5xl font-semibold leading-[0.95] tracking-normal text-white sm:text-6xl lg:text-7xl">
            Serious technology products for high-stakes operations.
          </h1>
          <p className="mt-7 max-w-2xl text-lg leading-8 text-zinc-300 sm:text-xl">
            Sketchmonk designs and engineers AI-centered automation, secure
            product platforms, robotics interfaces, and enterprise systems for
            teams operating where reliability matters.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <a
              href="#contact"
              className="border border-[var(--signal)] bg-[var(--signal)] px-6 py-4 text-center text-sm font-semibold uppercase tracking-[0.18em] text-black transition hover:bg-transparent hover:text-[var(--signal)]"
            >
              Book a strategic consultation
            </a>
            <a
              href="#work"
              className="border border-white/20 px-6 py-4 text-center text-sm font-semibold uppercase tracking-[0.18em] text-white transition hover:border-white hover:bg-white hover:text-black"
            >
              See proof of work
            </a>
          </div>
          <div className="mt-12 border-l border-white/10 pl-5">
            <p className="font-mono text-xs uppercase tracking-[0.24em] text-zinc-500">
              Trusted by teams across
            </p>
            <div className="mt-4 flex flex-wrap gap-x-6 gap-y-3 text-sm font-semibold uppercase tracking-[0.16em] text-zinc-300">
              {trustLogos.map((logo) => (
                <span key={logo}>{logo}</span>
              ))}
            </div>
          </div>
        </div>
        <MissionConsole />
      </div>
    </section>
  );
}

function MissionConsole() {
  const telemetry = [
    { label: "Reliability", value: "94%" },
    { label: "Latency guard", value: "18ms" },
    { label: "Automation load", value: "72%" },
    { label: "Signal clarity", value: "88%" },
  ];

  return (
    <div className="signal-scan relative mx-auto w-full max-w-xl border border-white/10 bg-[rgba(11,15,16,0.88)] p-4 shadow-2xl shadow-black/50 sm:p-6">
      <div className="absolute -right-5 -top-5 h-28 w-28 border border-[var(--signal)]/20" />
      <div className="absolute -bottom-6 -left-6 h-32 w-32 border border-[var(--steel)]/20" />
      <div className="relative border border-white/10 bg-[#060809] p-4 sm:p-5">
        <div className="flex items-center justify-between border-b border-white/10 pb-4">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.22em] text-zinc-500">
              Mission console
            </p>
            <p className="mt-1 text-xl font-semibold text-white">
              Operational command layer
            </p>
          </div>
          <div className="border border-[var(--signal)]/40 px-3 py-2 text-right">
            <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-zinc-500">
              Status
            </p>
            <p className="font-mono text-xs text-[var(--signal)]">Live</p>
          </div>
        </div>
        <div className="mt-5 grid gap-3 sm:grid-cols-3">
          {["AI routing", "Secure ops", "Robotics UX"].map((label, index) => (
            <div
              key={label}
              className="border border-white/10 bg-white/[0.03] p-3"
            >
              <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-zinc-500">
                0{index + 1}
              </p>
              <p className="mt-2 text-sm font-medium text-white">{label}</p>
            </div>
          ))}
        </div>
        <div className="mt-5 border border-white/10 bg-black/30 p-4">
          <div className="flex items-center justify-between gap-4">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-zinc-400">
              Telemetry
            </p>
            <p className="font-mono text-xs text-[var(--amber)]">
              Guardrails active
            </p>
          </div>
          <div className="mt-5 space-y-4">
            {telemetry.map((item, index) => (
              <div key={item.label}>
                <div className="mb-2 flex items-center justify-between gap-3 text-xs">
                  <span className="text-zinc-400">{item.label}</span>
                  <span className="font-mono text-zinc-200">{item.value}</span>
                </div>
                <div className="h-2 bg-white/10">
                  <div
                    className="h-full bg-[var(--signal)]"
                    style={{ width: `${62 + index * 9}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="mt-5 grid gap-3 sm:grid-cols-[0.9fr_1.1fr]">
          <div className="border border-white/10 bg-white/[0.03] p-4">
            <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-zinc-500">
              Current vector
            </p>
            <p className="mt-4 text-3xl font-semibold text-white">04</p>
            <p className="mt-2 text-sm leading-6 text-zinc-400">
              Product systems under coordinated discovery, design, engineering,
              and deployment.
            </p>
          </div>
          <div className="border border-white/10 bg-white/[0.03] p-4">
            <div className="grid grid-cols-5 gap-2">
              {Array.from({ length: 20 }).map((_, index) => (
                <span
                  key={index}
                  className={`h-8 border ${
                    index % 4 === 0
                      ? "border-[var(--signal)]/50 bg-[var(--signal)]/20"
                      : "border-white/10 bg-white/[0.03]"
                  }`}
                />
              ))}
            </div>
            <p className="mt-4 font-mono text-[10px] uppercase tracking-[0.18em] text-zinc-500">
              Systems map / readiness grid
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

function TrustMetrics() {
  return (
    <section className="border-y border-white/10 bg-[var(--panel)] px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto grid max-w-7xl gap-4 sm:grid-cols-2 lg:grid-cols-5">
        {metrics.map((metric) => (
          <div key={metric.label} className="border-l border-white/10 pl-4">
            <p className="text-3xl font-semibold text-white">{metric.value}</p>
            <p className="mt-2 text-sm leading-6 text-zinc-400">
              {metric.label}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}

function Capabilities() {
  return (
    <section id="capabilities" className="px-4 py-24 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionIntro
          eyebrow="Operational depth"
          title="High-Stakes Capabilities"
          copy="Strategy, design, and engineering for product systems that need clarity, security, and dependable execution from day one."
        />
        <div className="mt-12 grid gap-5 md:grid-cols-2">
          {capabilities.map((capability) => (
            <article
              key={capability.title}
              className="rounded-lg border border-white/10 bg-[var(--panel)] p-6 transition hover:border-[var(--signal)]/40"
            >
              <p className="font-mono text-xs uppercase tracking-[0.22em] text-[var(--signal)]">
                {capability.eyebrow}
              </p>
              <h3 className="mt-5 text-2xl font-semibold text-white">
                {capability.title}
              </h3>
              <p className="mt-4 leading-7 text-zinc-400">
                {capability.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Domains() {
  return (
    <section
      id="industries"
      className="border-y border-white/10 bg-[var(--panel)] px-4 py-24 sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-7xl">
        <SectionIntro
          eyebrow="Priority sectors"
          title="Operational Domains"
          copy="Sketchmonk is built for teams operating in complex environments, with priority focus on defence, cyber security, AI, and robotics."
        />
        <div className="mt-12 grid gap-10 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.22em] text-zinc-500">
              Priority 1
            </p>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              {priorityDomains.map((domain) => (
                <div
                  key={domain}
                  className="rounded-lg border border-[var(--signal)]/25 bg-[#0f1516] p-5"
                >
                  <p className="text-xl font-semibold text-white">{domain}</p>
                </div>
              ))}
            </div>
          </div>
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.22em] text-zinc-500">
              Priority 2
            </p>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              {secondaryDomains.map((domain) => (
                <div
                  key={domain}
                  className="border border-white/10 bg-white/[0.03] p-4 text-zinc-300"
                >
                  {domain}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Proof() {
  return (
    <section id="work" className="px-4 py-24 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionIntro
          eyebrow="Named signals"
          title="Featured Proof"
          copy="A concise first public proof layer across high-stakes and enterprise product work, written with care where project details are sensitive."
        />
        <div className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {proofCards.map((card) => (
            <article
              key={`${card.client}-${card.title}`}
              className="rounded-lg border border-white/10 bg-[var(--panel)] p-6"
            >
              <div className="flex flex-col items-start justify-between gap-4 sm:flex-row">
                <div>
                  <p className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--signal)]">
                    {card.client}
                  </p>
                  <p className="mt-2 text-sm text-zinc-500">{card.sector}</p>
                </div>
                <span className="border border-white/10 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.16em] text-zinc-400">
                  {card.signal}
                </span>
              </div>
              <h3 className="mt-8 text-2xl font-semibold text-white">
                {card.title}
              </h3>
              <p className="mt-4 leading-7 text-zinc-400">
                {card.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Automation() {
  return (
    <section
      id="ai-automation"
      className="command-grid border-y border-white/10 bg-[var(--panel-strong)] px-4 py-24 sm:px-6 lg:px-8"
    >
      <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.85fr_1.15fr]">
        <SectionIntro
          eyebrow="AI operations"
          title="AI Automation Layer"
          copy="We connect private intelligence, process logic, reporting, and enterprise systems into workflows that help teams move faster without losing control."
        />
        <div className="grid gap-4 sm:grid-cols-2">
          {automationItems.map((item, index) => (
            <div
              key={item}
              className="rounded-lg border border-white/10 bg-black/25 p-5"
            >
              <p className="font-mono text-xs text-[var(--steel)]">
                AUTO-{String(index + 1).padStart(2, "0")}
              </p>
              <p className="mt-5 text-xl font-semibold text-white">{item}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Testimonials() {
  return (
    <section id="testimonials" className="px-4 py-24 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionIntro
          eyebrow="Client trust"
          title="Testimonials"
          copy="Direct client words from long-term partnerships, product delivery, and responsive execution across Sketchmonk engagements."
        />
        <div className="mt-12 grid gap-5 md:grid-cols-2">
          {testimonials.map((testimonial) => (
            <figure
              key={testimonial.person}
              className="rounded-lg border border-white/10 bg-[var(--panel)] p-6"
            >
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--signal)]">
                {testimonial.label}
              </p>
              <blockquote className="mt-6 text-xl leading-8 text-white">
                &ldquo;{testimonial.quote}&rdquo;
              </blockquote>
              <figcaption className="mt-8 border-t border-white/10 pt-5">
                <p className="font-semibold text-white">{testimonial.person}</p>
                <p className="mt-1 text-sm text-zinc-500">
                  {testimonial.role}
                </p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

function Engagement() {
  return (
    <section className="border-y border-white/10 bg-[var(--panel)] px-4 py-24 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionIntro
          eyebrow="How we engage"
          title="Engagement Model"
          copy="A structured path from strategic discovery through design, engineering, deployment, and operational support."
        />
        <div className="mt-12 grid gap-4 lg:grid-cols-5">
          {engagementSteps.map((step, index) => (
            <div
              key={step}
              className="rounded-lg border border-white/10 bg-black/20 p-5"
            >
              <p className="font-mono text-xs text-[var(--signal)]">
                STEP {String(index + 1).padStart(2, "0")}
              </p>
              <p className="mt-6 text-lg font-semibold text-white">{step}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function FinalCta() {
  return (
    <section id="contact" className="px-4 py-24 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl border border-[var(--signal)]/30 bg-[rgba(223,241,64,0.06)] p-8 sm:p-10 lg:p-14">
        <p className="font-mono text-xs font-semibold uppercase tracking-[0.28em] text-[var(--signal)]">
          Strategic consultation
        </p>
        <div className="mt-6 grid gap-8 lg:grid-cols-[1fr_auto] lg:items-end">
          <div>
            <h2 className="max-w-4xl text-4xl font-semibold leading-tight text-white sm:text-5xl">
              Bring us the system that has to work.
            </h2>
            <p className="mt-5 max-w-2xl text-lg leading-8 text-zinc-300">
              We will map the opportunity, identify the product path, and
              define the first deployable version.
            </p>
          </div>
          <a
            href="mailto:hello@sketchmonk.com?subject=Strategic%20consultation"
            className="border border-[var(--signal)] bg-[var(--signal)] px-6 py-4 text-center text-sm font-semibold uppercase tracking-[0.18em] text-black transition hover:bg-transparent hover:text-[var(--signal)]"
          >
            Book a strategic consultation
          </a>
        </div>
      </div>
    </section>
  );
}

function SectionIntro({
  eyebrow,
  title,
  copy,
}: {
  eyebrow: string;
  title: string;
  copy: string;
}) {
  return (
    <div className="max-w-3xl">
      <p className="font-mono text-xs font-semibold uppercase tracking-[0.26em] text-[var(--signal)]">
        {eyebrow}
      </p>
      <h2 className="mt-4 text-4xl font-semibold tracking-normal text-white sm:text-5xl">
        {title}
      </h2>
      <p className="mt-5 text-lg leading-8 text-zinc-400">{copy}</p>
    </div>
  );
}

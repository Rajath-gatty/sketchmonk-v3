import { trustLogos } from "../content";

export function HeroSection() {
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
              className="border border-[var(--signal)] bg-[var(--signal)] px-6 py-4 text-center text-sm font-semibold uppercase tracking-[0.18em] text-white transition hover:bg-transparent hover:text-[var(--signal)]"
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

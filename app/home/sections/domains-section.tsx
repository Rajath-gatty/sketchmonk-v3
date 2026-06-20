import { SectionIntro } from "../../components/page-sections";
import { priorityDomains, secondaryDomains } from "../content";

export function DomainsSection() {
  return (
    <section
      id="industries"
      className="border-y border-white/10 bg-[var(--panel)] px-4 py-24 sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-7xl">
        <SectionIntro
          eyebrow="Operational sectors"
          title="Operational Domains"
          copy="Sketchmonk is built for teams operating in complex environments across defence, cyber security, AI, robotics, industrial systems, and enterprise platforms."
        />
        <div className="mt-12 grid gap-10 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.22em] text-zinc-500">
              High-stakes systems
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
              Enterprise systems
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

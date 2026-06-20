import { SectionIntro } from "../../components/page-sections";
import { capabilities } from "../content";

export function CapabilitiesSection() {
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

import { SectionIntro } from "../../components/page-sections";
import { automationItems } from "../content";

export function AutomationSection() {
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

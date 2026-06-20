import { SectionIntro } from "../../components/page-sections";
import { engagementSteps } from "../content";

export function EngagementSection() {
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

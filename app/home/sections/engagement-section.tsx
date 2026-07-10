import { company } from "../../content/site";
import { engagementSteps } from "../content";

export function EngagementSection() {
  return (
    <section className="bg-[#e8e8e5] pt-12 pb-20 text-[#20202c] lg:pt-16 lg:pb-24">
      <div className="site-container">
        <div className="grid gap-8 border-t border-[#20202c]/28 pt-7 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            {/* <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[var(--signal-contrast)]">
              How we engage
            </p> */}
            <h2 className="premium-reveal mt-5 text-4xl font-normal leading-[1.06] tracking-tight text-[#20202c] sm:text-6xl">
              How We Build
            </h2>
          </div>
          <p className="premium-reveal premium-delay-1 max-w-2xl text-lg leading-8 text-[#55555b] lg:pt-12">
            We map the mission, define the product path, and deliver the first
            deployable system
          </p>
        </div>

        <div className="premium-stagger mt-14 grid border-y border-[#20202c]/16 lg:grid-cols-5">
          {engagementSteps.map((step, index) => (
            <div
              key={step}
              className="interactive-card premium-sheen motion-press group min-h-56 border-b border-[#20202c]/16 bg-[#f0f0ef] p-5 transition duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-[#f7f7f4] lg:border-b-0 lg:border-r lg:border-[#20202c]/16 lg:last:border-r-0"
            >
              <p className="text-sm text-[#20202c]/48">/0.{index + 1}</p>
              <p className="mt-28 text-xl font-normal leading-tight text-[#20202c] transition-transform duration-500 group-hover:translate-x-1">
                {step}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-10 flex justify-center">
          <a
            href={`mailto:${company.email}?subject=Strategic%20consultation`}
            className="interactive-lift motion-press border border-[#20202c] bg-[#20202c] px-7 py-4 text-center text-sm font-semibold uppercase tracking-[0.18em] text-[#f4f4f1] transition duration-300 hover:bg-transparent hover:text-[#20202c]"
          >
            Get Started
          </a>
        </div>
      </div>
    </section>
  );
}

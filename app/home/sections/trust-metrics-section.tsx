import { metrics } from "../content";

export function TrustMetricsSection() {
  return (
    <section className="bg-[#e8e8e5] pt-12 pb-16 text-[#20202c] lg:pt-16 lg:pb-20">
      <div className="site-container">
        <div className="grid gap-8 border-t border-[#20202c]/28 pt-7 lg:grid-cols-[0.65fr_1.35fr]">
          <div>
            {/* <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[var(--signal-contrast)]">
              Company facts
            </p> */}
            <h2 className="premium-reveal mt-5 max-w-xl text-3xl font-normal leading-tight tracking-tight text-[#20202c] sm:text-5xl">
              Proven
              <br /> Trusted
              <br /> Deployed
            </h2>
          </div>
          <div className="premium-stagger grid border border-[#20202c]/16 sm:grid-cols-2 lg:grid-cols-5">
            {metrics.map((metric) => (
              <div
                key={metric.label}
                className="interactive-card signal-tile min-h-44 border-b border-[#20202c]/16 bg-[#f0f0ef] p-5 sm:border-r sm:border-[#20202c]/16 sm:[&:nth-child(2n)]:border-r-0 lg:border-b-0 lg:[&:nth-child(2n)]:border-r lg:last:border-r-0"
              >
                <p className="text-4xl font-normal tracking-tight text-[#20202c]">
                  {metric.value}
                </p>
                <p className="mt-8 text-sm leading-6 text-[#68686d]">
                  {metric.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

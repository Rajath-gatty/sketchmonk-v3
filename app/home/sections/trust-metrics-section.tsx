import { metrics } from "../content";

export function TrustMetricsSection() {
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

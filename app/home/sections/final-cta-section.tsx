export function FinalCtaSection() {
  return (
    <section id="contact" className="px-4 py-24 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl border border-[var(--signal)]/30 bg-[var(--signal-soft)] p-8 sm:p-10 lg:p-14">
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
            className="border border-[var(--signal)] bg-[var(--signal)] px-6 py-4 text-center text-sm font-semibold uppercase tracking-[0.18em] text-white transition hover:bg-transparent hover:text-[var(--signal)]"
          >
            Book a strategic consultation
          </a>
        </div>
      </div>
    </section>
  );
}

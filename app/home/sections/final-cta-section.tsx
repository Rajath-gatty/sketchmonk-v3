export function FinalCtaSection() {
  return (
    <section
      id="contact"
      className="bg-[#e8e8e5] pt-0 pb-24 text-[#20202c] lg:pb-28"
    >
      <div className="site-container border-t border-[#20202c]/28 pt-7">
        {/* <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[#6843e6]">
          Strategic consultation
        </p> */}
        <div className="mt-6 grid gap-10 bg-[#20202c] p-7 text-[#f4f4f1] sm:p-10 lg:grid-cols-[1fr_auto] lg:items-end lg:p-14">
          <div>
            <h2 className="max-w-4xl text-4xl font-normal leading-tight tracking-tight sm:text-6xl">
              Build with us. Deploy with us. Win with us.
            </h2>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-[#d4d4d0]">
              {` We don't deliver projects and walk away. We build with you, inside
              your mission.`}
            </p>
          </div>
          <a
            href="mailto:hello@sketchmonk.com?subject=Strategic%20consultation"
            className="interactive-lift border border-[#f4f4f1]/70 bg-[#f4f4f1] px-6 py-4 text-center text-sm font-semibold uppercase tracking-[0.18em] text-[#20202c] transition duration-300 hover:bg-transparent hover:text-[#f4f4f1]"
          >
            Book a strategic consultation
          </a>
        </div>
      </div>
    </section>
  );
}

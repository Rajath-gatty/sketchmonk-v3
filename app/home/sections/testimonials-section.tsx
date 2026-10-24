import { testimonials } from "../content";

export function TestimonialsSection() {
  return (
    <section id="testimonials" className="bg-[#e8e8e5] py-24 text-[#20202c]">
      <div className="site-container">
        <div className="grid gap-8 border-t border-[#20202c]/28 pt-7 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[var(--signal-contrast)]">
              Client trust
            </p>
            <h2 className="mt-5 text-4xl font-normal leading-[1.06] tracking-tight text-[#20202c] sm:text-6xl">
              Testimonials
            </h2>
          </div>
          <p className="max-w-2xl text-lg leading-8 text-[#55555b] lg:pt-12">
            Direct client words from long-term partnerships, product delivery,
            and responsive execution across Sketchmonk engagements.
          </p>
        </div>

        <div className="mt-14 grid border-y border-[#20202c]/16 md:grid-cols-2">
          {testimonials.map((testimonial) => (
            <figure
              key={testimonial.person}
              className="relative flex min-h-80 flex-col justify-between overflow-hidden border-b border-[#20202c]/16 bg-[#f0f0ef] p-6 md:border-r md:border-[#20202c]/16 md:[&:nth-child(2n)]:border-r-0 md:[&:nth-last-child(-n+2)]:border-b-0"
              style={{
                clipPath:
                  "polygon(0 0, calc(100% - 2.5rem) 0, 100% 2.5rem, 100% 100%, 0 100%)",
              }}
            >
              <div
                className="pointer-events-none absolute right-0 top-0 h-10 w-10 bg-[#e8e8e5]"
                style={{ clipPath: "polygon(100% 0, 0 0, 100% 100%)" }}
              />
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[var(--signal-contrast)]">
                  {"label" in testimonial ? testimonial.label : null}
                </p>
                <blockquote className="mt-10 max-w-xl text-2xl font-normal leading-tight text-[#20202c]">
                  &ldquo;{testimonial.quote}&rdquo;
                </blockquote>
              </div>
              <figcaption className="mt-10 border-t border-[#20202c]/12 pt-5">
                <p className="font-medium text-[#20202c]">
                  {testimonial.person}
                </p>
                <p className="mt-1 text-sm text-[#68686d]">{testimonial.role}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

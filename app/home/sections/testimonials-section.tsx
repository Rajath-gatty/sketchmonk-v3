import { SectionIntro } from "../../components/page-sections";
import { testimonials } from "../content";

export function TestimonialsSection() {
  return (
    <section id="testimonials" className="px-4 py-24 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionIntro
          eyebrow="Client trust"
          title="Testimonials"
          copy="Direct client words from long-term partnerships, product delivery, and responsive execution across Sketchmonk engagements."
        />
        <div className="mt-12 grid gap-5 md:grid-cols-2">
          {testimonials.map((testimonial) => (
            <figure
              key={testimonial.person}
              className="rounded-lg border border-white/10 bg-[var(--panel)] p-6"
            >
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--signal)]">
                {testimonial.label}
              </p>
              <blockquote className="mt-6 text-xl leading-8 text-white">
                &ldquo;{testimonial.quote}&rdquo;
              </blockquote>
              <figcaption className="mt-8 border-t border-white/10 pt-5">
                <p className="font-semibold text-white">{testimonial.person}</p>
                <p className="mt-1 text-sm text-zinc-500">
                  {testimonial.role}
                </p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

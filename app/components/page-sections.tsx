import Link from "next/link";
import type { NumberStat } from "../content/industries";

type Card = {
  eyebrow?: string;
  title: string;
  description: string;
  href?: string;
  tags?: string[];
};

export function PageShell({ children }: { children: React.ReactNode }) {
  return (
    <main className="min-h-screen overflow-hidden bg-[#e8e8e5] pt-24 text-[#20202c]">
      {children}
    </main>
  );
}

export function PageHero({
  eyebrow,
  title,
  copy,
}: {
  eyebrow: string;
  title: string;
  copy: string;
}) {
  return (
    <section className="page-hero-band bg-[#e8e8e5] text-[#20202c]">
      <div className="site-container border-t border-[#20202c]/28 pt-7">
        <p className="premium-reveal text-xs font-semibold uppercase tracking-[0.28em] text-[var(--signal-contrast)]">
          {eyebrow}
        </p>
        <h1 className="premium-reveal premium-delay-1 mt-6 max-w-6xl text-5xl font-normal leading-[0.98] tracking-tight text-[#20202c] sm:text-6xl lg:text-[5.4rem]">
          {title}
        </h1>
        <p className="premium-reveal premium-delay-2 mt-8 max-w-3xl text-lg leading-8 text-[#55555b] sm:text-xl">
          {copy}
        </p>
      </div>
    </section>
  );
}

export function SectionIntro({
  eyebrow,
  title,
  copy,
}: {
  eyebrow: string;
  title: string;
  copy: string;
}) {
  return (
    <div className="max-w-3xl">
      <p className="premium-reveal text-xs font-semibold uppercase tracking-[0.26em] text-[var(--signal-contrast)]">
        {eyebrow}
      </p>
      <h2 className="premium-reveal premium-delay-1 mt-5 text-4xl font-normal leading-[1.06] tracking-tight text-[#20202c] sm:text-6xl">
        {title}
      </h2>
      <p className="premium-reveal premium-delay-2 mt-6 text-lg leading-8 text-[#55555b]" dangerouslySetInnerHTML={{ __html: copy }}>
      </p>
    </div>
  );
}

export function CardGrid({ cards }: { cards: Card[] }) {
  return (
    <div className="grid border-y border-[#20202c]/16 md:grid-cols-2 xl:grid-cols-3">
      {cards.map((card) => {
        const itemClassName =
          "interactive-card premium-sheen motion-press group relative block h-full min-h-72 overflow-hidden border-b border-[#20202c]/16 bg-[#f0f0ef] p-6 transition duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-[#f7f7f4] md:border-r md:border-[#20202c]/16 md:[&:nth-child(2n)]:border-r-0 xl:[&:nth-child(2n)]:border-r xl:[&:nth-child(3n)]:border-r-0";

        const content = (
          <>
            {card.eyebrow ? (
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[var(--signal-contrast)]">
                {card.eyebrow}
              </p>
            ) : null}
            <h3 className="mt-12 text-2xl font-normal leading-tight text-[#20202c]">
              {card.title}
            </h3>
            <p className="mt-5 leading-7 text-[#626268]">{card.description}</p>
            {card.tags?.length ? (
              <div className="mt-6 flex flex-wrap gap-2">
                {card.tags.map((tag) => (
                  <span
                    key={tag}
                    className="border border-[#20202c]/12 px-3 py-2 text-xs leading-none text-[#20202c]/64"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            ) : null}
            {card.href ? (
              <span className="premium-arrow mt-8 inline-block text-sm text-[#20202c]/38 transition duration-500 group-hover:text-[var(--signal-contrast)]">
                -&gt;
              </span>
            ) : null}
          </>
        );

        return card.href ? (
          <Link key={card.href} href={card.href} className={itemClassName}>
            {content}
          </Link>
        ) : (
          <article key={card.title} className={itemClassName}>
            {content}
          </article>
        );
      })}
    </div>
  );
}

export function NumbersGrid({ numbers }: { numbers: NumberStat[] }) {
  if (!numbers.length) return null;

  const [hero, ...rest] = numbers;

  return (
    <div className="premium-stagger">
      {/* Hero stat — full width */}
      <article className="border-t border-[#20202c]/16 pb-10 pt-6">
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#55555b]">
          {hero.label}
        </p>
        <p className="mt-4 text-5xl font-semibold leading-[1.05] tracking-tight text-[#20202c] sm:text-7xl lg:text-[5.6rem]">
          {hero.value}
        </p>
        <p className="mt-4 text-base leading-7 text-[#55555b]">
          {hero.description}
        </p>
      </article>

      {/* Remaining stats — 2-column grid */}
      <div className="grid gap-x-6 sm:grid-cols-2">
        {rest.map((stat) => (
          <article
            key={stat.label}
            className="border-t border-[#20202c]/16 pb-10 pt-6"
          >
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#55555b]">
              {stat.label}
            </p>
            <p className="mt-4 text-4xl font-semibold leading-[1.08] tracking-tight text-[#20202c] sm:text-5xl lg:text-6xl">
              {stat.value}
            </p>
            <p className="mt-4 text-base leading-7 text-[#55555b]">
              {stat.description}
            </p>
          </article>
        ))}
      </div>
    </div>
  );
}

export function FaqBlock({
  faqs,
}: {
  faqs: { question: string; answer: string }[];
}) {
  return (
    <div className="grid border-y border-[#20202c]/16 md:grid-cols-3">
      {faqs.map((faq) => (
        <article
          key={faq.question}
          className="signal-tile min-h-56 border-b border-[#20202c]/16 bg-[#f0f0ef] p-6 md:border-r md:border-[#20202c]/16 md:[&:nth-child(3n)]:border-r-0"
        >
          <h3 className="text-xl font-normal leading-tight text-[#20202c]">
            {faq.question}
          </h3>
          <p className="mt-8 leading-7 text-[#626268]">{faq.answer}</p>
        </article>
      ))}
    </div>
  );
}

export function RelatedLinks({
  title,
  links,
}: {
  title: string;
  links: { label: string; href: string }[];
}) {
  return (
    <section className="section-band-tight bg-[#e8e8e5] text-[#20202c]">
      <div className="site-container border-t border-[#20202c]/28 pt-7">
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[var(--signal-contrast)]">
          {title}
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="interactive-lift motion-press premium-sheen border border-[#20202c]/18 bg-[#f0f0ef] px-4 py-3 text-sm text-[#20202c] transition duration-300 hover:border-[var(--signal-contrast)] hover:text-[var(--signal-contrast)]"
            >
              {link.label}
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

export type CtaQuestionnaire = {
  title: string;
  copy: string;
  href: string;
  label: string;
};

const ctaButtonClassName =
  "interactive-lift motion-press border border-[#f4f4f1]/70 bg-[#f4f4f1] px-6 py-4 text-center text-sm font-semibold uppercase tracking-[0.18em] text-[#20202c] transition duration-300 hover:bg-transparent hover:text-[#f4f4f1]";

export function FinalCta({
  eyebrow,
  title = "Build with us. Deploy with us. Win with us",
  copy = "We don't deliver projects and walk away. We build with you, inside your mission.",
  ctaLabel = "Book a strategic consultation",
  service,
  questionnaire,
}: {
  eyebrow?: string;
  title?: string;
  copy?: string;
  ctaLabel?: string;
  // Pre-selects this service in the contact form
  service?: string;
  // Splits the band in two: the screening questionnaire on the left, the
  // strategic consultation on the right
  questionnaire?: CtaQuestionnaire;
} = {}) {
  const contactHref = service
    ? `/contact-us?service=${encodeURIComponent(service)}`
    : "/contact-us";

  if (questionnaire) {
    return (
      <section
        id="contact"
        className="section-cta-band bg-[#e8e8e5] text-[#20202c]"
      >
        <div className="site-container border-t border-[#20202c]/28 pt-7">
          <div className="premium-sheen premium-reveal mt-6 grid bg-[#20202c] text-[#f4f4f1] lg:grid-cols-2">
            <div className="flex flex-col border-b border-[#f4f4f1]/16 p-7 sm:p-10 lg:border-b-0 lg:border-r lg:p-14">
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[var(--signal)]">
                Technical screening
              </p>
              <h2 className="mt-6 max-w-xl text-3xl font-normal leading-tight tracking-tight sm:text-5xl">
                {questionnaire.title}
              </h2>
              <p className="mt-6 mb-10 max-w-xl text-lg leading-8 text-[#d4d4d0]">
                {questionnaire.copy}
              </p>
              <Link
                href={questionnaire.href}
                className={`${ctaButtonClassName} mt-auto self-start`}
              >
                {questionnaire.label}
              </Link>
            </div>
            <div className="flex flex-col p-7 sm:p-10 lg:p-14">
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[var(--signal)]">
                Talk to us
              </p>
              <h2 className="mt-6 max-w-xl text-3xl font-normal leading-tight tracking-tight sm:text-5xl">
                Book a strategic consultation
              </h2>
              <p className="mt-6 mb-10 max-w-xl text-lg leading-8 text-[#d4d4d0]">
                {copy}
              </p>
              <Link
                href={contactHref}
                className={`${ctaButtonClassName} mt-auto self-start`}
              >
                Book a call
              </Link>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section
      id="contact"
      className="section-cta-band bg-[#e8e8e5] text-[#20202c]"
    >
      <div className="site-container border-t border-[#20202c]/28 pt-7">
        <div className="premium-sheen premium-reveal mt-6 grid gap-10 bg-[#20202c] p-7 text-[#f4f4f1] sm:p-10 lg:grid-cols-[1fr_auto] lg:items-end lg:p-14">
          <div>
            {eyebrow ? (
              <p className="mb-6 text-xs font-semibold uppercase tracking-[0.24em] text-[var(--signal)]">
                {eyebrow}
              </p>
            ) : null}
            <h2 className="max-w-4xl text-4xl font-normal leading-tight tracking-tight sm:text-6xl">
              {title}
            </h2>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-[#d4d4d0]">
              {copy}
            </p>
          </div>
          <Link href={contactHref} className={ctaButtonClassName}>
            {ctaLabel}
          </Link>
        </div>
      </div>
    </section>
  );
}

export function JsonLd({ data }: { data: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

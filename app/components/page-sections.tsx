import Link from "next/link";
import { company } from "../content/site";

type Card = {
  eyebrow?: string;
  title: string;
  description: string;
  href?: string;
};

export function PageShell({ children }: { children: React.ReactNode }) {
  return (
    <main className="min-h-screen overflow-hidden bg-background pt-16 text-foreground">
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
    <section className="command-grid border-b border-white/10 px-4 py-24 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <p className="font-mono text-xs font-semibold uppercase tracking-[0.28em] text-[var(--signal)]">
          {eyebrow}
        </p>
        <h1 className="mt-5 max-w-5xl text-5xl font-semibold leading-[0.95] tracking-normal text-white sm:text-6xl">
          {title}
        </h1>
        <p className="mt-7 max-w-3xl text-lg leading-8 text-zinc-300 sm:text-xl">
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
      <p className="font-mono text-xs font-semibold uppercase tracking-[0.26em] text-[var(--signal)]">
        {eyebrow}
      </p>
      <h2 className="mt-4 text-4xl font-semibold tracking-normal text-white sm:text-5xl">
        {title}
      </h2>
      <p className="mt-5 text-lg leading-8 text-zinc-400">{copy}</p>
    </div>
  );
}

export function CardGrid({ cards }: { cards: Card[] }) {
  return (
    <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
      {cards.map((card) => {
        const content = (
          <article className="h-full rounded-lg border border-white/10 bg-[var(--panel)] p-6 transition hover:border-[var(--signal)]/40">
            {card.eyebrow ? (
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--signal)]">
                {card.eyebrow}
              </p>
            ) : null}
            <h3 className="mt-5 text-2xl font-semibold text-white">
              {card.title}
            </h3>
            <p className="mt-4 leading-7 text-zinc-400">{card.description}</p>
          </article>
        );

        return card.href ? (
          <Link key={card.href} href={card.href}>
            {content}
          </Link>
        ) : (
          <div key={card.title}>{content}</div>
        );
      })}
    </div>
  );
}

export function FaqBlock({
  faqs,
}: {
  faqs: { question: string; answer: string }[];
}) {
  return (
    <div className="grid gap-4 md:grid-cols-2">
      {faqs.map((faq) => (
        <article
          key={faq.question}
          className="rounded-lg border border-white/10 bg-[var(--panel)] p-6"
        >
          <h3 className="text-xl font-semibold text-white">{faq.question}</h3>
          <p className="mt-4 leading-7 text-zinc-400">{faq.answer}</p>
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
    <section className="border-y border-white/10 bg-[var(--panel)] px-4 py-16 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <p className="font-mono text-xs uppercase tracking-[0.22em] text-zinc-500">
          {title}
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="border border-white/10 px-4 py-3 text-sm text-zinc-300 transition hover:border-[var(--signal)] hover:text-white"
            >
              {link.label}
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

export function FinalCta() {
  return (
    <section className="px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl border border-[var(--signal)]/30 bg-[rgba(223,241,64,0.06)] p-8 sm:p-10 lg:p-14">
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
            href={`mailto:${company.email}?subject=Strategic%20consultation`}
            className="border border-[var(--signal)] bg-[var(--signal)] px-6 py-4 text-center text-sm font-semibold uppercase tracking-[0.18em] text-black transition hover:bg-transparent hover:text-[var(--signal)]"
          >
            Book a strategic consultation
          </a>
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


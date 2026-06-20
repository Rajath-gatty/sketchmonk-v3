import { SectionIntro } from "../../components/page-sections";
import { proofCards } from "../content";

export function ProofSection() {
  return (
    <section id="work" className="px-4 py-24 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionIntro
          eyebrow="Client work"
          title="Built with teams in demanding domains."
          copy="Selected work across defence-sector systems, robotics, fintech, healthcare, industrial operations, and enterprise platforms."
        />
        <div className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {proofCards.map((card) => (
            <article
              key={`${card.client}-${card.title}`}
              className="rounded-lg border border-white/10 bg-[var(--panel)] p-6"
            >
              <div className="flex flex-col items-start justify-between gap-4 sm:flex-row">
                <div>
                  <p className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--signal)]">
                    {card.client}
                  </p>
                  <p className="mt-2 text-sm text-zinc-500">{card.sector}</p>
                </div>
                <span className="border border-white/10 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.16em] text-zinc-400">
                  {card.signal}
                </span>
              </div>
              <h3 className="mt-8 text-2xl font-semibold text-white">
                {card.title}
              </h3>
              <p className="mt-4 leading-7 text-zinc-400">
                {card.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

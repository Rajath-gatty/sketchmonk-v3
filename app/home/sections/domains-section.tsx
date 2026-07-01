import { priorityDomains, secondaryDomains } from "../content";

export function DomainsSection() {
  const domains = [...priorityDomains, ...secondaryDomains];

  return (
    <section id="industries" className="bg-[#e8e8e5] py-24 text-[#20202c]">
      <div className="site-container">
        <div className="grid gap-8 border-t border-[#20202c]/28 pt-7 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[#6843e6]">
              Offerings
            </p>
            <h2 className="mt-5 max-w-2xl text-4xl font-normal leading-[1.06] tracking-tight text-[#20202c] sm:text-6xl">
              Product systems for operational domains.
            </h2>
          </div>
          <p className="max-w-2xl text-lg leading-8 text-[#55555b] lg:pt-12">
            Defence, cyber security, AI automation, robotics, industrial
            systems, and enterprise platforms share one requirement: the
            interface has to make complex work legible.
          </p>
        </div>
        <div className="mt-14 grid border-y border-[#20202c]/16 sm:grid-cols-2 lg:grid-cols-5">
          {domains.map((domain, index) => (
            <div
              key={domain}
              className="group min-h-48 border-b border-[#20202c]/16 bg-[#f0f0ef] p-5 transition duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-[#f7f7f4] sm:border-r sm:border-[#20202c]/16 lg:[&:nth-child(5n)]:border-r-0 lg:[&:nth-last-child(-n+5)]:border-b-0"
            >
              <p className="text-sm text-[#20202c]/48">
                {String(index + 1).padStart(2, "0")}
              </p>
              <p className="mt-14 flex items-start justify-between gap-4 text-xl font-normal leading-tight text-[#20202c]">
                {domain}
                <span className="text-[#20202c]/34 transition duration-500 group-hover:translate-x-1 group-hover:text-[#6843e6]">
                  -&gt;
                </span>
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

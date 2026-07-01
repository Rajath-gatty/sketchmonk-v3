import Image from "next/image";
import Link from "next/link";
import { company, footerLinkGroups, primaryNav } from "../content/site";

export function SiteNav() {
  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div className="bg-[#1c2022] text-sm text-zinc-200">
        <div className="site-container flex h-12 items-center justify-between">
          <Link
            href="/solutions/ai-automation"
            className="underline-offset-4 hover:underline"
          >
            Read about Sketchmonk&apos;s AI automation programs
          </Link>
          <span className="text-xl leading-none text-zinc-500">×</span>
        </div>
      </div>
      <div className="site-container relative mt-4">
        <nav className="flex h-16 items-center justify-between rounded-lg border border-white/10 bg-[#101214]/88 px-4 shadow-2xl shadow-black/30 backdrop-blur-xl sm:px-6 lg:px-8">
          <BrandLogo priority />
          <div className="hidden items-center gap-8 text-[13px] text-zinc-300 lg:flex">
            {primaryNav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="border-b border-transparent pb-1 transition hover:border-white/60 hover:text-white"
              >
                {item.label}
              </Link>
            ))}
          </div>
          <SiteMenu />
        </nav>
      </div>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="border-t border-white/10 bg-[#030405] py-12">
      <div className="site-container grid gap-10 lg:grid-cols-[1fr_1.4fr]">
        <div>
          <BrandLogo size="footer" />
          <p className="mt-5 max-w-md text-sm leading-6 text-zinc-400">
            {company.description}
          </p>
          <p className="mt-5 font-mono text-xs uppercase tracking-[0.18em] text-zinc-500">
            {company.location}
          </p>
        </div>
        <div className="grid grid-cols-2 gap-x-5 gap-y-8 xl:grid-cols-5">
          {footerLinkGroups.map((group) => (
            <div key={group.title}>
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[var(--signal)]">
                {group.title}
              </p>
              <div className="mt-4 grid gap-3">
                {group.links.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="text-sm leading-5 text-zinc-400 transition hover:text-white"
                  >
                    {link.label}
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </footer>
  );
}

function SiteMenu() {
  return (
    <details className="group static">
      <summary
        aria-label="Open navigation menu"
        className="flex h-11 cursor-pointer list-none items-center gap-3 border border-white/15 px-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-zinc-200 transition hover:border-[var(--signal)] hover:text-white [&::-webkit-details-marker]:hidden"
      >
        <span className="hidden sm:inline">Menu</span>
        <span className="grid gap-1.5">
          <span className="h-px w-5 bg-white transition group-open:translate-y-[3px] group-open:rotate-45" />
          <span className="h-px w-5 bg-white transition group-open:opacity-0" />
          <span className="h-px w-5 bg-white transition group-open:-translate-y-[5px] group-open:-rotate-45" />
        </span>
      </summary>
      <div className="absolute left-0 right-0 top-[calc(100%+0.5rem)] border border-white/10 bg-[#050505]/96 p-5 shadow-2xl shadow-black/60 backdrop-blur-xl sm:p-7">
        <div className="grid gap-8 lg:grid-cols-[0.9fr_1fr_0.7fr]">
          <div>
            <p className="border-t border-white/25 pt-3 font-mono text-[10px] uppercase tracking-[0.22em] text-zinc-500">
              Navigation
            </p>
            <div className="mt-5 grid gap-1">
              {primaryNav.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="group/link flex items-center justify-between border-b border-white/10 py-3 text-2xl font-semibold tracking-normal text-zinc-100 transition hover:text-white sm:text-3xl"
                >
                  {item.label}
                  <span className="text-sm text-zinc-500 transition group-hover/link:text-[var(--signal)]">
                    /
                  </span>
                </Link>
              ))}
            </div>
          </div>
          <div>
            <p className="border-t border-white/25 pt-3 font-mono text-[10px] uppercase tracking-[0.22em] text-zinc-500">
              Focus areas
            </p>
            <div className="mt-5 grid grid-cols-2 gap-3">
              {["AI automation", "Defence systems", "Cyber security", "Robotics UX"].map(
                (item) => (
                  <span
                    key={item}
                    className="border border-white/10 bg-white/[0.03] px-3 py-4 text-sm font-semibold text-zinc-200"
                  >
                    {item}
                  </span>
                ),
              )}
            </div>
          </div>
          <div>
            <p className="border-t border-white/25 pt-3 font-mono text-[10px] uppercase tracking-[0.22em] text-zinc-500">
              Start
            </p>
            <p className="mt-5 text-sm leading-6 text-zinc-400">
              Bring the product, workflow, or operating system that has to work.
            </p>
            <a
              href={`mailto:${company.email}?subject=Strategic%20consultation`}
              className="mt-5 block border border-[var(--signal)] bg-[var(--signal)] px-4 py-3 text-center text-xs font-semibold uppercase tracking-[0.18em] text-white transition hover:bg-transparent hover:text-[var(--signal)]"
            >
              Book Consultation
            </a>
          </div>
        </div>
      </div>
    </details>
  );
}

function BrandLogo({
  priority = false,
  size = "nav",
}: {
  priority?: boolean;
  size?: "nav" | "footer";
}) {
  const iconSize = size === "footer" ? { width: 30, height: 36 } : { width: 25, height: 30 };
  const wordmarkSize =
    size === "footer" ? { width: 148, height: 20 } : { width: 119, height: 16 };

  return (
    <Link href="/" className="flex items-center gap-2.5 text-white">
      <Image
        src={company.logoIcon}
        alt=""
        width={iconSize.width}
        height={iconSize.height}
        priority={priority}
      />
      <Image
        src={company.logoWordmark}
        alt="Sketchmonk"
        width={wordmarkSize.width}
        height={wordmarkSize.height}
        priority={priority}
      />
    </Link>
  );
}


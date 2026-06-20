import Image from "next/image";
import Link from "next/link";
import { company, footerLinkGroups, primaryNav } from "../content/site";

export function SiteNav() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-[#030405]/80 backdrop-blur-xl">
      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <BrandLogo priority />
        <div className="hidden items-center gap-7 text-sm text-zinc-300 lg:flex">
          {primaryNav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="transition hover:text-white"
            >
              {item.label}
            </Link>
          ))}
        </div>
        <a
          href={`mailto:${company.email}?subject=Strategic%20consultation`}
          className="hidden border border-[var(--signal)] px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-[var(--signal)] transition hover:bg-[var(--signal)] hover:text-white lg:block"
        >
          Book Consultation
        </a>
        <MobileNav />
      </nav>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="border-t border-white/10 bg-[#030405] px-4 py-12 sm:px-6 lg:px-8">
      <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[1fr_1.4fr]">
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

function MobileNav() {
  return (
    <details className="group lg:hidden">
      <summary
        aria-label="Open navigation menu"
        className="flex h-11 w-11 cursor-pointer list-none items-center justify-center border border-white/15 transition hover:border-[var(--signal)] [&::-webkit-details-marker]:hidden"
      >
        <span className="grid gap-1.5">
          <span className="h-px w-5 bg-white transition group-open:translate-y-[3px] group-open:rotate-45" />
          <span className="h-px w-5 bg-white transition group-open:opacity-0" />
          <span className="h-px w-5 bg-white transition group-open:-translate-y-[5px] group-open:-rotate-45" />
        </span>
      </summary>
      <div className="fixed inset-x-0 top-16 border-b border-white/10 bg-[#030405]/95 px-4 py-5 shadow-2xl shadow-black/40 backdrop-blur-xl">
        <div className="mx-auto grid max-w-7xl gap-2">
          {primaryNav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="border border-white/10 px-4 py-3 text-sm font-semibold uppercase tracking-[0.14em] text-zinc-200 transition hover:border-[var(--signal)] hover:text-white"
            >
              {item.label}
            </Link>
          ))}
          <a
            href={`mailto:${company.email}?subject=Strategic%20consultation`}
            className="mt-2 border border-[var(--signal)] bg-[var(--signal)] px-4 py-3 text-center text-sm font-semibold uppercase tracking-[0.14em] text-white transition hover:bg-transparent hover:text-[var(--signal)]"
          >
            Book Consultation
          </a>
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


import Image from "next/image";
import Link from "next/link";
import { company, primaryNav, publicRoutes } from "../content/site";

export function SiteNav() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-[#030405]/80 backdrop-blur-xl">
      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-3 text-white">
          <Image
            src={company.logo}
            alt="Sketchmonk"
            width={132}
            height={28}
            priority
          />
        </Link>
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
          className="border border-[var(--signal)] px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-[var(--signal)] transition hover:bg-[var(--signal)] hover:text-black"
        >
          Book Consultation
        </a>
      </nav>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="border-t border-white/10 bg-[#030405] px-4 py-12 sm:px-6 lg:px-8">
      <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[1fr_1.4fr]">
        <div>
          <Image src={company.logo} alt="Sketchmonk" width={150} height={32} />
          <p className="mt-5 max-w-md text-sm leading-6 text-zinc-400">
            {company.description}
          </p>
          <p className="mt-5 font-mono text-xs uppercase tracking-[0.18em] text-zinc-500">
            {company.location}
          </p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {publicRoutes.slice(0, 21).map((route) => (
            <Link
              key={route}
              href={route}
              className="text-sm text-zinc-400 transition hover:text-white"
            >
              {route === "/" ? "Home" : route}
            </Link>
          ))}
        </div>
      </div>
    </footer>
  );
}


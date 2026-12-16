"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { X } from "lucide-react";
import {
  company,
  displayTelephone,
  footerLinkGroups,
  legalLinks,
  officeAddressLines,
  officeLocations,
  primaryNav,
  socialLinks,
  telephoneHref,
} from "../content/site";

export function SiteNav() {
  const pathname = usePathname();
  // The PHP2Shell landing page keeps the nav to just the logo and CTA
  const minimal = isActivePath(pathname, "/php2shell");

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      {pathname === "/" && <Php2ShellBanner />}
      <div className="site-container relative mt-4">
        <nav className="theme-nav flex h-16 items-center justify-between rounded-lg px-4 backdrop-blur-xl sm:px-6 lg:px-8">
          {/* Keep PHP2Shell visitors on the landing page */}
          <BrandLogo priority newTab={minimal} />
          {!minimal && (
            <div className="hidden items-center gap-8 text-[13px] lg:flex">
              {primaryNav.map((item) => {
                const active = isActivePath(pathname, item.href);

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className={`theme-link interactive-link border-b pb-1 transition ${
                      active ? "theme-link-active" : "border-transparent"
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </div>
          )}
          <div className="flex items-center gap-3">
            {/* On PHP2Shell the CTA jumps to the assessment form on the page */}
            <Link
              href={minimal ? "#assessment" : "/contact-us"}
              className={`theme-button interactive-lift px-5 py-3 text-xs font-semibold uppercase tracking-[0.16em] transition duration-300 ${
                minimal ? "inline-flex" : "hidden sm:inline-flex"
              }`}
            >
              Get Started
            </Link>
            {!minimal && <SiteMenu pathname={pathname} />}
          </div>
        </nav>
      </div>
    </header>
  );
}

// Closing the banner hides it for the rest of the browser session
const BANNER_DISMISSED_KEY = "php2shell-banner-dismissed";

function readBannerDismissed() {
  try {
    return sessionStorage.getItem(BANNER_DISMISSED_KEY) === "1";
  } catch {
    return false;
  }
}

// sessionStorage doesn't change under us, so there's nothing to subscribe to
const subscribeToNothing = () => () => {};

function Php2ShellBanner() {
  const [closed, setClosed] = useState(false);
  const dismissed = useSyncExternalStore(subscribeToNothing, readBannerDismissed, () => false);

  if (closed || dismissed) return null;

  const close = () => {
    setClosed(true);
    try {
      sessionStorage.setItem(BANNER_DISMISSED_KEY, "1");
    } catch {
      // Storage blocked: the banner comes back on the next page load
    }
  };

  return (
    <div className="relative bg-[#6e0f14] text-white">
      <div className="site-container flex items-center justify-between gap-3 py-2.5 pr-10 sm:justify-center sm:gap-4 sm:pr-12 sm:text-center">
        <p className="text-xs leading-5 sm:text-sm">
          Current PHP2Shell Vulnerability and how {company.name} can fix it
        </p>
        <Link
          href="/php2shell"
          className="interactive-lift motion-press shrink-0 border border-white bg-white px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#6e0f14] transition hover:bg-transparent hover:text-white"
        >
          Know More
        </Link>
      </div>
      <button
        type="button"
        onClick={close}
        aria-label="Close banner"
        className="absolute right-2 top-1/2 flex h-8 w-8 -translate-y-1/2 cursor-pointer items-center justify-center text-white/70 transition hover:text-white sm:right-4"
      >
        <X size={18} />
      </button>
    </div>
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
          <div className="mt-6 grid max-w-md gap-4">
            {officeLocations.map((office) => (
              <address key={office.label} className="not-italic">
                <p className="font-mono text-xs uppercase tracking-[0.18em] text-zinc-500">
                  {office.label}
                </p>
                {officeAddressLines(office).map((line) => (
                  <p key={line} className="mt-1 text-sm leading-6 text-zinc-400">
                    {line}
                  </p>
                ))}
                <a
                  href={telephoneHref(office.telephone)}
                  className="interactive-link mt-1 inline-block text-sm leading-6 text-zinc-400 transition hover:text-white"
                >
                  {displayTelephone(office.telephone)}
                </a>
              </address>
            ))}
          </div>
          <ul className="mt-6 flex flex-wrap gap-x-5 gap-y-2" aria-label="Sketchmonk elsewhere">
            {socialLinks.map((profile) => (
              <li key={profile.href}>
                <a
                  href={profile.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="interactive-link font-mono text-xs uppercase tracking-[0.18em] text-zinc-400 transition hover:text-white"
                >
                  {profile.label}
                </a>
              </li>
            ))}
          </ul>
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
                    className="interactive-link text-sm leading-5 text-zinc-400 transition hover:text-white"
                  >
                    {link.label}
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="site-container mt-10 flex flex-col gap-4 border-t border-white/10 pt-6 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs leading-5 text-zinc-500">
          &copy; <span suppressHydrationWarning>{new Date().getFullYear()}</span>{" "}
          {company.legalName}. All rights reserved.
        </p>
        <ul className="flex flex-wrap gap-x-6 gap-y-2" aria-label="Legal">
          {legalLinks.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className="interactive-link text-xs leading-5 text-zinc-400 transition hover:text-white"
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}

const focusAreas = [
  { label: "AI automation", href: "/solutions/ai-automation" },
  { label: "Defence systems", href: "/industries/defence" },
  { label: "Cyber security", href: "/solutions/cyber-security" },
  { label: "Robotics UX", href: "/industries/manufacturing" },
];

function SiteMenu({ pathname }: { pathname: string }) {
  const detailsRef = useRef<HTMLDetailsElement>(null);

  useEffect(() => {
    if (detailsRef.current) {
      detailsRef.current.open = false;
    }
  }, [pathname]);

  const handleLinkClick = () => {
    if (detailsRef.current) {
      detailsRef.current.open = false;
    }
  };

  return (
    <details ref={detailsRef} className="group static">
      <summary
        aria-label="Open navigation menu"
        className="theme-menu-button interactive-lift flex h-11 cursor-pointer list-none items-center gap-3 px-3 text-[11px] font-semibold uppercase tracking-[0.2em] transition [&::-webkit-details-marker]:hidden"
      >
        <span className="hidden sm:inline">Menu</span>
        <span className="grid gap-1.5">
          <span className="theme-menu-line h-px w-5 transition group-open:translate-y-[3px] group-open:rotate-45" />
          <span className="theme-menu-line h-px w-5 transition group-open:opacity-0" />
          <span className="theme-menu-line h-px w-5 transition group-open:-translate-y-[5px] group-open:-rotate-45" />
        </span>
      </summary>
      <div className="theme-panel absolute left-0 right-0 top-[calc(100%+0.5rem)] p-5 backdrop-blur-xl sm:p-7">
        <div className="grid gap-8 lg:grid-cols-[0.9fr_1fr_0.7fr]">
          <div>
            <p className="theme-rule border-t pt-3 text-[10px] font-semibold uppercase tracking-[0.22em] text-[var(--signal-contrast)]">
              Navigation
            </p>
            <div className="mt-5 grid gap-1">
              {primaryNav.map((item) => {
                const active = isActivePath(pathname, item.href);

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    onClick={handleLinkClick}
                    className={`theme-row group/link flex items-center justify-between border-b py-3 text-2xl font-normal tracking-tight transition hover:text-[var(--signal-contrast)] sm:text-3xl ${
                      active ? "text-[var(--signal-contrast)]" : ""
                    }`}
                  >
                    {item.label}
                    <span
                      className={`text-sm transition group-hover/link:text-[var(--signal-contrast)] ${
                        active ? "text-[var(--signal-contrast)]" : "theme-muted"
                      }`}
                    >
                      -&gt;
                    </span>
                  </Link>
                );
              })}
            </div>
          </div>
          <div>
            <p className="theme-rule border-t pt-3 text-[10px] font-semibold uppercase tracking-[0.22em] text-[var(--signal-contrast)]">
              Focus areas
            </p>
            <div className="mt-5 grid grid-cols-2 gap-3">
              {focusAreas.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={handleLinkClick}
                  className="theme-tile interactive-card px-3 py-4 text-sm font-medium transition hover:text-[var(--signal-contrast)]"
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </div>
          <div>
            <p className="theme-rule border-t pt-3 text-[10px] font-semibold uppercase tracking-[0.22em] text-[var(--signal-contrast)]">
              Start
            </p>
            <p className="theme-muted mt-5 text-sm leading-6">
              Bring the product, workflow, or operating system that has to work.
            </p>
            <Link
              href="/contact-us"
              className="theme-solid-button interactive-lift mt-5 block px-4 py-3 text-center text-xs font-semibold uppercase tracking-[0.18em] transition"
            >
              Get Started
            </Link>
          </div>
        </div>
      </div>
    </details>
  );
}

function BrandLogo({
  priority = false,
  size = "nav",
  newTab = false,
}: {
  priority?: boolean;
  size?: "nav" | "footer";
  newTab?: boolean;
}) {
  const iconSize =
    size === "footer" ? { width: 30, height: 36 } : { width: 25, height: 30 };
  const wordmarkSize =
    size === "footer" ? { width: 148, height: 20 } : { width: 119, height: 16 };
  const logoClassName = size === "nav" ? "theme-logo-image" : undefined;

  // Served as-is: the files are a couple of KB, and routing them through the
  // image optimizer made the nav logo depend on a cold transform on first visit
  return (
    <Link
      href="/"
      target={newTab ? "_blank" : undefined}
      rel={newTab ? "noopener noreferrer" : undefined}
      className="flex items-center gap-2.5 transition duration-300 hover:opacity-80"
    >
      {/* Decorative: the wordmark beside it carries the "Sketchmonk" alt text */}
      <Image
        src={company.logoIcon}
        alt=""
        width={iconSize.width}
        height={iconSize.height}
        loading={priority ? "eager" : "lazy"}
        fetchPriority={priority ? "high" : "auto"}
        unoptimized
        className={logoClassName}
      />
      <Image
        src={company.logoWordmark}
        alt="Sketchmonk"
        width={wordmarkSize.width}
        height={wordmarkSize.height}
        loading={priority ? "eager" : "lazy"}
        fetchPriority={priority ? "high" : "auto"}
        unoptimized
        className={logoClassName}
      />
    </Link>
  );
}

function isActivePath(pathname: string, href: string) {
  if (href === "/") {
    return pathname === href;
  }

  return pathname === href || pathname.startsWith(`${href}/`);
}

# Sketchmonk SEO/AIO Pages Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build crawlable SEO and AI-agent pages that reposition Sketchmonk as a mission-critical product engineering company with strong proof across AI automation, defence, cyber security, robotics, and enterprise systems.

**Architecture:** Centralize company, solution, project, industry, testimonial, and route metadata in shared content modules. Reuse a compact page shell and JSON-LD helpers across static App Router pages, while serving AI-agent markdown and XML/text resources from route handlers.

**Tech Stack:** Next.js 16 App Router, React 19, TypeScript, Tailwind CSS 4, static route handlers, JSON-LD script tags, no new dependencies.

---

## File Structure

- Create `app/content/site.ts`: canonical company facts, route list, nav links, contact data, logo paths, metrics, testimonials.
- Create `app/content/solutions.ts`: solution pages and FAQ data.
- Create `app/content/projects.ts`: project hub and project-detail data.
- Create `app/content/industries.ts`: industry hub and industry-detail data.
- Create `app/components/site-chrome.tsx`: shared `SiteNav`, footer, CTA, logo usage.
- Create `app/components/page-sections.tsx`: shared hero, section intro, card grids, FAQ, related links, JSON-LD renderer.
- Modify `app/page.tsx`: use shared nav/footer/logo and link to the new routes.
- Modify `app/layout.tsx`: add metadata base, logo/open graph image, alternate AI-resource links, Organization and WebSite JSON-LD.
- Create `app/solutions/page.tsx`.
- Create `app/solutions/[slug]/page.tsx`.
- Create `app/projects/page.tsx`.
- Create `app/projects/[slug]/page.tsx`.
- Create `app/industries/page.tsx`.
- Create `app/industries/[slug]/page.tsx`.
- Create `app/about/page.tsx`.
- Create `app/ai-content-index/page.tsx`.
- Create `app/llms.txt/route.ts`.
- Create `app/ai-services.md/route.ts`.
- Create `app/ai-portfolio.md/route.ts`.
- Create `app/ai-faq.md/route.ts`.
- Create `app/static-content.md/route.ts`.
- Create `app/sitemap.xml/route.ts`.
- Create `app/robots.txt/route.ts`.
- Modify `app/globals.css`: add small shared page utilities if needed for logo/nav/page layouts.

## Route Inventory

Initial human pages:

- `/`
- `/solutions`
- `/solutions/ai-automation`
- `/solutions/defence-systems`
- `/solutions/cyber-security`
- `/solutions/enterprise-platforms`
- `/projects`
- `/projects/drdo`
- `/projects/eventus`
- `/projects/anscer-robotics`
- `/projects/pocketbits`
- `/projects/cultfit`
- `/projects/quickdok`
- `/industries`
- `/industries/defence`
- `/industries/manufacturing`
- `/industries/retail`
- `/industries/healthcare`
- `/industries/fintech`
- `/about`
- `/ai-content-index`

Initial machine-readable resources:

- `/llms.txt`
- `/static-content.md`
- `/ai-services.md`
- `/ai-portfolio.md`
- `/ai-faq.md`
- `/sitemap.xml`
- `/robots.txt`

---

## Task 1: Shared Content Model

**Files:**
- Create: `app/content/site.ts`
- Create: `app/content/solutions.ts`
- Create: `app/content/projects.ts`
- Create: `app/content/industries.ts`
- Modify: `app/home/content.ts`

- [ ] **Step 1: Add canonical site data**

Create `app/content/site.ts` with:

```ts
export const siteUrl = "https://sketchmonk.com";

export const company = {
  name: "Sketchmonk",
  legalName: "SketchMonk",
  founded: "2011",
  location: "Bangalore, Karnataka, India",
  email: "sales@sketchmonk.com",
  phone: "+91-888-411-5206",
  address: "Salarpuria Tower, Hosur Road, Koramangala, Bangalore 560034, India",
  logo: "/logo.svg",
  logo3d: "/logo-3d.avif",
  description:
    "Sketchmonk is a mission-critical product engineering company building AI automation, defence-sector software interfaces, cyber security products, robotics dashboards, and secure enterprise platforms.",
};

export const metrics = [
  { value: "13+", label: "years building digital products" },
  { value: "300+", label: "clients served globally" },
  { value: "25+", label: "product, design, and engineering specialists" },
  { value: "4.8/5", label: "average client satisfaction" },
  { value: "60%", label: "repeat business" },
] as const;

export const primaryNav = [
  { label: "Solutions", href: "/solutions" },
  { label: "Projects", href: "/projects" },
  { label: "Industries", href: "/industries" },
  { label: "About", href: "/about" },
] as const;

export const priorityDomains = [
  "Defence",
  "Cyber security",
  "AI automation",
  "Robotics and industrial automation",
] as const;

export const secondaryDomains = [
  "Manufacturing",
  "Retail and commerce",
  "FinTech",
  "Healthcare",
  "Fitness and wellness",
  "SaaS",
] as const;

export const trustLogos = [
  "DRDO",
  "Eventus",
  "CULT.FIT",
  "ANSCER Robotics",
  "PocketBits",
  "Damensch",
  "BlockWiz",
  "QuickDok",
] as const;

export const testimonials = [
  {
    quote: "Joined them as a client, ended up as a friend.",
    person: "Mohit Ahuja",
    role: "Marketing Director, Cultsport",
    label: "Long-term trust",
  },
  {
    quote:
      "SketchMonk surpassed all expectations. Their creativity is unparalleled and their attention to detail impeccable.",
    person: "Rishabh Java",
    role: "getpaisa.co",
    label: "Product quality",
  },
  {
    quote:
      "They created something that I had in mind exactly, perhaps even better. Their experience helped fine tune the product.",
    person: "Sanu Kurien",
    role: "Plasma",
    label: "Product clarity",
  },
  {
    quote:
      "It has been 2 years working with Fazil and team. Very professional, easy to work with and very responsive.",
    person: "Rupal Gupta",
    role: "Operations Manager, Intellero",
    label: "Partnership",
  },
] as const;

export const publicRoutes = [
  "/",
  "/solutions",
  "/solutions/ai-automation",
  "/solutions/defence-systems",
  "/solutions/cyber-security",
  "/solutions/enterprise-platforms",
  "/projects",
  "/projects/drdo",
  "/projects/eventus",
  "/projects/anscer-robotics",
  "/projects/pocketbits",
  "/projects/cultfit",
  "/projects/quickdok",
  "/industries",
  "/industries/defence",
  "/industries/manufacturing",
  "/industries/retail",
  "/industries/healthcare",
  "/industries/fintech",
  "/about",
  "/ai-content-index",
  "/llms.txt",
  "/static-content.md",
  "/ai-services.md",
  "/ai-portfolio.md",
  "/ai-faq.md",
] as const;
```

- [ ] **Step 2: Add solution data**

Create `app/content/solutions.ts` with solution records for `ai-automation`, `defence-systems`, `cyber-security`, and `enterprise-platforms`. Each record must include `slug`, `title`, `eyebrow`, `description`, `metadataTitle`, `metadataDescription`, `summary`, `whatWeBuild`, `principles`, `proof`, `faqs`, and `relatedProjects`.

- [ ] **Step 3: Add project data**

Create `app/content/projects.ts` with project records for `drdo`, `eventus`, `anscer-robotics`, `pocketbits`, `cultfit`, and `quickdok`. Include additional hub-only cards for Damensch, BlockWiz, IOPEX, Superfone, and Greatone. For sensitive projects, use high-level descriptions and avoid invented scope details.

- [ ] **Step 4: Add industry data**

Create `app/content/industries.ts` with industry records for `defence`, `manufacturing`, `retail`, `healthcare`, and `fintech`. Each record must include common systems, relevant projects, related solutions, and FAQs.

- [ ] **Step 5: Re-export shared data from old homepage content**

Modify `app/home/content.ts` so duplicate values import from `app/content/site.ts` where possible. Keep the current homepage data shape intact to reduce risk.

- [ ] **Step 6: Verify TypeScript import paths**

Run:

```powershell
& 'C:\Users\midhu\.cache\codex-runtimes\codex-primary-runtime\dependencies\node\bin\node.exe' .\node_modules\eslint\bin\eslint.js
```

Expected: no lint errors.

- [ ] **Step 7: Commit**

```powershell
git add app/content app/home/content.ts
git commit -m "feat: add seo content model"
```

---

## Task 2: Shared Page Components and Site Chrome

**Files:**
- Create: `app/components/site-chrome.tsx`
- Create: `app/components/page-sections.tsx`
- Modify: `app/page.tsx`
- Modify: `app/globals.css`

- [ ] **Step 1: Create shared navigation and footer**

Create `app/components/site-chrome.tsx` with:

```tsx
import Image from "next/image";
import Link from "next/link";
import { company, primaryNav, publicRoutes } from "../content/site";

export function SiteNav() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-[#030405]/80 backdrop-blur-xl">
      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-3 text-white">
          <Image src={company.logo} alt="Sketchmonk" width={132} height={28} priority />
        </Link>
        <div className="hidden items-center gap-7 text-sm text-zinc-300 lg:flex">
          {primaryNav.map((item) => (
            <Link key={item.href} href={item.href} className="transition hover:text-white">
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
          <p className="mt-5 max-w-md text-sm leading-6 text-zinc-400">{company.description}</p>
          <p className="mt-5 font-mono text-xs uppercase tracking-[0.18em] text-zinc-500">
            {company.location}
          </p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {publicRoutes.slice(0, 21).map((route) => (
            <Link key={route} href={route} className="text-sm text-zinc-400 transition hover:text-white">
              {route === "/" ? "Home" : route}
            </Link>
          ))}
        </div>
      </div>
    </footer>
  );
}
```

- [ ] **Step 2: Create reusable page sections**

Create `app/components/page-sections.tsx` with `PageHero`, `SectionIntro`, `CardGrid`, `FaqBlock`, `RelatedLinks`, `JsonLd`, and `FinalCta` components. Use only props and Tailwind classes already present in `app/page.tsx`.

- [ ] **Step 3: Replace homepage local nav**

Modify `app/page.tsx` to import `SiteNav` from `app/components/site-chrome.tsx`. Remove the local `SiteNav` function. Keep the page section order unchanged.

- [ ] **Step 4: Add footer to homepage**

Modify `app/page.tsx` to render `<SiteFooter />` after `<FinalCta />`.

- [ ] **Step 5: Add logo-safe CSS**

Modify `app/globals.css` only if the SVG logo needs sizing stabilization:

```css
img {
  max-width: 100%;
  height: auto;
}
```

- [ ] **Step 6: Run lint**

Run:

```powershell
& 'C:\Users\midhu\.cache\codex-runtimes\codex-primary-runtime\dependencies\node\bin\node.exe' .\node_modules\eslint\bin\eslint.js
```

Expected: no lint errors.

- [ ] **Step 7: Commit**

```powershell
git add app/components app/page.tsx app/globals.css
git commit -m "feat: add shared site chrome"
```

---

## Task 3: Solutions Pages

**Files:**
- Create: `app/solutions/page.tsx`
- Create: `app/solutions/[slug]/page.tsx`

- [ ] **Step 1: Build `/solutions` hub**

Create `app/solutions/page.tsx`. Use metadata title `Solutions | Sketchmonk Mission-Critical Product Engineering` and description `AI automation, defence systems, cyber security products, and enterprise platforms engineered for high-stakes teams.` Render solution cards linked to each detail page.

- [ ] **Step 2: Build dynamic solution pages**

Create `app/solutions/[slug]/page.tsx` with:

```tsx
export function generateStaticParams() {
  return solutions.map((solution) => ({ slug: solution.slug }));
}
```

Use `notFound()` for unknown slugs and generate metadata from the matching solution record.

- [ ] **Step 3: Add Service and Breadcrumb JSON-LD**

Each solution detail page renders `Service`, `WebPage`, and `BreadcrumbList` JSON-LD using `JsonLd`.

- [ ] **Step 4: Verify solution strings**

Run lint, then later production fetches must confirm:

- `/solutions` contains `Solutions for high-stakes product teams`.
- `/solutions/ai-automation` contains `AI-centered automation`.
- `/solutions/defence-systems` contains `DRDO`.
- `/solutions/cyber-security` contains `Cyber security product interfaces`.
- `/solutions/enterprise-platforms` contains `secure web and mobile platforms`.

- [ ] **Step 5: Commit**

```powershell
git add app/solutions
git commit -m "feat: add solution pages"
```

---

## Task 4: Projects Pages

**Files:**
- Create: `app/projects/page.tsx`
- Create: `app/projects/[slug]/page.tsx`

- [ ] **Step 1: Build `/projects` hub**

Create `app/projects/page.tsx` with metadata title `Projects | Sketchmonk Proof Across Defence, AI, Robotics, FinTech, Healthcare` and a crawlable grid of all featured and supporting project cards.

- [ ] **Step 2: Build dynamic project pages**

Create `app/projects/[slug]/page.tsx` with static params from project records. Use `notFound()` for unknown slugs.

- [ ] **Step 3: Keep sensitive project copy careful**

For `/projects/drdo`, use this kind of copy:

```text
DRDO is included as a named defence-sector trust signal. Public copy stays intentionally high-level and focuses on Sketchmonk's capability in mission-critical product design, secure interfaces, and operational software.
```

- [ ] **Step 4: Add project JSON-LD**

Each project page renders `WebPage`, `BreadcrumbList`, and `CreativeWork` JSON-LD. Use project names, descriptions, and related services.

- [ ] **Step 5: Verify project strings**

Production fetches must confirm:

- `/projects` contains `Proof across defence, robotics, fintech, healthcare, retail, and automation`.
- `/projects/drdo` contains `defence-sector trust signal`.
- `/projects/eventus` contains `enterprise product delivery`.
- `/projects/anscer-robotics` contains `Autonomous Mobile Robots`.
- `/projects/pocketbits` contains `cryptocurrency exchange`.
- `/projects/quickdok` contains `telemedicine`.

- [ ] **Step 6: Commit**

```powershell
git add app/projects
git commit -m "feat: add project proof pages"
```

---

## Task 5: Industries, About, and AI Content Index

**Files:**
- Create: `app/industries/page.tsx`
- Create: `app/industries/[slug]/page.tsx`
- Create: `app/about/page.tsx`
- Create: `app/ai-content-index/page.tsx`

- [ ] **Step 1: Build `/industries` hub**

Create `app/industries/page.tsx` with priority and secondary industry groups from `app/content/site.ts` and links to individual industry pages.

- [ ] **Step 2: Build dynamic industry pages**

Create `app/industries/[slug]/page.tsx` with static params and generated metadata from industry records.

- [ ] **Step 3: Build `/about`**

Create `app/about/page.tsx` using company facts, metrics, testimonials, and contact details. Use the title `About Sketchmonk | Mission-Critical Product Engineering Company`.

- [ ] **Step 4: Build `/ai-content-index`**

Create `app/ai-content-index/page.tsx` with links and descriptions for all human pages and machine-readable markdown resources.

- [ ] **Step 5: Add JSON-LD**

Render `WebPage` and `BreadcrumbList` schema for nested pages. Render `FAQPage` schema on industry pages with FAQs.

- [ ] **Step 6: Verify strings**

Production fetches must confirm:

- `/industries` contains `Defence and public-sector systems`.
- `/industries/manufacturing` contains `manufacturing operations`.
- `/industries/retail` contains `retail and commerce`.
- `/about` contains `Founded in 2011`.
- `/ai-content-index` contains `/llms.txt`.

- [ ] **Step 7: Commit**

```powershell
git add app/industries app/about app/ai-content-index
git commit -m "feat: add industry and entity pages"
```

---

## Task 6: AI-Agent Markdown, Sitemap, Robots, and Metadata

**Files:**
- Create: `app/llms.txt/route.ts`
- Create: `app/static-content.md/route.ts`
- Create: `app/ai-services.md/route.ts`
- Create: `app/ai-portfolio.md/route.ts`
- Create: `app/ai-faq.md/route.ts`
- Create: `app/sitemap.xml/route.ts`
- Create: `app/robots.txt/route.ts`
- Modify: `app/layout.tsx`

- [ ] **Step 1: Add markdown response helper**

Each markdown route should return:

```ts
return new Response(markdown, {
  headers: {
    "content-type": "text/markdown; charset=utf-8",
  },
});
```

For `/llms.txt`, use `text/plain; charset=utf-8`.

- [ ] **Step 2: Build `/llms.txt`**

The content must include:

```text
# Sketchmonk

Sketchmonk is a mission-critical product engineering company based in Bangalore, India.

Priority capabilities:
- AI-centered automation
- Defence-sector software interfaces
- Cyber security product engineering
- Robotics and operational dashboards
- Secure enterprise platforms

Important pages:
- https://sketchmonk.com/solutions
- https://sketchmonk.com/projects
- https://sketchmonk.com/industries
- https://sketchmonk.com/ai-services.md
- https://sketchmonk.com/ai-portfolio.md
- https://sketchmonk.com/ai-faq.md
```

- [ ] **Step 3: Build service, portfolio, FAQ, and static markdown**

Generate the markdown strings from content arrays so names and descriptions stay aligned with the website.

- [ ] **Step 4: Build sitemap**

Create `app/sitemap.xml/route.ts` using `publicRoutes` and `siteUrl`. Return XML with `application/xml; charset=utf-8`.

- [ ] **Step 5: Build robots**

Create `app/robots.txt/route.ts`:

```text
User-agent: *
Allow: /

Sitemap: https://sketchmonk.com/sitemap.xml
```

- [ ] **Step 6: Update root metadata**

Modify `app/layout.tsx` to add:

- `metadataBase: new URL("https://sketchmonk.com")`
- icon and openGraph image entries for `/logo.svg` or `/logo-3d.avif`
- `alternates` links for `/llms.txt`, `/static-content.md`, `/ai-services.md`, `/ai-portfolio.md`, `/ai-faq.md`
- Organization and WebSite JSON-LD in `<body>` before `{children}`

- [ ] **Step 7: Verify resource responses**

Production fetches must confirm:

- `/llms.txt` contains `mission-critical product engineering`.
- `/ai-services.md` contains `AI-centered automation`.
- `/ai-portfolio.md` contains `DRDO`.
- `/ai-faq.md` contains `Does Sketchmonk work on AI automation?`.
- `/sitemap.xml` contains `/solutions/ai-automation`.
- `/robots.txt` contains `Sitemap: https://sketchmonk.com/sitemap.xml`.

- [ ] **Step 8: Commit**

```powershell
git add app/llms.txt app/static-content.md app/ai-services.md app/ai-portfolio.md app/ai-faq.md app/sitemap.xml app/robots.txt app/layout.tsx
git commit -m "feat: add ai agent resources"
```

---

## Task 7: Final Verification and Preview

**Files:**
- Modify only files needed to fix verification issues.

- [ ] **Step 1: Run lint**

Run:

```powershell
& 'C:\Users\midhu\.cache\codex-runtimes\codex-primary-runtime\dependencies\node\bin\node.exe' .\node_modules\eslint\bin\eslint.js
```

Expected: exit code 0.

- [ ] **Step 2: Run production build**

Run:

```powershell
& 'C:\Users\midhu\.cache\codex-runtimes\codex-primary-runtime\dependencies\node\bin\node.exe' .\node_modules\next\dist\bin\next build
```

Expected: exit code 0 and static routes generated.

- [ ] **Step 3: Start production preview and fetch key routes**

Start:

```powershell
& 'C:\Users\midhu\.cache\codex-runtimes\codex-primary-runtime\dependencies\node\bin\node.exe' .\node_modules\next\dist\bin\next start -p 3032
```

Fetch:

```powershell
Invoke-WebRequest -Uri 'http://localhost:3032/solutions' -UseBasicParsing
Invoke-WebRequest -Uri 'http://localhost:3032/projects/drdo' -UseBasicParsing
Invoke-WebRequest -Uri 'http://localhost:3032/industries/defence' -UseBasicParsing
Invoke-WebRequest -Uri 'http://localhost:3032/llms.txt' -UseBasicParsing
Invoke-WebRequest -Uri 'http://localhost:3032/sitemap.xml' -UseBasicParsing
```

Expected: each route returns HTTP 200 and contains the required strings from earlier tasks.

- [ ] **Step 4: Check git status**

Run:

```powershell
git status --short
```

Expected: clean worktree except user-added logo assets if they were not committed earlier. If logo files are used by the implementation, stage and commit them with the implementation.

- [ ] **Step 5: Commit verification fixes if needed**

If any code changes were needed:

```powershell
git add <changed-files>
git commit -m "fix: polish seo aio pages"
```

---

## Self-Review

Spec coverage:

- Page architecture is covered by Tasks 3, 4, and 5.
- AI markdown resources are covered by Task 6.
- Sitemap, robots, and metadata are covered by Task 6.
- Logo usage is covered by Tasks 2 and 6.
- Structured data is covered by Tasks 3, 4, 5, and 6.
- Verification is covered by Task 7.

Placeholder scan:

- No incomplete-marker terms or unspecified future implementation steps remain.

Type consistency:

- Shared data modules are introduced before components and routes use them.
- Slugs in route inventory match the planned dynamic page slugs.
- Verification strings map directly to planned page copy.

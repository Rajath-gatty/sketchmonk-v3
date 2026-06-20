# Sketchmonk Mission-Critical Homepage Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a polished single-page Sketchmonk homepage that repositions the company as a mission-critical product engineering and AI automation partner.

**Architecture:** Use the existing Next.js App Router route at `/` and keep the homepage mostly static for speed and SEO. Extract all marketing content into a focused `app/home/content.ts` module, render section components from `app/page.tsx`, and keep global visual tokens in `app/globals.css`.

**Tech Stack:** Next.js 16 App Router, React 19, TypeScript, Tailwind CSS 4, `next/font/google`, static `Metadata`.

---

## Framework Notes

Read these installed docs before editing framework code:

- `node_modules/next/dist/docs/01-app/01-getting-started/03-layouts-and-pages.md`
- `node_modules/next/dist/docs/01-app/01-getting-started/11-css.md`
- `node_modules/next/dist/docs/01-app/01-getting-started/13-fonts.md`
- `node_modules/next/dist/docs/01-app/01-getting-started/14-metadata-and-og-images.md`

Key constraints from those docs:

- `app/page.tsx` default-exports the `/` route component.
- `app/layout.tsx` is the root layout and must keep `html` and `body`.
- Static metadata can be exported from `app/layout.tsx`.
- Global CSS belongs in `app/globals.css`; Tailwind utilities are fine in components.
- `next/font` is already in the root layout and should remain self-hosted.

## File Structure

- Modify `app/layout.tsx`: replace create-next-app metadata with Sketchmonk SEO metadata and keep the current font setup.
- Replace `app/page.tsx`: render the new homepage sections, remove the create-next-app starter screen, and keep the route as a server component.
- Create `app/home/content.ts`: typed arrays for nav items, trust logos, metrics, capabilities, domains, proof cards, AI automation items, testimonials, engagement steps, and final CTA copy.
- Modify `app/globals.css`: set dark base tokens, body defaults, selection color, smooth scrolling, and custom utility classes for the command-grid background.

No secondary routes are required for this first version.

## Task 1: Content Model

**Files:**

- Create: `app/home/content.ts`

- [ ] **Step 1: Create the content module**

Create `app/home/content.ts` with this exact content:

```ts
export type Metric = {
  value: string;
  label: string;
};

export type Capability = {
  eyebrow: string;
  title: string;
  description: string;
};

export type ProofCard = {
  client: string;
  sector: string;
  title: string;
  description: string;
  signal: string;
};

export type Testimonial = {
  quote: string;
  person: string;
  role: string;
  label: string;
};

export const navItems = ["Work", "Capabilities", "AI Automation", "Industries", "Testimonials"];

export const trustLogos = [
  "DRDO",
  "Eventus",
  "CULT.FIT",
  "ANSCER Robotics",
  "PocketBits",
  "Damensch",
  "BlockWiz",
  "QuickDok",
];

export const metrics: Metric[] = [
  { value: "13+", label: "years building digital products" },
  { value: "300+", label: "clients served globally" },
  { value: "25+", label: "product, design, and engineering specialists" },
  { value: "4.8/5", label: "average client satisfaction" },
  { value: "60%", label: "repeat business" },
];

export const capabilities: Capability[] = [
  {
    eyebrow: "Defence",
    title: "Mission software for high-stakes teams",
    description:
      "Product strategy, interface systems, and engineering support for teams building technology where clarity and reliability matter.",
  },
  {
    eyebrow: "Cyber Security",
    title: "Cyber-resilient product platforms",
    description:
      "Secure workflows, role-aware interfaces, audit-friendly dashboards, and product architectures shaped around sensitive operations.",
  },
  {
    eyebrow: "Artificial Intelligence",
    title: "AI-centered automation programs",
    description:
      "Private AI workflows, decision interfaces, internal tools, and agentic systems that connect intelligence to daily operations.",
  },
  {
    eyebrow: "Robotics",
    title: "Control interfaces and operational telemetry",
    description:
      "Robotics dashboards, real-time monitoring surfaces, and operator experiences for complex physical and industrial systems.",
  },
];

export const priorityDomains = ["Defence", "Cyber security", "Artificial intelligence", "Robotics and automation"];

export const secondaryDomains = ["Manufacturing", "Consumer retail", "Fintech", "Healthcare", "E-commerce", "SaaS"];

export const proofCards: ProofCard[] = [
  {
    client: "DRDO",
    sector: "Defence",
    title: "Named defence-sector client proof",
    description:
      "Included as a high-stakes trust signal while keeping the first public version concise and careful about sensitive project specifics.",
    signal: "Priority 01",
  },
  {
    client: "Eventus",
    sector: "Enterprise",
    title: "Enterprise product delivery",
    description:
      "A named client signal for serious product work, ready to expand into a fuller case study as project details are approved.",
    signal: "Client proof",
  },
  {
    client: "ANSCER Robotics",
    sector: "Robotics",
    title: "Autonomous mobile robot control",
    description:
      "Tablet-based robot control and monitoring experiences for hospital and industrial logistics workflows.",
    signal: "Robotics interface",
  },
  {
    client: "IOPEX Technologies",
    sector: "Industrial Automation",
    title: "Real-time industrial monitoring",
    description:
      "Enterprise control surfaces, data visualization, and monitoring systems for manufacturing and process automation.",
    signal: "Operational systems",
  },
  {
    client: "PocketBits",
    sector: "Fintech",
    title: "Cryptocurrency exchange platform",
    description:
      "Mobile trading, secure wallet experiences, real-time market data, and KYC-oriented product flows.",
    signal: "Secure finance",
  },
  {
    client: "QuickDok",
    sector: "Healthcare",
    title: "Telemedicine product platform",
    description:
      "Consultation booking, video care, prescriptions, health records, and payment workflows for healthcare access.",
    signal: "Critical access",
  },
];

export const automationItems = [
  "Private AI workflows",
  "Agentic task routing",
  "Decision dashboards",
  "Process automation",
  "Operational reporting",
  "Enterprise integrations",
];

export const testimonials: Testimonial[] = [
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
];

export const engagementSteps = [
  "Strategic discovery",
  "Product architecture",
  "Interface and workflow design",
  "Full-stack engineering",
  "Deployment and operational support",
];
```

- [ ] **Step 2: Verify the content module type-checks**

Run: `npm run lint`

Expected: it may still pass because the new module is not imported yet. If it fails, fix only syntax/type errors in `app/home/content.ts`.

- [ ] **Step 3: Commit**

Run:

```bash
git add app/home/content.ts
git commit -m "feat: add homepage content model"
```

## Task 2: Metadata And Global Base

**Files:**

- Modify: `app/layout.tsx`
- Modify: `app/globals.css`

- [ ] **Step 1: Update layout metadata**

Replace the `metadata` export in `app/layout.tsx` with:

```ts
export const metadata: Metadata = {
  title: "Sketchmonk | Mission-Critical Product Engineering & AI Automation",
  description:
    "Sketchmonk builds serious technology products for high-stakes operations across defence, cyber security, AI automation, robotics, fintech, healthcare, manufacturing, and retail.",
  openGraph: {
    title: "Sketchmonk | Mission-Critical Product Engineering & AI Automation",
    description:
      "Serious technology products for high-stakes operations across defence, cyber security, AI automation, robotics, and enterprise systems.",
    url: "https://sketchmonk.com",
    siteName: "Sketchmonk",
    type: "website",
  },
};
```

- [ ] **Step 2: Update global CSS**

Replace `app/globals.css` with:

```css
@import "tailwindcss";

:root {
  --background: #030405;
  --foreground: #f5f7f5;
  --muted: #9aa3a0;
  --panel: #0b0f10;
  --panel-strong: #111719;
  --line: rgba(222, 241, 64, 0.16);
  --signal: #dff140;
  --amber: #f0b35a;
  --steel: #79a8ff;
}

@theme inline {
  --color-background: var(--background);
  --color-foreground: var(--foreground);
  --font-sans: var(--font-geist-sans);
  --font-mono: var(--font-geist-mono);
}

* {
  box-sizing: border-box;
}

html {
  scroll-behavior: smooth;
  background: var(--background);
}

body {
  min-width: 320px;
  background:
    radial-gradient(circle at 70% 8%, rgba(223, 241, 64, 0.12), transparent 30rem),
    radial-gradient(circle at 15% 20%, rgba(121, 168, 255, 0.14), transparent 28rem),
    var(--background);
  color: var(--foreground);
  font-family: var(--font-geist-sans), Arial, Helvetica, sans-serif;
}

::selection {
  background: rgba(223, 241, 64, 0.28);
  color: #ffffff;
}

.command-grid {
  background-image:
    linear-gradient(rgba(255, 255, 255, 0.045) 1px, transparent 1px),
    linear-gradient(90deg, rgba(255, 255, 255, 0.045) 1px, transparent 1px);
  background-size: 48px 48px;
}

.signal-scan {
  position: relative;
  overflow: hidden;
}

.signal-scan::after {
  content: "";
  position: absolute;
  inset: 0;
  pointer-events: none;
  background: linear-gradient(180deg, transparent, rgba(223, 241, 64, 0.08), transparent);
  transform: translateY(-100%);
  animation: signal-scan 7s linear infinite;
}

@keyframes signal-scan {
  0% {
    transform: translateY(-100%);
  }
  100% {
    transform: translateY(100%);
  }
}

@media (prefers-reduced-motion: reduce) {
  html {
    scroll-behavior: auto;
  }

  .signal-scan::after {
    animation: none;
  }
}
```

- [ ] **Step 3: Verify CSS and metadata build**

Run: `npm run lint`

Expected: PASS with no errors.

- [ ] **Step 4: Commit**

Run:

```bash
git add app/layout.tsx app/globals.css
git commit -m "feat: set mission-critical brand foundation"
```

## Task 3: Homepage Structure

**Files:**

- Replace: `app/page.tsx`

- [ ] **Step 1: Replace the starter homepage**

Replace `app/page.tsx` with a server component that imports the content arrays and renders these top-level sections in order:

```tsx
import {
  automationItems,
  capabilities,
  engagementSteps,
  metrics,
  navItems,
  priorityDomains,
  proofCards,
  secondaryDomains,
  testimonials,
  trustLogos,
} from "./home/content";

export default function Home() {
  return (
    <main className="min-h-screen overflow-hidden bg-background text-foreground">
      <SiteNav />
      <Hero />
      <TrustMetrics />
      <Capabilities />
      <Domains />
      <Proof />
      <Automation />
      <Testimonials />
      <Engagement />
      <FinalCta />
    </main>
  );
}
```

In the same file, implement `SiteNav`, `Hero`, `TrustMetrics`, `Capabilities`, `Domains`, `Proof`, `Automation`, `Testimonials`, `Engagement`, and `FinalCta` as local functions below `Home`.

- [ ] **Step 2: Implement navigation**

Use this component body:

```tsx
function SiteNav() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-[#030405]/80 backdrop-blur-xl">
      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <a href="#top" className="font-mono text-sm uppercase tracking-[0.24em] text-white">
          Sketchmonk
        </a>
        <div className="hidden items-center gap-7 text-sm text-zinc-300 lg:flex">
          {navItems.map((item) => (
            <a key={item} href={`#${item.toLowerCase().replaceAll(" ", "-")}`} className="transition hover:text-white">
              {item}
            </a>
          ))}
        </div>
        <a
          href="#contact"
          className="border border-[var(--signal)] px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-[var(--signal)] transition hover:bg-[var(--signal)] hover:text-black"
        >
          Book Consultation
        </a>
      </nav>
    </header>
  );
}
```

- [ ] **Step 3: Implement hero visual and hero section**

Create a `MissionConsole` local function with layered panels, status labels, and telemetry bars using only HTML and Tailwind classes. Then render it in `Hero`.

The `Hero` section must include:

- `id="top"`
- Eyebrow: `Mission-critical product engineering`
- Heading: `Serious technology products for high-stakes operations.`
- Supporting copy from the spec.
- Primary CTA linking to `#contact`.
- Secondary CTA linking to `#work`.
- Trust strip from `trustLogos`.

- [ ] **Step 4: Implement remaining sections from content arrays**

Render:

- `TrustMetrics` from `metrics`.
- `Capabilities` with `id="capabilities"` from `capabilities`.
- `Domains` with `id="industries"` using priority and secondary domain arrays.
- `Proof` with `id="work"` from `proofCards`.
- `Automation` with `id="ai-automation"` from `automationItems`.
- `Testimonials` with `id="testimonials"` from `testimonials`.
- `Engagement` from `engagementSteps`.
- `FinalCta` with `id="contact"`.

Use section headings and copy from the approved design spec. Keep all cards rectangular with radius no larger than `rounded-lg`.

- [ ] **Step 5: Run lint**

Run: `npm run lint`

Expected: PASS. Fix import, JSX, or accessibility lint issues only.

- [ ] **Step 6: Commit**

Run:

```bash
git add app/page.tsx
git commit -m "feat: build mission-critical homepage"
```

## Task 4: Responsive Polish And Verification

**Files:**

- Modify: `app/page.tsx` if layout fixes are needed.
- Modify: `app/globals.css` if visual fixes are needed.

- [ ] **Step 1: Run production build**

Run: `npm run build`

Expected: PASS. If it fails, fix the exact reported issue and rerun.

- [ ] **Step 2: Start local dev server**

Run: `npm run dev`

Expected: the app starts on `http://localhost:3000` or the next available port.

- [ ] **Step 3: Browser visual QA**

Check these viewports:

- Desktop: 1440 x 1000.
- Tablet: 768 x 1024.
- Mobile: 390 x 844.

Verify:

- No text overlap.
- Navigation does not crowd mobile.
- Hero appears serious and high-tech in first viewport.
- DRDO and Eventus are visible above the fold or near the first proof band.
- Priority 1 domains appear before priority 2 domains.
- CTA links jump to the intended sections.
- Motion stops for reduced-motion users where applicable.

- [ ] **Step 4: Final lint/build verification**

Run:

```bash
npm run lint
npm run build
```

Expected: both PASS.

- [ ] **Step 5: Commit polish**

If files changed during visual QA, run:

```bash
git add app/page.tsx app/globals.css
git commit -m "fix: polish homepage responsiveness"
```

If no files changed, skip the commit.

## Self-Review Notes

Spec coverage:

- Positioning is implemented in hero, capabilities, domains, proof, and CTA sections.
- DRDO and Eventus are included in trust/proof content.
- Priority 1 domains appear before priority 2 domains.
- Testimonials are preserved and reframed through labels.
- Visual direction is handled through dark base CSS, command-grid utilities, panel-heavy sections, and code-native console visuals.
- SEO metadata is handled in `app/layout.tsx`.

Plan risks:

- There is no dedicated test runner in the current scaffold. Use `npm run lint`, `npm run build`, and browser QA as the first-version verification loop.
- Do not invent detailed DRDO or Eventus project claims during implementation.

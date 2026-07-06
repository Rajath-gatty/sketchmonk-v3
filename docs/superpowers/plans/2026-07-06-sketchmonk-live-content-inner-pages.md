# Sketchmonk Live Content Inner Pages Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Reuse crawled live Sketchmonk service and project content in the current inner pages while keeping the homepage untouched.

**Architecture:** Keep the existing Next.js 16 App Router structure and expand the centralized TypeScript content modules. Dynamic solution and project routes render richer records from `app/content`, downloaded public images live under `public/media/services` and `public/media/projects`, and AI-readable markdown plus sitemap routes reuse the same content data.

**Tech Stack:** Next.js 16.2.9 App Router, React 19.2.4, TypeScript, Tailwind CSS 4, Node.js scripts for local verification, PowerShell for asset downloads.

---

## File Structure

- Create `scripts/verify-inner-pages-content.mjs`: lightweight content regression checks for route slugs, expected live-site strings, AI resources, and homepage lock.
- Modify `app/content/solutions.ts`: expand the solution type and replace the current four-record solution set with the live service taxonomy plus compatibility aliases where needed.
- Modify `app/content/projects.ts`: expand project detail records with live project proof, hero images, featured work data, and safe case-study content.
- Modify `app/content/industries.ts`: update related solution slugs that point to renamed service routes.
- Modify `app/content/site.ts`: update public routes, footer groups, and service links for the new solution slugs.
- Modify `app/solutions/page.tsx`: render all live service categories with richer cards.
- Modify `app/solutions/[slug]/page.tsx`: render hero imagery, rationale, offerings, priorities, why-choose points, featured works, FAQs, related projects, and compatibility route handling.
- Modify `app/projects/page.tsx`: render live project-page positioning and richer featured/supporting project cards.
- Modify `app/projects/[slug]/page.tsx`: render richer project content safely, including hero imagery and related solution labels.
- Modify `app/ai-services.md/route.ts`, `app/ai-portfolio.md/route.ts`, and `app/static-content.md/route.ts`: expose the expanded taxonomy in machine-readable content.
- Modify `app/sitemap.xml/route.ts`: picks up new routes through `publicRoutes`.
- Create `public/media/services/...` and `public/media/projects/...`: downloaded public service and project images from `https://sketchmonk.tech`.

Homepage lock: do not edit `app/page.tsx`, `app/home/content.ts`, any file under `app/home/sections`, or existing homepage-specific assets under `public/media/home`.

---

### Task 1: Add Red Content Verification

**Files:**
- Create: `scripts/verify-inner-pages-content.mjs`
- Read-only guard: `app/page.tsx`

- [ ] **Step 1: Create the verification script**

Use `apply_patch` to add this file:

```js
import { readFileSync } from "node:fs";
import { join } from "node:path";

const root = process.cwd();

function read(path) {
  return readFileSync(join(root, path), "utf8");
}

function assertIncludes(path, expected) {
  const content = read(path);
  if (!content.includes(expected)) {
    throw new Error(`${path} must include: ${expected}`);
  }
}

function assertNotIncludes(path, unexpected) {
  const content = read(path);
  if (content.includes(unexpected)) {
    throw new Error(`${path} must not include: ${unexpected}`);
  }
}

const homepage = read("app/page.tsx");
if (!homepage.includes("HeroSection") || !homepage.includes("CapabilitiesSection")) {
  throw new Error("Homepage structure changed or could not be verified.");
}

assertIncludes("app/content/solutions.ts", 'slug: "ai-automation"');
assertIncludes("app/content/solutions.ts", "Automation Done Right");
assertIncludes("app/content/solutions.ts", 'slug: "cyber-security"');
assertIncludes("app/content/solutions.ts", "AI Cybersecurity Products for Resilient Growth");
assertIncludes("app/content/solutions.ts", 'slug: "business-solutions"');
assertIncludes("app/content/solutions.ts", "Solutions Tailored for Visionaries");
assertIncludes("app/content/solutions.ts", 'slug: "saas-products"');
assertIncludes("app/content/solutions.ts", "Build SaaS Products That Power the Future");
assertIncludes("app/content/solutions.ts", 'slug: "ed-tech"');
assertIncludes("app/content/solutions.ts", "AI-Powered Learning For a Smarter Future");
assertIncludes("app/content/solutions.ts", 'slug: "health-tech"');
assertIncludes("app/content/solutions.ts", "Building the Future of Healthcare");
assertIncludes("app/content/solutions.ts", 'slug: "ecommerce-solutions"');
assertIncludes("app/content/solutions.ts", "From Idea to Checkout, We Build It All");
assertIncludes("app/content/solutions.ts", 'slug: "bespoke-websites"');
assertIncludes("app/content/solutions.ts", "Websites That Work. User flows That Convert.");

assertIncludes("app/content/projects.ts", 'slug: "security-orchestrations-tool"');
assertIncludes("app/content/projects.ts", 'slug: "dex"');
assertIncludes("app/content/projects.ts", 'slug: "cultsport-campaign-website"');
assertIncludes("app/content/projects.ts", 'slug: "financial-management-solution"');
assertIncludes("app/projects/page.tsx", "Loved by Users. Backed by Technology.");

assertIncludes("app/content/site.ts", "/solutions/ai-automation");
assertIncludes("app/content/site.ts", "/solutions/bespoke-websites");
assertIncludes("app/ai-services.md/route.ts", "Automation Done Right");
assertIncludes("app/ai-portfolio.md/route.ts", "Security Orchestrations Tool");
assertIncludes("app/static-content.md/route.ts", "Loved by Users. Backed by Technology.");

assertNotIncludes("app/page.tsx", "Automation Done Right");

console.log("Inner-page content verification passed.");
```

- [ ] **Step 2: Run the script and verify RED**

Run:

```powershell
& 'C:\Users\midhu\.cache\codex-runtimes\codex-primary-runtime\dependencies\node\bin\node.exe' .\scripts\verify-inner-pages-content.mjs
```

Expected: exit code `1`, failing on a missing live-site string such as `Automation Done Right`.

- [ ] **Step 3: Commit the failing verification script**

Run:

```powershell
git add scripts/verify-inner-pages-content.mjs
git commit -m "test: add inner page content verification"
```

Expected: commit succeeds with only the script file staged.

---

### Task 2: Download Live Service And Project Assets

**Files:**
- Create: `public/media/services/ai-automation/ai-robo.png`
- Create: `public/media/services/cyber-security/cyber-service-new.png`
- Create: `public/media/services/business-solutions/business-chart.png`
- Create: `public/media/services/saas-products/saas-01.png`
- Create: `public/media/services/ed-tech/ed-tech.png`
- Create: `public/media/services/health-tech/doctor.png`
- Create: `public/media/services/ecommerce-solutions/e-commerce.png`
- Create: `public/media/services/bespoke-websites/bespoke-01.png`
- Create: `public/media/projects/security-orchestrations-tool.png`
- Create: `public/media/projects/dex.png`

- [ ] **Step 1: Download assets from the public live site**

Run this PowerShell command with network access:

```powershell
$assets = @(
  @{ Url = "https://sketchmonk.tech/services/ai/ai-robo.png"; Out = "public/media/services/ai-automation/ai-robo.png" },
  @{ Url = "https://sketchmonk.tech/services/cyber-security/cyber_service_new.png"; Out = "public/media/services/cyber-security/cyber-service-new.png" },
  @{ Url = "https://sketchmonk.tech/services/business-solution/business-chart.png"; Out = "public/media/services/business-solutions/business-chart.png" },
  @{ Url = "https://sketchmonk.tech/services/saas/saas-01.png"; Out = "public/media/services/saas-products/saas-01.png" },
  @{ Url = "https://sketchmonk.tech/services/ed-tech/ed-tech.png"; Out = "public/media/services/ed-tech/ed-tech.png" },
  @{ Url = "https://sketchmonk.tech/services/health-tech/doctor.png"; Out = "public/media/services/health-tech/doctor.png" },
  @{ Url = "https://sketchmonk.tech/services/e-commerce/e-commerce.png"; Out = "public/media/services/ecommerce-solutions/e-commerce.png" },
  @{ Url = "https://sketchmonk.tech/services/bespoke/bespoke-01.png"; Out = "public/media/services/bespoke-websites/bespoke-01.png" },
  @{ Url = "https://sketchmonk.tech/projects/cyber.png"; Out = "public/media/projects/security-orchestrations-tool.png" },
  @{ Url = "https://sketchmonk.tech/projects/paisa.png"; Out = "public/media/projects/dex.png" }
)

foreach ($asset in $assets) {
  $directory = Split-Path -Parent $asset.Out
  New-Item -ItemType Directory -Force -Path $directory | Out-Null
  Invoke-WebRequest -Uri $asset.Url -OutFile $asset.Out
}
```

Expected: all ten local files exist under `public/media`.

- [ ] **Step 2: Verify files exist**

Run:

```powershell
Get-ChildItem -Recurse public\media\services,public\media\projects | Where-Object { $_.Name -match 'ai-robo|cyber-service-new|business-chart|saas-01|ed-tech|doctor|e-commerce|bespoke-01|security-orchestrations-tool|dex' } | Select-Object -ExpandProperty FullName
```

Expected: paths for all downloaded assets are printed.

- [ ] **Step 3: Commit assets**

Run:

```powershell
git add public/media/services public/media/projects
git commit -m "feat: add live service project assets"
```

Expected: downloaded assets are committed. If any download failed, keep existing fallback media and record the failed URL in the task notes before committing available assets.

---

### Task 3: Expand Solution Content

**Files:**
- Modify: `app/content/solutions.ts`

- [ ] **Step 1: Replace the solution type and data**

Use `apply_patch` to update `app/content/solutions.ts` so the exported `Solution` type is:

```ts
export type SolutionItem = {
  title: string;
  description: string;
};

export type Solution = {
  slug: string;
  aliases?: string[];
  title: string;
  eyebrow: string;
  description: string;
  metadataTitle: string;
  metadataDescription: string;
  summary: string;
  heroImage: string;
  rationale: {
    title: string;
    copy: string;
  };
  offerings: SolutionItem[];
  priorities: SolutionItem[];
  whyChoose: SolutionItem[];
  featuredWorks: SolutionItem[];
  proof: string[];
  faqs: { question: string; answer: string }[];
  relatedProjects: string[];
};
```

Then set `solutions` to eight records with these required strings:

```ts
{
  slug: "ai-automation",
  title: "Automation Done Right",
  eyebrow: "AI and automation",
  description: "We build advanced AI agentic solutions that align with your niche and business needs.",
  summary: "Designed to work within your context, our AI and automation solutions drive efficiency, innovation, and measurable growth.",
  heroImage: "/media/services/ai-automation/ai-robo.png",
  rationale: {
    title: "Why Automate",
    copy: "We design and develop intelligent AI-driven products and automation platforms that feature learning systems that evolve with your organization's needs.",
  },
  offerings: [
    { title: "AI-Powered Analytics", description: "Data that thinks ahead through forecasting and pattern recognition." },
    { title: "Intelligent Process Automation", description: "Smarter workflows with less repetitive effort." },
    { title: "Computer Vision Solutions", description: "Tools that recognize, track, and interpret visuals in real time." },
    { title: "Custom AI Solutions", description: "AI built for your business DNA, ecosystem, and measurable outcomes." },
  ],
  priorities: [
    { title: "Accuracy by Design", description: "Reliable systems with precision embedded into the core product experience." },
    { title: "Scalability", description: "Solutions designed to grow with demand, complexity, and adoption." },
    { title: "Automation First", description: "Workflow automation that frees teams for strategy and innovation." },
    { title: "Ethical AI", description: "Fairness, transparency, and compliance considered in every build." },
  ],
  whyChoose: [
    { title: "Expertise You Can Trust", description: "5+ years of experience building AI and automation platforms across industries." },
    { title: "Proven Results", description: "Trusted by global partners to deliver scalable, intelligent solutions." },
    { title: "Scalable Partnership", description: "From MVPs to enterprise-grade systems, Sketchmonk builds alongside teams for long-term success." },
  ],
  featuredWorks: [
    { title: "AI Face Recognition", description: "A public featured-work signal for AI-driven recognition experiences." },
    { title: "Workflow Automation for Security Organization", description: "Automation workflow proof connected to security operations." },
  ],
}
```

Add the remaining seven records with the live crawl titles and hero images:

- `cyber-security`: `AI Cybersecurity Products for Resilient Growth`, `/media/services/cyber-security/cyber-service-new.png`
- `business-solutions`: `Solutions Tailored for Visionaries`, `/media/services/business-solutions/business-chart.png`
- `saas-products`: `Build SaaS Products That Power the Future`, `/media/services/saas-products/saas-01.png`
- `ed-tech`: `AI-Powered Learning For a Smarter Future`, `/media/services/ed-tech/ed-tech.png`
- `health-tech`: `Building the Future of Healthcare`, `/media/services/health-tech/doctor.png`
- `ecommerce-solutions`: `From Idea to Checkout, We Build It All`, `/media/services/ecommerce-solutions/e-commerce.png`
- `bespoke-websites`: `Websites That Work. User flows That Convert.`, `/media/services/bespoke-websites/bespoke-01.png`

For `business-solutions`, add `aliases: ["enterprise-platforms"]` so existing project and industry links keep resolving.

- [ ] **Step 2: Update `getSolution` for aliases**

At the bottom of `app/content/solutions.ts`, make `getSolution` resolve aliases:

```ts
export function getSolution(slug: string) {
  return solutions.find(
    (solution) => solution.slug === slug || solution.aliases?.includes(slug),
  );
}
```

- [ ] **Step 3: Run RED script again**

Run:

```powershell
& 'C:\Users\midhu\.cache\codex-runtimes\codex-primary-runtime\dependencies\node\bin\node.exe' .\scripts\verify-inner-pages-content.mjs
```

Expected: still fails because route files and AI markdown are not updated yet.

- [ ] **Step 4: Commit solution content**

Run:

```powershell
git add app/content/solutions.ts
git commit -m "feat: expand live service content"
```

Expected: solution data commit succeeds.

---

### Task 4: Expand Project Content

**Files:**
- Modify: `app/content/projects.ts`

- [ ] **Step 1: Extend the `Project` type**

Update `Project` in `app/content/projects.ts` to include:

```ts
  heroImage: string;
  liveTitle?: string;
  featuredWork?: boolean;
```

- [ ] **Step 2: Add live project records**

Add these four records to the `projects` array:

```ts
{
  slug: "security-orchestrations-tool",
  client: "Security Orchestrations Tool",
  title: "Security orchestration product",
  sector: "Cyber Security",
  summary: "A public featured-work signal from the live Sketchmonk projects page for security orchestration tooling.",
  challenge: "Security teams need orchestration surfaces that help them move from signal to response with clear context and reduced operational delay.",
  contribution: [
    "Security workflow product thinking",
    "Operational dashboard and response-flow design",
    "Cyber security product interface patterns",
  ],
  capabilities: ["Security orchestration", "Incident response workflows", "Cyber security dashboards"],
  relatedSolutions: ["cyber-security", "ai-automation"],
  heroImage: "/media/projects/security-orchestrations-tool.png",
  featured: true,
  featuredWork: true,
},
{
  slug: "dex",
  client: "DEX",
  title: "Decentralized exchange product experience",
  sector: "FinTech",
  summary: "A public featured-work signal from the live Sketchmonk projects page for a DEX product experience.",
  challenge: "Trading products need fast comprehension, secure flows, and clear transaction state visibility.",
  contribution: [
    "Trading and exchange product UX",
    "Secure account and transaction flow planning",
    "Financial product interface patterns",
  ],
  capabilities: ["FinTech product design", "Secure transaction flows", "Trading interfaces"],
  relatedSolutions: ["cyber-security", "business-solutions"],
  heroImage: "/media/projects/dex.png",
  featured: true,
  featuredWork: true,
},
{
  slug: "cultsport-campaign-website",
  client: "Cultsport",
  title: "Campaign website",
  sector: "Fitness and commerce",
  summary: "A public featured-work signal from the live Sketchmonk projects page for a Cultsport campaign website.",
  challenge: "Campaign websites need strong brand clarity, fast performance, and user flows that convert attention into action.",
  contribution: [
    "Campaign website experience",
    "Responsive interface design",
    "Conversion-oriented page flow",
  ],
  capabilities: ["Bespoke websites", "Campaign experiences", "Consumer product UX"],
  relatedSolutions: ["bespoke-websites", "ecommerce-solutions"],
  heroImage: "/media/project-consumer-platform-photo.png",
  featured: true,
  featuredWork: true,
},
{
  slug: "financial-management-solution",
  client: "Financial Management Solution",
  title: "Financial management product",
  sector: "Business solutions",
  summary: "A public featured-work signal from the live Sketchmonk projects page for financial management software.",
  challenge: "Finance operations software needs reliable workflows, clear reporting, and secure data handling.",
  contribution: [
    "Business workflow product design",
    "Financial dashboard patterns",
    "Operational reporting experience",
  ],
  capabilities: ["Business applications", "Financial workflows", "Operational dashboards"],
  relatedSolutions: ["business-solutions", "saas-products"],
  heroImage: "/media/project-enterprise-platform-photo.png",
  featured: true,
  featuredWork: true,
},
```

- [ ] **Step 3: Add `heroImage` to existing project records**

Set each existing project's `heroImage` to its current visual path:

```ts
heroImage: "/media/project-defence-operations.png"
heroImage: "/media/project-enterprise-platform-photo.png"
heroImage: "/media/project-robotics-telemetry-photo.png"
heroImage: "/media/project-fintech-console-photo.png"
heroImage: "/media/project-consumer-platform-photo.png"
heroImage: "/media/project-healthcare-workflow-photo.png"
```

- [ ] **Step 4: Keep `projectVisuals` compatible**

Replace the `projectVisuals` object with:

```ts
export const projectVisuals: Record<string, string> = Object.fromEntries(
  projects.map((project) => [project.slug, project.heroImage]),
);
```

- [ ] **Step 5: Run content verification**

Run:

```powershell
& 'C:\Users\midhu\.cache\codex-runtimes\codex-primary-runtime\dependencies\node\bin\node.exe' .\scripts\verify-inner-pages-content.mjs
```

Expected: still fails because route files and AI markdown are not updated yet.

- [ ] **Step 6: Commit project content**

Run:

```powershell
git add app/content/projects.ts
git commit -m "feat: add live project proof content"
```

Expected: project data commit succeeds.

---

### Task 5: Update Routes, Sitemap Inputs, And Inner Page Templates

**Files:**
- Modify: `app/content/site.ts`
- Modify: `app/content/industries.ts`
- Modify: `app/solutions/page.tsx`
- Modify: `app/solutions/[slug]/page.tsx`
- Modify: `app/projects/page.tsx`
- Modify: `app/projects/[slug]/page.tsx`

- [ ] **Step 1: Update public routes in `app/content/site.ts`**

Ensure `publicRoutes` contains these service routes:

```ts
"/solutions/ai-automation",
"/solutions/cyber-security",
"/solutions/business-solutions",
"/solutions/saas-products",
"/solutions/ed-tech",
"/solutions/health-tech",
"/solutions/ecommerce-solutions",
"/solutions/bespoke-websites",
```

Ensure project routes include:

```ts
"/projects/security-orchestrations-tool",
"/projects/dex",
"/projects/cultsport-campaign-website",
"/projects/financial-management-solution",
```

Keep `/solutions/enterprise-platforms` in `publicRoutes` only if it is intentionally retained as an alias route.

- [ ] **Step 2: Update old solution references**

In `app/content/industries.ts` and `app/content/projects.ts`, replace service references:

```ts
"enterprise-platforms" -> "business-solutions"
```

Keep `getSolution` aliases so inbound `/solutions/enterprise-platforms` still renders the business solutions record if the route remains in the sitemap.

- [ ] **Step 3: Render richer solution hub cards**

In `app/solutions/page.tsx`, keep the existing shell but update the hero copy to include:

```tsx
<PageHero
  eyebrow="Services"
  title="Technology services built around AI, security, platforms, commerce, learning, health, and bespoke web experiences."
  copy="Sketchmonk turns public service strengths from the live site into crawlable inner pages with clear offerings, build principles, proof, and related work."
/>
```

Use `solutions.map` exactly as today so all eight service records render.

- [ ] **Step 4: Render solution detail hero images and sections**

In `app/solutions/[slug]/page.tsx`, import `Image` from `next/image`. After `PageHero`, add a section that renders `solution.heroImage`:

```tsx
<section className="bg-[#e8e8e5] pb-24">
  <div className="site-container">
    <div className="relative min-h-[24rem] overflow-hidden bg-[#101018]">
      <Image
        src={solution.heroImage}
        alt=""
        fill
        sizes="100vw"
        className="object-cover"
        priority
        unoptimized
      />
    </div>
  </div>
</section>
```

Replace current generic sections with:

- rationale section using `solution.rationale.title` and `solution.rationale.copy`
- offerings `CardGrid` from `solution.offerings`
- priorities grid from `solution.priorities`
- why-choose `CardGrid` from `solution.whyChoose`
- featured works `CardGrid` from `solution.featuredWorks`

- [ ] **Step 5: Update `generateStaticParams` for aliases if retained**

Use:

```ts
export function generateStaticParams() {
  return solutions.flatMap((solution) => [
    { slug: solution.slug },
    ...(solution.aliases ?? []).map((slug) => ({ slug })),
  ]);
}
```

- [ ] **Step 6: Update projects hub copy**

In `app/projects/page.tsx`, update `PageHero` to:

```tsx
<PageHero
  eyebrow="Projects"
  title="Loved by Users. Backed by Technology."
  copy="15 years of crafting products, with public proof across security, finance, fitness, business operations, defence, robotics, healthcare, commerce, and automation."
/>
```

- [ ] **Step 7: Use `project.heroImage` in project detail pages**

In `app/projects/[slug]/page.tsx`, replace `projectVisuals[project.slug]` with `project.heroImage`.

- [ ] **Step 8: Run the content verification script**

Run:

```powershell
& 'C:\Users\midhu\.cache\codex-runtimes\codex-primary-runtime\dependencies\node\bin\node.exe' .\scripts\verify-inner-pages-content.mjs
```

Expected: still fails only if AI markdown routes are not updated yet.

- [ ] **Step 9: Commit route and template changes**

Run:

```powershell
git add app/content/site.ts app/content/industries.ts app/solutions app/projects
git commit -m "feat: render live content inner pages"
```

Expected: route/template commit succeeds and homepage files remain unstaged.

---

### Task 6: Update AI-Readable Resources

**Files:**
- Modify: `app/ai-services.md/route.ts`
- Modify: `app/ai-portfolio.md/route.ts`
- Modify: `app/static-content.md/route.ts`

- [ ] **Step 1: Update services markdown**

In `app/ai-services.md/route.ts`, generate markdown from `solutions` so each record includes:

```md
## ${solution.title}

${solution.summary}

Offerings:
- ${offering.title}: ${offering.description}
```

The response must include `Automation Done Right`, `AI Cybersecurity Products for Resilient Growth`, and `Websites That Work. User flows That Convert.`

- [ ] **Step 2: Update portfolio markdown**

In `app/ai-portfolio.md/route.ts`, generate markdown from `projects` and `supportingProjects` so it includes:

```md
## ${project.client}: ${project.title}

Sector: ${project.sector}

${project.summary}
```

The response must include `Security Orchestrations Tool`, `DEX`, `Cultsport Campaign Website`, and `Financial Management Solution`.

- [ ] **Step 3: Update static content markdown**

In `app/static-content.md/route.ts`, include a projects section with:

```md
# Sketchmonk Static Content

## Project Positioning

Loved by Users. Backed by Technology.
```

Also include service summaries generated from `solutions`.

- [ ] **Step 4: Run verification script and verify GREEN**

Run:

```powershell
& 'C:\Users\midhu\.cache\codex-runtimes\codex-primary-runtime\dependencies\node\bin\node.exe' .\scripts\verify-inner-pages-content.mjs
```

Expected: exit code `0` and output `Inner-page content verification passed.`

- [ ] **Step 5: Commit AI resource updates**

Run:

```powershell
git add app/ai-services.md/route.ts app/ai-portfolio.md/route.ts app/static-content.md/route.ts
git commit -m "feat: update ai readable live content"
```

Expected: AI resource commit succeeds.

---

### Task 7: Lint, Build, Route Fetches, And Final Fixes

**Files:**
- Modify only files required to fix verification issues.

- [ ] **Step 1: Run lint**

Run:

```powershell
& 'C:\Users\midhu\.cache\codex-runtimes\codex-primary-runtime\dependencies\node\bin\node.exe' .\node_modules\eslint\bin\eslint.js
```

Expected: exit code `0`.

- [ ] **Step 2: Run production build**

Run:

```powershell
& 'C:\Users\midhu\.cache\codex-runtimes\codex-primary-runtime\dependencies\node\bin\node.exe' .\node_modules\next\dist\bin\next build
```

Expected: exit code `0`.

- [ ] **Step 3: Start production server**

Run:

```powershell
& 'C:\Users\midhu\.cache\codex-runtimes\codex-primary-runtime\dependencies\node\bin\node.exe' .\node_modules\next\dist\bin\next start -p 3032
```

Expected: server starts on `http://localhost:3032`.

- [ ] **Step 4: Fetch representative routes**

Run these in a second shell:

```powershell
$checks = @(
  @{ Uri = "http://localhost:3032/solutions"; Text = "Technology services built around AI" },
  @{ Uri = "http://localhost:3032/solutions/ai-automation"; Text = "Automation Done Right" },
  @{ Uri = "http://localhost:3032/solutions/cyber-security"; Text = "AI Cybersecurity Products for Resilient Growth" },
  @{ Uri = "http://localhost:3032/solutions/saas-products"; Text = "Build SaaS Products That Power the Future" },
  @{ Uri = "http://localhost:3032/solutions/ed-tech"; Text = "AI-Powered Learning For a Smarter Future" },
  @{ Uri = "http://localhost:3032/solutions/health-tech"; Text = "Building the Future of Healthcare" },
  @{ Uri = "http://localhost:3032/solutions/ecommerce-solutions"; Text = "From Idea to Checkout, We Build It All" },
  @{ Uri = "http://localhost:3032/solutions/bespoke-websites"; Text = "Websites That Work. User flows That Convert." },
  @{ Uri = "http://localhost:3032/projects"; Text = "Loved by Users. Backed by Technology." },
  @{ Uri = "http://localhost:3032/projects/security-orchestrations-tool"; Text = "Security Orchestrations Tool" },
  @{ Uri = "http://localhost:3032/sitemap.xml"; Text = "/solutions/bespoke-websites" },
  @{ Uri = "http://localhost:3032/ai-services.md"; Text = "Automation Done Right" },
  @{ Uri = "http://localhost:3032/ai-portfolio.md"; Text = "Security Orchestrations Tool" }
)

foreach ($check in $checks) {
  $content = (Invoke-WebRequest -Uri $check.Uri -UseBasicParsing).Content
  if (-not $content.Contains($check.Text)) {
    throw "Missing '$($check.Text)' from $($check.Uri)"
  }
}
```

Expected: no thrown errors.

- [ ] **Step 5: Check homepage was not modified**

Run:

```powershell
git diff -- app/page.tsx app/home app/home/content.ts
```

Expected: no output.

- [ ] **Step 6: Run final content verification**

Run:

```powershell
& 'C:\Users\midhu\.cache\codex-runtimes\codex-primary-runtime\dependencies\node\bin\node.exe' .\scripts\verify-inner-pages-content.mjs
```

Expected: exit code `0`.

- [ ] **Step 7: Commit final fixes if needed**

If verification required fixes, run:

```powershell
git add app/content app/solutions app/projects app/ai-services.md app/ai-portfolio.md app/static-content.md app/sitemap.xml scripts public/media
git commit -m "fix: verify live content inner pages"
```

Expected: commit succeeds if there were additional changes.

---

## Self-Review

Spec coverage:

- Homepage lock is covered by file exclusions and Task 7 Step 5.
- Live service taxonomy is covered by Tasks 2, 3, 5, and 6.
- Live project proof is covered by Tasks 2, 4, 5, and 6.
- Local asset download is covered by Task 2.
- Sitemap and AI-readable resources are covered by Tasks 5 and 6.
- Verification is covered by Tasks 1 and 7.

Placeholder scan:

- No `TBD`, `TODO`, or open-ended implementation steps remain.
- Code-changing steps include exact target files and concrete snippets or strings.

Type consistency:

- `SolutionItem`, `Solution`, `Project.heroImage`, and `getSolution` aliases are defined before route templates use them.
- New service slugs match expected route checks.
- New project slugs match expected route checks.

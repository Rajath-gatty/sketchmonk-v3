# Sketchmonk Live Content Inner Pages Design

## Context

The live site at `https://sketchmonk.tech/` contains reusable public copy for service and project positioning. The current Next.js app already has a data-driven inner-page architecture:

- Solution content in `app/content/solutions.ts`.
- Project content in `app/content/projects.ts`.
- Industry content in `app/content/industries.ts`.
- Dynamic detail routes at `app/solutions/[slug]/page.tsx`, `app/projects/[slug]/page.tsx`, and `app/industries/[slug]/page.tsx`.
- Shared inner-page components in `app/components/page-sections.tsx`.

The homepage is considered locked for this work. No implementation step may modify `app/page.tsx`, files under `app/home/`, or homepage-specific media unless the user explicitly unlocks the homepage later.

## Crawl Findings

The live sitemap exposes these relevant public pages:

- `/services`
- `/services/ai-and-automation`
- `/services/cybersecurity-product-development`
- `/services/business-solution`
- `/services/building-saas-products`
- `/services/ed-tech`
- `/services/health-tech`
- `/services/ecommerce-solution`
- `/services/bespoke-website`
- `/projects`

The `/services` route did not provide usable body content during the crawl. The eight service detail pages share a repeatable content model:

- Hero headline and summary.
- A rationale or positioning section.
- Offerings or solution types.
- Priority principles.
- Why choose Sketchmonk.
- Featured works.
- Partner/client logo strip.
- CTA.

The live `/projects` route exposes public project-card-level content for:

- Security Orchestrations Tool.
- DEX.
- Cultsport Campaign Website.
- Financial Management Solution.

The current repo also contains existing portfolio records for DRDO, Eventus, ANSCER Robotics, PocketBits, CULT.FIT, QuickDok, Damensch, BlockWiz, IOPEX Technologies, Superfone, and Greatone. Sensitive or non-public details must remain high-level.

## Goals

- Reuse public live-site service and project copy inside the current inner pages.
- Add or enrich inner pages so the site has crawlable content for services, projects, and related proof.
- Keep the homepage untouched.
- Download relevant live-site service and project imagery into local `public/media` folders where feasible.
- Preserve the current App Router static generation approach.
- Keep content centralized in TypeScript data modules.
- Avoid inventing confidential project details, certifications, deployment claims, contract details, or regulated compliance claims.

## Non-Goals

- Do not redesign or edit the homepage.
- Do not add a CMS, database, new design system, or new dependency.
- Do not create a blog system.
- Do not copy hidden, private, or non-public project material.
- Do not make claims beyond what appears in the live crawl or existing repo content.

## Recommended Approach

Use the existing data-driven architecture and expand it.

1. Enrich `app/content/solutions.ts` with a fuller service model based on the eight live service pages.
2. Update `/solutions` and `/solutions/[slug]` to render richer service sections from that model.
3. Enrich `app/content/projects.ts` with live `/projects` public proof and preserve existing repo project records.
4. Update `/projects` and `/projects/[slug]` to expose richer case-study-safe project content.
5. Download live service/project images into local folders and map them from the content records.
6. Update sitemap and AI-readable markdown resources so new and enriched pages are discoverable.

This path has the smallest blast radius because the current repo already uses shared content modules and dynamic route templates.

## Content Model

### Solution Records

Each solution should support:

- `slug`
- `title`
- `eyebrow`
- `description`
- `metadataTitle`
- `metadataDescription`
- `summary`
- `heroImage`
- `rationale`
- `offerings`
- `priorities`
- `whyChoose`
- `featuredWorks`
- `proof`
- `faqs`
- `relatedProjects`

The service slugs should align with the current app's route style while preserving live-site meaning:

- `ai-automation`
- `cyber-security`
- `business-solutions`
- `saas-products`
- `ed-tech`
- `health-tech`
- `ecommerce-solutions`
- `bespoke-websites`

Existing links to old solution slugs should either keep working through aliases or be updated consistently across content modules. Existing high-priority slugs such as `enterprise-platforms` may remain if they are still used by current industry/project links, but service pages from the live crawl should be surfaced clearly on the `/solutions` hub.

### Project Records

Project content should be split between:

- Featured/detail projects with enough public content for detail pages.
- Supporting proof cards for public names where detailed scope is not available.

The live `/projects` page gives direct public proof for:

- Security Orchestrations Tool.
- DEX.
- Cultsport Campaign Website.
- Financial Management Solution.

The existing repo project records remain valid but must stay careful:

- DRDO: high-level defence-sector proof only.
- Eventus: enterprise product delivery.
- ANSCER Robotics: AMR control and telemetry interface.
- PocketBits: cryptocurrency exchange platform.
- CULT.FIT: fitness and wellness product experience.
- QuickDok: telemedicine platform.

## Page Design

### `/solutions`

Purpose: a service hub using the live-site service taxonomy.

Sections:

- Hero explaining service breadth.
- Grid of eight service categories.
- Short proof/partner strip.
- CTA.

### `/solutions/[slug]`

Purpose: detailed service page using the live crawl structure.

Sections:

- Hero with image when available.
- Rationale section.
- Offerings grid.
- Priority principles grid.
- Why choose section.
- Featured works.
- FAQ.
- Related projects.
- CTA.

### `/projects`

Purpose: public proof hub.

Sections:

- Hero using live project positioning.
- Featured project cards from live project page plus existing detail records.
- Supporting portfolio cards.
- CTA.

### `/projects/[slug]`

Purpose: case-study-safe project detail page.

Sections:

- Hero.
- Challenge/context.
- Contribution.
- Capabilities demonstrated.
- Related services/solutions.
- CTA.

If details are not publicly available, the page must say what can safely be said and avoid implying confidential specifics.

## Assets

Download live image URLs from the service and project pages into:

- `public/media/services/<service-slug>/...`
- `public/media/projects/...`

Prefer direct asset paths decoded from Next image URLs, for example:

- `/services/ai/ai-robo.png`
- `/services/cyber-security/cyber_service_new.png`
- `/services/business-solution/business-chart.png`
- `/services/saas/saas-01.png`
- `/services/ed-tech/ed-tech.png`
- `/services/health-tech/doctor.png`
- `/services/e-commerce/e-commerce.png`
- `/services/bespoke/bespoke-01.png`
- `/projects/cyber.png`
- `/projects/paisa.png`

Images should be stored locally and referenced by local `/media/...` paths. If any download fails, use existing repo media as a fallback and note the missing asset in the final response.

## Structured Data And Discovery

- Keep `generateStaticParams` for dynamic routes.
- Keep `generateMetadata` for detail pages.
- Use `Service` JSON-LD for solution pages.
- Use `CreativeWork` JSON-LD for project pages.
- Keep breadcrumb JSON-LD.
- Update `app/sitemap.xml/route.ts` and `app/content/site.ts` public routes for all visible service/project pages.
- Update AI-readable routes such as `/ai-services.md`, `/ai-portfolio.md`, and `/static-content.md` so crawlers and AI agents see the same service/project taxonomy.

## Testing And Verification

Before completion:

- Run lint.
- Run `next build`.
- Fetch representative local routes after build/start:
  - `/solutions`
  - `/solutions/ai-automation`
  - `/solutions/cyber-security`
  - `/solutions/health-tech`
  - `/solutions/bespoke-websites`
  - `/projects`
  - `/projects/drdo`
  - `/projects/security-orchestrations-tool` if added as a detail page
  - `/sitemap.xml`
  - `/ai-services.md`
  - `/ai-portfolio.md`

Expected content checks:

- `/solutions` includes the eight live service categories.
- `/solutions/ai-automation` includes `Automation Done Right`.
- `/solutions/cyber-security` includes `AI Cybersecurity Products for Resilient Growth`.
- `/solutions/saas-products` includes `Build SaaS Products That Power the Future`.
- `/solutions/ed-tech` includes `AI-Powered Learning For a Smarter Future`.
- `/solutions/health-tech` includes `Building the Future of Healthcare`.
- `/solutions/ecommerce-solutions` includes `From Idea to Checkout, We Build It All`.
- `/solutions/bespoke-websites` includes `Websites That Work. User flows That Convert.`
- `/projects` includes `Loved by Users. Backed by Technology.`

## Self-Review

Placeholder scan: no placeholder or TBD requirements remain.

Scope check: the work is limited to inner pages, shared content, local service/project assets, sitemap, and AI-readable resources. Homepage files are explicitly excluded.

Ambiguity check: project details are constrained to public crawl content and existing repo records. Sensitive projects must remain high-level.

Consistency check: the proposed route structure follows the current Next.js App Router data-driven pattern and the project-specific instruction to read current Next docs before coding has already been satisfied for pages, images, and metadata.

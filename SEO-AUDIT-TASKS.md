# SEO / GEO / AEO Audit — Pending Tasks

Source: `seo-audit-sketchmonk-com-2026-11-28.pdf` (audit run 28 Nov 2026; scores SEO 4/10, GEO 6/10, AEO 5/10).
Checked against the codebase at commit `b115e33` (28 Nov 2026). Items already fixed are listed at the end for reference.

Priority tags follow the audit: `High`, `Medium`, `Quick Win`, `Optional`. The audit's three Critical items are already fixed in code; the remaining Critical work is DNS / hosting, listed under the unassigned non-code tasks.

---

## How the work is split

Only codebase tasks are assigned. The split follows **areas of the code**, so the two of you rarely edit the same file:

| | **Rajath** — page content, layout and accessibility | **Nikhil** — metadata, schema, blog and AI resources |
|---|---|---|
| Owns | Footer, contact page, homepage sections, `/projects`, industry pages and their content, case studies, image alt text | `pageMetadata` / `schema.ts`, `<title>` and meta descriptions, blog post page, `llms.txt` and the `.md` resources, OG images, `routes.ts` |
| Tasks | 14 (3 High, 3 Medium, 7 Quick Win, 1 Optional) | 16 (1 High, 4 Medium, 7 Quick Win, 4 Optional) |
| Effort | Fewer items, but includes the biggest one (case-study rewrites) | More items, most of them small |
| Heaviest items | Case-study rewrites, NAP clean-up, alt text | Author page + Person schema, OG images, related-solution block |

**Shared files — coordinate before editing:**
- `app/content/industries.ts`: Rajath changes metrics, `systems` and FAQ content; Nikhil changes `metadataTitle` / `metadataDescription` and removes the duplicate FinTech entry. Land Nikhil's duplicate removal first.
- `app/content/solutions.ts`: Rajath fixes the SportDex card; Nikhil trims meta descriptions.
- `app/content/site.ts`: Rajath owns `offices` / `officeLocations` / `socialProfiles` / `metrics`; Nikhil owns `shareImage` / `company.logo`. Nikhil's author work adds fields to `team`, so agree on the field names first.
- `app/content/projects.ts`: Rajath only (case studies + DRDO de-duplication). Nikhil reads it for `llms.txt`.

---

## Rajath

- [ ] `High` **Use one set of office addresses and phones everywhere (NAP).** The structured data now reads `officeLocations` (`app/content/site.ts:27`), but the visible copy still disagrees with it:
  - [ ] Footer renders the old `offices` list ("One Zabeel, Dubai" / "Shams, Sharjah") — `app/content/site.ts:19`, `app/components/site-chrome.tsx:124`. Switch it to `officeLocations`.
  - [ ] Contact page shows the India address as "Tank Shore Rd, BTM Layout, 560076" and phone `+91 95053 66819` — `app/contact-us/contact-form-client.tsx:79`, `:88`. The schema uses Koramangala 560034 and `+91-888-411-5206`. Render both from `officeLocations` once the business confirms the correct values.
  - [ ] Add a time zone to the office hours ("Mon–Fri 8am to 8pm" → e.g. "IST" / "GST") — `app/contact-us/contact-form-client.tsx:70`, `:96`.
  - [ ] Optional: add a map embed per office on `/contact-us`.
- [ ] `High` **Complete `sameAs` and show social links.** `socialProfiles` (`app/content/site.ts:48`) only has LinkedIn and Clutch. Add YouTube, Instagram (and any other official profiles), and render them as links in the footer, which currently has none.
- [ ] `High` **Rewrite the thin case studies as problem → approach → measurable outcome** (`app/content/projects.ts`): DRDO-DYSL AI, Anlyz × Trend Micro, Cleanstart, Fort AI (`ai-and-automation`), Eventus. Give Fort AI, Cleanstart and Anlyz their own section headings instead of the shared security template. Needs real figures from the business.
- [ ] `Medium` **Fix industry metrics and the "not projections" claim.**
  - [ ] Defence and Manufacturing show identical figures (200 hours → 15 seconds, 57–73%, 22%, 96%, 94%) — `app/content/industries.ts:45` and `:85`. Replace with page-specific, sourced figures.
  - [ ] The section copy says "Real outcomes from deployed systems — not projections." (`app/industries/[slug]/page.tsx:89`) while several figures are labelled "Projected" (Defence 96%, Healthcare 98%, FinTech 99% uptime). Change the copy, or drop the projected figures.
- [ ] `Medium` **Stop repeating one paragraph four times on industry pages.** `CapabilitiesSection` renders the same `description` under every system card — `app/industries/[slug]/capabilities-section.tsx:145`. Give each entry in `systems` its own short description.
- [ ] `Medium` **Fix the heading jump on industry pages (H1 → H3).** "Common systems we build" is a `<p>` (`app/industries/[slug]/capabilities-section.tsx:63`); make it an `<h2>`.
- [ ] `Quick Win` **Put real spaces in the homepage H2.** `RevealTextSection` renders each word as an `inline-block` span with only a CSS margin, so crawlers read "WedesignandbuildAIsystems…" — `app/home/sections/reveal-text-section.tsx:131`. Emit a `{" "}` text node between spans.
- [ ] `Quick Win` **Add an H1 to `/contact-us`** (e.g. "Contact Sketchmonk"). The first heading is currently the H3 "Write to us" — `app/contact-us/contact-form-client.tsx:24`.
- [ ] `Quick Win` **Write alt text for content images** (currently `alt=""`):
  - [ ] Homepage: `app/home/sections/domains-section.tsx:99`, `app/home/sections/capabilities-section.tsx:295`
  - [ ] `/projects`: `app/projects/sections/featured-projects-section.tsx:28`, `app/projects/sections/supporting-portfolio-section.tsx:33`
  - [ ] `/solutions`: `app/solutions/page.tsx:108`, `:156`; solution hero `app/solutions/[slug]/page.tsx:104`
  - [ ] `/industries`: `app/industries/page.tsx:237`
  - [ ] `/about` insights: `app/about/insights-section.tsx:69`
  - [ ] Logo icon: `app/components/site-chrome.tsx:294` (alt "Sketchmonk" unless the wordmark beside it already supplies the name)
  - [ ] Blog author avatar (shown twice): `app/blogs/[slug]/page.tsx` `AuthorBadge` — use the author's name, or keep it decorative on purpose
  - Purely decorative backgrounds (e.g. `app/projects/sections/projects-hero-section.tsx:8`) can stay `alt=""`.
- [ ] `Quick Win` **Fix the SportDex card**, which reuses Garagzy's description and image (`app/content/solutions.ts:517`).
- [ ] `Quick Win` **Resolve "16+ years" vs "Founded in 2011"** (`app/content/site.ts:62`): change to "15+", or compute it from `company.founded`.
- [ ] `Quick Win` **De-duplicate DRDO in `ai-portfolio.md`.** `drdo` and `drdo-dysl-ai` both use the title "Defence-sector product engineering" (`app/content/projects.ts:35`, `:152`). Give them distinct titles and summaries, or merge them. Best done with the case-study rewrite.
- [ ] `Quick Win` **Link the "More work" cards on `/projects`.** The 11 cards only open the contact modal (`app/projects/sections/supporting-portfolio-section.tsx:27`), so crawlers find no URL. Link each to a relevant solution or case study.
- [ ] `Optional` Enrich `CreativeWork` on project pages (`app/projects/[slug]/page.tsx:72`) with `datePublished`, `image`, `client`/`sourceOrganization`, and outcome text. Do it alongside the case-study rewrite.

---

## Nikhil

1. [x] `High` **Clean up `llms.txt`** (`app/content/ai-resources.ts:11`): the client list names PocketBits, CULT.FIT, QuickDok, BlockWiz, etc., which have no case-study pages. Link the live case studies (`/projects/<slug>`) instead, and add `/about`, `/blogs` and `/contact-us` to "Important pages".
2. [x] `Medium` **Author E-E-A-T.** Code done; the `bio`, `credentials` and `linkedin` values in `team` are still empty until the business supplies them.
  - [x] Add an author page (e.g. `/authors/arjun-p` or `/about#arjun-p`) with bio, credentials and LinkedIn. → `/about#<slug>` anchors on the leader cards.
  - [x] Add `author.url` and `author.sameAs` to the `BlogPosting` schema (`app/blogs/[slug]/page.tsx:117`). Team authors (matched by name) now get the full `Person` from `personSchema()`.
  - [x] Add bio / LinkedIn fields to `team` (`app/content/site.ts:238`), show them on `/about`, and emit `Person` entities for the directors (linked to the Organization via `worksFor`).
3. [x] `Medium` **Shorten blog `<title>`s.** Suffix dropped and optional `seoTitle` supported; the Strapi field and per-post values are listed under "Blog content in Strapi". Drop the `| Sketchmonk Blog` suffix (`app/blogs/[slug]/page.tsx:51`) — `og:site_name` already names the site. For titles that are still over ~60 characters, consider an optional `seoTitle` field in Strapi and use it here when present.
4. [x] `Medium` **Add contextual links from blog posts to services.** "Related solutions" cards at the end of each post, picked by keyword rules in `relatedSolutions()` (`app/content/blogs.ts`). Add a "Related solution" block on blog posts that links `/solutions/defensive-modernization` and `/php2shell` (e.g. driven by a Strapi tag or category).
5. [x] `Medium` **Remove the duplicate FinTech industry entry.** Duplicate removed, `health` deleted and 308-redirected to `/industries/healthcare`, MedTech's copied FinTech FAQ replaced, and `allIndustries` used everywhere (incl. `/static-content.md`, which now uses the shared builder). `fintech` exists in both `industries` and `industries2` (`app/content/industries.ts:143` and `:283`), and `/industries/health` renders FinTech copy (`app/content/routes.ts:6`). Remove the duplicate and either give `health` its own content or delete it. Land this before Rajath's industry content changes.
6. [x] `Quick Win` **Add `FAQPage` schema to the solution pages** (done via `faqPageSchema()`, also used on the industry pages) using the `solution.faqs` already rendered by `FaqBlock` (`app/solutions/[slug]/page.tsx:327`). Consider a shared `faqPageSchema()` helper in `app/content/schema.ts` and reuse it on the industry pages (`app/industries/[slug]/page.tsx:54`).
7. [ ] `Quick Win` **Proper social share images.** *Waiting on design's 1200×630 image (decided 28 Nov 2026 not to generate cards in code). Once it arrives: add it to `public/`, point `shareImage` at it, and switch `twitter:card` to `summary_large_image` in `pageMetadata()` and the root layout.* `pageMetadata()` (`app/content/metadata.ts`) and the root layout use the 512×512 favicon (`shareImage`, `app/content/site.ts:53`) with `twitter:card` "summary". Create a 1200×630 default OG image (or per-route `opengraph-image.tsx`), use it in `shareImage`, and switch to `summary_large_image`.
8. [ ] `Quick Win` **Use a real logo in the Organization schema.** *Waiting on design's logo file: Google needs at least 112×112 px, and the only other PNG (`logo-dark.png`) is 204×42.* `logo` points at `/favicon.png` (`app/content/schema.ts:25`); use a proper logo PNG.
9. [x] `Quick Win` **Trim meta descriptions to ≤160 characters** (all 30 sitemap pages now ≤160 with no duplicates; `pageMetadata()` warns in dev when a title is >60 or a description is >160):
  - [ ] Homepage — 177 (`app/page.tsx:17`)
  - [ ] `/industries` — 215 (`app/industries/page.tsx:149`)
  - [ ] `/contact-us` — 172 (`app/contact-us/page.tsx:11`)
  - [ ] `/blogs` — 166 (`app/blogs/page.tsx:21`)
  - [ ] `/industries/retail` — 190, `/solutions/healthcare-and-wellness` — 191, `/solutions/ecommerce-solutions` — 184, `/solutions/defensive-modernization` — 163 (`app/content/industries.ts`, `app/content/solutions.ts`)
10. [x] `Quick Win` **Trim titles to ~60 characters** (all 30 sitemap pages now ≤60, no duplicates): `/projects` 77 (`app/projects/page.tsx`), homepage 65, `/contact-us` 65, `/about` 63, `/blogs` 63, `/php2shell` 63, `/industries/education` 63.
11. [x] `Quick Win` **Update the `/projects` meta description** (now names the five case-study clients; also moved the `/ai-services.md` and `/ai-portfolio.md` builders into `ai-resources.ts` and removed the unused copies): it lists PocketBits, QuickDok, BlockWiz, etc., which have no case-study pages (`app/projects/page.tsx:14`). Name the clients that do.
12. [x] `Quick Win` **Expand `ai-faq.md` answers to 40–60 words** (6 answers, 45–52 words, each with links to the backing pages), each linking to the matching page (`buildFaqMarkdown`, `app/content/ai-resources.ts:141`).
13. [x] `Optional` Add `SpeakableSpecification` to key pages (homepage, solution pages, blog posts).
    - **Skipped (decided 2026-11-28):** Google's Speakable is still beta and only applies to news articles in US English on Google Assistant, so these pages don't qualify. No AI engine has said it reads Speakable markup. It would also add CSS selectors to the schema that break silently when the layout changes. Revisit only if Google opens it up beyond news.
14. [x] `Optional` Add `HowTo` schema to step-based content (PHP2Shell four-phase framework). Google retired HowTo rich results in 2023, so the benefit is mainly for AI engines.
    - **Skipped (decided 2026-11-28):** the four phases are a service Sketchmonk performs, not instructions the reader follows, so `HowTo` would misdescribe the page. Google no longer shows HowTo rich results. If it's ever wanted, the phases could go in the existing `Service` node (`app/php2shell/page.tsx`) as a `hasOfferCatalog`, built from the `phases` array.
15. [ ] `Optional` Add a `LocalBusiness` / `ProfessionalService` node per office, if local search matters.
    - **On hold (decided 2026-11-28), waiting for Rajath's NAP task and the business to confirm the office addresses.** Today `/contact-us` shows the India office as BTM Layout 560076 / `+91 95053 66819`, while `officeLocations` has Koramangala 560034 / `+91-888-411-5206`. Office markup on that page has to match the visible text, so building it now would add to the mismatch.
    - **When unblocked:** add `officeSchema(office)` to `app/content/schema.ts`, built from `officeLocations`. Each office is a `ProfessionalService` with `@id` `/contact-us#office-in` or `#office-ae`, `parentOrganization` set to the Organization, plus address, phone, email, URL and opening hours (Mon–Fri 08:00–20:00). Render both as one `@graph` on `/contact-us`. Add `geo` / `hasMap` only with real coordinates and map links.
16. [x] `Optional` When a blog slug changes in Strapi (e.g. the "word-press" slug), add the old → new 301 in `movedPages` (`next.config.ts:5`).
    - **Done differently:** renamed posts go in `renamedBlogSlugs` (`app/content/blogs.ts`), not `movedPages`. The blog page sends a 308 to the new slug only when Strapi has no post at the old one. That means the code can ship before or after the Strapi rename and neither order breaks the post. A `movedPages` entry would send readers to a 404 if it deployed before the rename.
    - **Already mapped:** `…-exploited-in-word-press-within-hours` → `…-exploited-in-wordpress-within-hours`. The redirect starts working once the slug is changed in Strapi.
    - **Future renames:** add one `[old, new]` line to the map and keep the old lines. Unlike `movedPages`, this redirect drops query strings (such as `utm_*`); reading them would stop the page from being cached (ISR).

---

## Tasks outside the codebase (not assigned)

These come from the audit but aren't code changes. They are listed for reference and aren't assigned to anyone.

### Domain, hosting and DNS (Critical)

- [ ] Point `sketchmonk.tech` / `www.sketchmonk.tech` at this app, or set a registrar/CDN-level 301 that keeps the path, to `https://sketchmonk.com`. The host redirect in `next.config.ts` only works once `.tech` traffic reaches the app.
- [ ] Fix or renew the TLS certificate on `sketchmonk.tech` (Chrome showed "Privacy error"), then check it at ssllabs.com/ssltest.
- [ ] After deploying, check the live site: canonical tags, `robots.txt` sitemap line, `/sitemap.xml` (no 404s, includes blog posts), and the 308 redirects for retired URLs.

### Google Search Console and Bing

- [ ] Verify the `sketchmonk.com` property (Domain property preferred).
- [ ] Submit `https://sketchmonk.com/sitemap.xml`. Remove any old `.tech` sitemap submission.
- [ ] If `sketchmonk.tech` was a verified property, use the **Change of Address** tool to move it to `.com`.
- [ ] Run URL Inspection on `/about`, `/solutions`, `/projects`, `/industries` to confirm Google picks the self-referencing canonical. Request re-indexing.
- [ ] Watch the **Pages** report for "Duplicate, Google chose different canonical" and 404s over the following weeks.
- [ ] Optional: do the same in Bing Webmaster Tools (it also feeds ChatGPT Search / Copilot).

### Business decisions and data needed before some code tasks

- [ ] Confirm the official office addresses and phone numbers (India: Koramangala 560034 vs BTM Layout 560076 vs Clutch's 560095; UAE: Za'abeel 1 vs One Zabeel; is Sharjah still an office?) and the office-hours time zone.
- [ ] Collect measurable outcomes and client approval for public figures for the DRDO-DYSL, Anlyz × Trend Micro, Cleanstart, Fort AI and Eventus case studies. Defence work may need clearance.
- [ ] Get real, sourced metrics for each industry page to replace the duplicated or projected ones.
- [ ] Decide whether to restore case-study pages for clients named elsewhere (PocketBits, CULT.FIT, QuickDok, ANSCER Robotics, etc.) or stop naming them as proof.
- [ ] Get bios, credentials and LinkedIn URLs for Arjun P (blog author) and the four directors.
- [ ] Get a 1200×630 OG image and a proper logo file from design.

### Third-party profiles and brand entity

- [ ] Update **Clutch**: description (currently "design studio for business websites and apps"), address, current positioning.
- [ ] Update **Cutshort**: founding year (shows 2010; the site says 2011), description.
- [ ] Make sure the LinkedIn, YouTube and Instagram profiles exist, are current and link back to `sketchmonk.com`. Collect the URLs for `sameAs`.
- [ ] Create or verify **Google Business Profile** listings for the Bengaluru and Dubai offices, using the same NAP as the site.
- [ ] Pursue trust signals that suit defence and cyber positioning: certifications (e.g. ISO 27001), awards, partner badges, then add them to the site.

### Blog content in Strapi (CMS)

- [ ] Add a short-text field named `seoTitle` to the Blog content type, then fill it in for each post. The site uses it for `<title>` when set (the post title stays as the H1, `og:title` and schema `headline`). Without the old `| Sketchmonk Blog` suffix the titles are 72–101 characters; the suggestions below are all ≤60:

  | Post slug | Title length now | Suggested `seoTitle` | Length |
  |---|---|---|---|
  | `afraid-to-touch-the-code-…` | 79 | How Missing Type Safety Slows Down Legacy PHP Systems | 53 |
  | `before-you-modernise-a-legacy-php-system-…` | 72 | Before Modernising Legacy PHP, Find Out What It Does | 52 |
  | `file-inclusion-the-old-web-flaw-…` | 78 | File Inclusion: The Old Flaw Attackers Used on WordPress | 56 |
  | `one-front-door-two-systems-…` | 93 | Secure Legacy PHP Modernisation, Route by Route | 47 |
  | `paying-too-much-to-host-an-old-php-application-…` | 75 | Old PHP App Hosting Costs: Where the Money Really Goes | 54 |
  | `the-big-bang-rewrite-…` | 87 | Big-Bang Rewrite: The Riskiest Way to Modernise | 47 |
  | `tsb-2018-what-a-failed-migration-cutover-costs-…` | 101 | TSB 2018: What a Failed Migration Cutover Costs | 47 |
  | `two-systems-one-login-…` | 88 | Secure Sessions While PHP and Node.js Run Side by Side | 54 |
  | `unsupported-php-and-compliance-…` | 88 | Unsupported PHP vs PCI DSS, DPDP Act and Gulf Data Laws | 55 |
  | `who-will-maintain-your-legacy-php-system-…` | 95 | Who Will Maintain Your Legacy PHP System in Five Years? | 55 |
- [ ] Fill in `alternativeText` for images in the Strapi media library, including the author avatar.
- [ ] Fix the slug that splits "word-press": change it to `file-inclusion-the-old-web-flaw-attackers-exploited-in-wordpress-within-hours` in Strapi. The redirect from the old slug is already in code (`renamedBlogSlugs`, `app/content/blogs.ts`), so this can be done at any time.
- [ ] Before publishing, check the generated slug of any title containing brand names. Strapi's slug generator splits words at capital letters ("WordPress" → `word-press`, "JavaScript" → `java-script`, "TypeScript" → `type-script`). Fixing a slug after publishing needs a redirect. The existing `node-js` and `india-s` slugs read fine, so leave them.
- [ ] Link the primary sources the posts already name: FCA final notice, PRA, CISA KEV, NIST CSF 2.0, W3Techs, PCI SSC, Stack Overflow Developer Survey, Martin Fowler / Thoughtworks, the UCL / Microsoft Research study, Patchstack.
- [ ] Open each question-style section with a 40–60 word direct answer.
- [ ] Replace repeated generic H2s ("The decision you're facing", "Could your website be next?") with topic-specific questions.
- [ ] Define key terms in an "X is…" sentence near the top (strangler fig, file inclusion, etc.).
- [ ] Turn data into Markdown tables (the TSB fines, PHP end-of-life dates, PHP 7.4 vs 8.5 benchmarks). The renderer already supports GFM tables and has table styles.
- [ ] Add in-body links to `/solutions/defensive-modernization` and `/php2shell`, and point the in-body CTA at `/contact-us` instead of a `mailto:` link.

### Content strategy

- [ ] Plan posts beyond legacy PHP: AI automation, defence software, SOC tooling, robotics UX — the site's headline services currently have no posts.
- [ ] Cover long-tail questions for headline services (e.g. "how to build a SOC dashboard", "AI for defence operations").

### Measurement (not checkable from HTML)

- [ ] Core Web Vitals / page speed: pagespeed.web.dev
- [ ] Rich-result eligibility: search.google.com/test/rich-results (after the FAQ schema ships)
- [ ] Backlinks and domain authority: Ahrefs, Semrush or Moz
- [ ] Re-run the audit once the codebase tasks are deployed.

---

## Already done (for reference)

Fixed in `b115e33` and earlier, so not repeated above:

- [x] `siteUrl` is `https://sketchmonk.com`; no `sketchmonk.tech` references remain in the code (canonicals, og:url, Organization `url`, robots.txt, llms.txt).
- [x] Every indexed page sets a self-referencing canonical and its own og:url / og:title through `pageMetadata()`. The root layout no longer forces the homepage canonical onto `/about`, `/solutions`, `/projects`, `/industries` and `/ai-content-index`.
- [x] Sitemap is built from live content routes plus all Strapi blog posts, uses real `lastModified` for posts, and has no fake shared lastmod (`app/sitemap.ts`).
- [x] Retired and 404 URLs (4 solutions, 8 projects, old `/services/*`) 308-redirect to live pages; `/solutions/enterprise-platforms` redirects to `/solutions/business-solutions` (`next.config.ts`).
- [x] `.tech` host → `.com` redirect is in `next.config.ts` (DNS still needed — see the non-code tasks).
- [x] Homepage card no longer links to `/projects/cultfit`.
- [x] `/ai-content-index` is generated from live routes, so it no longer links to dead URLs.
- [x] Blog index has crawlable pagination (`/blogs/page/[number]`) instead of a JavaScript-only "Load more".
- [x] Organization schema uses one `PostalAddress` per office, `ContactPoint`s, and `sameAs` (LinkedIn and Clutch so far).
- [x] `BlogPosting` author includes `jobTitle`; posts with no author are credited to the Organization.
- [x] Shared JSON-LD helpers (`app/content/schema.ts`) for Organization, WebSite and BreadcrumbList.

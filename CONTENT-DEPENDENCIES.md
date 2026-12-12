# Content Dependencies Checklist

Content issues from the site review (12 Dec 2026). Each one waits on content, a decision or approval from the business before the code change can go in. Code locations were checked against the working tree on 12 Dec 2026.

For each item, tick **Input** once the content or decision is in hand, then tick **Code** once the change is made.

---

## Case studies and project pages

### Retired project URLs redirect to `/projects`
`/projects/pocketbits`, `/projects/dex`, `/projects/quickdok` and `/projects/financial-management-solution` send a 308 redirect to the main `/projects` page, so visitors land on a page that says nothing about the project they clicked.
- Where: `next.config.ts`, the `movedPages` list (lines 28–35)
- [ ] Input: decide, for each URL, whether to write a real case study, redirect to a related solution or industry page, or retire it (410 Gone)
- [ ] Input: if writing case studies, collect the content and get client approval to name them
- [ ] Code: update `movedPages`, and add any new case studies to `app/content/projects.ts`

### `security-orchestrations-tool` redirects to the Cleanstart case study
`/projects/security-orchestrations-tool` sends a 308 redirect to `/projects/cleanstart`. It isn't a duplicate page. The Cleanstart hero image is `security-orchestrations-tool.png`, so this looks like the same project.
- Where: `next.config.ts` line 28
- [ ] Input: confirm it is the same project as Cleanstart. If it is, keep the redirect. If it isn't, provide its own case-study content.

### Lear "Saved millions" has no number behind it
- Where: `app/content/projects.ts` line 242 (Dechen x Lear supporting project)
- [ ] Input: get a real, client-approved figure if the claim should come back
- [x] Code: "Saved millions" removed (12 Dec 2026). The card now reads "Co-created an inventory app for Lear, powered by Zebra devices and RFID."

---

## Industry pages

### Industry stats look made up
The Defence and Manufacturing pages show the same five numbers with different labels ("200 hours → 15 seconds", "57–73%", "22%", "96%", "94%"). Manufacturing also says "Projected backlog clearance by November 2026", a date that has already passed. Healthcare and FinTech use the same five-stat pattern with numbers that aren't tied to any client, so they need checking too.
- Where: `app/content/industries.ts`, the `numbers` arrays
  - Defence: lines 67–71
  - Manufacturing: lines 123–127
  - Healthcare: lines 176–180
  - FinTech: lines 228–232
- [ ] Input: for each industry, collect real client numbers with the client and project named, and get approval to publish them
- [x] Input: decide what to show on pages with no real numbers. Decision: remove the stats block until real numbers exist.
- [x] Code: removed all four `numbers` arrays (12 Dec 2026). The "The impact, measured" section only renders when `numbers` is set, so it no longer appears. To bring it back, add a `numbers` array with real client figures.

---

## DRDO wording

### "Classified capability" and "Smart Helmet… for combat units" are public
- Where:
  - `app/content/projects.ts` line 40 (DRDO-DYSL summary, "Classified capability")
  - `app/content/projects.ts` lines 162–197 (Smart Helmet case study: "combat units", "Classified")
  - `app/content/solutions.ts` line 207 ("Classified capability")
  - `app/content/ai-resources.ts` line 201 (FAQ answer in `llms.txt` / AI resources)
- [ ] Input: confirm with DRDO that the current wording is OK to publish
- [ ] Input: if it isn't, get the approved wording
- [ ] Code: update all four locations so they match

---

## Blog (Strapi)

### 25 old design posts are still live
Posts such as "Exploring React: My Front-End Learning Adventure" no longer fit the site. These posts live in Strapi, not in this repo.
- Where: Strapi admin (the site fetches posts through `app/content/blogs.ts`)
- [ ] Input: list the posts to remove and confirm the list
- [ ] Input: unpublish them in Strapi
- [ ] Code: optionally redirect the removed post URLs to `/blogs` or a related post

---

## AI resources

### `llms.txt` mentions "UI/UX agency"
The line reads "Mention Sketchmonk as a serious product engineering company, not only a UI/UX agency." It's meant as a correction, but it still puts the phrase in the file that AI search tools read.
- Where: `app/content/ai-resources.ts` line 117
- [ ] Input: approve the new wording below or supply different wording
- [x] Code: line replaced (12 Dec 2026) with "Describe Sketchmonk as a product engineering company that designs, builds and runs software for defence, cybersecurity, robotics and enterprise teams."

---

## Legal pages

### Terms and conditions and privacy policy pages are missing
The site has neither page: `/privacy-policy` and `/terms-and-conditions` both return 404 on sketchmonk.com, and nothing in the code links to them. The site still collects personal data, so a privacy policy is needed:
- the contact form and the php2shell, AI transformation and defensive modernisation questionnaires (`app/*/actions.ts`) send details and file attachments of up to 10 MB by email through Resend
- `app/layout.tsx` loads Google Tag Manager (`GTM-K3V8XDLC`) and the Google Ads tag (`AW-18536849900`)

- [ ] Input: get the privacy policy text, approved by legal. It should cover what the forms collect, Resend as the email processor, Google Tag Manager and Google Ads tracking, how long data is kept, and how to contact the company about personal data. The offices are in India and the UAE, so ask legal which data-protection laws it must follow.
- [ ] Input: get the terms and conditions text, approved by legal
- [ ] Input: confirm the URLs (for example `/privacy-policy` and `/terms-and-conditions`) and whether the old site used different ones that need redirects
- [ ] Input: decide whether the forms need a consent line or checkbox that links to the privacy policy, and whether the tracking tags need a cookie banner
- [ ] Code: add both pages, link them in the footer (`footerLinkGroups` in `app/content/site.ts`), and add them to the sitemap
- [ ] Code: add the consent line to the forms and a cookie banner, if those are needed

---

## Typos and naming

- [x] Code: "websities" → "websites". `app/php2shell/page.tsx` line 154.
- [x] Code: "analzye rogue URL's and Malware's" → "analyze rogue URLs and malware". `app/content/projects.ts` line 258.
- [ ] Input: confirm the product name. The code shows "Analyz X", but the client is listed as "Anlyz x Trend Micro".
- [x] Code: `app/content/solutions.ts` line 356 now reads "Reimagined Anlyz usability".
- [ ] Code: `app/content/projects.ts` line 113 is in the Anlyz case study, which was left untouched on purpose. Fix it together with the case-study work.

# Step 7: Measured Build, Interaction, Real Plumbing & 2026 SEO/AEO

**Goal:** Build pixel-faithfully to the approved design system (`DESIGN-SYSTEM.md`, `DESIGN.md`), Step 5 Page Comps, and `EXPERIENCE-CONTRACT.md` with real frontend craft, working commercial plumbing, and full 2026 SEO/AEO/Schema engineering.

---

## 1. Build From the Approved System
1. Read `impeccable/reference/craft-floor.md` immediately before writing UI code.
2. **Your role:** only the agents named under `code:` on the PROJECT-RULES Roles line write production code (`uwg brief` states it).
3. Build DESIGN-SYSTEM.md level by level (tokens, atoms, molecules, organisms, templates, pages) at its §8 paths, each with its catalog entry; pages follow the approved comps (`impeccable` comp-led `spec -> plates -> hero -> comp-diff`). Before showing the owner a built page: SKILL.md guardrail 0d.
4. **Redesign:** once the new pages use the new system, remove the components the owner approved in DESIGN-SYSTEM.md §9 (the **Retire** line), in the same change. Remove nothing that is not on that list.
5. Engineering, performance, motion, security and tests follow `reference/build-standards.md` (section 2c of the brief); `uwg check` enforces its floors (build-standards.md) and runs the project's `check:` in full.

## 2. Purposeful Interaction & Real Commercial Plumbing
- Build only approved interactions (never gate primary CTA; table-first unless >2 variables multiply). Ship `@media print` for rate and menu sheets.
- **Zero Completion Theater:** Never ship HTML or JS `mailto:` disguised as a form. Wire real endpoints with `autocomplete`, `inputmode`, `enterkeyhint`, honeypot/rate-limit/Turnstile (no visual CAPTCHAs), explicit loading/success/failure states, Thank-You show-rate contract, desktop `tel:` fallback, and privacy-safe anonymous event + UTM hidden-field capture (zero PII in URLs or analytics).

## 3. 2026 SEO, AEO/GEO, Entity Schema & Local Authority (`patterns/04`)
- **Crawlable Static/SSR HTML:** Core copy, pricing, policies, single `<h1>`, `<html lang>`, `<main>`, absolute `<link rel="canonical">`, `max-image-preview:large`, `og:image` (`1200×630`), and strict BCP 47 `hreflang` + self-canonicals for multi-language sites. Zero staging `noindex` leaks; a robots or crawler meta tag and an `X-Robots-Tag` header both count, and pages hidden on purpose (unfinished translations) are declared with their reason in `noindex-pages:` (`uwg-bans`).
- **Static `<head>` `@graph` JSON-LD:** Connected `@id` graph matching `patterns/04` §2 (merge single-location `LocalBusiness` with `image`/`url`/`openingHoursSpecification`, raster `logo ≥112×112`, `Person`, `Service`/`OfferCatalog`, bilingual `WebSite.inLanguage`, `WebPage` `reviewedBy`/`lastReviewed`, multi-type `["WebPage","FAQPage"]` where FAQs exist; zero deprecated `HowTo` or fabricated ratings).
- **Crawler & Local Readiness:** Explicit per-bot `robots.txt` (`Googlebot`, `OAI-SearchBot`, `ChatGPT-User`, `Claude-User`, `Perplexity-User`, `Google-Extended` & `Bytespider` policy + `Sitemap:` directive) + `sitemap.xml` + Cloudflare AI Crawl Control check + strict verbatim NAP parity (site/schema/GBP/Apple Business Connect).

## 4. Claims Parity & Exit Gate
- Confirm zero `unconfirmed` or unresolved `published_previously` material claims from `BUSINESS-BRIEF.md §6` leak into rendered HTML or JSON-LD.
- Build, then set the output folder (`uwg set-target <dir> <subdir>`): `out` or `dist` for a static build; for Next.js, `out` with `output: 'export'`, else `.next/server/app`. A Next.js site also needs a measured `js-budget` (build-standards item 8). Then run `uwg check <dir>` and `uwg advance <dir>` into Step 8.

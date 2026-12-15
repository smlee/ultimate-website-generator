# Pattern Canon 04: Technical SEO, 2026 AEO/GEO, Entity Schema, Local Authority & Telemetry

> **Operational Pre-Ship Spec for UWG Steps 3, 5 & 6.** Precedence: User Brief → Hard Truth/Accessibility/Technical Safety Floors → Committed `impeccable` Direction → Conditional Patterns. All automated SEO/AEO checks are **binary Pass/Fail safety floors** — never Goodhart design craft or fabricate tags to chase points.

---

## 1. 2026 AI Search / AEO / GEO Direct-Extraction Engineering

### 1.1 The 6-Layer Readiness Separation (Binary Pass/Fail — No Gameable Scores)
Never collapse presence into AI effectiveness. Verify each layer independently and keep technical readiness strictly separate from external citations/revenue (missing evidence = *not measured*, never `0` or averaged away):
1. **Delivery presence** — public `200` SSR/static HTML and machine-readable blocks exist (no empty CSR shell, no accidental `noindex`).
2. **Syntactic usability** — JSON-LD parses cleanly, non-empty (no `{}`/`[]`), valid `@context: "https://schema.org"`.
3. **Entity identity** — accurate `@type`, stable `@id` URIs, consistent names, canonical URL agreement across pages/locales.
4. **Graph meaning** — contextual `source -> relation -> target` links (`provider`, `offers`, `author`, `reviewedBy`, `mainEntity`). **Repeated global `Organization.sameAs` alone is NOT page-specific entity graph meaning.**
5. **Answer & evidence quality** — direct, current, attributable claims matching visible copy verbatim.
6. **External effectiveness** — observed live retrieval, accurate citation, and LLM referral traffic (measured post-launch, never inferred from markup).

### 1.2 Mandatory SSR / Static HTML Delivery (Two-Stage Verification)
- **Hard Law:** Non-Google, non-Bing AI crawlers (`GPTBot`, `ClaudeBot`, `PerplexityBot`, `CCBot`) **do not execute JavaScript**. Core copy, prices, schedules, FAQs, comparisons, and JSON-LD MUST be server-rendered or statically pre-rendered in raw HTML (never GTM/client-injected).
- **Step 7 (Pre-Deploy Local Build):** Inspect built static HTML or rendered SSR route output directly to confirm core copy and valid parsed `<script type="application/ld+json">` exist before hydration.
- **Step 8 (Post-Deploy Live/CDN Check):** Run `curl -sA "ClaudeBot" <live-url>` to verify the CDN/WAF returns `200` HTML with visible core text and JSON-LD intact (not a Cloudflare bot-block or CSR shell). Never mandate `<dfn>` or `<table>` tags on pages that don't genuinely need glossaries or matrices.

### 1.3 Direct-Extraction HTML & Information Gain Spec (Hero-Exempt)
Google AI Mode (~75M DAU / ~100M+ MAU; ~93% zero-click — treat as a **billboard surface**) and AI Overviews (15–35% CTR drag on informational queries; up to 50% on definitions) extract discrete claims from structured sections.

| Element | Executable Engineering Spec |
|---|---|
| **Answer lead (Hero & Service-Lander Exempt)** | **Scope:** Dedicated service, pricing, FAQ, comparison, and editorial subpages or collapsed static/SSR `<details>` reference vaults lead each H2 block with a **1–3 sentence definitive answer**. **EXEMPT above-the-fold hero openings AND word-minimal primary service landing pages (`~180–350` visible words)** — never bloat a calm service homepage into an SEO essay. |
| **Semantic HTML** | `<main>`, `<article>`, `<section>`, `<nav>`, `<figure>`, `<abbr>`, accurate `<html lang="...">`. Use `<table>` where genuinely comparing plans/pricing/schedules, `<ol>` for numbered steps, `<dfn>` for glossary definitions, `<cite>` + `<q>` for attributions, `<time datetime="YYYY-MM-DD">` for publish/review dates. |
| **Media & Discover** | `<meta name="robots" content="max-image-preview:large">`; primary editorial images ≥ 1200px wide; validated `og:image` `1200×630` returning HTTP `200`; descriptive `alt` (`alt=""` for decorative). |
| **Titles / Metas / H1** | Title ~600px desktop / ~660px mobile (topic front, brand end; expect ~60% Google rewrites). Meta description 140–160 chars with click-cue. Single `<h1>` is UWG convention (Google tolerates multiple). |
| **Information Gain (US Patent 11,157,557)** | Every priority non-navigational page ships ≥ 1 unique artifact absent from the current top-10: **(1)** primary data/survey/rate table, **(2)** proprietary framework/model, **(3)** first-hand operational testing/real schedules, **(4)** balanced comparison ("where we win / where alternatives win" — dishonest "we win every row" gets demoted), **(5)** named, credentialed expert quote. |

### 1.4 Explicit Per-Bot `robots.txt` Policy & Cloudflare AI Block Audit
Document per-bot policy and rationale in `RELEASE-RECORD.md`; reassess quarterly and decide on any new AI bot in logs **the same week it appears**. Commercial sites typically allow live retrieval bots while setting training-bot rules per IP strategy; publishers often block training bots.

| Crawler | Function | Default Commercial Policy | Critical Operational Note |
|---|---|---|---|
| `Googlebot` | Google Search + AI Overviews / AI Mode | **Always Allow** | Required for Search & AI Overviews. Ignores `crawl-delay`. |
| `Google-Extended` | Gemini Apps + Vertex AI grounding | Allow/Disallow per IP policy | **DOES NOT control Google Search or AI Overviews** (those use `Googlebot`). |
| `OAI-SearchBot` / `ChatGPT-User` | OpenAI live search / user fetch | **Allow** | Separate from training (`GPTBot`). |
| `GPTBot` / `ClaudeBot` / `PerplexityBot` | OpenAI / Anthropic / Perplexity training | Allow/Disallow per IP policy | Do not execute JS. |
| `Claude-User` / `Perplexity-User` | User-initiated live fetch | **Allow** | Triggered by active user prompts. |
| `CCBot` / `Applebot-Extended` / `Meta-ExternalAgent` | Common Crawl / Apple AI / Meta AI | Allow/Disallow per IP policy | Document explicitly; `Applebot-Extended` ≠ Applebot Search. |
| `Bytespider` | ByteDance / TikTok | Disallow if unwanted | **MUST block at WAF/CDN** — historically ignores `robots.txt`. |

- **Cloudflare Post-July-1-2025 Audit (Mandatory):** Since July 1, 2025, Cloudflare blocks AI bots by default on new zones, **silently overriding `robots.txt`**. Verify `Cloudflare -> Bots -> AI Crawl Control` (and Akamai/Fastly/Vercel/Sucuri/Wordfence WAF rules) matches `robots.txt`. Note Cloudflare pay-per-crawl if monetizing access.
- **Multi-AI Surface Index Map:** Google AI Overviews/Mode → `Googlebot`; ChatGPT Live + Copilot → **Bing index** (Bing Webmaster Tools + IndexNow; Google does NOT support IndexNow); Perplexity → own crawl + Brave + Reddit/original research; Claude Search → Brave Search backbone + semantic HTML + explicit author entities.
- **Honest `llms.txt` Truth:** Optional, near-zero cost (keep if docs tool auto-generates it), **NOT a Google ranking signal** (John Mueller confirmed) and unproven for LLM retrieval lift. Never promise SEO/AEO lift from it.

---

## 2. Connected 2026 `@graph` Entity Schema Templates

### 2.1 Non-Negotiable Schema Engineering Rules
1. **Static/SSR in `<head>` ONLY** — never GTM/JS-injected; connect entities via stable `@id` in one `@graph`.
2. **Raster `logo` rule:** `logo` MUST be a raster image (PNG/WebP/JPG, **≥112×112**, never SVG).
3. **Curated `sameAs[]` (Quality > Quantity):** 5–10 authoritative profiles beat 50 directories (*Org:* Wikipedia, Wikidata, Crunchbase, LinkedIn, GitHub, official social; *Person:* LinkedIn, ORCID, Google Scholar, Muck Rack, NPI/NMLS/state bar/clinical registries).
4. **Explicit 2026 Bans & Compliance Limits:** **BAN `HowTo` for rich results** (removed Sept 2023; use visible `<ol>` steps). **`FAQPage` rich results** were restricted (Aug 2023) to authoritative gov/health sites — still use for AI extraction ONLY when verbatim Q&As are visible on-page. **BAN unverified/fabricated `AggregateRating`/`Review`** (Google demotes; **FTC Oct 2024 rule** fines up to **~$51,744/violation**). Enforce verbatim visible-copy parity on `BreadcrumbList`, honest `priceValidUntil` (no far-future dummy dates), canonical URL, and active locale.

### 2.2 Universal Base `@graph` (Non-Local / Multi-Location Parent)
*(Embed inside `<script type="application/ld+json">...</script>` in `<head>`. For **single-location local businesses**, replace the `Organization` node below with the merged `LocalBusiness` subtype in §2.3 — `LocalBusiness` inherits `Organization`, avoiding duplicate org nodes.)*
```json
{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization", "@id": "https://example.com/#org",
      "name": "Brand Legal Name", "url": "https://example.com/",
      "logo": { "@type": "ImageObject", "url": "https://example.com/logo-512.png", "width": 512, "height": 512 },
      "contactPoint": { "@type": "ContactPoint", "telephone": "+1-555-010-0199", "contactType": "customer service", "availableLanguage": ["en", "ko"] },
      "sameAs": ["https://www.linkedin.com/company/brand", "https://www.wikidata.org/wiki/Q000000"]
    },
    {
      "@type": "Person", "@id": "https://example.com/author/jane-doe/#person",
      "name": "Jane Doe, RN", "jobTitle": "Clinical Director", "image": "https://example.com/images/jane-doe.jpg",
      "worksFor": { "@id": "https://example.com/#org" },
      "hasCredential": { "@type": "EducationalOccupationalCredential", "name": "Registered Nurse (RN)", "credentialCategory": "license" },
      "sameAs": ["https://www.linkedin.com/in/janedoe", "https://npiregistry.cms.hhs.gov/provider-view/0000000000"]
    },
    {
      "@type": "WebSite", "@id": "https://example.com/#website",
      "url": "https://example.com/", "name": "Brand Name",
      "publisher": { "@id": "https://example.com/#org" }, "inLanguage": ["en-US", "ko-KR"]
    },
    {
      "@type": "WebPage", "@id": "https://example.com/services/#webpage",
      "url": "https://example.com/services/", "name": "Services & Transparent Pricing", "inLanguage": "en-US",
      "isPartOf": { "@id": "https://example.com/#website" }, "about": { "@id": "https://example.com/#org" },
      "reviewedBy": { "@id": "https://example.com/author/jane-doe/#person" },
      "lastReviewed": "2026-04-01", "dateModified": "2026-04-01",
      "breadcrumb": { "@id": "https://example.com/services/#breadcrumb" }
    },
    {
      "@type": "BreadcrumbList", "@id": "https://example.com/services/#breadcrumb",
      "itemListElement": [
        { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://example.com/" },
        { "@type": "ListItem", "position": 2, "name": "Services", "item": "https://example.com/services/" }
      ]
    }
  ]
}
```
*(Add `"potentialAction": { "@type": "SearchAction", ... }` to `WebSite` ONLY if working internal search exists; set internal search pages to `noindex,follow`. Monolingual sites use a single BCP 47 string for `WebSite.inLanguage`.)*

### 2.3 Vertical `@graph` Modules (Load ONLY the Matching Business Model)
- **AI-Extraction `FAQPage` (Multi-Type the Active `WebPage` Node — Matching Visible Q&As Verbatim):**
  ```json
  {
    "@type": ["WebPage", "FAQPage"], "@id": "https://example.com/services/#webpage",
    "url": "https://example.com/services/", "name": "Services & FAQ", "inLanguage": "en-US",
    "isPartOf": { "@id": "https://example.com/#website" },
    "mainEntity": [{ "@type": "Question", "name": "What is included in daily service?", "acceptedAnswer": { "@type": "Answer", "text": "Concise 1–3 sentence verbatim match of visible page copy." } }]
  }
  ```
- **CI Validation Gate:** Pass both **Google Rich Results Test** and **Schema Markup Validator (`validator.schema.org`)** with zero parse errors; keep a template schema inventory and check Google's live Rich Results Gallery quarterly.
#### Local: Single-Location Local Business (merges `Organization` + `LocalBusiness` subtype into `/#org`; chains keep parent `Organization` + child `LocalBusiness`/`Department` via `parentOrganization`):
  ```json
  {
    "@type": "HealthAndBeautyBusiness", "@id": "https://example.com/#org",
    "name": "Brand Legal Name", "url": "https://example.com/",
    "image": "https://example.com/images/studio-exterior.jpg",
    "logo": { "@type": "ImageObject", "url": "https://example.com/logo-512.png", "width": 512, "height": 512 },
    "telephone": "+1-555-010-0199",
    "address": { "@type": "PostalAddress", "streetAddress": "123 Main St Suite 100", "addressLocality": "Anytown", "addressRegion": "NY", "postalCode": "12345", "addressCountry": "US" },
    "openingHoursSpecification": [{ "@type": "OpeningHoursSpecification", "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"], "opens": "09:00", "closes": "18:00" }],
    "areaServed": [{ "@type": "AdministrativeArea", "name": "Example County, NY" }],
    "sameAs": ["https://www.linkedin.com/company/brand"],
    "hasOfferCatalog": { "@type": "OfferCatalog", "name": "Core Services", "itemListElement": [{ "@type": "Offer", "priceCurrency": "USD", "price": "450", "itemOffered": { "@type": "Service", "name": "Full-Day Studio Session", "provider": { "@id": "https://example.com/#org" } } }] }
  }
  ```
#### Ecommerce: Ecommerce / Catalog (`ProductGroup` + `MerchantReturnPolicy` + `OfferShippingDetails` with `deliveryTime`):
  ```json
  {
    "@type": "ProductGroup", "@id": "https://example.com/p/apron/#productgroup",
    "name": "Linen Apron", "productGroupID": "APRON-01",
    "variesBy": ["https://schema.org/color", "https://schema.org/size"], "brand": { "@id": "https://example.com/#org" },
    "hasVariant": [{
      "@type": "Product", "sku": "APRON-01-OAT-M", "name": "Linen Apron — Oat / M", "image": "https://example.com/images/apron-oat.webp",
      "offers": {
        "@type": "Offer", "url": "https://example.com/p/apron/?color=oat&size=m", "price": "185.00", "priceCurrency": "USD", "priceValidUntil": "2026-06-30", "availability": "https://schema.org/InStock",
        "hasMerchantReturnPolicy": { "@type": "MerchantReturnPolicy", "applicableCountry": "US", "returnPolicyCategory": "https://schema.org/MerchantReturnFiniteReturnWindow", "merchantReturnDays": 30, "returnMethod": "https://schema.org/ReturnByMail" },
        "shippingDetails": {
          "@type": "OfferShippingDetails", "shippingRate": { "@type": "MonetaryAmount", "value": "0", "currency": "USD" }, "shippingDestination": { "@type": "DefinedRegion", "addressCountry": "US" },
          "deliveryTime": { "@type": "ShippingDeliveryTime", "handlingTime": { "@type": "QuantitativeValue", "minValue": 1, "maxValue": 2, "unitCode": "DAY" }, "transitTime": { "@type": "QuantitativeValue", "minValue": 3, "maxValue": 5, "unitCode": "DAY" } }
        }
      }
    }]
  }
  ```
  *Ecommerce parity:* Sync GMC feed ≤ 1h with site price/availability/GTIN; keep temporary OOS live (`OutOfStock`); `301` retired popular SKUs to closest successor/category, `410` retired long-tail SKUs; lock faceted-nav indexing pre-launch (never `Disallow:` + `noindex` the same facet).
#### SaaS: SaaS / B2B (`SoftwareApplication` + Glossary `DefinedTerm`):
  ```json
  {
    "@type": "SoftwareApplication", "@id": "https://example.com/#app",
    "name": "Product Name", "applicationCategory": "BusinessApplication", "operatingSystem": "Web, iOS, Android",
    "publisher": { "@id": "https://example.com/#org" }, "offers": { "@type": "Offer", "price": "49.00", "priceCurrency": "USD" }
  }
  ```
  *B2B AI-extraction assets:* `/glossary/{term}` (`DefinedTerm` — #1 B2B AI Overview surface), balanced `/vs/{competitor}` tables, `/security.txt` (RFC 9116), and linked SOC 2/GDPR/DPA trust pages.

---

## 3. Local Authority, E-E-A-T / YMYL & Migration Equity

### 3.1 Local Authority, GBP & Apple Business Connect
Whitespark 2026 Local Search Ranking Factors (importance scores, not additive percentages): **Primary GBP category** (#1 GBP lever), **Proximity** (dominant Map Pack driver), then GBP completeness, **review velocity**, and NAP/citation consistency.
- **Verbatim NAP Consistency:** Exact character-for-character Name, Address (never `"Suite 100"` vs `"Ste 100"`), and primary Phone (never put a mismatched tracking number as GBP primary) across Website footer + Contact page + `LocalBusiness` schema, **Google Business Profile**, **Apple Business Connect** (2023 successor to Apple Maps Connect — critical for iOS Maps, Spotlight, Apple Intelligence), Bing Places, social profiles, and Tier 1–3 citations (Yelp, BBB, industry directories, local chamber).
- **GBP Hygiene & Suspension Prevention:** Most specific accurate primary category (no secondary-category stuffing); weekly Google Posts; monthly real photo refreshes; Booking/Q&A enabled. **Never** keyword-stuff GBP name, use virtual offices/employee home addresses, or invent branches. Keep reinstatement proof ready (utility bill, lease, license, signage photos).
- **Review Velocity + FTC Oct 2024 Compliance:** **Review velocity beats raw count** (80 reviews with weekly inflow outranks 200 stagnant for 6 months). Ask post-service; respond to **every** review within 24–48h. **FTC Endorsement Rule (Oct 2024):** fake or undisclosed incentivized reviews carry penalties up to **~$51,744/violation**.
- **Local Landing Pages:** Unique neighborhood proof, logistics, and local context — never city-swapped templates.

### 3.2 E-E-A-T & YMYL Non-Negotiable Floor
*Reframing:* E-E-A-T is a **quality framework** (user trust + QRG training + AI citation filter), not a flippable direct ranking switch. Any surface covering health, family care, finance, legal, safety, civic, or major life decisions is **YMYL** (target High/Highest QRG):
- Named authors/directors with `/author/{slug}` (`ProfilePage` + `Person` schema, `hasCredential`, curated `sameAs[]`). **Real photography ONLY — zero AI-generated headshots.**
- Separate named expert reviewer (`reviewedBy` + visible `"Last reviewed [date]"` + `lastReviewed` schema). Never fake `datePublished`; update `dateModified` only on substantive refreshes.
- Public Editorial/Care Standards, real address/phone/team on About & Contact, explicit professional scope-of-practice boundaries, and state legal/medical/financial ad compliance (no unverified outcome claims).
- Zero unsupervised third-party/parasite subpaths (site reputation abuse) and zero unedited AI-bulk publishing (AI may draft; named experts edit, fact-check, and sign).

### 3.3 Domain Migration Equity, Legacy Cleanup & Bilingual `hreflang`
- **301 Redirect Matrix & 410 Cleanup:** Map every high-equity legacy URL (traffic/backlinks/rankings) 1-to-1 via single-hop `301` to its exact topical successor (**never bulk-redirect to homepage** → soft 404). Return `410 Gone` for dead legacy junk/demo/tag URLs and pruned zero-traffic/zero-link pages.
- **Crawl/Index Precision:** Never `robots.txt Disallow:` a URL you want deindexed (Google can still index linked URLs and cannot see `noindex`). Use `noindex,follow` on crawlable utility/search pages. `rel=prev/next` is deprecated (2019); pagination pages are self-canonical (`?page=2` ≠ `?page=1`); Google Indexing API is sanctioned ONLY for `JobPosting`, `BroadcastEvent`, `LiveBlogPosting`.
- **International & Bilingual Rules (65–75% of sites break `hreflang`; default = subdirectories `/en/`, `/ko/`):** (1) **Bidirectional symmetry + self-reference** on every localized URL; (2) **Strict BCP 47 casing** (`en-US`, `ko-KR`, `zh-Hans`, `zh-Hant`, `en-GB` — NEVER `EN-us` or `UK`); (3) **`x-default`** pointing to language selector or sensible default; (4) **Absolute `200` self-canonical URLs ONLY** (canonicalizing `/ko/` to `/en/` kills `hreflang`); (5) **Single delivery method** (`<head>`, HTTP header, OR XML sitemap — never mix; validate externally every release since GSC International Targeting is sunset); (6) **Zero IP/geo auto-redirects** (breaks US-origin Googlebot; use a dismissible banner); (7) **True localization & regional engines** (currency, dates, units, imagery, idioms, per-locale consent; human-review top-100 pages/locale; Korea → Naver Webmaster/Place/Blog; China → ICP, in-country CDN, Baidu Ziyuan, zero Google Fonts/Maps/GA/YouTube embeds; Japan → Yahoo Japan + Google; Russia → Yandex.Webmaster).

---

## 4. Measurement, CWV Safety Floors & Post-Launch Drift Triggers

### 4.1 Day-Zero Stack, Consent Mode v2 & LLM Referral Telemetry
- **GSC + BigQuery Export (Day 0):** Verify Domain + URL-prefix properties and enable **GSC → BigQuery export immediately** (GSC UI caps at 16 months; BigQuery captures forward-only with **no historical backfill**).
- **Bing Webmaster Tools + IndexNow:** Verify domain and push IndexNow on publish/update (feeds Bing, ChatGPT live search, Copilot).
- **GA4 Retention, Privacy & Consent Mode v2:** Raise GA4 retention immediately from 2-month default → **14 months** (50 months on 360). Deploy sGTM + CRM offline conversion import where applicable; plan for **30–50% measurement loss** in EU/UK/Safari (Safari ITP/Firefox TCP block; Privacy Sandbox deprecated Oct 2025). Wire all 4 Consent Mode v2 CMP signals (`ad_storage`, `analytics_storage`, `ad_user_data`, `ad_personalization`) per locale (GDPR/UK ICO/LGPD/CCPA/PIPL/Quebec Law 25), choosing Basic vs Advanced (cookieless modeling) deliberately. **Zero PII** (phone, birth dates, medical/family notes) in analytics payloads or share URLs.
- **GA4 Custom Channel (`AI / LLM Referral`):** Prevents LLM clicks collapsing into Direct; match `Session source` regex:
  ```regex
  (^|\.)(chatgpt\.com|chat\.openai\.com|perplexity\.ai|claude\.ai|copilot\.microsoft\.com|gemini\.google\.com)$
  ```
- **Forecasting & SEO Testing:** Express forecasts as dual-method **ranges** (top-down + bottom-up) discounted **15–35%** (up to 50% definitions) for AI-Overview CTR drag. Split SEO tests by **pages** (never users) only when template ≥ several hundred URLs & ≥ 30,000 organic sessions/month; otherwise use before/after quasi-experiments. Sample 100+ stratified priority queries weekly for AI citation share.

### 4.2 Core Web Vitals Safety Floors (28-Day CrUX p75, Mobile-First Universal)
Page Experience discrete boost was deprecated in 2023; treat CrUX Good thresholds as **locked binary Gate A floors across all UWG sites** (never invent tighter myths or degrade craft once passing):
- Floors: `reference/build-standards.md` item 8. How to meet them: **LCP** (`fetchpriority="high"` on hero LCP, AVIF/WebP, no `loading="lazy"` on LCP) · **INP** (audit 3P scripts/long tasks) · **CLS** (explicit `width`/`height`, reserved hydrated space) · **TTFB** (edge cache/SSR streaming).

### 4.3 Post-Launch Drift & Escalation Triggers (Wire Into `RELEASE-RECORD.md`)
| Signal / Trigger | Cadence | Mandatory Response |
|---|---|---|
| **GSC Manual Action** or unexpected Removals request | Daily | Acknowledge, audit 100% of affected URLs, remediate thoroughly (partial fixes fail), submit reconsideration log. |
| **Indexed pages drop > 10% (7d)** or **5xx spike** in Crawl Stats | Daily | Inspect `robots.txt`, canonicals, CDN/origin logs, and template HTTP status codes immediately. |
| **Schema validator CI failure** or GSC Search Appearance drop | Per deploy / Weekly | **Block deploy** on CI failure; diff rendered JSON-LD against visible DOM. |
| **"Crawled — currently not indexed" growth > 5% WoW** | Weekly | Audit thin/near-duplicate templates, internal link depth (≥2 authoritative inbound links), and host load. |
| **CrUX p75 falls out of Good** on any priority template | Weekly | Isolate LCP sub-parts (TTFB/load/render), INP 3P widgets, or CLS shift element. |
| **AI citation drop > 30% WoW** or **new AI bot in logs** | Weekly | Audit Cloudflare AI Crawl Control, SSR parity, Information Gain; decide allow/disallow for new bot same week. |
| **GBP suspension / edits** or **review velocity drop > 40% WoW** | Daily / Weekly | File reinstatement with signage/license/utility proof; respond to negative review bursts **< 24h**. |
| **`hreflang` asymmetry** detected on release | Per release / Weekly | Fix return links, BCP 47 casing, or broken self-canonicals before next crawl. |
| **Organic traffic drop > 15% WoW** / **Core Update** | On trigger | **Day 0–7:** freeze edits, log baseline. **Day 14:** template diff (≥20% drop → QRG review). **Day 28:** full diff. **No panic-pruning for 30 days.** |

---

## 5. UWG Step 7/8 Pre-Ship Gate Checklist (Binary Pass/Fail)
- [ ] **SSR & Live Crawl Parity:** Step 7 built HTML/SSR route contains core copy + valid parsed `@graph` JSON-LD; Step 8 live `curl -sA "ClaudeBot" <url>` returns `200` with copy + JSON-LD intact (Cloudflare/CDN AI Crawl Control verified).
- [ ] **Indexability & Staging Leak Guard:** Zero staging `noindex` / `X-Robots-Tag: noindex` on indexable prod routes; `robots.txt` has zero bare `Disallow: /`, documents per-bot AI policy (`Google-Extended` clarified; `Bytespider` WAF-blocked if disallowed), and declares `Sitemap:`.
- [ ] **Canonicals, Sitemap & Social Cards:** `sitemap.xml` returns `200` listing canonical indexable URLs only; every indexable page has an absolute self-referencing `<link rel="canonical">`; `og:image` (`1200×630`) returns HTTP `200`; `max-image-preview:large` set.
- [ ] **AEO Extraction & Schema Parity:** Non-hero service/pricing/FAQ/editorial sections open with 1–3 sentence answers + ≥1 Information Gain artifact; `@graph` passes Rich Results Test + `validator.schema.org` (raster `logo ≥112×112`, single-loc merged `LocalBusiness` w/ `image`+hours, `deliveryTime`, `hasCredential.name`, bilingual `inLanguage`, multi-type `["WebPage","FAQPage"]`, zero `HowTo` rich-result claims, zero unverified `AggregateRating`).
- [ ] **Local, E-E-A-T, Migration & i18n:** Verbatim NAP across site/schema/GBP/Apple Business Connect; YMYL named author/reviewer (`lastReviewed`), real photos, legal boundaries; legacy 1-to-1 `301` matrix + `410` junk cleanup; symmetric BCP 47 `hreflang` + self-canonical + zero IP auto-redirect.
- [ ] **Telemetry & CWV Floors:** GSC + Day-0 BigQuery export, Bing WMT + IndexNow, GA4 14-month retention, `AI / LLM Referral` regex channel, Consent Mode v2, zero-PII payloads, and the CrUX Good floors in `reference/build-standards.md` item 8.

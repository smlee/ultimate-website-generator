# UWG Artifact Templates

Every numbered heading below is verified mechanically by `scripts/uwg`. Replace EVERY `<placeholder>` with real verified content (leaving any `<...>` placeholder or empty section fails `uwg check`).

---

## Artifact 1: `uwg-docs/BUSINESS-BRIEF.md` *(Locked in Step 1)*

```markdown
# Business Brief — <Business Name>

## 1. Commercial Definition of Winning
- **Primary Revenue Event:** <Paid order / Fulfilled booking or table / Paid subscription / Signed contract; with nothing to sell: donation, subscriber, reader, application>
- **Full Funnel to Track:** <e.g. Product view -> Cart -> Paid order | Trial -> Paid plan | Inquiry -> Proposal -> Contract>
- **Current Baseline:** <Known metrics or "Unknown — establish in first 30 days">
- **Operational Capacity & Margins:** <Capacity, stock or seat limits, seasonality, cost drivers>
- **Explicit Disqualifiers (Filter Out):** <Who should NOT inquire>

## 2. Six-Dimension Profile
- **Archetype (`1-4`):** <1 Seoul/East Asian Quiet Luxury, Beauty & Care | 2 Consumer goods and stores | 3 B2B, software, agency | 4 Local business, restaurant, clinic, trade | none fits: say so and leave it unset>
- **Urgency:** <Emergency / Considered + specifics>
- **Perceived Risk:** <Buyer's core safety, financial, or career fear>
- **Commitment:** <Price range, duration, invasiveness>
- **Decision Group:** <Solo / Couple / Multi-generational / B2B committee>
- **Proof Availability:** <Rich / Moderate / Thin — exact authentic items on hand>
- **Fulfillment Constraints:** <Geography, hours, languages, staff capacity>

## 3. Acquisition Intent → Destination Map
| Traffic Source / Query | Awareness | Unresolved Question | Target Route | Primary Next Action |
|---|---|---|---|---|
| <Source or query> | <Stage> | <Primary question> | <Route> | <Action> |

## 4. Offer Engineering & Real Alternatives
- **Core Category Truth (Visceral Pains & Desires):** <Physical, emotional, AND appearance/status desires uncovered from real service details>
- **Real Alternatives Buyers Compare Against:** <Marketplaces, chains, free tools, relatives, freelancers, doing nothing, named competitors: how we win the 3-tab comparison>
- **Core Offer, Inclusions & Exclusions:** <Exact scope & clear boundaries>
- **Pricing, Payment/Financing & Total-Cost Drivers:** <Confirmed rates, deposits, add-ons, HSA/FSA/financing if applicable, cancellation/replacement rules>
- **New Promises Requiring Owner Confirmation:** <Explicit list or "None">

## 5. Complete Contact Service Spec
- **Primary Action:** <Buy / Book / Order / Sign up / Get a quote / Donate / Read / Download / Call> (write "n/a: <why>" for any line below that this site doesn't need)
- **Who Responds & Languages:** <Named person/role + exact languages>
- **Real Operating Hours:** <Hours + timezone>
- **Missed-Call / After-Hours Handling:** <Actual staffed workflow — never promise unstaffed 24/7 SMS/chat>
- **Desktop Alternative (if Call-First):** <Copyable number + staffed callback/instructions>
- **After the Action:** <First contact -> confirmation/calendar/prep -> close | order -> shipping -> returns | signup -> setup -> support>

## 6. Risk-to-Proof & Claims Ledger
| Buyer Risk / Material Claim | Supporting Evidence | Status (`confirmed_currently` / `published_previously` / `unconfirmed` / `excluded_from_build`) | Owner & Date |
|---|---|---|---|
| <Buyer risk or material claim> | <Verified proof path or source> | `confirmed_currently` | <Owner, YYYY-MM-DD> |

## 7. Asset Reality & Media Plan
- **Authentic Documentary Proof on Hand:** <Exact paths + usage rules>
- **Art-Directed / Editorial Media Plan:** <Typography / SVG / image generation — never fake documentary staff/facility proof>
- **Documentary Shot List for Owner (Critical Gaps):**
  - <Subject | Risk answered | Permission needed | Crop/orientation>
```

---

## Artifact 2: `uwg-docs/EXPERIENCE-CONTRACT.md` *(Built across Steps 2, 3 & 5)*

```markdown
# Experience Contract — <Business Name>

## 0. Choice Motivation & Pre-Action Feelings
- **Nearest Substitute & Why It Fails:** <The mainstream/cheaper/DIY/family/other-culture alternative, and the functional, emotional, and identity needs only this kind of provider meets — with evidence>
- **Inner Emotional Landscape:** <The buyer's inner monologue at the moment of search, in their words with sources: life moment · unspoken fears, guilt or shame · longing · identity at stake · who they're really doing it for>
- **Stakes & Co-Judges:** <What the buyer risks; who else judges the choice and what they need to see>
- **Ranked Pre-Action Feelings:**
  1. <Feeling> — answers: <fear/desire> · proven by: <evidence the site can show> · killed by: <anti-signal>
- **Quality Prototype:** <The chain, with evidence at each link: what this buyer group values → how much appearance stands in for quality for them, and which cues they read → what a quality provider of this type looks like in their mind, measured from the type's top results in their language and market (pooled across engines) plus the brands in their daily life (type families, color registers, photo style, page structure, with counts) → what would read as off-prototype ("not for me")>
- **Feeling → Experience Qualities:** <For each feeling: copy tone, proof order, pace, and sensory qualities (warm/cool, soft/crisp, airy/dense, traditional/contemporary) with the reason they work for this audience — no hex codes or font names>
- **Emotional Investment Opening:** <How the hero and first band will mirror the inner landscape and show the longed-for relief before any proof, price or process>
- **Category Look to Avoid (Final Filter Only):** <Competitor looks the buyer could confuse us with — never a reason to pick a color>

## 1. Route Topology & Persuasion vs. Reference Split
- **Routes & Migration Map:** <Minimum useful routes + 301 redirect map + 410 legacy junk cleanup>
- **Always-Visible Decision Facts:** <Pricing drivers, eligibility, boundaries, primary CTA>
- **Progressive Disclosure Reference Material:** <Contracts, exhaustive tables, checklists — crawlable static/SSR HTML>

## 2. Conversion Mechanics & Behavioral Hypotheses
- **Hard Backfire Bans (From 6-Dimension Profile):** <Tactics explicitly banned here>
1. **Observed Barrier:** <Specific fear/friction>
   - **Proposed Intervention:** <Copy, proof order, or single optional helper>
   - **Expected Behavior & Tracked Event:** <Observable action + anonymous analytics event>
   - **Removal Criterion:** <Concrete failure signal>
   - **Direct Path Preserved:** <How a ready buyer acts in 1 tap without touching the helper>

## 3. Conversion-Action Blueprint
- **Primary Action Engine:** <Call-First / Consult-First / Checkout-First / Signup-First; a site made to be read: Reading>
- **Hero & Action Framing:** <Single-line micro-reassurance above fold; full anxiety-killer / script details below fold or Band 2>
- **Interactive Helper Decision:** <Crisp HTML table by default; interactive widget ONLY if >2 variables multiply and output feeds CTA>
- **After-Hours, Desktop & Attribution Spec:** <Staffed channels only; DNI static NAP rule if call-tracking; zero PII in URLs/analytics>

## 4. Brand Narrative, Voice & Real Copy
- **3-Beat Narrative Spine:** <Arrival clarity -> Earned proof -> Safe next step>
- **Hero Copy (Real Words):** <Headline, 1-line subcopy, primary CTA (`[Verb] + [Payoff]`), single-line reassurance>
- **Section-by-Section Copy Spine:** <Real headlines, tight copy, "Us vs. Alternatives" table copy, verified review links>
- **Editor's Cut Notes:** <Noise removed and reference prose moved out of persuasion scroll>

## 5. Bilingual / Register Rules
- **Factual Parity Scope:** <100% identical numbers, policies, contacts, schema — or "Single-language site">
- **Intentional Audience Adaptations:** <Native register, terminology, cultural context, and CJK/Latin optical calibration>

## 6. Visual Direction, Comp Approval & Media Lock
- **Demographic & Cultural Taste Target:** <Exact age bracket, life stage, appearance/status code, 5+ benchmark brands, font register>
- **Divergent Concepts Compared (Desktop `1440×820` + Mobile `390×720`):** <2–3 materially distinct directions>
- **Approved Direction, Comps & Visual Font Specimen:** <Chosen concept, desktop comp path, mobile comp path, visual font specimen path>
- **Visual System Lock:** <Color strategy (`Restrained` / `Committed` / `Drenched`), `--radius-world` token, non-repeating 4-beat section topology cadence, typography faces>
- **Media Asset Manifest:** <Authentic documentary assets + editorial plates>
```

---

## Artifact 3: `uwg-docs/BRAND-KIT.md` *(Written in Step 4, after the choice; final when the website is approved in Step 5)*

```markdown
# Brand Identity Kit — <Business Name>

## 1. Selected Direction & Demographic Calibration
- **Approved Brand Kit Name & Board Path:** <Winning kit name + uwg-docs/brand-kits/brand-kit-X.html >
- **Divergent Kits Reviewed:** <List all 2–3 rendered Brand Kit boards reviewed>
- **Target Demographic & Cultural Code:** <Age bracket, life stage, cultural polish bar, 5+ benchmark brands>
- **Feeling Rationale (From EXPERIENCE-CONTRACT §0):** <For each major token — ground, ink, accent, display face, body face, photo light — the pre-action feeling it serves and why it produces that feeling for these buyers; competitor-confusion check noted last>

## 2. Wordmark, Monogram & Usage Rules
- **Primary Lockup (SVG) & Clearspace:** <Horizontal lockup path per language, `≥1x` glyph-derived clearspace, `1–3%` optical overshoot>
- **Minimum Size & Monogram / Seal:** <Wordmark `≥24px` digital / `≥8mm` print floor; simplified seal/favicon mark below `24px`>
- **Light & Dark Surface Reversals:** <Exact ink rules on light and dark brand surfaces>

## 3. Proportional Color System, OKLCH Temperature & Contrast Floor
- **Color Strategy & Neutral Hue Lock (`H`):** <Restrained | Committed | Drenched · ONE locked OKLCH neutral `H` (Warm 70–90° / Earthy 120–140° / Cool 240–260°), neutral `C=0.004–0.018`>
- **Surface Proportions & Hex/OKLCH Tokens:** <Ground %, Support %, Ink, Isolated CTA Accent + WCAG/APCA contrast ratios + Albers buffer note>

## 4. Typography & Register System (Specimen-Verified)
- **Display & Body Typefaces:** <Exact faces per language + live specimen path + `font-synthesis: none`>
- **Scale, Tracking & Register:** <Weights, tracking, `tabular-nums`, `I-l-1` senior floor, the register decided in Step 3; with Korean, Chinese or Japanese text also the `patterns/01` §6 choices>

## 5. Photography Physics, Documentary Harmonization & Materiality Depth
- **Camera, Kelvin & Surface Integration Law:** <Target Kelvin (`5200–5600K` or `3800–4500K`), light angle, lens (`35–50mm`/`85mm`/`24mm`), aperture, negative-space zone — zero pasted-sticker clash>
- **Authentic Documentary Photo Harmonization:** <Per-channel WB (`sharp`/`<feColorMatrix>`), black-point lift `RGB 0→18–24`, digital *passe-partout* mat + `tabular-nums` provenance caption>
- **Materiality Depth & UI Grammar:** <ONE depth model (Matte Archival | Hue-Tinted Soft Ambient | Crisp Tactile), single `--radius-world`, stem-matched SVG strokes (`1.25–1.5px`), `text-box: trim-both` 2–4w outcome CTA + adjacent click-trigger, `1px` hairline ledger>
```

---

## Artifact 4: `uwg-docs/RELEASE-RECORD.md` *(Locked in Step 8 — ALL boxes start unchecked `[ ]` until verified!)*

~~~markdown
# Release & Measurement Record — <Business Name>

## 1. Automated Safety Floors (Binary Pass / Fail ONLY — Never Score-Gamed)
- [ ] Crawlable static/SSR HTML (core copy, pricing, policies visible without JS; single `<h1>`; `<html lang>`; `<main>`)
- [ ] CrUX Good CWV and JS budget per `reference/build-standards.md` item 8; 0 overflow at `390px` & 125–150% text zoom
- [ ] WCAG 2.2 AA contrast, keyboard navigation, `:focus-visible`, modal `inert`, `prefers-reduced-motion`, `alt`/`width`/`height`
- [ ] `impeccable detect` clean (or documented intentional world exceptions)
- [ ] Valid server-rendered `@graph` JSON-LD matching visible copy/translations/canonical + `robots.txt` AI bot policy & Cloudflare AI Crawl Control note + `sitemap.xml` + zero staging `noindex` leaks + verified `og:image` (`1200×630`)
- [ ] Zero `unconfirmed` or unresolved `published_previously` material claims in DOM, translations, or schema
- [ ] Privacy check: zero sensitive PII (birth dates, phone numbers, family/health notes) in analytics events or shareable URLs
- **Live security headers** (the output of `curl -sI <live-url>`, pasted as is; `uwg check` B11 reads it):
```
HTTP/2 200
content-security-policy: <policy>; object-src 'none'; base-uri 'none'; frame-ancestors 'self'; form-action 'self'
strict-transport-security: <value>
x-content-type-options: nosniff
referrer-policy: <value>
permissions-policy: <value>
```

## 2. Observable Conversion & Device Proof
- **End-to-End Contact/Conversion Receipt:** <Verified `submission -> receipt -> owner acknowledgment` + forced failure/500 state + SPF/DKIM/DMARC check if emailing leads>
- **Real-Device & Browser Reality Checks:** <390×720 fold check, max 1 mobile sticky bar, soft-keyboard overlap, language toggle, interrupted-session resume, desktop fallback for `tel:`, `@media print`>

## 3. Busy-Screen, Demographic, CRO & Studio Critique
- **Verified Desktop & Mobile Captures (Paths on Disk):**
  - <uwg-docs/renders/desktop-fold.png>
  - <uwg-docs/renders/mobile-fold.png>
- **4-Lens Audit Verdict:** <Busy-screen calm check · Demographic/cultural register fit · 3-second CRO Blink Test · Anti-LLM-scaffold fidelity to approved comp>
- **Known Limitations / Owner Trade-Offs:** <Honest list>

## 4. Post-Launch Measurement & Experimentation Loop
- **Operational Owner:** <Named person>
- **First Review Date:** <YYYY-MM-DD>
- **Attribution & Telemetry Setup:** <Anonymous conversion event schema + UTM capture + GA4 LLM referral regex + GSC BigQuery Day-0 + Bing/IndexNow + GBP/Apple Business Connect NAP check>
- **Validation Plan:** <Low-traffic: 15–20 caller/lead disposition tally + 5 buyer interviews. High-traffic: A/B test contract with baseline, qualified-revenue primary metric, guardrails, MDE/sample size, stopping rule, and rollback.>
~~~

---

## Artifact 5: `uwg-docs/PROJECT-RULES.md` *(Started in Step 1, appended at every approval. The binding brief every agent, model and round receives through `uwg brief`)*

~~~markdown
# Project Rules: <Business>

## 1. The Bar
- **Owner terms:** <what would make the owner see this as clearly better than any alternative>
- **Visitor terms:** <what a qualified visitor does: calls, books, buys; the target share>
- **Reference work · <step slug>:** <url> (<what was studied>) · <url> (<what was studied>) · <url> (<what was studied>)
  One row per step, added when the step starts (`uwg check` G11 reads the current step's row; write plain URLs, not markdown links):
  discovery, psychology-ia, copy-narrative: TYPE-PROFILE's measured top results and the strongest copy in the category;
  brand-kits, page-comps, design-system: sites that fit the Quality Prototype, Awwwards or FWA winners first, others as well made when no winner fits;
  build-plumbing: the same standard for code (Awwwards Developer Award winners first); polish-launch: the same references, re-checked live.
  Passing `uwg check` is the floor; a step is finished when it stands next to these and the owner approves.
- **When a round scores below the bar:** go back to research. Polishing is not the fix.

## 2. Source-of-Truth Precedence
<Which source wins when sources disagree, e.g., original site > owner documents > later recollection. The user's ruling, verbatim, with the date>

## 3. Facts
- **Current:** <fact · primary source line> (one row each). A source is the owner's words (quoted, dated), a price list, an official record or a primary document. A research note is never a source, even one that summarizes the owner; trace it back to the line it came from or mark the fact unconfirmed.
- **Retired (never present as current):** <old address, old prices, old hours · why retired>
- **Never claim:** <credentials, numbers, outcomes and words the business can't support>

## 4. Taste (the user's words, verbatim, dated)
- "<quote>" (<context>, <date>)

## 5. Bans (each with its reason chain: value → quality cue → prototype evidence → feeling it would break)
- <Banned look, font, color or phrase> · reason · source (user verdict or measurement)

```uwg-bans
fonts: <comma-separated font family names `uwg lint` must reject>
phrases: <comma-separated never-claim phrases>
home-words-max: <number from TYPE-PROFILE, adjusted in Step 2>
call-first: <yes|no>
full-bleed-media: <yes|no>   # yes: every content photo spans the viewport at 1440 and 390 (exceptions carry data-uwg-inset="<reason>")
studio: <yes|no>   # yes: Steps 4-5 run as K/C studio rounds with 2+ designers, and the owner chooses (uwg approve even in --auto)
forbidden-domains: <comma-separated hosts the site must not link to, e.g., the legacy site being replaced, an unclaimed review profile; lint also catches them inside archive or redirect wrappers such as web.archive.org/web/…/http://old-site>
check: <one command running typecheck, lint, unit and interaction tests, axe a11y at error level, visual regression, build, budgets, dependency audit and secret scan>   # uwg check runs it at Steps 7-8 (reference/build-standards.md item 12)
schema-vertical: <one or more of: local, ecommerce, saas; or none>   # which patterns/04 §2.3 modules the build packet loads; required from Step 6
js-budget: <optional, a number of KB: only when the framework's own runtime needs more than the default>   # <required with a raised value: the size of an empty page of this setup, in KB, with the framework version (how to measure and set it: reference/build-standards.md item 8)>
noindex-pages: <optional: pages kept out of search on purpose, each a path (/ko/about) or a folder with /** (/ko/**)>   # <required beside it: the reason, e.g. translations stay hidden until they are complete>; never Home in the default language; a page an `X-Robots-Tag` header hides is declared here too
```

## 6. Decisions in Force (override pattern defaults)
- **Roles:** design: <agents> · code: <agents> · critique: <agents> · images only: <agents or none> · chosen by: "<the user's words>", <YYYY-MM-DD>
  Example: `- **Roles:** design: Model A · code: Model A · critique: Model B, fresh agents of Model A · images only: Model C · chosen by: "A designs and codes, B reviews", 2026-12-15`
- <Decision · step · date>, e.g., register, prices on Home or not, reopened steps and why

## 7. Structure
- **Home:** <word budget; what it carries: the emotional opening, one-line answers plus links, the action>
- **Subpages:** <which page holds each full answer>
- **Evidence:** <TYPE-PROFILE rows>
~~~

### `uwg-docs/SOURCE-DATA.json` (Step 1; travels in every `uwg brief`)
```json
{
  "lists": [
    { "name": "<record name, e.g., weekly menu, every dish>", "lang": "<en|es|any>", "match": "<count|present>", "page": "<from Step 5: the page the IA routes it to, e.g. menu.html>", "items": ["<item>", "..."] }
  ],
  "assets": [
    { "path": "<path under uwg-docs/>", "what": "<who or what it shows>", "rights": "<status and who confirmed, date>", "use": "<where it goes and how it may be labeled>" }
  ]
}
```
`page` is filled in once Step 2 has routed the records, and required from Step 5: `uwg lint --site` checks the list on that page only. `match: count` means each item must appear at least as often as it does in the list (a dish served on three days appears three times); `present` means at least once. Generate it from the transcribed source with a script; PROJECT-RULES §3 wins where they differ, and such items are adjusted in the file, never dropped silently.

## Artifact 6: `uwg-docs/TYPE-PROFILE.md` *(Step 1: what this business type's top results share, measured)*

```markdown
# Type Profile: <business type> · <market> · <language(s)>

## 1. Sources
<Queries, in the buyer's own words, and engines (one ranked list per model, saved in research/search/<model>.md). The union of top sites, with agreement counts (how many engines rank each site)>

## 2. Structure (measured with scripts/studio/measure.mjs at 390×844)
| Site | Engines ranking it | Home words | Phone screens | Subpages | On Home | On subpages | Primary action | Phone placement |

## 3. Design prototype (measured fonts, colors and photo style, with counts)
<Heading and body type families, color registers, photo style, density. This is the buyer's picture of quality for this type>

## 4. Content and emotional patterns
<What fears, proof, prices and emotional openings recur, with counts>

## 5. Patterns, outliers, anti-patterns
- **Pattern** (n of N): <…>
- **Outlier worth stealing:** <…>
- **Anti-pattern:** <…>

## 6. Numbers this sets
<Home word budget (median and range), subpage set, prototype fonts and colors>. Only fallback ranges come from patterns/, labeled as fallback.
```

## Artifact 7: `uwg-docs/REQUIREMENTS.md` *(Step 2: research turned into testable requirements)*

```markdown
# Requirements

## 0. Structure first
<The Home budget and the Home-versus-subpage split from PROJECT-RULES §7. On Home, each requirement gets a one-line answer plus a link>

| # | Requirement (the buyer's fear, question or need, in their words) | Source | Where (Home one-liner or subpage) | Test anyone can check by scrolling |
```

## Artifact 8: Studio round task *(Steps 4 and 5; passed to `uwg brief --task`, one per designer)*

```markdown
# Round <K1|C1> · designer <name>
- **Deliver into:** uwg-docs/studio/<brand-kits|page-comps>/<name>/ (and nothing else)
- **Load first:** the parts of Impeccable named in <step-4 §1|step-5 §2>
- **Deliverable:** <kits: brand-kit-<letter>.html (one page that explains itself, with the nine elements) + .desktop.png + .phone.png | website: <page>.html for Home and every main page, one shared CSS and JS file, working links and main action, + .desktop.png + .phone.png>
- **Facts:** only PROJECT-RULES §3 rows with a primary source line; empty slot over invented filler
- **Before handing in:** `uwg lint <dir> <your files> <--kit|--site>` output pasted below, and NOTES.md written
```

```markdown
# Round <K2|C2> · critic <name> (writes uwg-docs/studio/<brand-kits|page-comps>/<name>/CRITIQUE.md)
- **Read:** every other designer's folder, named by folder name in the critique
- **Format:** numbered findings only, `1. <designer> · §n, R<n> or source: <line> · failure · evidence` (headings allowed; no prose)
- **Check:** rules (PROJECT-RULES §5/§6, lint output); facts (each date, number, name, title against a primary source line in §3); prototype fit (EXPERIENCE-CONTRACT §0, TYPE-PROFILE §3); requirements (R<n>); routing (SOURCE-DATA `page` values against EXPERIENCE-CONTRACT §1 and PROJECT-RULES §7); empty, filler or placeholder `data-kit` blocks
- **Never:** scores, grades, rankings or a "best" pick; the owner judges the look
```

## Artifact 9: `uwg-docs/DESIGN-SYSTEM.md` *(Step 6; the inventory Step 7 builds from. Token names only, never values: DESIGN.md owns values)*

~~~markdown
# Design System: <Business>

## 1. Tokens Used
<Token groups from DESIGN.md frontmatter, by name: {colors.primary}, {typography.display}, {spacing.md}, {rounded.sm}; motion tokens from .impeccable/design.json>

## 2. Atoms
| Name | Purpose | Variants | States | Responsive | A11y | Motion | Path |
|---|---|---|---|---|---|---|---|
| <Button> | <primary action> | <primary, quiet> | default, hover, focus-visible, active, disabled, loading, error: n/a: <no async>, empty: n/a: <always labeled>, success: n/a: <navigates> | <below 390: full width; 1440: auto> | <role button; name from label; Enter/Space; {colors.ink} on {colors.primary} 4.5:1; 44px target> | <signature> | <src/components/atoms/Button/Button.tsx> |

## 3. Molecules
(same columns as §2)

## 4. Organisms
(same columns as §2)

## 5. Templates
(same columns as §2)

## 6. Pages
| Page | Comp | Template |
|---|---|---|
| <Home> | <index.html> | <Page Shell> |

Every approved comp has one row and maps to one §5 template.

## 7. Motion Inventory
| ID | Trigger | Properties | Duration | Easing | Sequence | Budget | Reduced motion |
|---|---|---|---|---|---|---|---|
| signature | <the kit's signature move: trigger> | <transform, opacity> | <600ms> | <cubic-bezier(.2,.7,.2,1)> | <after hero text> | <one-shot> | <crossfade 150ms, no travel> |

## 8. File Structure & Layer Rules
| Layer | Path | May import |
|---|---|---|
| tokens | <src/styles/tokens> | none |
| atoms | <src/components/atoms> | tokens |
| molecules | <src/components/molecules> | tokens, atoms |
| organisms | <src/components/organisms> | tokens, atoms, molecules, organisms |
| templates | <src/templates> | everything below |
| pages | <src/app> | everything below |
| generated-assets | <src/app/icon.tsx> | tokens (literals only when they equal DESIGN.md values) |
- **Naming:** one component per folder with its styles, story and tests beside it; names match this inventory.

## 9. Catalog & Tests Plan
<Catalog tool (Storybook where the project has a JS build; the specimen for a no-build site), test types per component, a11y at error level, visual baselines>
- **Retire:** <in a redesign, the path of each old component to remove once the new pages are live, for the owner to approve; otherwise none>

## 10. Reference Work
<Repeat of the PROJECT-RULES §1 row for design-system with what each reference teaches this system>
~~~
Cells never contain `|`; use commas. A state that does not apply is written "n/a: <reason>". A reused component keeps its existing path in the Path column.

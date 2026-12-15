# Pattern Canon 03 — UX Scanning, Interaction Choreography, IA & Mobile Ergonomics

> **Precedence:** User Brief → Verified Buyer Needs & Hard Safety Floors → Committed `impeccable` Direction → Conditional Patterns below.  
> **Scope:** Operational UX, frontend craft, IA, mobile ergonomics, and contact plumbing for UWG Steps 2, 5 & 6. Every rule is binary-verifiable; folklore myths ("7±2 nav", "thumb-zone heatmaps", "skeletons feel faster", "5.0 stars convert best") are replaced with empirical HCI floors.

---

## 1. Scanning, Placement & Cognitive Ease

### 1.1 First-Viewport & Orientation Floors
- **Cold 3-Second Viewport Check (`1440×820` & `390×720`):** Without scrolling, a cold visitor must resolve four facts: (1) **what is sold & for whom** (≤15-word plain offering statement), (2) **why it beats alternatives**, (3) **#1 action + commitment level**, and (4) **why it is safe now** (real org/human identity, service area, or contact cue).
- **Hero Density Cap:** Count perceptual chunks (excluding whisper `<header>`): max **3 chunks** on Quiet Luxury/Editorial (Type + 1 Action + 1 Visual); max **4 chunks** on Functional/Local (adding 1 single-line proof or quiet text link). On `390px` mobile, keep hero reassurance to **1 line** — move full call-anxiety details and secondary channels to Band 2.
- **Zero Entry Reject Triggers:** `0` popups, newsletter modals, or chat takeovers before user interaction; body text `≥16px` (`≥17–18px` for 55+ or CJK); ads/sponsored units visibly labeled and bounded.
- **Trunk Test (Every Deep-Linked Route):** Within 2 seconds on any interior page, confirm: (1) home-linked logo, (2) unique `<h1>`, (3) top-level sections, (4) local sub-nav if nested, (5) `aria-current="page"`, and (6) contact/search escape path.

### 1.2 Scanning & Navigation Mechanics
- **Layer-Cake Over F-Pattern:** Front-load the **first 2–3 words** of every heading, bullet, and link with concrete nouns/verbs so scanners read crisp horizontal bands instead of skipping right-hand prose. Cap paragraphs at ≤3 lines desktop / ≤4 lines mobile (~45 words); bold list lead-ins; cut welcome happy-talk and UI narration (*"Click below to..."*).
- **Zero Cross-Screen Recall (3–5 Chunk Limit):** Carry prior selections, prices, and eligibility rules visibly into downstream steps. Group codes/phones >6 characters into 3–4 character chunks.
- **Broad, Shallow Nav:** Target 2–3 levels max (every destination ≤3 clicks from home); never artificially split menus to hit 7 items. Lists >12 items require visible group headings or predictable sort order.

### 1.3 Unified Risk × Urgency Band Order
Burying human credentials or total pricing in Band 5–6 kills high-trust conversion (40% abandon over surprise costs, 19% over payment trust, 17% over flow complexity).

| Archetype | Band 1 (Hero) | Band 2 | Band 3 | Band 4+ |
|---|---|---|---|---|
| **High-Risk Personal / Local YMYL** *(clinics, legal, family care)* | Plain offer + area + real visual + solid CTA + 1-line reassurance | **Human/Org Anchor + Proof** (named leadership, real photo, credentials, linked external reviews) | **Transparent Pricing / Scope** (all-in drivers + payment/HSA/financing cues) | Process, honest "Us vs. Alternatives" table, Reference Vault, FAQ |
| **High-Urgency / Commodity Local** *(HVAC, plumbing, towing; a restaurant: menu and reservation in place of the call)* | Problem solved + coverage + solid `tel:`/booking CTA + hours | **Price / Availability / Coverage** + response SLA | **Real Team / Work Proof** + verified external reviews | Step-by-step workflow, upfront exclusions, NAP footer |
| **Considered Consumer / E-Commerce** | Product in real scale + landed price cue + primary CTA | Sensory/dimension proof + real reviews (first 5–10 drive bulk of lift; show histogram) | Option comparison (identical ordered attributes) + shipping/return safety beside CTA | Care/specs vault, origin, cross-sell |
| **High-Consideration B2B / SaaS** | Workflow outcome + real UI proof + low-commitment CTA | Named customer outcomes (metrics + timeframe) + security anchors | Pricing/workflow comparison + timeline & upfront disqualifiers | Integrations/docs vault, team, legal |

---

## 2. Affordances, Zero-Homework Interaction & Form Craft

### 2.1 Signifiers, Labels & Response Timing
- **CTA Fill & Link Contrast:** Every transactional/booking/call/checkout primary CTA is **solid fill** (`≥3:1` non-text contrast against surrounding surface; one consistent primary button style site-wide). Hairline outline buttons (`1px`, `≥4.5:1` ink & border) are allowed *only* for secondary or pure editorial discovery links when transactional actions remain solid. Inline links require a non-color cue (underline, or `≥3:1` contrast + non-color hover/focus).
- **Explicit Action Labels:** `[Verb] + [Payoff/Commitment]` (*"See 4-Week Rates"*, *"Book 15-Min HVAC Audit — Free"*). **Hard Ban:** standalone `"Get started"`, `"Learn more"`, `"Submit"`, `"Click here"`, `"Call Now"`, `"Shop Now"`. Every link pointing to a distinct URL needs a unique accessible name.
- **Latency Feedback:** `≤100ms` tactile feedback near trigger; `1–10s` indeterminate busy indicator tied to real work (never fake delays); `>10s` determinate progress + **Cancel**. Use skeletons *only* when geometry matches final layout within `~8px` (within the CLS floor in `reference/build-standards.md` item 8); otherwise use a spinner and fix latency.

### 2.2 Zero-Homework & Table-First Rule
- **1-Widget-Per-Page / Table-First:** Default to a crisp semantic HTML pricing or comparison table. Build an interactive estimator/summary **only** when `>2` pricing variables multiply and its output directly feeds the CTA.
- **Zero Gating:** Interactive helpers live-update visible totals and an optional plain-text quote/call summary beside the CTA — **never** gate rates, phone numbers, or primary CTAs behind multi-step intake quizzes, checklists, or signup walls. Preserve non-sensitive UI state across language switches or reloads via `sessionStorage` (never PII in URLs).

### 2.3 Real-World Form Engineering (Plus `impeccable/harden.md`)
Follow `impeccable/reference/harden.md` for extreme strings, CJK/RTL wrapping, API error codes, and interrupted pointer gestures (`pointercancel`, `lostpointercapture`, window `blur`, active `pointerId` lock). UWG enforces these non-negotiable form standards:
- **Field Cap & Labels:** `≤4` fields for single-step lead capture (`≥5` fields split into 2-step with visible progress); `≤8` for checkout. Single `"Full name"` field; hide optional fields behind inline toggles. Visible `<label for>` **above** inputs (`≤8px` gap); show format rules *before* input via `aria-describedby`.
- **Native Mobile Input Ergonomics:** Set exact `autocomplete` tokens (`name`, `tel`, `email`, `postal-code`, `one-time-code`), `inputmode` (`tel`, `numeric`, `email`), and `enterkeyhint` (`next`, `send`, `done`). All form controls MUST have `font-size: ≥16px` (blocks iOS Safari forced auto-zoom).
- **Validation Timing & Concurrency:** Never error on untouched fields or mid-typing; **validate on `blur`** (or at fixed-length completion); **clear error on the next valid keystroke**; keep on-submit backstop focusing first invalid field; preserve 100% of input on error; place fix-naming error copy `≤24px` from field. Lock submit while in-flight + `AbortController` to stop double-submits.
- **Frictionless Anti-Spam & Deliverability:** Use honeypot + server timestamp/rate-limit or invisible Cloudflare Turnstile (**hard ban** on visual CAPTCHAs on lead forms). Verify **SPF, DKIM, and DMARC** on the sending/receiving domain so leads never silently land in Spam.

---

## 3. Motion Choreography & Frontend Performance Physics

### 3.1 UWG Motion Contract (Deferring Craft to `impeccable/animate.md`)
Follow `impeccable/reference/animate.md` for motion thesis, timing (`100–150ms` tactile, `150–300ms` state, `300–500ms` ceiling, `500–800ms` focal), easing (`cubic-bezier(0.16, 1, 0.3, 1)`), and bounded material effects (`blur`, `mask`, `clip-path`, `filter`). UWG adds four hard production constraints:
1. **Default Off on Local/Urgent:** Default to **zero entrance animations** on Local, Call-First, and High-Urgency pages. Opt-in focal motion is strictly for Persuade/Editorial worlds (run once; never block above-the-fold CTA).
2. **Visible-Default DOM Law:** All copy and media render at `opacity: 1` by default. **Hard ban** on hiding sections at `opacity: 0` waiting for `IntersectionObserver`.
3. **Compositor vs. Layout Honesty:** Only `transform`, `opacity`, and bounded `clip-path` are compositor-only. `grid-template-rows: 0fr → 1fr` **triggers layout/reflow every frame** — use it only on small, isolated disclosures, never full-page lists. Apply `will-change` only during active motion. Use `font-variant-numeric: tabular-nums` on live totals to stop horizontal jitter.
4. **Hard Motion Bans:** **Zero scroll-jacking** (no document `wheel`/`touchmove` `preventDefault()`, no root `scroll-snap-type: y mandatory`); zero reflexive bounce/elastic overshoot; pause offscreen/hidden/touched carousels; test custom touch drags with **real CDP touch events** (diagonal drag + vertical scroll pass-through).

```css
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important; animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important; scroll-behavior: auto !important;
  }
  /* Preserve essential confirmation fades & active indeterminate loaders */
  [role="status"], .state-feedback { transition: opacity 150ms ease, color 150ms ease, border-color 150ms ease !important; }
  .motion-essential-loader { animation-duration: 1.2s !important; animation-iteration-count: infinite !important; }
}
```

### 3.2 Viewport, Media, Chrome, Touch & Payload Physics
- **Viewport, Scroll & Keyboard Engine Traps:** Use `svh` for above-the-fold hero framing (**ban `100vh`**). Never rely on `100dvh` or `interactive-widget=resizes-content` for iOS Safari soft-keyboard overlays (iOS ignores both) — drive keyboard-aware overlays strictly via `window.visualViewport`. Set `scrollbar-gutter: stable` on `html` (stops 15–17px modal scroll-lock jump), `overscroll-behavior: contain` on modals/drawers, and `scroll-margin-top` on `[id]` anchor targets. Gate **all** `:hover` styling inside `@media (hover: hover) and (pointer: fine)` (stops sticky touch-hover latch); apply `touch-action: manipulation` + `-webkit-tap-highlight-color: transparent` paired with explicit `:active` feedback.
- **LCP Media, Browser Chrome & CWV Floor:** CWV floor: `reference/build-standards.md` items 8-9. Serve `<picture>` (`avif` → `webp` → `jpg`) with explicit `width`/`height`, `srcset`/`sizes`, `loading="eager" decoding="sync" fetchpriority="high"` on LCP (never `decoding="async"` or `loading="lazy"` on hero LCP!), and `loading="lazy" decoding="async"` below fold. Apply `content-visibility: auto; contain-intrinsic-size: auto 600px;` strictly to Band 3+ off-screen sections. Match light/dark `<meta name="theme-color">` + `color-scheme` to the exact Brand Kit ground (melts iOS Safari bars seamlessly), ship a minimal 4-file dark-aware favicon kit (`favicon.ico`, `icon.svg`, `apple-touch-icon.png`, `manifest.webmanifest`), and ensure `border: 1px solid transparent` / `outline: 2px solid transparent` survive Windows `@media (forced-colors: active)` `box-shadow: none` stripping.
- **Fonts & JS Budget:** Use `font-display: swap` + full fallback metric overrides (`size-adjust` + `ascent-override`/`descent-override`/`line-gap-override`) and mandatory `unicode-range` subsetting for CJK webfonts. Ship static/SSR HTML first; the initial JS budget is in `reference/build-standards.md` item 8.

---

## 4. Persuasion Surface vs. Crawlable Reference Vault

- **Layer 1 — Always-Visible Decision Surface (within the Home word budget, 5th–7th grade):** Built for **NN/g Layer-Cake + Spotted scanning** (numerals, dates, prices, bold nouns — users read 20–28% of words). Show transparent all-in rates in native booking units, named leadership/credentials, linked dated external review profiles, policy link `≤1` click from CTA, and crisp outcome CTA. Zero 3-sentence prose walls on the primary scroll.
- **Layer 2 — Crawlable Reference Vault (Dedicated Sub-Routes or Collapsed Drawers):** Bulky contracts, exhaustive schedules/menus, long prep checklists, and extended FAQs/AEO prose move into dedicated sub-routes or native `<details>/<summary>` — **SSR/static in initial HTML** so both analytical buyers and Google/AI crawlers index 100% of text without bloating the main landing page.
- **Route, Keyboard, Print & Share Craft:**
  - Single-intent offer → focused lander; multi-intent/local SEO → minimum-useful multi-page topology (`≤3` clicks deep; URL-routed `/ko/` vs `/en/` for bilingual shareability — never JS-only lang toggle). Header/footer `"About"` page answers 4/4 facts: what, where, named people+roles, contact.
  - Strict `<a>` (navigation) vs `<button>` (action) semantics; skip link + high-contrast `:focus-visible` rings; modals/drawers set **`inert`** on background content, close on `Escape`, and restore focus to trigger.
  - Ship **`@media print`** styles for rate sheets, pricing tables, and menus, plus verified social preview tags (`1200×630` standard `og:image`, and **`2:1` `1200×600` PNG/JPG + `og:site_name`** whenever KakaoTalk sharing applies).
- **Zero Dark Patterns:** `0` preselected add-ons/opt-ins; `0` double-negative opt-outs or confirmshaming; decline controls match accept legibility; cancel steps `≤` sign-up steps; scarcity/deadlines strictly server-backed (zero resetting timers or `Math.random()` toasts); `≤3` verifiable trust seals linked to issuer URLs.

---

## 5. Mobile Ergonomics (`390px`) & Complete Contact Plumbing

### 5.1 Evidence-Based Touch Geometry & Single Sticky Bar Rule
Users constantly switch grips (49% one-handed, 36% cradled, 15% two-handed) and tap the **center band** most accurately; edges/corners have higher error rates.
- **Target Floors:** `24×24px` WCAG 2.2 AA floor (non-overlapping 24px circle); `44–48px` standard touch controls (`≥8–12px` spacing); **`≥56px` height (~9mm)** for frequent primary CTAs in main flow (card/row hit area `≥90%` of visible box); header/bar edge controls **`44–48px` with `≥8px` inset** (never cram primary CTAs or destructive actions into tight corners).
- **Max ONE Sticky Bar on Mobile:** Never stack a sticky top header + sticky bottom bar (consumes 23% of `664px` Safari).
  - **Call-First / Checkout:** Compact **unpinned** top header + **single `56px` bottom bar** (`padding-bottom: env(safe-area-inset-bottom)`, matching footer clearance). Appears *only* after hero CTA exits (`IntersectionObserver`), mirrors active selection when stateful, auto-hides when inline form/footer is visible, and yields immediately when input focuses or `visualViewport.height` shrinks for the soft keyboard.
  - **Quiet-Luxury Discovery:** **Zero** sticky bottom bar.
- **Zoom & Soft-Keyboard Check:** Zero horizontal overflow at `390px`, `125–150%` text zoom, and `200%` WCAG resize (`min-width: 0`, `overflow-wrap: break-word`, CJK `word-break: keep-all`, logical CSS properties). Focusing any input scrolls field + error cleanly above keyboard (`scroll-margin-bottom: 120px`); sticky chrome `≤25%` of active `visualViewport.height`.

### 5.2 Complete Contact Plumbing & Privacy-Safe Attribution
- **Hard Ban on Fake `mailto:` Forms:** Never wire `action="mailto:..."` or JS `mailto:` redirects behind a submit button.
- **Observable End-to-End Proof (`RELEASE-RECORD.md §2`):** Test and log: (1) real `POST` with validation + double-submit lock, (2) immediate on-page receipt with reference ID + real SLA, (3) confirmed arrival in owner's real inbox/CRM/SMS (SPF/DKIM/DMARC clean), and (4) **simulated `500`/offline failure test** proving input preservation, human error + Retry, and direct fallback contact.
- **`tel:` Desktop Trap & Cross-OS `sms:` Prefill:** Keep `<a href="tel:+1...">` live on touch (`pointer: coarse`), **but** on desktop (`(hover: hover) and (pointer: fine)`) intercept primary clicks on the formatted number to copy-to-clipboard with an inline `role="status"` toast + secondary `"Open calling app"` link (prevents broken Windows *"Pick an app"* / macOS *"Open FaceTime?"* popups). For prefilled `sms:` links, use `sms:+1...?&body=...` in static HTML and branch in JS (`/iPad|iPhone|iPod/` → `;body=`, Android → `?body=`) so iOS Messages doesn't silently drop the message body.
- **Privacy-Safe Event & Attribution Contract:** Capture `utm_source`, `utm_medium`, `utm_campaign`, `gclid`, and `referrer` into hidden form fields on submit. Emit anonymous events only (`cta_click`, `tel_click`, `copy_phone`, `form_start`, `form_field_error` [field ID only], `form_submit_ok`, `form_submit_fail`, `pricing_interact`). **Zero PII** (phones, emails, names, dates, health/family notes) in URLs, share links (use local clipboard text or opaque server tokens), `document.title`, or analytics payloads.

---

## 6. Executable Pre-Ship Verification Gate (`1440×820` & `390×720`)

| Gate | Automated / Real-Device Verification | Hard Fail Trigger |
|---|---|---|
| **Fold, Blink & Trunk** | Playwright bounding-box check at `1440×820` & `390×720` + interior route audit | H1 or primary CTA outside initial fold; `≤1` primary CTA violated; missing `<h1>`/`aria-current`; any entry popup |
| **Signifiers & Forms** | Contrast (`≥3:1`) + accessible name audit + script blur/fix/10× submit/500 test | Ghost transactional CTA; banned generic label; error before blur; input wiped on 500; missing `<label>`/`autocomplete`/`inputmode`; visual CAPTCHA |
| **Motion, CWV & Assets** | Audit CSS/JS, `prefers-reduced-motion: reduce`, CrUX/Lighthouse, JS bundle, OG & print | Routine transition `>500ms`; scroll-jacking; `opacity: 0` hidden load text; `100vh` hero; `loading="lazy"` on LCP; JS over the `reference/build-standards.md` item 8 budget; broken `1200×630` `og:image` |
| **Mobile Touch & Zoom** | `getBoundingClientRect()` sweep at `390px` + `125–150%` zoom + keyboard + CDP touch | Overlapping `<24px` target; edge control `<44px` or `<8px` inset; `input <16px`; `>1` sticky bar; horizontal overflow; drag hijacks scroll |
| **Vault & Dark Patterns** | `curl` built HTML (JS off) + incognito reload + modal keyboard check | Pricing/policies absent from raw HTML; resetting timer; preselected add-ons; hidden checkout fees; modal missing `inert`/focus restore |
| **Plumbing & Privacy** | Live POST + simulated 500 + SPF/DKIM check + Network/GA4/URL inspection + desktop `tel:` | `mailto:` form; unverified owner receipt or failure state; dead desktop `tel:` without copy/number; any PII in URLs or analytics |

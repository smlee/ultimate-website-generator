# Pattern Canon 05: Live Benchmark Forensics & Category Teardowns

> **Precedence:** User Brief → Hard Safety Floors (a11y, truth, CWV, plumbing) → Committed `impeccable` Direction → Conditional Archetype Patterns below.
> **Epistemic Rule (Observed vs. Prescribed):** Every brand trait below is labeled **Observed** with its audit date and applicability limit. Observed flagship aesthetics are **NOT** proof of A/B conversion lift — large brands convert despite UX friction through brand equity. Follow **UWG Default** bullets as conditional starting points, and load **ONLY §0 + the 1 matching Archetype (§1–§4) + §5** per project.
> **Whitespace Rule (Final Filter, Never the Source):** "Open whitespace" bullets below record what audited competitors were *not* using on the audit date. Use them only as the last check that a kit derived from `EXPERIENCE-CONTRACT.md §0` (choice motivation and pre-action feelings) won't be mistaken for a competitor. Never choose a color, font, or style because it is unclaimed — unclaimed is not the same as right for this buyer.

---

## 0. Cross-Archetype Routing Matrix (Load 1 Matching Section Only)

| Dimension | §1. Seoul / East Asian Quiet Luxury | §2. Western Considered Consumer | §3. High-Craft B2B / Tech / SaaS | §4. Top-1% Local & Call-First |
|---|---|---|---|---|
| **Load When** | Beauty, fragrance, wellness, care, hospitality targeting 28–38yo KR/East Asian taste | Online stores: apparel, home, skincare, high-ticket consumer goods, wellness | Dev tools, SaaS, hardware, technical/AI consultancies, B2B services | Clinics, trades, restaurants and venues, home/elder/family care, legal, urgent geo-services |
| **Hero Perceptual Chunks** | **3 chunks** (Type + 1 Action + 1 Visual Frame) | **3 chunks** (Editorial) or **4 chunks** (High-Ticket Functional) | **4 chunks** (Type + Primary/Quiet Action + Live UI/Artifact + Proof cue) | **4 chunks** (Geo+Service Type + Filled `tel:` CTA + 1-line Proof + Real Photo) |
| **Color Strategy** | Restrained (Warm Ritual OR Cool Cheongdam) or Committed | Restrained, Architectural High-Contrast, or Drenched/Tactile | Restrained paper+ink OR precision dark UI (luminance hierarchy) | Restrained positive-polarity light ground + luminance-isolated CTA |
| **Primary CTA Rule** | Solid fill for booking/cart; `1px` outline ONLY for editorial discovery | Solid fill for buy/book; `1px` outline ONLY for editorial browse | Solid fill (`≥3:1`) for primary action + quiet text/ghost secondary | Solid fill `tel:` (`≥48px`) + single `56px` mobile bottom bar (max 1 sticky) |
| **Proof Sequencing** | Band 2 Human/Heritage Anchor → Band 3 Pricing/Scope (care/services) | High-ticket: Fold safety/trust + Price/Rental beside Buy; Editorial: Band 2 | Band 1–2 Live Artifact/UI → Band 3 Price/Duration/Method → Named Team | Band 2 Human/Org Anchor + Proof → Band 3 HTML Rates → Band 4 Process |

---

## 1. Archetype 1: Modern Seoul / East Asian Quiet Luxury, Beauty & Care (28–38yo)

*Observed references (CSS/rendered audits, Oct 2026): Nonfiction Seoul, Tamburins, Sulwhasoo, Gentle Monster, and a set of Korean and US care brands (left unnamed).*

### 1.1 Observed Brand Traits (With Applicability Limits)
- **Two distinct Seoul visual lanes (never flatten to beige):**
  - *Lane A — Warm Ritual / Heritage (Observed: Nonfiction, Sulwhasoo):* Bone/porcelain grounds (`#F7F6F2`–`#FDFCF7`), charcoal ink (`#1A1A1A`–`#2C2A29`), 1 restrained earth accent (amber `#B86228`, olive `#7C8375`, persimmon `#EC672D`). High *yeobaek* (여백) spacing and soft north-facing daylight material photography.
  - *Lane B — Cool Cheongdam / Seongsu Architectural (Observed: Tamburins, Gentle Monster, Amore Seongsu):* Stark monochrome (`#FFFFFF`/`#000000`) or cool gallery stone, sculptural macro product lighting, crisp Swiss-Korean grid precision, zero warm beige.
- **Observed care-brand baselines (Oct 2026 audit of Korean and US brands):** The strongest use hospitality photography with no category clichés, or real working hands plus a Band 2 stat bar (hours served, families served, Google rating). Others win by teaching readers one native term, or with an instant price calculator.
- **Applicability limits (do NOT copy blindly):** Tamburins uses low-contrast micro-gray that fails WCAG and buries sizing/shipping specs; some flagship care brands put almost no service facts above the fold. Both survive on flagship awareness — service/care businesses lose bookings if they copy information-hiding.

### 1.2 UWG Defaults for Archetype 1
- **Hero & fold (`1440×820` / `390×720`):** Max **3 perceptual chunks** (H1+1-line sub, 1 CTA, 1 consistent-Kelvin visual frame). Hero copy around `≤45` words EN / `≤90` chars KO as a guide, never a gate: approved Step 3 copy is never truncated to meet it. Nav `≤64px`, `≤4` links + `KR/EN` switcher.
- **Typography:** `patterns/01` §6 (Step 4).
- **Tone & sharing:** Observed default for Korean luxury/care copy: crisp **`하십시오체`** + nominal CTAs. Warm `해요체` is the mainstream everyday register. Decide in Step 3 with the user; the decision in PROJECT-RULES §6 overrides this default, ship **URL-routed `/ko/`**, a **`2:1` (`1200×600` PNG/JPG) KakaoTalk `og:image`** + `og:site_name`, and surface **KakaoTalk 1:1 Channel** cleanly alongside `tel:` for 28–38yo evening researchers.
- **CTAs & chrome:** Transactional CTAs are **2–4 emotional/outcome words** in **solid fill (`≥3:1`)** (`"Check My Date"`, `"Reserve My Table"`; phone and responder beside it). Architectural `1px` outlines apply strictly to secondary discovery links. Zero sticky bottom bar on quiet-luxury discovery; on multigenerational care pages, keep quiet `가+` scale in utility bar.
- **Trust & pricing sequence (service/care):** Follow unified high-risk order — **Band 2** Human/Org Anchor + verified proof numbers/named director; **Band 3** Transparent `1px` HTML Weekly Rate Ledger (round numbers for care/luxury; deposit decoupled from headline price); **Band 4** Daily routine/process + dated reviews (`≤90` days).
- **Cultural color hygiene:** Avoid stark `#FFFFFF`+`#000000` mourning pairing (`소복` register) for family services, and never render a living person's name in red ink.

### 1.3 Category Traps to Refuse & Whitespace Ownership
- **Trap 1 — The US Care-Brand Uniform (about half of the audited brands):** Warm ivory + deep navy or ink-teal + terracotta. Already saturated.
- **Trap 2 — Budget-Service Pink & Hangul Myeongjo Aging:** Hot magenta (`#E8008A`/`#F655A3`) + sky aqua + cute `Jua` display font + smiling stock models (signals a budget service; `#E8008A` fails AA on white at 4.38:1), OR traditional Hangul Myeongjo/Batang (`Gowun Batang`, `Maru Buri`, `Noto Serif KR`) for headings. *Reason (prototype fit, not taste):* 0 of 10 audited Seoul luxury sites used a Korean serif for headings, so for 28–38-year-old Korean buyers it falls outside the quality prototype of a modern premium service. Serifs do not hurt screen legibility (one small study of Koreans aged 65+ found Myeongjo *more* legible). Re-measure for each project; if the measured prototype differs, the measurement wins.
- **Open whitespace (observed, final filter only):** A look no competitor uses (a cool gallery feel, an unusual signature hue) is worth noting only as a confusion check. Derive the actual palette from the buyer's pre-action feelings (`EXPERIENCE-CONTRACT.md §0`). If the feelings lead to a color a competitor already uses, differentiate through proportion, material, type, and photography rather than switching to an "unclaimed" hue.

---

## 2. Archetype 2: Modern Western Considered Consumer / Wellness

*Observed references (UX audits, Oct 2026): Aesop, Hatch Collection, SNOO / Happiest Baby, Glossier.*

### 2.1 Observed Brand Traits (With Applicability Limits)
- **Three distinct 2026 Western lanes (refuse 2022 Kinfolk beige default):**
  - *Lane A — Quiet Print Craft (Observed: Aesop, Hatch):* **One ink** for all text, borders and buttons (no gray; opacity steps for hierarchy), white or parchment grounds, `1px` warm hairlines, at most 1 dark band, one text face and one display face at weight 400, square corners, a `90svh` hero cap so Band 2 peeks, and no scroll animation. Aesop pairs `#EFE4D2` cream + `#5C2E1F` amber with zero pop-ups or fake timers.
  - *Lane B — 2026 SoHo Architectural / High-Contrast (Observed: The Row, Khaite, Byredo, SSENSE):* Stark bone-and-obsidian contrast, industrial precision, razor-tight typographic scale, unapologetic starkness over cozy earth tones.
  - *Lane C — Saturated Tactile Heritage / Playful Accent (Observed: Flamingo Estate, Buly 1803, Glossier):* Committed/Drenched botanical color worlds (`60–80%` rich ground) or Glossier's stark monochrome + single pink accent (`#FBD1DA`) + monospace micro-specs.
- **High-ticket functional proof (Observed: SNOO, $1,500):** Leads with quantified sleep outcome (`"Adds 1–2+ hours of sleep"`), looping motion proof of gentle rocking, **dual-path Buy vs. Rent CTA** to collapse price friction, and FDA De Novo + `"200+ hospitals"` adjacent to the CTA.
- **Applicability limits:** An outline hero button works only when the solid fill is strictly reserved for `Add to Cart` on the same storefront; Aesop's slow editorial browsing increases click-cost for repeat SKU buyers.

### 2.2 UWG Defaults for Archetype 2
- **Hero & fold (`1440×820` / `390×720`):** **3 perceptual chunks** for editorial DTC; **4 chunks max** for high-ticket problem-solution DTC (e.g., adding 1 single-line clinical/safety proof). Cap hero height (`≤90svh`) so next section cues scroll naturally.
- **Color scoping:** Apply `85–90% neutral / ≤5% accent` to **Restrained** sites only; for **Committed/Drenched** worlds, use `60–80%` single world-ground + 1 ink family (`≥7:1`) + 1 luminance-isolated CTA.
- **CTA & geometry discipline:** Transactional actions (`"Add to Cart — $120"`, `"Compare Buy vs. Rent"`, `"Order Free Swatches"`) use **solid fill**; outline links are restricted strictly to secondary editorial exploration. Declare one `--radius-world` (`0–2px` print/architectural or `8–12px` tactile domestic).
- **Decision-removing utility over scroll fluff:** Skip decorative scroll reveals; invest interaction budget in 1 tool that removes physical uncertainty (a try-on, a working demo, a size finder) while preserving instant direct purchase. Place financing/installments + return guarantee directly beside/below the solid buy button; offer low-commitment swatches/samples at page end.

### 2.3 Category Traps to Refuse & Whitespace Ownership
- **Trap 1 — Fake Editorial Magazine Tropes:** Numbered kickers (`No. 01`), horizontal rules flanking eyebrows, `"In this issue"` strips, giant drop caps, italic headline stacks, centered pull quotes.
- **Trap 2 — Growth-Hack Pop-Up Stacks:** Immediate 10%-off modal + SMS bubble + fake viewer toast + countdown timer destroy perceived value in 50ms.
- **Trap 3 — Pastel Category Clichés:** Soft pink/blue gradients and white-studio stock models (Hatch and SNOO avoid both).
- **Open whitespace:** Let consistent photography supply the chroma, anchor UI in one signature dark ink (plum, obsidian, forest, espresso) or one committed botanical ground, and pair honest price/return clarity directly next to the primary action.

---

## 3. Archetype 3: High-Craft B2B / Tech / SaaS & Technical Consultancies

*Observed references (Playwright + code audits, Oct 2026): Stripe, Linear, Apple, and a set of B2B consultancies, weak and strong (left unnamed).*

### 3.1 Observed Brand Traits (With Applicability Limits)
- **Flagship tech baselines:** *Linear* builds precision dark UI (`#08090A`) via luminance hierarchy (`#FFF` vs `#8A8F98`, low weight variance), `1px rgba(255,255,255,0.08–0.10)` hairlines, strict 4/8pt grid, and real product chrome as hero. *Stripe* pairs `#061B31` deep ink (600/700) on light canvas with grid-breaking live API/payment terminals and a dense `2–12px` code micro-scale. *Apple* frames one hardware subject in `60%+` open space with optical-sized `SF Pro Display` (`line-height: 1.05`) vs `17px` body (`1.45`).
- **Observed B2B failure anatomy (consultancy audits, Oct 2026):** Centered logo + thin 60px vague slogan + `10MB+` glowing particle/plexus/matrix-rain videos (over 4 s throttled mobile LCP) + a lilac-on-navy ramp + dozens of tracked `10–11px` ALL-CAPS labels + `opacity: 0` scroll-hidden blocks (blank in no-JS & screenshots) + zero `<h1>`, zero named people, zero prices/durations, zero work artifacts.
- **Observed human-made B2B winners (Oct 2026 peer audit):** Most publish a fixed price or price band and exact week durations. The most credible lead with real work artifacts (margin waterfalls, redacted sample reports, control-vs-variant test screens, live agent task lists), named team headshots with credentials, client time costs, and honest "Not a fit" / missing-certification disclosures.
- **Applicability limits:** Apple's 60%-empty hardware minimalism fails unknown B2B firms that lack household brand equity and must prove competence fast.

### 3.2 UWG Defaults for Archetype 3
- **Hero & fold (`1440×820` / `390×720`):** **4 perceptual chunks** — left-aligned H1 (naming service/product + buyer + concrete output), 1-sentence factual subhead, 1 solid primary CTA (`"Inspect Sample Risk Register"`, `"Start 2-Week Assessment"`) + 1 quiet secondary link, and **one real product UI or authored SVG work artifact** (never stock video).
- **Typography & color:** Standard headings `500–700`, body `≥16px` weight `400` (`tabular-nums` in tables/metrics; outline SVG wordmarks to paths). Pair a clean grotesque with monospace (`JetBrains Mono`/`Geist Mono`) for specs/timelines or an understated serif for editorial consultancies. Keep neutral paper (`#FAF8F4`/`#FFFFFF`) + ink + 1 functional accent, OR precision dark UI with `1px` low-opacity hairlines.
- **Zero hidden content & zero scroll-gating:** Render all copy at `opacity: 1` on initial SSR/HTML paint; honor `prefers-reduced-motion: reduce`; keep JS within the `reference/build-standards.md` item 8 budget.
- **Proof & conversion sequence:** **Band 1–2** Live UI or authored SVG workflow diagram (live readable text inside SVG is AI-tell-proof; rebuild vertically at `390px`); **Band 3** Price band, duration, deliverables list, and role-based doors (e.g., CTO vs. CMO vs. Compliance); **Band 4** Dated case studies with duration + measurement method + real named operators.

### 3.3 Category Traps to Refuse & Whitespace Ownership
- **Trap 1 — The 2025–2026 "AI Template" Starter Pack:** Glowing particle waves/plexus/binary-rain loops; violet/indigo-on-navy ramps; AI copy clichés (`"at the intersection of"`, `"leverage"`, `"robust"`, 50+ em dashes); `10px` tracked ALL-CAPS eyebrows; non-sequential `01/02/03` rows; arrow-only `→` cards; zero named people.
- **Trap 2 — Trading Purple-on-Navy for Cream+Terracotta Serif:** Swapping AI Default #1 for AI Default #2 without adding proprietary proof artifacts.
- **Trap 3 — Stock `"Smiling Colleagues at Laptop"` & Synthetic Faces:** Ignored in eyetracking and legally/reputationally toxic (FTC 16 CFR 465.2).
- **Open whitespace:** Document-grade specificity — real diagrams, redacted deliverables, explicit scope/price/fit boundaries, and named human operators that could not belong to any competitor.

---

## 4. Archetype 4: High-Trust Local & Call-First Services

*Observed references (Oct 2026 local-service CRO teardowns + regional service audits): Top-1% medical/dental/HVAC/home-care flagships vs. Astra/Elementor/Divi/Wix templates.*

### 4.1 Observed Market Baseline (99% WordPress Template vs. Top-1% Flagship)

| Surface | 99% WordPress / Page-Builder Template | Top-1% High-Trust Local Flagship |
|---|---|---|
| **Hero Media** | Auto-playing 3-slide carousel with stock smiling model | 1 crisp real photo of founder, crew, clinic, or van (`fetchpriority="high"`) |
| **Phone / Lead CTA** | Tiny 12px phone in corner; vague `"Learn More"` hero button | Filled `tel:` CTA (`≥48px`, `[Verb]+[Payoff]`) + **single** `56px` mobile bottom bar |
| **Pricing & Scope** | `"Call for quote"` or blurred JPEG screenshot of a rate sheet | **Real crawlable HTML tables** for rates, hours, inclusions, warranty/terms |
| **Local Proof** | Vague `"Serving the whole region"` | Exact towns, counties, local hospitals/service radius, verified Google profile link |
| **Speed & Hygiene** | 4–8MB builder bloat, 4.5s+ mobile LCP, leftover demo pages | Static/SSR HTML, JS and LCP within `reference/build-standards.md` item 8, zero demo leaks |

### 4.2 UWG Defaults for Archetype 4
- **Hero & fold (`1440×820` / `390×720`):** Pass the **3-Second Urgency Test** (*Exact service + Exact city/area + Direct action*). Max **4 perceptual chunks**: (1) Geo+Service H1 (wt `600–700`) + 1-line outcome subhead, (2) **1 filled `tel:` CTA** (`"Check Today's Openings"`, with `(555) 010-0199` beside it) + 1 single-line micro-reassurance (e.g., `"Licensed & bonded · No sales script"`), (3) 1 verifiable trust line (`"4.8★ · 120 Google Reviews"` linking to live profile), (4) 1 real human/facility photo (`object-position: 50% 20%` on portraits). Move full call-anxiety checklist & secondary channels (SMS/Kakao/callback form) to Band 2.
- **Mobile chrome law (max ONE sticky bar):** Never stack sticky header + sticky bottom bar (eats ~23% of `664px` iOS Safari). Use a compact **unpinned** top header (`≤60px`) + **one `56px` bottom bar** (`env(safe-area-inset-bottom)`) keeping primary `tel:` reachable from the natural center/bottom hand hold, plus an after-hours/quiet secondary SMS or callback tap (`44–48px` targets with `≥8px` edge inset).
- **Positive polarity & multigenerational legibility:** Dark ink on a light ground, warm or cool (`≥12:1` body, `≥3:1` input/table borders), body **`≥17–18px`** (`line-height: 1.6–1.7`, wt `400`). Isolate the CTA via **distinct luminance** (von Restorff effect — not hue folklore), keeping one identical CTA token repeated cleanly across sections.
- **Table-first service scroll:** local and personal service homepages are built for **10-second glancers, not readers** (audited ones carry about 60–370 words). Keep the main scroll to crisp headlines, single-line beats, and a quiet `1px` HTML rate ledger in native booking units (zero SaaS toggle pills, zero `/day` math); push exhaustive schedules, menus, and contracts into collapsed static/SSR drawers or linked subpages. Zero entrance animations by default on urgent local pages.
- **Unified trust sequence:**
  - *High-risk personal/medical/care:* **Band 2** Named Director/Clinician/Owner photo + credentials + verifiable review link → **Band 3** HTML Pricing/Scope + HSA/FSA/insurance cues beside price → **Band 4** Step-by-step process + honest "Us vs. Alternatives" table → **Band 5** Objection FAQ + final call/callback ask.
  - *High-urgency commodity (emergency plumbing/HVAC):* **Band 2** Upfront Price/Dispatch Availability → **Band 3** Real Crew + License/Review Proof → **Band 4** Service-Area + Warranty FAQ.

### 4.3 Category Traps to Refuse & Whitespace Ownership
- **Trap 1 — Theme-Demo Frankensteining:** Clashing WP templates, wavy headers, 5 competing colors, low-contrast buttons (`2.1:1`), and leftover demo pages.
- **Trap 2 — Rates/Schedules Trapped in Images:** Unreadable on mobile, unindexed by search/AI, untranslatable.
- **Trap 3 — Hick's Law Multi-Channel Clutter & Unverified `"#1"` Claims:** Five equal-weight contact buttons (Form, Chat, Phone, SMS, Brochure) paralyze urgent buyers; default gray template buttons (`#69727D`) and playful fonts kill trust in 50ms.
- **Open whitespace:** Combine **quiet, fast editorial calm** (warm light ground, `≥18px` type, 1 luminance-isolated call button, zero pop-ups) with **radical operational transparency** (live HTML rates, real schedules, named team, verifiable review links).

---

## 5. Pre-Comp Forensic Verification Gate (Mechanical Pass/Fail Before Step 5 Sign-Off)

1. **Fold Geometry (`1440×820` & `390×720`):** H1 + primary CTA + focal visual anchor sit 100% inside initial viewport with `0` horizontal overflow; the fold fits cleanly at both sizes (the hero word guide is not a pass/fail test; never truncate approved Step 3 copy to meet it); perceptual chunks `≤3` (Archetypes 1–2) or `≤4` (Archetypes 3–4).
2. **3-Second Blink Test:** A cold buyer names (a) what is sold, (b) who/where it serves, and (c) the single primary action without scrolling.
3. **Palette Whitespace & Strategy Check:** Primary + accent avoid the vertical's #1 cliché; **Restrained** sites stay `≥84%` neutral / `≤5%` accent, while **Committed/Drenched** worlds keep `60–80%` world-ground + `1` ink family (`≥7:1`) + `1` luminance-isolated CTA (`≥4.5:1` text, `≥3:1` fill/border).
4. **CTA & Chrome Integrity:** Transactional primary CTAs are **solid fill** with `[Verb] + [Payoff]` copy; `≤1` primary CTA visible at once; max **1** sticky bar on mobile (`56px`, zero top+bottom stacking); nav `≤64px` / `≤4` links.
5. **Typography Floor:** Body `≥16px` (`≥17–18px` for 55+ / CJK), weight `≥400`; display weight `300` ONLY if `≥56px`, `≥10:1`, non-60+; zero `10px` tracked ALL-CAPS labels; outlined SVG wordmark.
6. **Proof Authenticity:** Zero stock particle videos, zero AI-generated humans, zero uncaptioned stock; at least one real artifact, real named person, or live HTML pricing/spec table within Band 2–3.
7. **Zero Hidden Content & Motion Safety:** `0` `opacity: 0` text nodes on load, no blocking modal on arrival, global `prefers-reduced-motion: reduce`, `0` entrance animations by default on urgent/local pages.
8. **CWV & Delivery Physics:** Meet the CrUX Good floor in `reference/build-standards.md` item 8 (with its static-site LCP stretch), `fetchpriority="high"` + no `loading="lazy"` on LCP media, CJK `unicode-range` subsetting, its JS budget.

# Pattern Canon 01: Visual Craft, Grid, Typography & Quiet-Luxury Laws

> **Precedence Order (Never Invert):**
> 1. **User Brief & Verified Buyer Truth** (real product/audience constraints win conflicts)
> 2. **Hard Safety Floors** (accessibility, WCAG/APCA contrast, CJK/senior legibility, fold integrity, honest proof)
> 3. **Committed `impeccable` Direction** (`new-work.md` + `mode-persuade.md` + `craft-floor.md`)
> 4. **Conditional Patterns Below** (calibrated defaults & examples — never Goodhart quotas)
>
> **Delegation to `impeccable`:** Enforce `impeccable/reference/craft-floor.md` verbatim (contrast, single-declaration elevation, themed browser surfaces, banned kickers/`01/02/03`/nested cards/gradient text/glass-as-decoration/monospace-costume/fake SVG art, motion). This canon adds only UWG's grid topology, bilingual CJK physics, cultural registers, and anti-5/10 viewport locks.

---

## 1. Grid Topology, Fold Budgets & Spatial Rhythm (Müller-Brockmann)

### 1.1 Modular Grid & Non-Repeating Topology Cadence
- **Grid Spine:** Desktop `12-col` (`max-width: 1280–1440px`, margin `clamp(24px, 5vw, 72px)`, gutter `clamp(16px, 2vw, 32px)`); Tablet `8-col` (`768–1023px`); Mobile `4-col` (`390px`, margin `16–20px`, gutter `12–16px`).
- **Kill the Lazy `6:6` Split & Identical Band Loops:** Never default to a symmetrical 50/50 split hero, and **never repeat the same grid topology in two consecutive bands**. Compose a 4-beat cadence (e.g., *Full-bleed threshold → Asymmetric editorial → Hairline spec/index → Single-focal breathing band*):

| Split (12-col) | Spatial Job | Primary Usage |
|---|---|---|
| **7:5** or **5:7** | Editorial anchor + focal plate | Asymmetric hero; founder/facility proof + narrative |
| **8:4** or **4:8** | Sticky index + flowing detail | Process steps, schedule/service breakdown, documentary plates |
| **3:9** (+ 1-col air) | Swiss monograph / hairline index | Card-grid replacement: left `tabular-nums` label/price, right 2-line copy |
| **10-col offset (start 2)** | Centered monument without boxiness | Single focal decision, rate table, manifesto pull-quote |
| **12-col full-bleed** | Threshold or spatial reset | Opening frame or closing band (max 1–2 per page) |

### 1.2 Hard Anti-5/10 Viewport, Header & Rhythm Locks
- **Real-Device Fold Lock (`1440×820` & `390×720`):** Primary H1 + primary working CTA + focal visual anchor MUST sit 100% inside `1440×820` (MacBook w/ browser chrome) and `390×720` (iOS Safari w/ URL bar) with zero scroll. Use `svh` (never `100vh`).
- **Header & Column Density Caps:** Top nav `≤64px` tall, single row, `≤4` links + 1 utility/CTA (no search bar unless catalog >30 items). Narrative layouts `≤3` cols desktop (`1` col mobile; `2` cols mobile only for visual swatches/product grids). Max `2` type sizes per non-hero band.
- **Vertical Rhythm & Proximity:** `4px` base scale (`4, 8, 12, 16, 24, 32, 48, 64, 96, 128, 160px`); default section air `clamp(96px, 11vw, 160px)` on Persuade/Editorial (`clamp(56px, 7vw, 96px)` on dense Operate). Intra-group spacing ≤ `0.5×` inter-group; heading `margin-top` ≥ `2.0×` `margin-bottom`; prefer parent `gap` over child margins.
- **Optical Alignment & Micro-Craft:** Hang curved/pointed display initials (`margin-inline-start: -0.05em`; `hanging-punctuation: first last`); lift full-bleed hero focal centers `2–4%` above geometric center; apply `text-box: trim-both cap alphabetic;` on buttons/badges/icon-rows for true cap-height centering; enforce `1.75:1–2.25:1` horizontal-to-vertical button padding (`12px 24px`, never square `1:1`; `+0.06–0.10em` tracking on ALL-CAPS). Match SVG stroke width to adjacent font stem weight (**`1.25–1.5px` on 24px grid next to `16px/400` text** — NOT default `2px` Lucide which matches `600` Semibold; shrink filled icons `~10%`); normalize custom icons to M3 keylines (`18px` sq / `20px` circle) and offset right-pointing play triangles **`+8–10%` right** inside symmetrical wrappers.
- **Card-Box Substitution Lock:** Never replace 3-col icon cards with unanchored floating text blobs. Use **horizontal `1px` hairline index rows (`3:9` or `4:8`)** separated by `rgba(ink, 0.08–0.12)` aligned strictly to the grid rail.

---

## 2. Typography Scale & Control Hierarchy

Two families max (or one super-family), chosen from the buyer's measured prototype (TYPE-PROFILE §3) and judged in live specimens. Fonts are banned per project only (PROJECT-RULES §5).

### 2.1 Modular Scale & Script-Specific Math

| Mode / Posture | Ratio | Scale (`1rem` base) | Display Cap | Body Floor |
|---|---|---|---|---|
| **Operate / Dense Read** | `1.200` | `16, 19, 23, 28, 33, 40px` | `3.5rem` | `16px` |
| **Commercial / Local / B2B** | `1.250` | `16, 20, 25, 31, 39, 49px` | `4.5rem` | `16–17px` |
| **Quiet Luxury / Editorial** | `1.333` | `16/18, 21, 28, 38, 50, 67px` | `5.5rem` | `17–18px` |
| **Flagship Experience** | `1.414` | `16, 23, 32, 45, 64, 90px` | `6.0rem` | `17–18px` |

| Role | Measure | Leading | Tracking | Required CSS |
|---|---|---|---|---|
| **Latin Display (`≥48px`)** | `12–28ch` (≤3 lines) | `1.02–1.12` | `-0.02em` to `-0.035em` (floor `-0.04em`) | `text-wrap: balance;` |
| **Latin Body (`16–18px`)** | `45–75ch` (`65–75ch` desktop) | `1.45–1.60` | `0em` | `text-wrap: pretty;` |
| **Prices, Phone #s, Tables** | Single scannable line | `1.2–1.4` | `0em` | `font-variant-numeric: tabular-nums lining-nums;` |

- **Dark-Surface Compensation:** Add `+0.05` line-height, `+0.01em` tracking, warm off-white ink (`#EDEAE2` on `#141619`, never raw `#FFF`/`#000`), and verify **APCA `|Lc| ≥ 75`** (`≥90` preferred for body).

### 2.2 Box-Free Hierarchy, CTA Fill & World Geometry (C4 Resolution)
- **Hierarchy Without Boxes (*Refactoring UI*):** Separate primary/secondary/tertiary via **scale (≥1.25×) + weight (≥200 step) + ink luminance + space** before drawing any container. Never set neutral gray text on colored surfaces — tint from the parent hue at ≥4.5:1.
- **CTA Fill Rule:** Every transactional CTA (Book, Call, Reserve, Add to Cart, Start) MUST use a **solid luminance-isolated fill** (`≥3:1` fill vs. ground, `≥4.5:1` label, `≥48px` mobile height). Pure editorial discovery links (*"Explore Archive"*) may use a `1px` architectural hairline frame (`≥4.5:1` ink & border) only while transactional CTAs stay solid. Secondary actions = hairline outline or underlined link; tertiary = quiet ink text. Never place two equal solid buttons side by side.
- **Single `--radius-world` Token:** Commit ONE radius grammar per project — `0–2px` architectural/monograph | `8–12px` tactile domestic | `12–16px` soft product UI (`999px` restricted to small utility chips/toggles) — and enforce `R_inner = max(0px, R_outer - padding)`.

---

## 3. Color Strategy & Photographic Discipline

### 3.1 Perceptual-Chunk Hero Budgets & Countable Proxies (C3 Resolution)
Count **perceptual chunks**, not raw DOM nodes (`≤64px` nav = chrome; H1 + 1-line sub = 1 type chunk; CTA + 1-line reassurance = 1 action chunk):
- **Quiet Luxury / Editorial Hero:** Max **3 perceptual chunks** (Type + 1 Action + 1 Visual Frame). Proof starts Band 2.
- **High-Ticket Functional / Local Urgent Hero:** Max **4 perceptual chunks** (+1 single-line proof anchor OR quiet text secondary path — never dual solid buttons or floating badge strips).
- **Countable Anti-Busy Proxies (Defaults, Not Goodhart Quotas):** Hero copy `≤45` words EN / `≤90` chars KO; asymmetric hero text column `≤45%` desktop width; **1** idea per band; **0** competing side-by-side interactive widgets; max **1** primary CTA fill per viewport; `≥24%` combined horizontal margin + gutter emptiness on editorial bands; `1px` whisper hairlines (`rgba(ink, 0.08–0.12)`).

### 3.2 Color Strategy, Polarity & Isolation Math (C2 Resolution)
**Hues come from feelings, not gaps.** Every hue must trace to a ranked pre-action feeling and sensory quality in `EXPERIENCE-CONTRACT.md §0` (why the buyer chose this kind of provider, and what they must feel before acting). Competitor "whitespace" is only the final confusion check (`patterns/05` Whitespace Rule).
Pick strategy *before* picking hues:
- **Restrained Strategy** *(Operate, Read, Local YMYL, Gallery Minimal):* **85–90%** world-tinted neutral ground & ink · **8–12%** tonal support surface · **2–5%** single isolated accent/CTA.
- **Committed (30–60% color) / Drenched (surface IS color)** *(Bold Persuade / Experience):* **1** dominant world-ground color (`60–80%`) + **1** ink family (`≥7:1` / APCA `|Lc| ≥ 75`) + **1** luminance-isolated CTA. Never default reflexively to warm cream + terracotta.
- **OKLCH Neutral Temperature Coherence & Albers Buffer Law:** Lock **ONE** neutral undertone OKLCH hue angle `H` across the entire neutral ramp (ground, support surface, `1px` hairlines, muted ink, primary ink): **Warm (`70–90°`)**, **Earthy/Olive (`120–140°`)**, or **Cool (`240–260°`)**, keeping neutral chroma `C = 0.004–0.018` (tapering near extreme `L > 0.95` and `L < 0.18`). Never mix warm grounds with cool slate borders/text. Per Josef Albers (*Interaction of Color*), never drop warm skin-tone portraits or neutral chrome directly onto opposite-temperature or saturated fields — buffer with a surface sharing the locked `H`.
- **Anti-Folklore Isolation & Polarity:** Fixed hue claims ("blue = trust", "red converts") are debunked (Elliot & Maier 2014). True von Restorff CTA isolation requires **luminance + shape + placement** separation verified in deuteranopia (~5–8% male viewers) and tritanopia (accelerates after age 60 — avoid pale blue/yellow distinctions). Default to **positive polarity (light mode)** for general/older audiences (Piepenbrock 2013/2014); ship `prefers-color-scheme: dark` as a low-glare courtesy without large saturated OLED-blooming fields.

### 3.3 Photography Crop, Tonal Integration, Documentary Harmonization & CSS Primitives
- **Crop, Tonal Integration & Scrim Math:** Lock aspect ratios per role (`3:2` hero, `4:5` portrait/feature, `16:10` product/artifact). Set `object-position: 50% 20%` on human portraits so heads never clip. **Ban "pasted-sticker" photo clash:** never float a bright beige/white-lit photograph as an isolated rectangle on a saturated colored hero wall — match ambient Kelvin/ground natively OR bleed edge-to-edge with a directional luminance scrim verified `≥4.5:1` against the brightest pixel behind any overlaid text.
- **4-Step Real Client Documentary Photo Harmonization (Zero AI-Faking):** When integrating authentic smartphone/indoor founder or facility photos into a minimalist system: **(1)** per-channel white-balance toward target Kelvin via build-time grading (`sharp`) or SVG `<feColorMatrix>` (**ban** skin-skewing CSS `sepia()`/`hue-rotate()`); **(2)** lift crushed blacks (`RGB 0→18–24` tinted to brand `H`) to match editorial matte floor; **(3)** house inside a uniform digital *passe-partout* gallery mat (`--surface-support` padding + `1px` `--hairline` + locked `4:5`/`3:2` ratio); **(4)** anchor with a quiet `tabular-nums` provenance caption (name, role/location, year).
- **Copy-Ready Craft Primitives (beyond `craft-floor.md`):**
```css
:root {
  color-scheme: light dark; font-synthesis: none; font-optical-sizing: auto;
  --space-band: clamp(96px, 11vw, 160px); --gutter: clamp(16px, 2vw, 32px);
  --radius-world: 2px; --hairline: color-mix(in srgb, var(--ink) 10%, transparent);
}
h1, h2 { text-wrap: balance; letter-spacing: -0.025em; }
[lang="ko"] h1, [lang="ko"] h2 { letter-spacing: -0.04em; word-break: keep-all; }
p { max-inline-size: 68ch; text-wrap: pretty; }
[lang="ko"] p { max-inline-size: 34em; line-height: 1.65; word-break: keep-all; overflow-wrap: break-word; }
a { text-decoration-thickness: max(1px, 0.06em); text-underline-offset: 0.22em; text-decoration-skip-ink: auto; }
[lang="ko"] a { text-underline-offset: 0.28em; } /* clears Hangul batchim */
.btn-primary { text-box: trim-both cap alphabetic; border: 1px solid transparent; }
.portrait { aspect-ratio: 4 / 5; object-fit: cover; object-position: 50% 20%; }
.num, table td, .price, a[href^="tel:"] { font-variant-numeric: tabular-nums lining-nums; }
@media (prefers-contrast: more) { :root { --hairline: color-mix(in srgb, var(--ink) 40%, transparent); } }
```

---

## 4. Demographic & Cultural Visual / Typography Register Matrix

Use only the rows that match this buyer. Calibrate to real buyer aesthetics — treat lanes as cultural hypotheses to verify against the brief, never stereotypes.

| Segment & Cultural Code | Visual Lanes (Refuse Single-Beige Rut) | Native Typography & Honorific Register | Trust, Shareability & Status Triggers | Instant-Reject Signals |
|---|---|---|---|---|
| **Gen Z (18–27)** *(West & KR/JP)* | **West:** Expressive editorial contrast. **KR:** Newtro, Y3K, Neo-Brutalist friction. **JP:** Subcultural craft & dense micro-detail. | Expressive variable display + clean `≥16px` mobile UI; KR consumer apps use warm `해요체`. | Authentic subcultural voice, tactile motion, instant mobile clarity (87% font-driven engagement). | Sterile 2022 Millennial beige minimalism; corporate stock templates. |
| **28–45yo Western Considered (2026 SoHo)** | (1) High-contrast bone & obsidian (*The Row, Khaite*), (2) Industrial precision (*Byredo, Vitsoe, SSENSE*), (3) Saturated tactile heritage (*Flamingo Estate, Buly 1803*). | Foundry/specimen-verified editorial serif or neo-grotesk (`Söhne`, `Neue Haas`, `Editorial New`, `Canela`). | Material specificity, editorial pacing, transparent craft/provenance, generous negative space. | 2022 Kinfolk beige-only cliché, Shopify badge rows, stock smiles, SaaS cards. |
| **Gen X / Affluent (40–58)** *(West & East Asia)* | Institutional craft, warm authority, pragmatic hierarchy (Sulwhasoo 2023–24 backlash lesson: never strip heritage gravitas for empty starkness). | Presbyopia-safe zoomable `≥16–17px`; high contrast. | Verifiable credentials, upfront scope/rates, grounded human leadership. | Empty gallery hiding facts; tiny gray micro-copy; ironic Gen Z brutalism. |
| **60–75yo Seniors** | Warm high-luminance daylight; **AAA `≥7:1`** body; zero pale-blue/yellow distinctions. | **`I-l-1` glyph-disambiguation test** (NN/g: reading slows 11%/20 yrs); **`18–20px`** (`400–500`), `1.6+` leading; `22–28px` bold prices/phone. | Unmistakable click signifiers, `48–56px` sticky `tel:` bar with visible local number, real human faces. | Flat borderless fake buttons, `<16px` text, thin wt `300`, JS-only lang switchers, form-only funnels hiding phone. |
| **B2B / Tech / SaaS & High-Trust Local** | **B2B:** Calibrated cool daylight or dark `Operate` slate. **Local:** Warm human authority (refuse cold clinical blue-white). | **B2B:** `PP Neue Montreal`/`Geist`/`Satoshi` + real-data mono. **Local:** Humanist sans + oversized scannable credentials/hours. | Real interactive product artifacts (*Linear, Stripe*) or authentic documentary leadership + local area code + verifiable review link. | Purple SaaS gradients, 6-box icon grids, AI fake staff portraits, WordPress sliders. |

- **Mandatory Live Visual Specimen Rule:** Never ask stakeholders to pick fonts by name. Show real headlines, 3-line body, `tabular-nums` prices and phones, and the `390px` wrap, in every active language, before Step 4 sign-off.

---

## 5. Reject-on-Sight Structural Bans & Pre-Ship Visual Gate

### 5.1 UWG-Specific Anti-LLM-Scaffold & Anti-Dribbble-Trap Bans (In Addition to `craft-floor.md`)

| Ban | Failure Mode | Required Replacement |
|---|---|---|
| **50/50 split hero** (copy + 2 pills + 3 stats left, square photo right) | Instant AI-wireframe giveaway | Asymmetric `7:5`/`8:4`, full-bleed threshold, or world-carried editorial opener |
| **Repeating identical section topologies** or **alternating cream stripes** | Visual drumbeat fatigue | 4-beat non-repeating topology cadence; intentional surface transitions |
| **Left-accordion + sticky-image** / **SaaS toggle pills & calculator cards for luxury/personal services** | Canned SaaS pricing costume (`[Tier A|B] + [Monthly|Yearly] + giant $X + /day math`) cheapens high-trust services | Calm `1px` editorial hairline rate ledger showing all real booking units at a glance (zero toggling) |
| **Universal `999px` pill buttons** | Generic startup costume | Enforce project's single `--radius-world` token |
| **Painted-poster hero with zero working action** (`mode-persuade.md`) | Dribbble art that hides how to buy/book | World as *carrier* at one coherent scale, embedding the real viewport-1 action |
| **Scroll-jacking, preloaders, horizontal traps, unscrimmed busy-photo text** | Kills mobile thumb rhythm, CWV, and 50 ms legibility | Native scroll, immediate first paint, directional scrim `≥4.5:1` |

### 5.2 Pre-Ship Visual Craft Gate (`1440×820` Desktop & `390×720` Mobile)
1. **Fold & Header Integrity:** H1 + primary solid CTA + focal visual sit 100% inside `1440×820` and `390×720`; nav `≤64px` single row (`≤4` links).
2. **Perceptual Budget & Topology:** `≤3` hero chunks (Quiet Luxury) or `≤4` (Functional/Local); `≤45` words EN / `≤90` chars KO; no two consecutive bands share a grid topology; `0` side-by-side competing widgets.
3. **Typography, Bilingual & Contrast Floor:** No font banned by PROJECT-RULES §5; specimen verified in every language (Korean, Chinese or Japanese text: §6); `tabular-nums`; portrait `50% 20%` & scrim `≥4.5:1`; body ≥4.5:1 (`≥7:1` AAA for 60+/multigenerational; APCA `|Lc|≥75` dark); deuteranopia CTA isolation holds.
4. **Demographic Pride Gate:** *"Would a discerning buyer in this exact age bracket and culture feel proud texting this URL to peers, and could everyone who decides with them, of any age, read it and act on it easily?"* Any "no" blocks release.
## 6. Korean & East Asian Type and Taste (loaded for archetype 1, or when the copy is Korean, Chinese or Japanese)

- **Korean display (`≥40px`):** `10–18` Hangul characters a line, leading `1.12–1.22`, tracking `-0.03em` to `-0.05em` (neo-grotesk), `word-break: keep-all; text-wrap: balance;`.
- **Korean body (`18–20px`):** `30–36` characters, leading `1.60–1.75`, tracking `-0.01em` to `0em`, `word-break: keep-all; overflow-wrap: break-word;`.
- **Hangul–Latin Optical Parity & Zero-CLS Fallbacks:** **NEVER** apply blanket `size-adjust: 92%` to `Pretendard`, `SUIT`, or `Wanted Sans` (already pre-scaled internally — shrinks Hangul below its own Latin). Scope `size-adjust: 92–94%` (or explicit `-ko` type-scale tokens `-1` to `-2px` vs. Latin) strictly to **external Latin + separate Hangul** pairings. Lock `font-synthesis: none;` on `:root` (stops silent 12–14° browser faux-italic on Korean neo-grotesks which ship no italic file) and `font-optical-sizing: auto;`. For zero-CLS FOUT, pair `size-adjust` with vertical overrides (`ascent-override`/`descent-override`/`line-gap-override`). Use `&#8209;` (non-breaking hyphen) + `&nbsp;` on phones/prices, and set `[lang="ko"] a { text-underline-offset: 0.28em; }` so underlines clear Hangul *batchim* (`받침`).
- **Seoul Asymmetric Script Split (Verified Across 10 Live KR Luxury Sites):** Live CSS of brands such as *Nonfiction, Tamburins, Gentle Monster, Pesade, Kuoca* shows **0/10** use Hangul Myeongjo for modern 28–38yo positioning. Permit two verified Seoul registers: (1) **All-Neo-Grotesk** (`Pretendard`/`SUIT`/`Wanted Sans` wt `400–500` + luxury Swiss/modern Latin sans like `Switzer`, `Satoshi`, `General Sans`, `ABC Favorit`); OR (2) **Asymmetric Split** (contemporary Latin display/wordmark + **Hangul Neo-Grotesk** for ALL Korean copy). Restrict Hangul Myeongjo (`Maru Buri`) strictly to 45+ literary/publishing heritage or deliberate Gen Z Newtro irony. Weight `300` permitted *only* at `≥56px`, `≥10:1` contrast, Retina-verified, never for 60+ audiences.
- **Single-URL Multigenerational Bridge Rule:** When 28–38yo buyers and 60–75yo parents/grandparents share ONE URL (family, medical, elder care), set the shared baseline to modern sunlit quiet-luxury (`18px` `Pretendard` `400`, `≥7:1` AAA charcoal on warm bone — chic to 32yo, effortless to 68yo), place a quiet `가+` (`115%` scale) toggle in the utility bar, and style the single sticky phone bar with gallery restraint (solid brand ink + hairline divider, never chunky neon telecom banners).
- **Korean seniors (over 70% with limited English):** `Pretendard` or `Noto Sans KR` at `18–20px` (`400–500`), `1.65–1.75` leading, `하십시오체`, URL-routed `/ko/`.
- **Korean buyers aged 28–38:** looks, register, sharing and reject signals are in `patterns/05` §1. Japan differs: status display is frowned on more (45% against 22%), specs run dense, and Mincho is respected.

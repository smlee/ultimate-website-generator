# Step 1: Discovery & Business Foundation

**Goal:** Understand the business deeply — economics, operations, real alternatives, demographic/cultural buyer truth, and real assets — before psychology, copy, or visuals.

**Do NOT propose palettes, layouts, visual concepts, or write production HTML/CSS in Step 1.**

---

## 1. Silent Evidence Scan & Deep Domain Mining
Read all existing workspace files first (legacy exports, audits, schedules, reviews, competitor research, assets). Never ask the owner to repeat known facts. **Primary-Source Verification Law:** Always verify scope, hours, pricing, and deposit rules directly against primary-source artifacts (original rate/hours images, contract PDFs, native-language originals) — never trust a secondhand summary or compressed translation without checking the original wording.

Mine granular operational details (daily routines, reviews, procedures, FAQs) to uncover:
- **The buyer's inner emotional landscape (foundation research; Step 2 builds on it):** study the exact demographic (age, life stage, culture, language, market) in depth, from the buyers' own voices in their own communities and language: forums, community boards, reviews, comments, social posts, Q&A sites. Record verbatim quotes with sources in a workspace file. Capture:
  - the **life moment** they are in when they search;
  - the **private fears, guilt or shame** they would not say to the provider;
  - what they **long for** (the relief or change they picture);
  - the **identity at stake** (who they want to be, or be seen as);
  - **who they are really doing this for**, and who will judge the choice;
  - the **words they use with peers**, not industry words.

  Examples across types: an adult child choosing home care for a parent may carry guilt about not doing it themselves; a first-time homebuyer may fear looking naive; a small-business owner buying a website may feel embarrassed by the current one; a B2B champion may fear looking foolish to their boss.
- **Appearance and status desires** for the exact demographic, and how they read quality from appearance (feeds the Quality Prototype in Step 2).
- **The 3-Tab Comparison:** What *real* alternatives the buyer compares you against (a marketplace or chain, a free tool, a spreadsheet, a relative, a freelancer, DIY, doing nothing) and why you win.

## 1b. Business-Type Pattern Discovery → `uwg-docs/TYPE-PROFILE.md` (the core of discovery)
This skill is not a template for one industry. It finds what the best results of *this business type*, in *this market and language*, have in common, then adjusts that to this business.
1. Name the business type, the market and the buyer's language(s). Write the queries the buyer would actually type.
2. Run a **joint search pass**: every available model or engine runs the same queries and saves its ranked results (`reference/studio-mode.md`). With only one engine, say so in TYPE-PROFILE §1 and count a pattern when most of the union shows it. When the place has no real results (new, tiny or made up), use the nearest comparable market and say so.
3. Measure the Home page of every site in the union with `scripts/studio/measure.mjs` for structure (Home words, phone screens, subpages, what Home carries versus subpages, tel links) and design (heading and body fonts, colors). **A page whose output has `failed` set (an HTTP error, a block or challenge page, almost no text) is not data: leave it out of every count and n/N.** Record each site's content and emotional patterns too.
4. Write TYPE-PROFILE.md (template in `reference/templates.md`): patterns with n/N counts, outliers worth stealing, anti-patterns, and the numbers it sets (the Home word budget, the subpage set, the design prototype). The archetype data in `patterns/05` is a fallback, used only where measurement is impossible, and labeled as such.

## 1c. Ask Once, Record in `uwg-docs/PROJECT-RULES.md` §1–§3
- **The bar:** what would make the owner see this as clearly better than any alternative, and what a qualified visitor must do. Every later gate is scored against it; below the bar means go back to research, not polish.
- **Source of truth:** when the existing site, the owner's documents and someone's recollection disagree, which one wins.
- **Owner or proxy:** is the person in the chat the owner? If not, unknowns go to an owner-questions list rather than being asserted.
- **Facts:** current facts, each with its primary source line (the owner's words, a price list, an official record, a primary document; research notes are never sources, and an inferred date is unconfirmed until one of those confirms it), *retired* facts (old addresses, prices, hours: never present them as current, but report stale listings as owner cleanup), and never-claim items.
- **Roles (who designs, codes, critiques; who only renders images):** ask the user once and record their words, dated, as the PROJECT-RULES §6 Roles line (`design: … · code: … · critique: … · images only: … · chosen by: "<their words>", <date>`). Any model or agent can fill any role; `uwg check` requires the complete line from Step 4 (G10).
- **Reference work, Steps 1-3:** before writing, record in PROJECT-RULES §1 a row per step (`- **Reference work · discovery:** <url> (<what was studied>) · …`, also psychology-ia and copy-narrative) with 3+ of the TYPE-PROFILE's measured top results and the strongest copy in the category. `uwg check` requires the current step's row (G11). Passing gates is the floor; the step is finished when the work stands next to these.

**Discovery tiers:**
- **Lean:** one pass. Small sites where the owner is the main source.
- **Full:** adds the streams below.
- **Ultimate:** Full plus studio mode (`reference/studio-mode.md`).

Full and Ultimate add: the business's own online footprint; voice of customer from the buyers' own communities; search demand; legal and regulatory limits; price benchmarks; culture and family-decision psychology. When the user sets a very high bar, use Ultimate.

**Category norms:** before writing scope lines or disqualifiers, check them against the buyer's cultural default for this type of product or service (what buyers assume is included).

## 2. Focused Owner Interview (Interactive Mode: Max 2–3 High-Impact Questions)
Ask only what materially changes strategy and cannot be verified from disk:
1. **Commercial Winning & Disqualifiers:** Qualified revenue event, capacity cap, and who to filter OUT.
2. **What happens after the main action:** for calls and messages, who answers, in which languages and hours, and what happens when nobody does; for a store, stock, shipping and returns; for software, the trial, setup and support; for a restaurant, reservations, walk-ins and delivery; for a donation or subscription, the receipt and what comes next.
3. **Unresolved Legacy Claims & Proof Reality:** Flag any `published_previously` contradictions and confirm authentic documentary assets on hand.

*(In `--auto` studio mode, assert sensible defaults grounded in disk evidence and explicitly flag owner-to-confirm items in `BUSINESS-BRIEF.md §6`.)*

## 3. Write `uwg-docs/BUSINESS-BRIEF.md` & Sync `PRODUCT.md`
- Write TYPE-PROFILE.md and PROJECT-RULES.md §1–§3. Save every research finding in a workspace file (`research/…`). A finding you don't write down doesn't exist.
- **Write `uwg-docs/SOURCE-DATA.json`** (schema in `reference/templates.md`): every enumerated record from the primary sources, generated mechanically where possible, never retyped from a summary. Include menus, schedules with their notes and footnotes, fee tables with units and conditions, inclusions and exclusions, steps, standards, checklists, policy lists. Also list every **real asset** (photos of people, place and work; documents) with its rights status and allowed use. `uwg brief` attaches both to every packet; `uwg lint --site` checks the lists.
- **Never compress a condition out of a fact.** "The daily rate plus a $15 fee" is not "+$15". Copy a fee, limit or promise into PROJECT-RULES §3 with its unit, its trigger and its qualifier (who may waive it, what it leaves out).
- Complete all 7 sections of `uwg-docs/BUSINESS-BRIEF.md` (template in `reference/templates.md`) — zero `<...>` placeholders, zero empty sections.
- Sync durable product truth into `PRODUCT.md` following `impeccable/reference/init.md` (zero visual recipes or invented claims).

## 4. Exit Gate
1. Run `uwg check <dir>`.
2. **Interactive Mode:** Present a crisp 30-second plain-English summary of `BUSINESS-BRIEF.md` and **STOP** for confirmation (`uwg approve`), then `uwg advance`.

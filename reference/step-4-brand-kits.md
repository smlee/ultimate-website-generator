# Step 4: Brand Kits (Before the Website)

**Goal:** Establish a cohesive, unforgettable **Brand Identity System** BEFORE designing a single website page layout or writing HTML/CSS. Never ask stakeholders to pick fonts, colors, or mood from prose — present **2–3 rendered Visual Brand Kits** and lock **1 winning Brand Kit**.

**Several designers?** Run the K1–K3 rounds in [studio-mode.md](studio-mode.md). Only agents listed under `design:` on the PROJECT-RULES Roles line design; those under `images only:` render a designer's prompt.

---

## 0. Derive Every Kit From the Feelings (`EXPERIENCE-CONTRACT.md §0`) — Not From Competitor Gaps
Visual identity is the answer to "what must the buyer feel before acting?" Work in this order:
1. **Start from `§0`.** List the ranked pre-action feelings and the sensory qualities Step 2 assigned to them.
2. **Choose color, type, photography, and material to produce those qualities for this audience, inside the Quality Prototype (`§0`).** Fit comes before beauty: a token the buyer reads as off-prototype loses even if it is beautiful. For every major token (ground, ink, accent, display face, body face, photo light), write one line in the kit's rationale:
   - *which feeling it serves and why it produces that feeling for these buyers*;
   - *the prototype evidence that it fits* (e.g., "7 of 9 top results in the buyer's language use a contemporary sans for headings").

   A ban is written the same way: prototype evidence plus the feeling it would break. Use the research and cultural meaning behind the service (e.g., if warmth is central to the care practice, "warm" is a literal brief, not decoration).
3. **Make the 2–3 kits diverge by interpreting the feelings differently.** Each kit is a different, defensible reading of the same ranked feelings (e.g., warmth as home kitchen vs. warmth as calm hospitality vs. warmth as heritage craft), not a random style swap.
4. **Apply the competitor-confusion check last.** Only after a kit is derived, confirm a buyer would not mistake it for a named competitor, and adjust if needed. Never select a hue or style because competitors don't use it. The archetype palettes in `patterns/05` are **observed references to test against**, not defaults to adopt.
5. **Check each concept against PROJECT-RULES §5 before building it,** not after. A striking concept that breaks a ban or the avoid list is rejected at the idea stage.
6. **Always include one quiet kit:** warmth or energy from photography, light and space rather than ornament. In its preview, leave the photo slots empty: the feeling must survive without the photo.
7. **Modern unless measured otherwise.** Before any kit or image prompt, check each cultural cue: is it *content* (what the business does) or *décor* (how it is styled)? Décor follows the measured prototype, which is usually contemporary. Write the check into BRAND-KIT §1.
8. **Domain-correctness rules before any image prompt:** write in BRAND-KIT §5 how the real thing is set, held, plated, worn or installed in this trade and culture. A wrong detail breaks the buyer's sense of being understood.
9. **Put the rationale on the board:** show which feelings each kit targets and how, so they choose on reasons rather than taste alone.

## 1. Boot `impeccable` & Calibrate Demographic / Cultural Taste
1. **What to use from Impeccable, before any UI.** Where the two differ, UWG wins.
   - *Use:* `impeccable context`; `reference/craft-floor.md`; `reference/new-work-world.md` steps 1-3 (its method for deriving different worlds: write yours down, then keep 2-3 that answer §0).
   - *Skip:* the rest of that file (`concept-seed` and its assigned direction, challenger cards, decision page and local server), `new-work.md`, and comps in `.impeccable/mocks/`. UWG's kits, gates and review page do those jobs. Its list of overused fonts is a warning, not a ban.
2. Apply `patterns/01` §4 (**Demographic & Cultural Register Matrix**): lock age bracket, life stage, cultural polish/status code, 5+ real benchmark brands, and the typography register of each active language. Use only the rows that match this buyer. `uwg` adds `patterns/01` §6 when the copy is Korean, Chinese or Japanese.
3. **Reference work · brand-kits** (PROJECT-RULES §1; what counts: templates.md Artifact 5): 3+ sites, each with what it teaches this kit. Critics ask whether each board stands next to them.

## 2. Create 2–3 Different Brand Kits (`uwg-docs/brand-kits/`)
**A kit is one page that explains itself to someone who is not a designer.** No full website yet: that is Step 5, made from the kit they choose.
- **What the person reads:** the page opens with "This is your brand kit" in large type and one plain sentence: the logo, colors, type, buttons and motion your website will be made from. Every part has a plain name and says where the website will use it ("Main button: add to cart, book a table, start a trial"). Show real pieces of that site, not abstract samples, and explain a design term in a few words or leave it out.
- **The file** (`uwg-docs/brand-kits/brand-kit-<letter>.html`): a live HTML board that reads at phone width too. `uwg capture` takes a desktop (1440 CSS px at 2x, so 2880px) and a phone screenshot (390 CSS px). The board's `<title>` is the kit's name and `<meta name="uwg-idea">` its idea in one line. `scripts/uwg` **blocks Step 4** until **≥2 boards** (counted by base name) pass: the HTML carries the nine `data-kit` blocks below, real copy (≥400 visible characters) and a `prefers-reduced-motion` rule; both screenshots are there, real images ≥15 KB of the right size; no two counted boards share the same HTML or desktop screenshot; and the board passes `uwg lint --kit` (the project's banned fonts in CSS and banned phrases, the em dash where the project bans it). An image-model render is an art-direction reference only and never counts.

**Facts on a board:** SKILL.md guardrail 2. No invented filler (sample rows, metrics, customers, testimonials): use real copy or leave the slot visibly empty. Cause: an inferred founding year once passed every check.

Every board renders these **nine elements** in real fonts and real pixels, each in a block marked `data-kit="<id>"`:
1. `wordmark` **Logo / Wordmark & Monogram Lockup:** Clean vector SVG horizontal + stacked lockups (in each language) on light & dark brand grounds, with proportional `≥1x` glyph-derived clearspace, `≥24px` digital (`≥8mm` print) minimum-size floor (switching to monogram/seal below `24px`), and `1–3%` curved glyph overshoot.
2. `color` **Proportional Color & Temperature System:** Visual surface-split bar + hex/OKLCH tokens locking **ONE neutral undertone hue angle `H`** (`Warm 70–90°`, `Earthy 120–140°`, or `Cool 240–260°`; chroma `C=0.004–0.018`, a cap for neutrals only: a ground that is itself a color is a Committed color), Albers simultaneous-contrast buffer rule, and verified WCAG/APCA contrast ratios.
3. `type` **Live Typography Specimen:** real loaded web fonts, chosen from the TYPE-PROFILE prototype and the register decided in Step 3 (PROJECT-RULES §6), with the `I-l-1` senior floor, at Display H1, H2, `18px` body and `tabular-nums` figures, in every active language.
4. `photo` **Photography Physics & Documentary Harmonization Spec:** Lock target Kelvin white-balance band (`5200–5600K` or `3800–4500K`), light direction, focal length (`35–50mm`/`85mm`/`24mm`), aperture, grid negative-space zone (zero pasted-sticker clash), AND the **4-step documentary photo harmonization treatment** (per-channel WB via `sharp`/`<feColorMatrix>`, black-point lift `RGB 0→18–24`, digital *passe-partout* mat, `tabular-nums` provenance caption) so real photos (products, food, rooms, people, screens) look gallery-grade without AI-faking people.
5. `material` **UI Materiality Depth & Non-SaaS Ledger Grammar:** Lock ONE depth model (Matte Archival vs. Hue-Tinted Soft Ambient vs. Crisp Tactile), single `--radius-world`, solid-fill **2–4 word outcome CTA** + adjacent click-trigger (`1.75:1–2.25:1` padding, `text-box: trim-both`), stem-matched SVG icon strokes (`1.25–1.5px` next to `16px/400` text), and one real record this site lives on (a price or menu row, a product tile, a plan table, an article list) in its own units.
6. `voice` **Voice & Verbal Tone Sample:** one real headline, subline, primary button and the line beside it, from `EXPERIENCE-CONTRACT.md §4`, in each language.
7. `home-desktop` **Preview, desktop:** a small picture, in HTML, of how the first screen of Home could look with the real copy, labeled "Preview: how a page could look". It helps people judge colors and type; its links go nowhere.
8. `home-phone` **Preview, phone:** the same screen at phone width.
9. `signature` **Signature Move & Motion Spec:** the one move that makes this world recognizable (a rule, a grid, a mark, a material), shown in use, with its motion spec: what moves, trigger, duration, easing, and the `prefers-reduced-motion` fallback.

## 3. Lock the Winning Identity (`uwg-docs/BRAND-KIT.md`)
Only after the user selects (or refines) 1 Brand Kit, record the exact locked identity tokens in all 5 sections of `uwg-docs/BRAND-KIT.md` (template in `reference/templates.md`) so Step 5 (Page Comps), Step 6 (Design System) and Step 7 (Build) inherit every color, font, radius, lighting rule, and wordmark with zero drift.

## 4. Exit Gate (Mandatory Brand Kit Approval)
1. Run `uwg check <dir>`. Before the choice it passes with "boards ready, waiting for the owner's choice"; `approve` and `advance` then need BRAND-KIT.md.
2. **Interactive Mode:** take fresh screenshots (SKILL.md guardrail 0d), show the review page and **STOP**. Say it in plain words, for example: "Here are three brand kits. Each is the logo, colors, type, buttons and motion your website will be made from, with a small preview of a page. Which one do you like? What don't you like? Anything to take from another one? Mixing is fine. Next I build your full website from it, and we can still change the kit then." Change the kit and show it again until the person is happy with the direction. Write every font or look the user rejects into PROJECT-RULES §5 and `uwg-bans`. Image-model renders are optional art-direction references that cost credits, so ask before making any. Write the choice down (§3), then `uwg approve` → `uwg advance`.
3. **Autonomous Mode (`--auto`):** with a single designer, select the Brand Kit that best fits Step 1 demographic truth and lock `BRAND-KIT.md`.

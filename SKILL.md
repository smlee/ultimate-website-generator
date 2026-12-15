---
name: ultimate-website-generator
description: >-
  Studio-grade end-to-end website generator combining an 8-step mechanically gated workflow
  (`scripts/uwg`): Discovery -> Psychology/IA -> Copy -> Brand Kits -> Sample Website ->
  Design System -> Measured Build -> Launch Proof, with 5 pattern modules
  (`patterns/01` to `05`), native `impeccable` visual craft, 2026 SEO/AEO/Schema/Local engineering,
  real commercial plumbing, and anti-Goodhart verification. Use whenever building or rebuilding a
  website for a company, product, store, local business, publication, nonprofit or person that must be
  visually unforgettable AND get visitors to act.
---

# Ultimate Website Generator (UWG)

**For any kind of website.** "Business" and "buyer" in these guides mean whoever the site is for and whoever visits it. The skill discovers what the best results of *this* business type share (structure, content, design, emotional pattern), across search engines and with counts, then adjusts that to this business, its buyers' inner world, and the user's taste. It is not a template for any one industry.

Build websites the way an elite multidisciplinary studio does: **earn every foundation in proper order: business truth, buyer psychology, real copy, a locked visual Brand Identity System and an approved design system BEFORE writing a line of production code.**

Never jump straight into page layouts or code. Every project moves through **8 mechanically gated steps** via `<skill-dir>/scripts/uwg`, maintaining **living artifacts** in `<project>/uwg-docs/`: `PROJECT-RULES.md` (the binding brief that travels to every agent), `TYPE-PROFILE.md`, `BUSINESS-BRIEF.md`, `EXPERIENCE-CONTRACT.md`, `REQUIREMENTS.md`, `BRAND-KIT.md`, `DESIGN-SYSTEM.md`, `RELEASE-RECORD.md`, and delegating visual craft to the **Impeccable** skill, installed separately (`../impeccable/SKILL.md`). `uwg status` says when it is missing and how to go on without it. `README.md`, `examples/` and `tests/` are for people: never load them for a project.

---

## Authority Precedence (When Rules Tension, Higher Wins)

1. **User Brief & Verified Business Truth** (`BUSINESS-BRIEF.md`, primary-source artifacts, confirmed claims).
2. **Hard Safety Floors** (WCAG 2.2 AA accessibility, CrUX Good CWV, privacy/PII hygiene, legal/FTC honesty, real working plumbing, zero unconfirmed claims).
3. **Locked Brand Kit, Approved Page Comps & Approved Design System** (`uwg-docs/BRAND-KIT.md`, the approved desktop and phone comps, `DESIGN.md` + `uwg-docs/DESIGN-SYSTEM.md`, `impeccable` `craft-floor.md`).
4. **Conditional UWG Pattern Canons (`patterns/01`–`05`)** — operational guides and calibrated defaults, *never* blind Goodhart quotas.

---

## Execution Modes & Discovery Tiering

- **Interactive Mode (default):** `uwg start <dir>` pauses at Steps 1, 2, 3, **4 (Brand Kits)**, **5 (Website)**, **6 (Design System)** and 8 for explicit user sign-off (`uwg approve`).
- **Autonomous Studio Mode:** `uwg start <dir> --auto` runs Steps 1-7 end-to-end (still running every mechanical `uwg check` gate!) and presents the finished verified website + Brand Kit + all docs in `uwg-docs/` at Step 8 for final review. `advance` honors `state.autoMode` recorded at `start` (no ad-hoc gate bypass). Exception: when Steps 4-5 run as studio rounds (`studio: yes` in uwg-bans, or 2+ designers), the owner chooses, and `advance` requires `uwg approve` there even in `--auto`; the same holds at Step 6 when DESIGN-SYSTEM.md §9 lists components to retire.
- **Discovery Tiering:** Use **Lean Discovery** (single pass covering business ops, primary-source verification, buyer fears/alternatives, proof reality) for 1–5 page SMB/local sites; use **Full Multi-Specialist Discovery** for high-ACV, multi-market, or major established-business rebuilds.

---

## The 8-Step Gated Workflow & Selective Pattern Loading

**CRITICAL CONTEXT LAW:** NEVER load all 5 pattern files at once (~1,000+ lines causes rule decay). Begin with `uwg start <dir>`; from then on run `uwg status <dir>` and load **ONLY** the active step playbook + its exact pattern slice (`≤285 lines/step`):

| Step | Studio Phase | Playbook | Exact Pattern Slice to Load | Living Artifact |
|---|---|---|---|---|
| **1** | **Discovery & Business Foundation** | [step-1-discovery.md](reference/step-1-discovery.md) | `patterns/02` §2 + `patterns/05` §0 & matching Archetype Traps | `uwg-docs/BUSINESS-BRIEF.md` + `PRODUCT.md` |
| **2** | **Buyer Psychology, Action & IA** | [step-2-psychology-ia.md](reference/step-2-psychology-ia.md) | `patterns/02` §1, §3–§5 + `patterns/03` §1, §2.2, §4 | `uwg-docs/EXPERIENCE-CONTRACT.md` (§0 Choice Motivation & Pre-Action Feelings, then §1–§3) |
| **3** | **Brand Narrative, Voice & Real Copy** | [step-3-copy-narrative.md](reference/step-3-copy-narrative.md) | `patterns/02` §6 + `patterns/04` §1.3 (non-hero answer-lead) | `uwg-docs/EXPERIENCE-CONTRACT.md` (§4–§5) |
| **4** | **Brand Kits** | [step-4-brand-kits.md](reference/step-4-brand-kits.md) | `EXPERIENCE-CONTRACT.md §0` (source of every kit) + `patterns/01` §2–§4 + `patterns/05` §0 & **1 matching Archetype** (final filter) | **2–3 live HTML brand kits** (`brand-kit-X.html` + `.desktop.png` + `.phone.png`; studio rounds K1–K3), then `uwg-docs/BRAND-KIT.md` |
| **5** | **Website Design** | [step-5-page-comps.md](reference/step-5-page-comps.md) | `patterns/01` §1, §3.1, §5 + `patterns/05` §5 Gate | The complete sample website from the chosen kit: Home + every main page, linked and working on screen (`comps/<page>.html` + `.desktop.png` + `.phone.png`, `lint --site` passes; studio rounds C1–C3) + §6 |
| **6** | **Design System & Component Foundation** | [step-6-design-system.md](reference/step-6-design-system.md) | `patterns/01` §3.3 + [build-standards.md](reference/build-standards.md) | `DESIGN.md` (tokens) + `uwg-docs/DESIGN-SYSTEM.md` (atomic inventory, motion, file map) + specimen captures |
| **7** | **Measured Build, Plumbing & SEO/AEO** | [step-7-build-plumbing.md](reference/step-7-build-plumbing.md) | `patterns/03` §2.3, §5 + `patterns/04` §1.2, §1.4, §2.1-§2.3 (`schema-vertical`), §3.2-§3.3 + build-standards | Production site + `@graph` + real plumbing, built from the inventory |
| **8** | **Craft Polish, Proof & Launch Loop** | [step-8-polish-launch.md](reference/step-8-polish-launch.md) | **Gate-Only:** `01` §5.2 + `03` §6 + `04` §5 + `05` §5, plus `04` §3.1, §4.1, §4.3 + build-standards | `uwg-docs/RELEASE-RECORD.md` + refreshed `DESIGN.md` |

Artifact templates: [reference/templates.md](reference/templates.md).  
Archetype (a finding of Step 1; record it with `uwg set-archetype <dir> <1-4>`, or at `start` when already known): `1` = Seoul/East Asian Quiet Luxury, Beauty & Care · `2` = Consumer goods, stores, wellness · `3` = High-Craft B2B/SaaS/Agency · `4` = Local business: trade, clinic, restaurant, venue. For a publication, a nonprofit or a personal site, use the closest one or leave it unset: the measured TYPE-PROFILE leads either way.

### CLI State Machine (`<skill-dir>/scripts/uwg`)
- `uwg start <dir> [--archetype <1-4>] [--target <subdir>] [--auto] [--restart]`: refuses a project that already has a state, because starting again drops its approvals; `--restart` is the owner's choice.
- `uwg status <dir>` — Prints current step, active playbook, exact pattern slices to load, gate status, and which copy of Impeccable it found.
- `uwg check <dir>`: runs real mechanical anti-cheat checks. All steps: placeholders, empty sections, the step's reference-work row. From Step 4: the PROJECT-RULES Roles line; kits without their HTML board, without desktop and phone screenshots or breaking the project's bans; comps that are raster-only, lack desktop/phone captures or fail `lint --site`. Step 6: tokens, inventory, motion rows and specimen. Steps 7-8: approved foundations unchanged, the project's own `check:` command, secrets, JS budget, security headers, unconfirmed claims, fake `mailto:`, CSR empty shells, broken/deprecated JSON-LD, `noindex` leaks, PII in URLs/analytics, missing screenshots.
- `uwg approve <dir> --note "<summary>"` — Verifies `check` passes first, then binds approval to current artifact SHA-256 hashes.
- `uwg advance <dir>`: verifies `check` + valid hash-bound approval (or `state.autoMode` for Steps 1-7) and unlocks the next step.
- `uwg brief <dir> --task <task.md> [--role <role>]`: compiles PROJECT-RULES + the active step's playbook and pattern slices + project artifacts + the task into ONE packet. **The only sanctioned way to brief any agent or model.** It states the Roles line, the agent's role and the step's reference work, and at Steps 4-6 tells designers to load Impeccable first.
- `uwg capture <dir> <every design to show>`: takes one desktop and one phone screenshot of each kit, page, specimen or built page, and writes `uwg-docs/review-<step>.html`: the designs on one page with name, idea, both screenshots side by side and a link to the live HTML in a new tab (a built page is named, not linked). Brand kits are labeled "This is your brand kit", the pages of Step 5 "This is your website, made with your brand kit", each with the questions to ask. It opens in any browser, no server needed. The idea comes from `<meta name="uwg-idea" content="…">` in the design's head, else its description. Nothing checks that a screenshot is current; guardrail 0d does.
- `uwg lint <dir> [files…]` — Enforces PROJECT-RULES mechanically on any page HTML: banned fonts and phrases (`uwg-bans`), the measured Home word budget (rendered with `scripts/studio/measure.mjs`), dead `#` links, with `--site` links between pages that open nothing, `tel:` on call-first projects. Runs automatically inside `check` from Step 5. `--kit` lints the Step 4 kit boards (bans and phrases only; all of them when you name none).
- `uwg reopen <dir> --step <n> --reason "<user's words>"`: the legitimate way back when the user rejects approved work; approvals move to `reopenHistory`.
- **Studio mode** (several agents, of one model or several, as one studio): [reference/studio-mode.md](reference/studio-mode.md), including the joint search pass, the K1–K3 kit and C1–C3 comp rounds (the owner chooses), the Step 6 design-system round and the D1–D5 build rounds (the studio converges), and the cross-review gate.

---

## Non-Negotiable Anti-Cheating Guardrails

0. **Emotionally Invested First, Then Facts:** research the demographic's inner emotional landscape in depth (their own words, their own communities) as the foundation. Every persuasion page opens by investing the buyer emotionally (their moment, their longing) before proof, price or process (Step 2 §0.2, §0.7).
0b. **Feelings Before Palette:** Before any visual decision, answer for this business: why the buyer wants *this kind* of provider instead of the nearest substitute, and what they must feel before they act (`EXPERIENCE-CONTRACT.md §0`, Step 2). Every color, font, and photo choice in Step 4 must trace back to those feelings. Competitor "whitespace" is a final confusion check, never the reason for a choice. **Bans are per project, never global:** a font, color or look is banned only in that project's PROJECT-RULES §5, from its business type's measured prototype and the user's decisions. A face that is wrong for one type (e.g., a heritage serif for a modern care service) can be right for another (e.g., a law firm). **Prototype before beauty:** buyers judge an untried service's quality by its appearance, measured against their mental picture of a quality provider of that type. Measure that picture from what they actually see (Step 2 §0.5), fit it first, then be beautiful and distinctive inside it. Every visual rule or ban states its reason chain (value → quality cue → prototype evidence → feeling), never a bare opinion.
0c. **The Skill Travels With the Work:** any work outside the main thread (subagents, other models, design rounds) is briefed with `uwg brief`, never a home-made prompt. "Unanchored" means without earlier *designs*, never without PROJECT-RULES. Every finding, including how sites are *built*, goes into a workspace file, because unwritten findings don't exist for the next round.
0d. **Show, Don't Report:** decisions go to the owner as designs they can see (whole pages before micro-choices), never as text reports. Right before showing a design, take fresh screenshots of every design you will show in one `uwg capture` command, look at them, fix what is wrong, take them again, then show `uwg-docs/review-<step>.html`. The owner answers in chat; to let them comment on the page itself, open it with an annotation tool they have, for example `npx -y lavish-axi <file>` followed by `lavish-axi poll <file>` (optional, UWG does not need one). Such a tool may isolate the page and block fonts and scripts, as Lavish does, so open live pages directly in the browser. **Plain words:** most people who use UWG are not designers. In everything they read (review pages, kits, your messages) say "brand kit", "your website", "colors", "buttons"; never "comp", "token", "signature move", "K1" or "studio round". Ask what they like, what is confusing or hard to use, and what is missing.
1. **Foundations Before Code:** Never design the website until **2–3 live HTML brand kits** are reviewed and the person is happy with the direction of one (it may still change until the website is approved), and never write production code (pages, styles, scripts, components and server templates) until the kit, the comps and the design system (Step 6) are approved. **Steps 4, 5 and 6 are never skipped:** comps from another skill (Impeccable included) or an image model are not a substitute. Impeccable's work happens *inside* these steps, under UWG's gates; image-model renders are art-direction references only.
1b. **Roles Are Named, Critics Don't Score:** PROJECT-RULES §6 names who designs, codes and critiques, and who only renders images, in the user's words. Any model or agent can fill any role. Images-only agents add nothing. When the owner chooses (Steps 4-5), critics report rule and fact failures by rule number, never scores or rankings. One agent doing everything does not critique from the same train of thought: it starts a fresh session with `uwg brief --role critique` when its tool allows, otherwise it finishes the work, then goes through the K2 checklist (studio-mode.md) as a separate pass, and tells the owner which.
2. **Primary-Source Truth (No Truth Laundering):** Verify scope, hours, pricing, and deposits directly against primary-source originals (PDFs, rate images, native-language copy). Unresolved claims block Steps 7-8. Every date, number and title on a kit, comp or page cites a primary source line (owner's words, price list, official record, primary document); research notes are never sources. **No silent truncation either:** every enumerated source record (menus, schedules, fee tables, inclusions, checklists, standards) lives in `uwg-docs/SOURCE-DATA.json` and reaches the site item for item; `uwg lint --site` fails on a missing item. Brevity rules apply to persuasion copy, never to these records.
3. **No Goodhart Score-Chasing:** Automated checks are **Binary Pass/Fail Safety Floors ONLY**. Never bloat captions, stuff `<dfn>`/`<table>` tags, chase arbitrary point scores, or degrade visual hierarchy to game a script.
3b. **The Bar Is the References:** Passing gates is the floor, not the finish: each step names reference work in PROJECT-RULES §1, and a step is finished when it stands next to it and the owner approves.
4. **No Completion Theater:** Never disguise `mailto:` (HTML or JS) as a callback form or defer broken lead capture. Verify real `submission -> receipt -> acknowledgment` + failure state.
5. **No Fake Documentary Proof & No Pasted-Sticker Photo Clash:** Generated imagery serves *editorial art direction* harmonized natively with the approved Brand Kit surface — never fake staff/facility proof and never bright beige photos pasted onto saturated walls.
6. **No Homework, Zero SaaS Costumes & Privacy Hygiene:** Use quiet `1px` hairline editorial ledgers in real booking units (never SaaS toggle cards or synthetic `/day` math on luxury/personal services); never place sensitive PII in analytics payloads or shareable URLs.

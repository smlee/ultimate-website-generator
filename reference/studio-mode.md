# Studio Mode: several agents working as one studio

Use this when more than one agent works on a project: several models, or several independent agents of one model (each with a fresh context and its own folder). It applies to any business type. Load it alongside the active step's playbook. It never replaces the steps.

## The five laws
1. **The skill travels with every brief.** Brief agents only with `uwg brief <dir> --task <task.md>`. The packet carries PROJECT-RULES.md (the bar, facts, taste, bans, decisions, structure), the active step's playbook and pattern slices, and the project artifacts. A home-made prompt that skips the packet is a process failure: it drops rules the skill already holds.
2. **Unwritten findings don't exist.** Every observation lands in a workspace file, including how a site is *built* (structure, length, subpages), not just what it says. Before new research, grep the workspace for what is already known.
3. **Independent first, then respond.** Each agent works alone, then reads the others and responds. Anchoring is the default failure: never show an incumbent design or another agent's answer before an agent has produced its own.
4. **Roles are named per project.** PROJECT-RULES §6 has a Roles line: who designs, who codes, who critiques, and who may only render images from a designer's prompt, in the user's words, dated. `uwg brief` states it and the packet's role at the top of every packet, and `uwg check` requires it from Step 4. An images-only agent adds nothing of its own: no layout, copy, data, names, dates or numbers.
5. **Unanchored never means unruled.** A fresh design round withholds earlier *designs*, never PROJECT-RULES.

## Round types (run them inside the step they serve)

### Kit and comp rounds (Step 4: K1–K3; Step 5: C1–C3)
These are choice rounds: at Steps 4 and 5 the owner chooses, so the studio delivers several finished directions, not one merged answer.

Workspace: `uwg-docs/studio/brand-kits/<designer>/` (or `page-comps/`), one folder per designer. A folder is a designer when it holds that designer's `NOTES.md` (hand-in note); other folders, such as `references/`, are not. Set `studio: yes` in uwg-bans when the project runs Steps 4–5 this way. After K3, copy every K3 board to `uwg-docs/brand-kits/` (the gate needs at least two; BRAND-KIT §1 names the chosen one). After C3, copy the chosen direction's pages and screenshots to `uwg-docs/comps/`.

- **K1 / C1 (independent):** each designer is briefed only with `uwg brief` (no home-made task that tells it to "read files"). Each loads the parts of Impeccable its step names (step-4 §1, step-5 §2) before any UI. Kits meet step-4 §2 (one page that explains itself, with its nine elements). Comps meet step-5 §2 (a complete sample website from the chosen kit, desktop and phone captures). Each designer runs `uwg lint --kit` (kits) or `uwg lint --site` (comps) on its own work before handing it in, and writes `NOTES.md`.
- **K2 / C2 (cross-critique):** each designer reads the others' work and writes `<designer>/CRITIQUE.md`, in the critic template (templates.md Artifact 8): numbered findings only, `1. <designer> · §n, Rn or source: <line> · failure · evidence`, naming every other designer by folder name. The checklist:
  - **rules:** bans, taste quotes, decisions in force, lint output;
  - **facts:** every date, number, name and title checked against a primary source line in PROJECT-RULES §3; a research note is never a source, and a fact that only a research note supports is a failure;
  - **prototype fit:** does it read as a quality provider of this type (EXPERIENCE-CONTRACT §0, TYPE-PROFILE §3)?
  - **routing and filler:** do the SOURCE-DATA `page` values follow the EXPERIENCE-CONTRACT §1 routes and PROJECT-RULES §7; is any `data-kit` block empty, filler or a placeholder?
  - **use:** the visitor checks of step-5 §2.9 on the website; on a kit, can someone who is not a designer tell what each part is and where the website uses it?
  No scores, grades or rankings: the owner judges the look. Cause: in one project the highest-scored design was the one the owner liked least.
- **K3 / C3 (rebuild):** each designer fixes every cited failure and may borrow named parts, with reasons. Lint again.
- **The owner chooses** from every kit (K3) or every designer's comps (C3) on one review page, with fresh screenshots (SKILL.md guardrail 0d). Record the choice and every rejected look in PROJECT-RULES §5/§6 before the next brief.
- **Image models in these rounds** render only from a designer's prompt and only as art-direction references (`uwg-docs/comps/references/` with `FACT-DIFF.md`). Their invented filler (rows, metrics, customers) never reaches a brief, and they never satisfy a gate.

### How K/C rounds relate to D rounds
K and C rounds settle the look and the page set with the owner's choice. D rounds (below) are convergence rounds for the build: Step 7, or any rebuild after the owner chose, or a reopened step where the owner did not ask to choose. Then the studio converges on ONE site (D4/D5 and sign-off). Step 6 converges too, on one system (next).

### Design-system round (Step 6: converge, never choose)
The look was chosen at Steps 4-5, so Step 6 is one system: designers draft the inventory and specimen independently from the approved comps, cross-critique against DESIGN-SYSTEM.md completeness, the comps and build-standards, then one author merges and every designer signs off (as D4-D5). The owner approves the specimen captures.

### Joint search pass (Step 1, for TYPE-PROFILE)
Each engine ranks differently, so one model's "top results" is a partial picture.
1. Write one fixed query list: the buyer's own phrasings, in every market language, plus one or two adjacent-market benchmarks.
2. Every model runs the same queries with its own search tool. It records the ranked top 10 per query (`rank | title | URL | type`) and a structure row for each provider site in its top 5. Each writes `research/search/<model>.md`.
3. Merge into a union list with agreement counts (how many engines rank each site). Measure each union site with `scripts/studio/measure.mjs` for words, phone screens, subpages, tel links, fonts and colors. Write TYPE-PROFILE.md.
4. **A pattern is a pattern** only when it holds across most of the union *and* across engines. Report n/N. Single-engine or single-site observations are outliers: possibly worth stealing, never a rule.

### Research split (Step 1, Full or Ultimate tier)
Split the streams so agents don't duplicate each other: the business's own footprint, voice of customer (the buyers' own communities and language), search demand, legal limits, price benchmarks, culture and the family decision, benchmark teardown. Then run a cross-review round that checks each stream against PROJECT-RULES §3 (retired facts are reported as owner cleanup, never as current).

### Design rounds D1–D5 (Step 7 builds, rebuilds after a choice, reopened steps)
- **D1 (independent):** each agent builds a complete Home (desktop and phone, real copy, image art direction) plus every page the IA routes SOURCE-DATA records to (never only Home and one subpage: `lint --site` then forces records onto Home), from the same `uwg brief` packet. Before anyone sees it, `uwg lint` must pass.
- **D2 (cross-critique):** each agent reviews all designs, including any incumbent as an equal contender, against the bar (PROJECT-RULES §1), REQUIREMENTS.md and PROJECT-RULES. Critics must cite lint output and rule numbers. Praise for a banned choice counts as a critic failure.
- **D3 (rebuild):** each agent rebuilds, borrowing named parts from any design, with reasons.
- **Converge, then show (default).** A critique round exists to produce one better site, not more options. Unless the client explicitly asked to choose between directions, the studio keeps going until all agents sign off on ONE version:
  - **D4 (independent scoring):** each agent scores every candidate with the authors hidden (copies under neutral names A/B/C, agent and model names stripped from comments), picks one base, and lists numbered GRAFT / FIX / CUT items marked *must* or *nice*, ending with a machine-readable json summary.
  - **D5 (response):** each agent reads the others' D4 answers and states a final vote on the base and accept/reject on every item. The orchestrator tallies into `CONSENSUS.md`: the majority base, every item at least two agents accept, and every *must* that nobody rejects with a cited rule. A three-way split on the base runs one more D5.
  - **Merge:** one builder (normally the base's author) builds the single site from `CONSENSUS.md` only.
  - **Sign-off:** `uwg lint --site` passes, then every agent reviews the merged site and answers SIGN-OFF or BLOCK (a blocking objection must cite a rule and give the fix). Fix and repeat until all sign off; log every loop.
- **The user chooses only when choice was the request,** e.g. "show me three directions". Then show finished pages on one review page (SKILL.md guardrail 0d). Micro-decisions (wording, register) come last. A research round never stands in for a design round.

### Cross-review gate (before Step 6, Design System)
An independent round, then a response round, then owner questions. It checks the comps against EXPERIENCE-CONTRACT and REQUIREMENTS line by line, and checks every factual phrase against PROJECT-RULES §3 (fact-diff).

## Running agents headless (runner contract)
Any CLI agent can take a role when its runner meets this contract:
- **Input:** the `uwg brief` packet file, never a home-made prompt.
- **Output:** one named file (critics) or one named folder (designers); nothing else is written.
- **Access:** read-only outside that output by default; no shell unless the role needs it (a coder runs `check:`).
- **Empty output:** retry once, then report the failure.
- **Images:** only when the Roles line grants that agent `images only` or `design`. Hero photos are layout assets: name the text-safe zone (e.g., "left 55% calm negative space") and the full-bleed aspect in the prompt, and ask for each image at a named path.
- **Subagents** get the packet path and the single output path they may write.

## Before anything reaches the client
- **No single-agent result goes straight to the client.** Run `uwg lint <dir> <every page> --site` and at least one independent critic first, even for a quick rebuild or a visual pivot.
- **Every status claim cites a check.** "Links work", "facts verified" and "placeholders remain" are stated only with the lint, layout-audit or diff output that shows it. A regex for prices is not a fact check; the SOURCE-DATA diff is.
- **Captures must show what a reviewer has to judge:** collapsed sections opened (`UWG_SHOT_OPEN=1`), every language, and the phone mid-scroll state (`layout-audit.mjs` reports the sticky call path, photo widths and collapsed decision content).

## Logs
Keep `uwg-docs/council/LEARNING-LOG.md`. For each round, record who caught what, who changed their mind, which rules were missed and why, and what the skill should change. A process lesson that isn't logged will be repeated.

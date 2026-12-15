# Step 6: Design System & Component Foundation (Before Any Production Code)

**Goal:** Turn the locked Brand Kit and the approved comps into an approved atomic system: tokens, components in every state, motion, file map and catalog plan. No production code until it is approved.

**Write only** `DESIGN.md`, `.impeccable/design.json` and `uwg-docs/`. BRAND-KIT.md and the comps are approved records: if one is wrong, the owner reopens that step.

---

## 1. Order Inside the Step
1. **Inventory what exists.** When the project already has components or a catalog, list them before designing any. Keep the project's folders, naming and catalog tool, and never build a parallel library. Then one of two cases applies:
   - **The look stays:** reuse or extend existing components at their paths. Add one only when nothing existing has the same intent, and say why in its Purpose cell.
   - **The look is replaced (redesign):** build the visual components fresh from the approved kit and comps as one consistent system, in the existing catalog and folders. Carry over non-visual logic (submission, validation, translations, data) where it fits. List the old components to retire in §9; the owner approves the list before any are removed. The two sets never remain side by side after the switch.
2. **Extract:** apply `impeccable/reference/extract.md` to the approved comps. A component is what repeats with the same intent (3+ uses), or what a template needs to exist. Premature abstraction is worse than duplication.
3. **Tokens:** write DESIGN.md and its sidecar (§2 below).
4. **Inventory document:** fill `uwg-docs/DESIGN-SYSTEM.md` (templates.md Artifact 9; §3 to §5 below).
5. **Specimen:** build `uwg-docs/design-system/index.html` from the comps' CSS: every component in every state that applies, each in a block marked `data-ds="<Name>"` with its inventory name, real copy, and motion running. Then run `uwg lint <dir> uwg-docs/design-system/index.html --kit` and `uwg capture <dir> uwg-docs/design-system/index.html`.
6. **Approval:** show the owner the specimen on the review page, with fresh screenshots (SKILL.md guardrail 0d; §7 below).

## 2. Tokens (DESIGN.md Is the Enforced Projection of BRAND-KIT)
- Run `impeccable document` in scan mode over the approved comps and the locked kit board. It writes `DESIGN.md` (frontmatter: colors, typography, spacing, rounded) and `.impeccable/design.json` (motion, shadows, breakpoints). If DESIGN.md already exists, the owner chooses refresh, merge or overwrite.
- Write frontmatter in block style, one token per indented line (G1): `colors:`, then `  ink: "#1a1a1a"`; `typography:`, then `  display:` with `    fontFamily: …` under it. Without Impeccable, write DESIGN.md by hand this way and leave `.impeccable/design.json` out; motion values then live in DESIGN-SYSTEM.md §7. Every BRAND-KIT §3 color appears in it (G2).
- DESIGN.md owns values. DESIGN-SYSTEM.md names tokens only, such as `{colors.primary}`; a color value there fails G4.
- Name tokens by role (ink, ground, accent), not by appearance, so a later change keeps its meaning.

## 3. Components: Levels, States, Responsive, Accessibility
- **Levels:** an atom stands alone; a molecule is a few atoms doing one job; an organism is a section of a page; a template is the page frame without content. A name is used once across all levels (G5).
- **States:** name all nine for each component: default, hover, focus-visible, active, disabled, loading, error, empty, success. Where one cannot happen, write `error: n/a: <reason>` (G6).
- **Responsive:** say what changes and at which width, not "responsive".
- **Accessibility:** role, accessible name, keys, contrast pair by token name, and touch target.
- **Variants** exist because a comp shows them or a state needs them, never just in case.
- **Pages:** each approved comp maps to one template (G7).

## 4. Motion Inventory (Designed Here, Built at Full Ambition in Step 7)
- Every movement in the comps gets a row: trigger, properties, duration, easing, sequence, budget, reduced motion (G8). Motion that has no row does not get built, so leave nothing out.
- The kit's signature move has the ID `signature`. Components name rows by ID in their Motion cell, or `n/a: <reason>`.
- Budget is one word: `one-shot`, `scroll-linked` or `continuous`.
- Reduced motion means fewer and gentler, not none (`impeccable/reference/animate.md`): keep the fades and color changes that carry meaning, and remove travel.
- Set a motion thesis first: one authored focal moment, then the continuity and feedback that need explaining. Do not put the same entrance on every section.

## 5. File Map, Layers and Catalog Plan
- §8 maps each layer to its real folder. Step 7 reads it: imports go downward only, color values live in the tokens layer only, and each component has one file at its Path.
- `generated-assets` lists files that cannot read CSS, such as icon and share-image routes. They import the token module or repeat DESIGN.md values exactly.
- §9 names the catalog (Storybook or the project's own tool where there is a JS build; the specimen for a static site), the tests per component, and, on its **Retire** line, the old components to remove in a redesign (`none` when there are none).

## 6. The Bar and the Studio
- **Reference work · design-system** (PROJECT-RULES §1, G11): 3+ systems or sites whose components and motion set the standard, each with what it teaches this one. DESIGN-SYSTEM.md §10 says where each lesson landed.
- Passing the gates is the floor. The step is finished when the specimen stands next to the references and reads as one hand with the approved comps.
- **Studio:** the look is already chosen, so designers converge on one system instead of offering options. Critics compare the specimen with the comps and cite a rule or a comp for each finding.

## 7. Exit Gate
1. Set `schema-vertical` in uwg-bans (G12), so the Step 7 brief loads only its vertical; `none` for a site that is none of the three, such as a publication, a nonprofit or a personal site.
2. Run `uwg check <dir>`.
3. **Interactive Mode:** show the review page and, in a redesign, the list of components to retire. **STOP** for the owner (`uwg approve`, then `uwg advance` into Step 7 Build).
4. After approval these files are locked. A change goes through `uwg reopen <dir> --step design-system --reason "<the owner's words>"`.

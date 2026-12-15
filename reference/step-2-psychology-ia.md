# Step 2: Buyer Psychology, Conversion Action & Information Architecture

**Goal:** Design how the buyer's mind moves from arrival skepticism to confident action, with calm progressive disclosure and zero homework.

**Do NOT write final marketing copy, CSS, or visual styling yet.**

---

## 0. Choice Motivation & Pre-Action Feelings (Do This First — It Drives Steps 2–5)
Before routes, CTAs, copy, or any color, answer these questions for **this** business in `EXPERIENCE-CONTRACT.md §0`. They apply to every kind of site: read "buyer" as the visitor, and "provider" as the store, product, restaurant, publication, cause or person they choose. Cite the evidence for each answer (reviews, intake forms, service details, owner interview, cultural practice, research) and label anything inferred as a hypothesis.

1. **Why this kind of provider at all?** Name the nearest substitute the buyer could choose instead — the mainstream, cheaper, chain, DIY, family, or other-culture version (e.g., a supermarket cake instead of a bakery, a big firm instead of a solo lawyer, a handyman instead of a licensed electrician, a family member instead of a professional caregiver). What need does that substitute fail to meet, that only this kind of provider meets? Separate the functional reason from the emotional and identity reasons.
2. **The inner emotional landscape.** From the Step 1 research, write the buyer's inner monologue at the moment they search, in their own words, with sources:
   - the life moment;
   - the unspoken fears, guilt and shame;
   - the longing;
   - the identity at stake.

   This is the foundation that every later step draws on. It is not the page itself.
3. **What is at stake for the buyer?** Body, money, family, home, reputation, identity, time. Who else judges the choice (spouse, parents, boss, peers), and what do *they* need to see?
4. **What must the buyer feel before acting?** Rank the 3–5 feelings that must be true in the buyer's gut before they act: buy, book, sign up, order, donate, subscribe, download or call (e.g., safe, understood, cared for, in control, respected, excited). For each feeling, record:
   - which fear or desire it answers,
   - what proves it (evidence the site can actually show), and
   - what would kill it instantly (the anti-signal).
5. **How does this buyer judge quality before trying it? (The Quality Prototype)** Buyers can rarely test a service, a product or a meal before paying, so they read quality from appearance. How strongly they do this, and what they read, depends on their culture, age and market. Work through the chain, citing evidence at each link:
   - **What this buyer group values** (culture, generation, status codes).
   - **How much appearance stands in for quality for them, and which cues they read.** Polish, restraint, density, warmth, modernity, heritage, craft, price signals.
   - **The prototype:** what a quality provider of *this type* looks like in their mind. Measure it from what this group actually sees: the type's top results in their language and market (pooled across search engines), plus the brands in their daily life that set their sense of quality. Record the observed type families, color registers, photo styles, page structure and density, with counts.
   - **Fit before beauty:** a page that is beautiful but off-prototype reads as "not for me" or "not that kind of business"; looking like the category is the second-strongest first-impression driver after visual complexity (Tuch et al. 2012).

   - **Cultural content is not traditional styling.** A culturally specific service (a Korean bathhouse, a Mexican bakery, an Indian wedding planner) is native in its *content*: the food, the rituals, the words. Its *look* follows the buyer's current prototype, which for a modern urban generation is usually contemporary, as their home country looks today. Traditional motifs, props and heritage palettes (a round folk table, hanok wood, papel picado, temple gold) need measured prototype evidence. Never default to them because the service is "cultural"; that reads as a folk museum or as their grandparents' world.

   Distinctiveness and beauty work *inside* the prototype, never against it. Examples across business types: a law firm's clients may read a restrained serif and deep navy as authority, while a Gen Z streetwear buyer reads the same thing as their parents' brand. A neighborhood bakery's buyers may expect warm, handmade, food-first photography, and a B2B SaaS buyer may expect crisp product UI. These are hypotheses to measure, never assumptions to apply.
6. **How does each feeling become an experience?** Translate each feeling into *qualities*, not specs: copy tone, proof order, structure, pace, and sensory qualities (warm ↔ cool, soft ↔ crisp, airy ↔ dense, traditional ↔ contemporary, quiet ↔ vivid, handmade ↔ engineered). Explain *why* each quality produces the feeling **for this audience** (culture, age, life stage), and say where the quality comes from (the service itself, cultural practice, research, buyer language). **No hex codes, font names, or palettes yet** — those are derived from this section in Step 4.
7. **Emotional investment first (sequence rule for every persuasion page).** People act on facts only after they are emotionally invested. The opening of each persuasion page (the hero and the first band) must make the buyer feel *this is about me and my moment*: mirror the inner landscape (point 2) truthfully, and show the relief they long for. Only then do proof, scope, price and process follow, in risk order (§2).
   - A page that opens with credentials, prices or features before investing the buyer loses them, however complete it is.
   - Never fabricate or exploit: the emotion must be true to the buyer's research and to what the business really delivers.
8. **Category look to avoid (apply last).** Note which competitor looks the buyer would confuse this business with. This is a final filter in Step 4. It is never a reason to choose a color or style ("nobody uses X" does not make X right).

## 1. Mixed-Traffic Route Topology & Persuasion-vs-Reference Split (`§1`)
- Design the minimum useful route topology from `BUSINESS-BRIEF.md §3` (Homepage = Solution/Product-Aware clarity; dedicated Paid/SEO Landers = Problem-Aware / query-matched; Returning/Referral Express Path = Most-Aware direct access). Preserve migration 301s and 410 legacy junk URLs.
- **Home is a landing page, not the whole story (from TYPE-PROFILE):**
  - Set the Home word budget from the measured top results (median and range) and write it into PROJECT-RULES §7 and the `uwg-bans` block (`home-words-max`).
  - Home carries the emotional opening (§0.7), a one-line answer plus a link for each top requirement, and the action. Every full answer lives on a subpage.
- **Reference content is shown in full.** Word budgets and "one idea per band" apply to persuasion pages and bands. Records the buyer checks (menus, schedules, rate and fee tables, scope lists, checklists, policies) appear item for item on the page that owns them, condensed only by layout (tabs, stacked rows, a grid). Decision content is open on load, never inside a collapsed accordion that a navigation link points into.
- **Transparency is a decision, not a default:** which facts (prices, totals, per-unit costs, terms) appear on Home, on subpages, or nowhere. Decide it with evidence from TYPE-PROFILE and the owner's commercial judgment, and record it in PROJECT-RULES §6.
- **Always-Visible Decision Facts:** Pricing drivers, payment/HSA/FSA/financing cues if applicable, eligibility, service area, core exclusions, primary CTA.
- **Reference Vault (Crawlable Static/SSR):** Move bulky contracts, exhaustive schedules/tables, and optional checklists off the persuasion scroll without hurting findability.

## 2. Risk-Ordered Section Sequence & Backfire Bans (`§2`)
- **Band 1 (hero and opening) invests the buyer emotionally (§0.7)** before any rational band.
- Then apply the unified section order from `patterns/03` §1:
  - *High-risk personal / care / local:* Band 2 Real Human/Org Anchor + Proof → Band 3 Transparent Pricing/Scope → Band 4 Process/Comparison.
  - *High-urgency / commodity:* Band 2 Price/Availability → Band 3 Proof. *Store:* product and price → reviews and real detail → options, shipping and returns. *Software:* the product on screen → customer outcomes → plans and limits. *Restaurant or venue:* menu with prices, hours and place → real photos → reserve, order or visit details.
- Lock explicit **Backfire Bans** from the 6-Dimension Profile (`BUSINESS-BRIEF.md §2`).
- Write concrete, tracked behavioral hypotheses (`Observed Barrier → Intervention → Expected Behavior & Tracked Event → Removal Criterion → Direct Path Preserved`).

## 3. Conversion-Action Blueprint (`§3`)
- Engineer the matching Conversion-Action Engine from `patterns/02` §5 (`Call-First`, `Consult/Demo-First`, `Checkout-First`, or `Signup-First`). Ordering, reserving with a deposit and donating follow Checkout-First; free reservations, subscribing and downloading follow Signup-First. When the site is there to be read, reading is the main action and subscribing comes second.
- **Hero Calmness Rule:** Above the fold carries at most a single-line micro-reassurance; full anxiety-killer details, scripts, and secondary bridges live cleanly below the fold or in Band 2.
- **Table-First / 1-Helper Cap:** Default to a crisp HTML pricing table; specify an interactive calculator/selector ONLY when >2 pricing variables multiply and the output directly feeds the CTA. Never gate the primary action behind any widget.
- Specify attribution hygiene: anonymous event schema, UTM hidden-field capture, DNI static-NAP preservation if using call tracking, and Thank-You Page show-rate contract if using lead forms.

## 3b. Research → `uwg-docs/REQUIREMENTS.md`
Turn the research (voice of customer, fears, questions, deciders, vocabulary, proof, TYPE-PROFILE patterns) into numbered requirements. Each one has a source, a location (a Home one-liner or a subpage) and a test anyone can check by scrolling. §0 is the structure rule. Every design brief and every critique scores against this file, so research can't be ignored by later rounds.

The avoid list (§0.8) and every look the user rejects go into PROJECT-RULES §5 as bans, each with its reason chain. Font and phrase bans also go into the machine-readable `uwg-bans` block that `uwg lint` enforces.

## 4. Exit Gate
1. Write `uwg-docs/EXPERIENCE-CONTRACT.md` (§0–§3), REQUIREMENTS.md and PROJECT-RULES.md (§4–§7 started), then run `uwg check <dir>`.
2. **Interactive Mode:** Present the choice motivation and ranked pre-action feelings first, then the Conversion-Action blueprint and IA summary, and **STOP** (`uwg approve` → `uwg advance`).

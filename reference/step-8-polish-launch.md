# Step 8: Bounded Craft Polish, Observable Proof & Launch Loop

**Goal:** Elevate finish via bounded `impeccable` passes, prove every real-world operational path without Goodharting, and lock post-launch ownership & validation.

---

## 1. Bounded `impeccable` Craft Polish
Follow `impeccable/SKILL.md` bounded verification (never an infinite micro-edit loop):
1. Capture real desktop (`1440×820` fold + full) and mobile (`390×720` fold + mid) renders across every language into `uwg-docs/renders/` (`uwg capture`).
2. Run targeted `impeccable` refinement (`critique` -> `distill` -> `polish` / `harden`) fixing all real defects in one batch, then confirm with one final capture pass.
3. Run `impeccable document` to refresh `DESIGN.md` and `.impeccable/design.json` from the shipped code (aligned with `uwg-docs/BRAND-KIT.md`); show the owner what changed, never a silent overwrite.

## 2. Anti-Goodhart Dual Verification
- **Gate A — Binary Pass/Fail Safety Floors (Stop Once Passing):**
  - Static/SSR HTML crawlability (`curl -A "ClaudeBot"` / local build check), valid `@graph` JSON-LD, `robots.txt` + `sitemap.xml` + zero `noindex` leaks + Cloudflare AI Crawl Control note.
  - Build standards floors per `reference/build-standards.md` (CWV and JS budget item 8, accessibility item 7, security item 10); live headers: paste `curl -sI <live-url>` into RELEASE-RECORD §1 in a fenced block (B11 reads it).
  - The bar: re-check the PROJECT-RULES §1 reference row for polish-launch on the live site; critics name concrete gaps per reference.
  - WCAG 2.2 AA contrast, keyboard, focus, `prefers-reduced-motion`, zero overflow at `390px` & `125–150%` text zoom, `impeccable detect` clean.
  - Zero unresolved claims from `BUSINESS-BRIEF.md §6`; zero PII in URLs or analytics.
- **Gate B — Observable Plumbing & Device Proof (No Completion Theater):**
  - Record observable `submission -> receipt -> owner acknowledgment` + forced failure/500 test + SPF/DKIM/DMARC check (if email leads) + real-phone `390×720` checks (fold, single sticky bar, keyboard overlap, language toggle, desktop `tel:` fallback, `@media print`).
- **Gate C — 4-Lens Render Critique (Inspect Real Captures):**
  1. *Busy-Screen Calmness* (countable proxies: hero copy/chunk budget, zero competing widgets, genuine breathing room)
  2. *Brand Kit & Demographic Taste Fidelity* (matches approved `BRAND-KIT.md` — zero photo/ground clash, zero SaaS pricing regression, peer-share pride)
  3. *3-Second CRO Blink Test* (what is sold, why it beats alternatives, #1 action, early human trust)
  4. *Anti-LLM-Scaffold & Comp Fidelity* (matches Step 5 comps without regressing into 5/10 SaaS templates)

## 3. Lock `uwg-docs/RELEASE-RECORD.md` & Post-Launch Loop
Complete all 4 sections of `uwg-docs/RELEASE-RECORD.md` (checking every `[ ]` -> `[x]` ONLY after actual verification), naming:
- Operational owner + ISO `YYYY-MM-DD` first review date
- Day-0 telemetry (anonymous event schema, UTM capture, GA4 LLM referral regex, GSC BigQuery, Bing/IndexNow, GBP + Apple Business Connect NAP)
- Validation plan scaled to traffic: **low-traffic** = 15–20 caller/lead disposition tally + 5 buyer interviews; **high-traffic** = full A/B experimentation contract (baseline, qualified-revenue primary metric, guardrails, MDE/sample size, stopping rule, rollback).

## 4. Final Sign-Off Gate
1. Run `uwg check <dir>` (mechanically re-verifies Step 7 HTML/schema/claims and build gates + Step 8 screenshots + `DESIGN.md` + `RELEASE-RECORD.md`).
2. Show the built pages on the review page, with fresh screenshots (SKILL.md guardrail 0d), plus the plumbing proof and `uwg-docs/`, and **STOP** for final sign-off (`uwg approve` -> `uwg advance`).

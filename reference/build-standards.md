# Build Standards (Steps 6-8; the only home of the build engineering standard)

Loaded in section 2c of the Step 6, 7 and 8 briefs. Makers build to it; Step 8 critics review against it. `uwg check` enforces only the binary floors (B2, B7, B8, B9, B11); everything else here is judged by critics and the owner (SKILL.md guardrail 3).

1. **Order of work.** Tokens, then atoms, molecules, organisms, templates, pages; each is built and cataloged before the next level uses it.
   Pages follow the comp, region by region, and are diffed against it. Testing a page with real content may send you back to fix a component.
   Source: https://atomicdesign.bradfrost.com/chapter-2/ and `impeccable/reference/new-work-comp.md`.
2. **Reusable components.** One implementation per inventory component, at its mapped path, with a clear props or attributes API, variants, sensible defaults and accessibility built in.
   Never copy and paste a variant. Extract only what repeats 3+ times with the same intent.
   Source: `impeccable/reference/extract.md`.
3. **Layered file structure.** DESIGN-SYSTEM §8 maps each layer to a folder; a layer imports only from lower layers, and organisms may hold other organisms.
   One folder per component with its styles, story and tests beside it. Names match the inventory.
   Source: https://atomicdesign.bradfrost.com/chapter-2/.
4. **DRY, one source of truth.** Reference tokens, never copy their values: no color literal outside the token files, and no repeated size or timing literal.
   Content and records come from SOURCE-DATA and the copy files, never retyped in markup. One config per concern.
   Source: `impeccable/reference/extract.md`.
5. **Scalable and maintainable.** A new page composes existing templates. Adding a component touches one folder and the inventory. Delete dead code in the same change.
   Source: `impeccable/reference/extract.md`.
6. **Tests and catalog.** Every component has a catalog entry for each state in its inventory row: the project's existing catalog, else Storybook where there is a JS build; the specimen for a static site.
   Tests: render and interaction, axe a11y set to error so CI fails on it, visual regression against the first accepted build, unit tests for logic, and end to end for the conversion path.
   Source: https://storybook.js.org/docs/writing-tests and https://storybook.js.org/docs/writing-tests/accessibility-testing.
7. **Accessibility.** WCAG 2.2 AA, with care for contrast (1.4.3, 1.4.11), reflow (1.4.10), pausing motion (2.2.2), flashes (2.3.1), visible and unobscured focus (2.4.7, 2.4.11) and target size (2.5.8).
   UWG asks for 44-48 px touch targets, above the 24 px minimum. Closed or background content is `inert` while a modal is open. Reduced motion (item 9) also meets 2.3.3.
   Source: https://www.w3.org/TR/WCAG22/.
8. **Performance budgets.** Core Web Vitals good at p75 on mobile and desktop: LCP ≤ 2.5 s, INP ≤ 200 ms, CLS ≤ 0.1; also TTFB ≤ 0.8 s. Optional LCP ≤ 1.5 s stretch on static text-first lead sites.
   Initial JS ≤ 60 KB gzipped per page on marketing and lead sites (B9): external, preloaded and inline scripts, not data blocks. Budgets run in the build, inside `check:`. **A framework's own runtime is measured, never guessed:** build an empty page with the same framework and setup, and set `js-budget:` in `uwg-bans` to that size plus 60 KB, with the measurement beside it. `uwg check` prints a raised budget every time; the Core Web Vitals limits do not change.
   Media: explicit `width` and `height`, `fetchpriority="high"` and no lazy loading on the LCP image, `svh` (never `100vh`) for the hero, at most one sticky bar.
   Fonts: `font-display: swap`, fallback metrics (`size-adjust`), `unicode-range` subsets for CJK, `word-break: keep-all` for Korean.
   Source: https://web.dev/articles/vitals, https://web.dev/articles/performance-budgets-101 and `patterns/03-ux-interaction-ergonomics.md` §3.2.
9. **Motion at full ambition, with performance.** Build every DESIGN-SYSTEM §7 row to its spec. The budget decides how an effect is built, never whether the designed moment exists.
   Continuous and scroll-linked motion uses `transform` and `opacity`. Blur, mask, clip-path, filter and shaders are welcome where they carry the world, bounded to isolated regions and measured: about 10 ms of work per frame.
   WebGL, canvas and heavy libraries load lazily and code-split. Loops pause offscreen. `will-change` only during a known animation. Content is visible by default; never hijack scrolling.
   Auto motion over five seconds can be paused, and nothing flashes more than three times a second. Build each row's reduced-motion alternative: fewer and gentler, not none.
   On Local, Call-First and urgent pages, skip entrance animation; put the ambition into feedback, state and the signature move.
   Source: https://web.dev/articles/animations-guide, https://web.dev/articles/rendering-performance and `impeccable/reference/animate.md`.
10. **Security headers (B11).** Strict CSP: nonce or hash plus `'strict-dynamic'`, `object-src 'none'`, `base-uri 'none'`, `frame-ancestors`, `form-action`. Report-only is fine at Step 7; it must enforce at Step 8.
    Also HSTS, `nosniff`, `Referrer-Policy`, `Permissions-Policy`, COOP and CORP. Remove `X-Powered-By`; do not set `X-XSS-Protection`. Forms keep the honeypot, rate limit and Turnstile rules of the Step 7 playbook.
    Source: https://cheatsheetseries.owasp.org/cheatsheets/Content_Security_Policy_Cheat_Sheet.html and https://cheatsheetseries.owasp.org/cheatsheets/HTTP_Headers_Cheat_Sheet.html.
11. **Secrets (B8).** None in the repo (code, project docs, scripts, Dockerfiles) or the client bundle; an example env file (`.env.example`) only, with real ones git-ignored. Detect them before the commit, not after. A Google browser key (Maps script, embed or Static Maps image) has to be in the page, so there it is a warning: restrict it in Google's console to the site's address and to the APIs it uses. In source, read it from a public environment variable (`VITE_`, `NEXT_PUBLIC_`, `PUBLIC_`). In server code, config or docs it still fails.
    Source: https://cheatsheetseries.owasp.org/cheatsheets/Secrets_Management_Cheat_Sheet.html.
12. **The full check (B7).** One command, named `check:` in PROJECT-RULES §5 `uwg-bans`: typecheck, lint, unit and interaction tests, axe a11y at error level, visual regression, build, budgets, dependency audit, secret scan.
    Done means all of it passes, never a slice. `uwg check` runs it from the project folder exactly as written there, and CI runs the same command.
    Source: https://docs.github.com/en/actions/get-started/continuous-integration.
13. **Error handling.** An error boundary per route or section, with a fallback that names the problem and the recovery. A static site ships designed 404 and 500 pages.
    Error, empty and loading states come from the inventory. No server details reach the client.
    Source: https://react.dev/reference/react/Component#catching-rendering-errors-with-an-error-boundary and https://nextjs.org/docs/app/api-reference/file-conventions/error.
14. **Field monitoring.** Report uncaught errors and `unhandledrejection` to the project's monitoring endpoint, without personal data. Measure field Core Web Vitals at p75.
    Source: https://developer.mozilla.org/en-US/docs/Web/API/Window/unhandledrejection_event and https://web.dev/articles/vitals.
15. **Dependencies.** Commit the lockfile; CI installs strictly from it (`npm ci` or the equivalent). The vulnerability audit in `check:` fails at the project's severity threshold.
    Add no dependency for what the stack already does, and remove unused ones.
    Source: https://docs.npmjs.com/cli/v10/commands/npm-ci and https://docs.npmjs.com/cli/v10/commands/npm-audit.
16. **CI.** The full `check:` runs on every push and pull request. The CI config is part of the build.
    Source: https://docs.github.com/en/actions/get-started/continuous-integration.
17. **Languages in code.** User-facing strings live in per-locale message files, never in components. `<html lang>` on every page, and `lang` on any passage in another language.
    Dates, numbers and currency go through `Intl`. `hreflang` follows `patterns/04` §3.3.
    Source: https://www.w3.org/International/questions/qa-html-language-declarations and https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl.
18. **Types and lint.** TypeScript `strict` where the stack uses TypeScript. Lint and format run in `check:`.
    Source: https://www.typescriptlang.org/tsconfig/#strict.
19. **Browser support.** Every feature used is Baseline in the project's target set, or has a fallback.
    Source: https://web.dev/baseline.
20. **Progressive enhancement and config.** Content and the primary action work before JavaScript runs. Environment config is validated at startup and documented in `.env.example`.
    Source: `impeccable/reference/animate.md`.

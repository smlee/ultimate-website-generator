# UWG changelog

## 2026-12-15, first public release

UWG was first built in November 2026 and used privately before this release.

- Eight steps, from discovery to launch. `scripts/uwg` keeps the state, checks each step, records the owner's approvals and writes the briefs agents work from.
- No production code before the design is approved: brand kit, page comps and design system come first.
- `uwg capture` takes a desktop and a phone screenshot of each design and puts them on one HTML review page.
- Studio mode, for several agents or models working on one project, with a named role for each.
- Known limits and what has not been tested are in `README.md`.
- A live example, Quern: https://smlee.github.io/ultimate-website-generator/
- Fixed: `uwg capture` timed out on long pages with smooth scrolling and lazy images.

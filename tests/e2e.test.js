'use strict';
// One fresh project through all 8 steps, with real `uwg capture` renders and real approvals. Needs Chrome: without it this test fails, never skips.
const test = require('node:test');
const assert = require('node:assert');
const fs = require('fs');
const path = require('path');
const { uwg, mkProject, readState, loadInternals, REF_ROWS } = require('./helpers');

const FIX = path.join(__dirname, 'fixtures', 'design-system');
const P = 'Written for the fixture in full sentences, so the section counts as real content and not as a stub. ';
const sections = (title, heads) => `# ${title}\n\n${heads.map((h) => `## ${h}\n${P.repeat(3)}\n`).join('\n')}`;
const RULES = `# Project Rules: Walk
## 1. The Bar
${P}
${REF_ROWS}
## 2. Source-of-Truth Precedence
${P}
## 3. Facts
${P}
## 4. Taste
${P}
## 5. Bans
\`\`\`uwg-bans
fonts: Comic Sans
schema-vertical: local
check: node -e "process.exit(0)"
\`\`\`
${P}
## 6. Decisions in Force
- **Roles:** design: Model A · code: Model A · critique: Model B · images only: none · chosen by: "Model A designs and codes", 2026-12-15
## 7. Structure
${P}
`;
const CONTRACT = `${sections('Experience Contract', ['1. Route Topology & Persuasion vs. Reference Split'])}
## 0. Choice Motivation & Pre-Action Feelings
The nearest substitute is doing nothing. Ranked feelings: calm, then trust; calm is killed by clutter. ${P}
Inner Emotional Landscape: ${P} Emotional Investment Opening: ${P} Quality Prototype: ${P}

## 2. Conversion Mechanics & Behavioral Hypotheses
Removal Criterion: no lift in 60 days. Direct Path Preserved: the booking button stays on every page. ${P}

## 3. Conversion-Action Blueprint
${P.repeat(3)}

## 4. Brand Narrative, Voice & Real Copy
${P.repeat(3)}

## 5. Bilingual / Register Rules
${P.repeat(3)}

## 6. Visual Direction, Comp Approval & Media Lock
Reviewed on mobile at 390×720 and on desktop at 1440×820. ${P.repeat(2)}
`;
const BRAND = `# Brand Kit: Walk

## 1. Selected Direction & Demographic Calibration
Feeling Rationale: paper and oxblood answer calm and trust. The quality prototype is the measured top results. ${P}

## 2. Wordmark, Monogram & Usage Rules
${P.repeat(2)}

## 3. Proportional Color System
- Paper #FAF7F2 covers about 80% of every page.
- Oxblood #b8422e marks the one action per view. ${P}

## 4. Typography
${P.repeat(2)}

## 5. Photography Physics
${P.repeat(2)}
`;
const board = (name, color) => `<!doctype html><html lang="en"><head><meta charset="utf-8"><title>${name}</title><style>section{padding:40px;background:linear-gradient(90deg,#faf7f2,${color})}@media (prefers-reduced-motion: reduce){*{animation:none}}</style></head><body><main><h1>${name}</h1>${[...loadInternals().KIT_ELEMENTS].map((e) => `<section data-kit="${e}"><h2>${e}</h2><p>${name}: ${P}</p></section>`).join('')}</main></body></html>`;
const SITE = `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Walk</title>
<link rel="canonical" href="https://walk.test/"><style>section{padding:40px;background:linear-gradient(90deg,#faf7f2,#b8422e)}@media (prefers-reduced-motion: reduce){*{transition:none}}</style>
<script type="application/ld+json">{"@context":"https://schema.org","@graph":[{"@type":"Organization","@id":"https://walk.test/#org","name":"Walk"},{"@type":"WebSite","@id":"https://walk.test/#site","name":"Walk","publisher":{"@id":"https://walk.test/#org"}}]}</script></head>
<body><main><h1>Walk</h1>${[1, 2, 3, 4].map((n) => `<section><h2>Part ${n}</h2><p>${P.repeat(2)}</p></section>`).join('')}</main></body></html>`;
const component = (name) => `export const ${name} = () => null;\n`;
const RELEASE = `# Release Record

## 1. Automated Safety Floors
robots.txt and Cloudflare AI Crawl Control checked. ${P.repeat(2)}
\`\`\`
HTTP/2 200
content-security-policy: default-src 'self'; object-src 'none'; base-uri 'self'; frame-ancestors 'self'
strict-transport-security: max-age=63072000
x-content-type-options: nosniff
referrer-policy: strict-origin-when-cross-origin
permissions-policy: camera=()
\`\`\`

## 2. Observable Conversion & Device Proof
- [x] ${P.repeat(2)}

## 3. Busy-Screen, Demographic, CRO & Studio Critique
${P.repeat(3)}

## 4. Post-Launch Measurement & Experimentation Loop
First review date: 2027-01-15. ${P.repeat(2)}
`;
// the fixture pages are bare; real captures need the content a real page has
const full = (html) => html.replace('</main>', `${[1, 2, 3, 4].map((n) => `<section style="padding:40px;background:linear-gradient(90deg,#faf7f2,#b8422e)"><h2>Part ${n}</h2><p>${P.repeat(2)}</p></section>`).join('')}</main>`);
const fixture = (rel) => fs.readFileSync(path.join(FIX, rel), 'utf8');
// What the person and the agents add at each step; `capture` lists the pages rendered with the real command.
const STEPS = {
  discovery: { files: {
    'PRODUCT.md': P.repeat(3), 'uwg-docs/PROJECT-RULES.md': RULES,
    'uwg-docs/BUSINESS-BRIEF.md': sections('Business Brief', ['1. Commercial Definition of Winning', '2. Six-Dimension Profile', '3. Acquisition Intent', '4. Offer Engineering', '5. Complete Contact Service Spec', '6. Risk-to-Proof & Claims Ledger', '7. Asset Reality & Media Plan']) } },
  'psychology-ia': { files: {
    'uwg-docs/EXPERIENCE-CONTRACT.md': CONTRACT, 'uwg-docs/TYPE-PROFILE.md': sections('Type Profile', ['2. Structure', '3. Design prototype']),
    'uwg-docs/REQUIREMENTS.md': `# Requirements\n\n| R | Requirement | Source | Where | Test |\n|---|---|---|---|---|\n${[...Array(10)].map((_, i) => `| R${i + 1} | one action per view | owner | Home | count |`).join('\n')}\n` } },
  'copy-narrative': { files: {} },
  'brand-kits': { files: { 'uwg-docs/BRAND-KIT.md': BRAND, 'uwg-docs/brand-kits/brand-kit-a.html': board('Paper', '#b8422e'), 'uwg-docs/brand-kits/brand-kit-b.html': board('Night', '#1b2a41') },
    capture: ['uwg-docs/brand-kits/brand-kit-a.html', 'uwg-docs/brand-kits/brand-kit-b.html'] },
  'page-comps': { files: { 'uwg-docs/comps/index.html': full(fixture('uwg-docs/comps/index.html')) }, capture: ['uwg-docs/comps/index.html'] },
  'design-system': { files: { 'DESIGN.md': fixture('DESIGN.md'), '.impeccable/design.json': fixture('.impeccable/design.json'), 'uwg-docs/DESIGN-SYSTEM.md': fixture('uwg-docs/DESIGN-SYSTEM.md'), 'uwg-docs/design-system/index.html': full(fixture('uwg-docs/design-system/index.html')) },
    capture: ['uwg-docs/design-system/index.html'] },
  'build-plumbing': { files: {
    'src/components/atoms/Button.tsx': component('Button'), 'src/components/atoms/Link.tsx': component('Link'), 'src/components/molecules/Field.tsx': `import { Button } from '../atoms/Button';\n${component('Field')}`,
    'src/components/organisms/Header.tsx': component('Header'), 'src/components/templates/PageShell.tsx': component('PageShell'),
    'src/app.css': 'a { transition: opacity .2s; }\n@media (prefers-reduced-motion: reduce) { a { transition: none; } }\n',
    '_headers': "/*\n  Content-Security-Policy: default-src 'self'; object-src 'none'; base-uri 'self'; frame-ancestors 'self'\n  Strict-Transport-Security: max-age=63072000\n  X-Content-Type-Options: nosniff\n  Referrer-Policy: strict-origin-when-cross-origin\n  Permissions-Policy: camera=()\n",
    'out/index.html': SITE, 'out/robots.txt': 'User-agent: *\nAllow: /\n' } },
  'polish-launch': { files: { 'uwg-docs/RELEASE-RECORD.md': RELEASE }, capture: ['out/index.html'] }
};
const put = (dir, rel, body) => { const p = path.join(dir, rel); fs.mkdirSync(path.dirname(p), { recursive: true }); fs.writeFileSync(p, body); };
const ok = (r, what) => assert.strictEqual(r.status, 0, `${what}\n${r.out}`);

test('a fresh project walks all 8 steps in order', () => {
  const I = loadInternals();
  assert.deepStrictEqual(Object.keys(STEPS), [...I.STEPS].map((s) => s.slug));
  const dir = mkProject();
  ok(uwg(['start', dir, '--target', 'out', '--archetype', '4']), 'start');
  for (const [slug, { files, capture = [] }] of Object.entries(STEPS)) {
    assert.strictEqual(readState(dir).currentStep, slug);
    assert.strictEqual(uwg(['advance', dir]).status, 2, `${slug}: advanced before its work existed`);
    for (const [rel, body] of Object.entries(files)) put(dir, rel, body);
    if (capture.length) { ok(uwg(['capture', dir, ...capture.map((rel) => path.join(dir, rel))]), `${slug}: uwg capture (it needs Chrome; set UWG_CHROME)`); assert.ok(fs.existsSync(path.join(dir, `uwg-docs/review-${slug}.html`)), slug); }
    const c = uwg(['check', dir]); ok(c, slug); assert.ok(!/\n\s+at .*\(/.test(c.out), c.out);
    if (I.stepBySlug(slug).needsApproval) {
      assert.strictEqual(uwg(['advance', dir]).status, 2, `${slug}: advanced without approval`);
      ok(uwg(['approve', dir, '--note', `owner ok ${slug}`]), `approve ${slug}`);
    }
    ok(uwg(['advance', dir]), `advance ${slug}`);
  }
  assert.strictEqual(readState(dir).completed, true);
});

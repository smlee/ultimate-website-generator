'use strict';
// Context-law slices per step and the schema-vertical layout of patterns/04 §2.3 (the 285-line law, SKILL.md).
const test = require('node:test');
const assert = require('node:assert');
const fs = require('fs');
const path = require('path');
const { uwg, mkProject, packetLawLines, loadInternals } = require('./helpers');

const P04 = path.resolve(__dirname, '..', 'patterns', '04-seo-aeo-authority.md');
const rules = (vertical) => `# Project Rules: Measure\n## 1. The Bar\nx\n## 3. Facts\nx\n## 5. Bans\n\`\`\`uwg-bans\nfonts: Arial\n${vertical == null ? '' : `schema-vertical: ${vertical}`}\n\`\`\`\n`;
function packet(step, { vertical, archetype = '3', at } = {}) {
  const dir = mkProject({ files: { 'uwg-docs/PROJECT-RULES.md': rules(vertical), 'task.md': 'task' }, state: { version: 4, currentStep: at || 'discovery', approvals: {}, archetype } });
  const out = path.join(dir, 'p.md');
  const r = uwg(['brief', dir, '--task', path.join(dir, 'task.md'), '--step', step, '--out', out]);
  assert.strictEqual(r.status, 0, r.out);
  return fs.readFileSync(out, 'utf8');
}
// short failures: never print a whole packet
const has = (p, re) => assert.ok(re.test(p), `packet lacks ${re}`);
const lacks = (p, re) => assert.ok(!re.test(p), `packet has ${re}`);
const VERTICALS = [[null, 0], ['saas', 9], ['local', 15], ['ecommerce', 20], ['local, saas', 24]]; // W4: module sizes over the absent case (259, 268, 274, 279, 283)

// W4's totals at the build step itself, build-standards.md included: 259, 268, 274, 279, 283.
test('build counts per vertical', () => {
  const at = { at: 'build-plumbing' };
  const got = VERTICALS.map(([v]) => packetLawLines(packet('build-plumbing', { vertical: v, ...at })));
  assert.deepStrictEqual(got.map((n) => n - got[0]), VERTICALS.map(([, d]) => d)); // the vertical deltas are exact
  for (const [i, [, d]] of VERTICALS.entries()) assert.ok(got[i] <= 259 + d, `${VERTICALS[i][0]}: ${got[i]}`); // W4's totals are the ceiling
  for (const a of ['1', '2', '3', '4']) assert.ok(packetLawLines(packet('build-plumbing', { vertical: 'local, saas', archetype: a, ...at })) <= 285, `archetype ${a}`);
});
test('absent loads none', () => {
  const p = packet('build-plumbing');
  assert.strictEqual((p.match(/schema-vertical is not set/g) || []).length, 1); // on patterns/04 only (patterns/03 §2.3 has no verticals)
  lacks(p, /^#### (Local|Ecommerce|SaaS):/m);
});
test('local only', () => {
  const p = packet('build-plumbing', { vertical: 'local' });
  has(p, /^#### Local:/m); has(p, /AI-Extraction `FAQPage`/); has(p, /CI Validation Gate/);
  lacks(p, /^#### (SaaS|Ecommerce):/m); lacks(p, /schema-vertical is not set/);
});
test('launch carries moved slices', () => {
  const launch = packet('polish-launch'); const build = packet('build-plumbing', { vertical: 'local' });
  for (const h of [/^### 3\.1 /m, /^### 4\.1 /m, /^### 4\.3 /m]) { has(launch, h); lacks(build, h); }
  lacks(build, /### 3\.1 UWG Motion Contract/);
});
// coordinator decision 3: the gate-only line named its files without .md, so the packet carried none of them
test('launch carries the text of its four gate sections, and only those', () => {
  const section = (file, head) => { const md = fs.readFileSync(path.resolve(__dirname, '..', 'patterns', file), 'utf8'); const from = md.search(head); const level = md.slice(from).match(/^#+/)[0].length; const rest = md.slice(from).split('\n'); const end = rest.findIndex((l, i) => i && new RegExp(`^#{2,${level}} `).test(l)); return (end === -1 ? rest : rest.slice(0, end)).join('\n').trim(); };
  for (const a of ['1', '2', '3', '4']) {
    const p = packet('polish-launch', { archetype: a, at: 'polish-launch' });
    for (const [f, h] of [['01-visual-grid-type-luxury.md', /^### 5\.2 /m], ['03-ux-interaction-ergonomics.md', /^## 6\. /m], ['04-seo-aeo-authority.md', /^## 5\. /m], ['05-live-benchmark-teardowns.md', /^## 5\. /m]]) {
      const text = section(f, h); assert.ok(text.split('\n').length >= 5, f); assert.ok(p.includes(text), `archetype ${a}: the launch packet lacks ${f} ${h}`);
    }
    lacks(p, /^### 5\.1 /m); lacks(p, /^## 5\. Mobile Ergonomics/m);
  }
});
test('every slice a step names loads text', () => {
  const { STEPS, extractSlice } = loadInternals();
  for (const st of STEPS) for (const spec of st.patternSlices('3')) assert.ok(extractSlice(spec, '3', ['local']).trim().split('\n').length > 3, `${st.slug}: "${spec}" loads nothing`);
});
test('every step holds the 285-line law for every archetype', () => {
  const steps = ['discovery', 'psychology-ia', 'copy-narrative', 'brand-kits', 'page-comps', 'design-system', 'build-plumbing', 'polish-launch'];
  for (const step of steps) for (const a of ['1', '2', '3', '4']) { const n = packetLawLines(packet(step, { archetype: a, at: step, vertical: 'local, saas' })); assert.ok(n <= 285, `${step}, archetype ${a}: ${n} lines`); }
});
test('design-system carries 01 §3.3', () => {
  has(packet('design-system'), /### 3\.3 Photography Crop/);
  lacks(packet('build-plumbing', { vertical: 'local' }), /### 3\.3 Photography Crop/);
});
test('patterns/04 still 224 lines', () => {
  const md = fs.readFileSync(P04, 'utf8');
  assert.strictEqual(md.split('\n').length - (md.endsWith('\n') ? 1 : 0), 224);
  assert.deepStrictEqual(md.match(/^#### (\w+):/gm), ['#### Local:', '#### Ecommerce:', '#### SaaS:']);
});
test('G12 runs at build-plumbing', () => {
  const dir = mkProject({ files: { 'uwg-docs/PROJECT-RULES.md': rules(null) }, state: { version: 4, currentStep: 'build-plumbing', approvals: {} } });
  assert.match(uwg(['check', dir]).out, /^FAIL:\s+G12: uwg-bans/m);
});

test('an invalid vertical loads no module and says so', () => {
  const p = packet('build-plumbing', { vertical: 'restaurant' });
  lacks(p, /^#### (Local|Ecommerce|SaaS):/m); has(p, /schema-vertical is "restaurant", which names no vertical/);
});

test('F10 every vertical combination holds the law, at the build step and briefed ahead of it', () => {
  const combos = ['local', 'ecommerce', 'saas', 'local, saas', 'local, ecommerce', 'ecommerce, saas', 'local, ecommerce, saas'];
  for (const at of ['build-plumbing', 'discovery']) for (const a of ['1', '2', '3', '4', '1+2+3+4']) for (const vertical of combos) { const n = packetLawLines(packet('build-plumbing', { vertical, archetype: a, at })); assert.ok(n <= 285, `${vertical}, archetype ${a}, briefed at ${at}: ${n}`); }
});

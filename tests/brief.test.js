'use strict';
// What `uwg brief` puts in the Step 6, 7 and 8 packets, and what stays the same in Steps 1-5.
const test = require('node:test');
const assert = require('node:assert');
const fs = require('fs');
const path = require('path');
const { uwg, mkProject, packetLawLines, loadInternals, REF_ROWS } = require('./helpers');

const { STEPS } = loadInternals();
const SLUGS = [...STEPS].map((s) => s.slug);
const RULES = `# Project Rules: T
## 1. The Bar
${REF_ROWS}
## 3. Facts
x
## 5. Bans
\`\`\`uwg-bans
schema-vertical: local
\`\`\`
## 6. Decisions in Force
- **Roles:** design: Model A · code: Model B · critique: Model C · images only: none · chosen by: "A designs, B codes", 2026-12-15
`;
function project(archetype = '3', vertical = 'local') {
  return mkProject({ files: {
    'uwg-docs/PROJECT-RULES.md': RULES.replace('schema-vertical: local', `schema-vertical: ${vertical}`), 'task.md': 'Do the round.',
    'uwg-docs/comps/index.html': '<html><body>COMP-MARKUP</body></html>', 'uwg-docs/comps/about.html': '<html></html>',
    'uwg-docs/brand-kits/brand-kit-a.html': '<html>BOARD-MARKUP</html>',
    'uwg-docs/BRAND-KIT.md': '# Kit\n## 1. Selected\n- **Approved Brand Kit Name & Board Path:** A, uwg-docs/brand-kits/brand-kit-a.html\n',
    'uwg-docs/DESIGN-SYSTEM.md': '# Design System: T\nINVENTORY\n', 'DESIGN.md': '---\nname: T\n---\nTOKENS\n'
  }, state: { version: 4, currentStep: 'polish-launch', approvals: {}, archetype } });
}
function brief(dir, step) {
  const out = path.join(dir, `${step}.packet.md`); const r = uwg(['brief', dir, '--task', path.join(dir, 'task.md'), '--step', step, '--out', out]);
  assert.strictEqual(r.status, 0, r.out); return fs.readFileSync(out, 'utf8');
}
const has = (p, ...xs) => { for (const x of xs) assert.ok(p.includes(x), `packet lacks: ${x}`); };
const lacks = (p, ...xs) => { for (const x of xs) assert.ok(!p.includes(x), `packet has: ${x}`); };
const count = (p, x) => p.split(x).length - 1;

test('design-system packet', () => {
  const p = brief(project(), 'design-system');
  has(p, 'impeccable/reference/extract.md', 'impeccable/reference/document.md', 'impeccable/reference/craft-floor.md', '`uwg-docs/comps/index.html`', '`uwg-docs/comps/about.html`', '`uwg-docs/brand-kits/brand-kit-a.html`', '# 2c. Build standards', '**Your role:** design', '**The bar for this step', 'design-system/index.html --kit');
  lacks(p, 'COMP-MARKUP', 'BOARD-MARKUP');
  assert.ok(p.indexOf(' lint ', p.indexOf('# 5. Before')) < p.indexOf(' capture ', p.indexOf('# 5. Before')), 'lint before capture, so the screenshots show the fixed page');
});
test('build packet', () => {
  const p = brief(project(), 'build-plumbing');
  has(p, '# 2c. Build standards', '# 3. Artifact: uwg-docs/DESIGN-SYSTEM.md', '# 3. Artifact: DESIGN.md', '**Build from the inventory:**', '**Your role:** code', 'PROJECT-RULES `check:` command in full', '#### Local:');
  lacks(p, 'COMP-MARKUP', 'BOARD-MARKUP', 'Designers load Impeccable first');
});
test('launch packet', () => {
  const p = brief(project(), 'polish-launch');
  has(p, '# 2c. Build standards', '**Your role:** critique', '# 3. Artifact: uwg-docs/DESIGN-SYSTEM.md', 'numbered items');
  assert.strictEqual(count(p, '# 3. Artifact: DESIGN.md'), 1);
});
test('build standards appear once, before the artifacts, from design-system on', () => {
  const dir = project();
  for (const s of SLUGS) { const p = brief(dir, s); const at = p.indexOf('\n# 2c. '); if (SLUGS.indexOf(s) < 5) assert.strictEqual(at, -1, s); else { assert.strictEqual(count(p, '\n# 2c. '), 1, s); assert.ok(at > p.indexOf('\n# 2. ') && at < p.indexOf('\n# 3. '), s); } }
});
test('Korean and East Asian type rules reach only the projects they fit', () => {
  const at = (dir) => brief(dir, 'brand-kits').includes('Hangul–Latin Optical Parity'); const dir = project('4'); assert.strictEqual(at(dir), false); assert.strictEqual(at(project('1')), true);
  fs.writeFileSync(path.join(dir, 'uwg-docs/EXPERIENCE-CONTRACT.md'), '# C\n## 4. Copy\n따뜻한 집밥\n'); assert.strictEqual(at(dir), true); assert.match(uwg(['status', dir]).out, /Step 8/);
});
test('law lines, all steps, archetypes and verticals', () => {
  for (const a of ['1', '2', '3', '4']) {
    const dir = project(a, 'local, saas'); const n = Object.fromEntries(SLUGS.map((s) => [s, packetLawLines(brief(dir, s))]));
    for (const s of SLUGS) assert.ok(n[s] <= 285, `${s} archetype ${a}: ${n[s]}`);
    // launch: its measured 187 lines plus 5, now that it really carries its four gate sections
    assert.ok(n['design-system'] <= 210, `design-system: ${n['design-system']}`); assert.ok(n['build-plumbing'] <= 283, `build: ${n['build-plumbing']}`); assert.ok(n['polish-launch'] <= 192, `launch: ${n['polish-launch']}`);
  }
});
test('every packet has an even backtick count', () => {
  const dir = project(); for (const s of SLUGS) assert.strictEqual(count(brief(dir, s), '`') % 2, 0, s);
});
test('invalid step', () => {
  const dir = project(); const r = uwg(['brief', dir, '--task', path.join(dir, 'task.md'), '--step', '9']);
  assert.strictEqual(r.status, 2); assert.match(r.out, /Unknown step "9"/);
});

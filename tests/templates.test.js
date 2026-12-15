'use strict';
// The Artifact 9 template and the Step 6 gates read the same document; the Step 6 playbook stays in its cap.
const test = require('node:test');
const assert = require('node:assert');
const fs = require('fs');
const path = require('path');
const { uwg, mkProject, fakeShots, loadInternals } = require('./helpers');

const ROOT = path.resolve(__dirname, '..'); const FIX = path.join(__dirname, 'fixtures', 'design-system');
const read = (rel) => fs.readFileSync(path.join(ROOT, rel), 'utf8');
const playbook = () => read('reference/step-6-design-system.md');
const art9 = () => read('reference/templates.md').split(/^## Artifact 9: /m)[1].split(/^## Artifact /m)[0];
const template = () => art9().match(/^~~~markdown\n([\s\S]*?)^~~~$/m)[1];
const COLUMNS = {
  '## 2. Atoms': ['name', 'purpose', 'variants', 'states', 'responsive', 'a11y', 'motion', 'path'],
  '## 6. Pages': ['page', 'comp', 'template'],
  '## 7. Motion Inventory': ['id', 'trigger', 'properties', 'duration', 'easing', 'sequence', 'budget', 'reduced motion'],
  '## 8. File Structure & Layer Rules': ['layer', 'path', 'may import']
};
function run(md) {
  const dir = mkProject({ files: {}, state: { version: 4, currentStep: 'design-system', approvals: {} } });
  fs.cpSync(FIX, dir, { recursive: true });
  fs.writeFileSync(path.join(dir, 'uwg-docs/DESIGN-SYSTEM.md'), md);
  const sp = path.join(dir, 'uwg-docs/design-system/index.html'); const names = [...md.matchAll(/^\| (Button|Field|Header|Page Shell) \|/gm)].map((m) => m[1]);
  fs.writeFileSync(sp, fs.readFileSync(sp, 'utf8').replace(/<section[\s\S]*<\/section>/, names.map((n) => `<section data-ds="${n}">Book a visit</section>`).join('')));
  fakeShots(sp);
  return uwg(['check', dir]).out.split('\n').filter((l) => /^(FAIL|WARN):\s+G[3-8]:/.test(l));
}
// Fill every <placeholder> with its own example text, as an author would with real values; §3-§5 repeat the §2 table.
function filled() {
  let md = template().replace(/<([^>\n]+)>/g, '$1');
  const table = md.match(/^\| Name \|[\s\S]*?(?=\n\n)/m)[0];
  for (const [h, n, p] of [['## 3. Molecules', 'Field', 'molecules/Field/Field.tsx'], ['## 4. Organisms', 'Header', 'organisms/Header/Header.tsx'], ['## 5. Templates', 'Page Shell', 'templates/PageShell/PageShell.tsx']]) md = md.replace(new RegExp(`(${h}\\n)\\(same columns as §2\\)`), (_, a) => a + table.replace('| Button |', `| ${n} |`).replace('atoms/Button/Button.tsx', p));
  return md;
}

test('filled template passes G3-G8', () => { assert.deepStrictEqual(run(filled()), []); });
test('raw template fails G3 on its placeholders', () => { assert.ok(run(template()).some((l) => /G3: .*unfilled placeholders/.test(l))); });
test('headings and columns equal what the parser reads', () => {
  const { DS_SECTIONS, getSectionSlice, STATES } = loadInternals(); const md = template();
  assert.strictEqual(md.match(/^## .+$/gm).join('\n'), [...DS_SECTIONS].join('\n'));
  for (const [h, cols] of Object.entries(COLUMNS)) assert.strictEqual(getSectionSlice(md, h).match(/^\|.*\|$/m)[0].toLowerCase(), `| ${cols.join(' | ')} |`, h);
  const atoms = getSectionSlice(md, '## 2. Atoms'); for (const st of STATES) assert.ok(atoms.includes(st), st);
});
test('the Step 6 playbook is in its cap and states the existing-library rule', () => {
  const p = playbook(); assert.ok(p.split('\n').length - 1 <= 80, `${p.split('\n').length - 1} lines`);
  assert.ok(!/—/.test(p) && !/—/.test(art9()), 'em dash'); assert.doesNotMatch(p, /\b(claude|codex|gemini)\b/i);
  assert.doesNotMatch(p, /\b60 ?KB\b|\bLCP\b|\bINP\b|\bCLS\b/); // budgets live in build-standards.md only
  assert.match(p, /\*\*The look stays:\*\*/); assert.match(p, /\*\*The look is replaced \(redesign\):\*\*/); assert.match(p, /owner approves the list before any are removed/);
  assert.match(art9(), /reused component keeps its existing path/);
});

// Every field the gates read is documented in a form its parser accepts.
const artifact = (n) => read('reference/templates.md').split(new RegExp(`^## Artifact ${n}: `, 'm'))[1].split(/^## Artifact /m)[0];
const bansBlock = () => artifact(5).match(/```uwg-bans\n[\s\S]*?```/)[0];
const gate = (slug, files, re) => uwg(['check', mkProject({ files, state: { version: 4, currentStep: slug, approvals: {}, archetype: '3' } })]).out.split('\n').filter((l) => re.test(l));
const example = () => artifact(5).match(/^ +Example: `(- \*\*Roles:\*\* .+)`$/m)[1];

test('roles example passes G10, and the old quote is gone', () => {
  assert.deepStrictEqual(gate('brand-kits', { 'uwg-docs/PROJECT-RULES.md': `# Project Rules: T\n## 6. Decisions in Force\n${example()}\n` }, /G10:/), []);
  assert.strictEqual(gate('brand-kits', { 'uwg-docs/PROJECT-RULES.md': `# Project Rules: T\n## 6. Decisions in Force\n${artifact(5).match(/^- \*\*Roles:\*\* .+$/m)[0]}\n` }, /G10:/).length, 1); // unfilled
  const t = read('reference/templates.md'); assert.doesNotMatch(t, /I only want Claude|\*\*Designers:\*\*|\b(claude|codex|gemini)\b/i);
});
test('reference row, filled, passes G11', () => {
  const row = artifact(5).match(/^- \*\*Reference work · <step slug>:\*\* .+$/m)[0]; let n = 0;
  const f = row.replace('<step slug>', 'brand-kits').replace(/<url>/g, () => `https://ref${++n}.example/`).replace(/<what was studied>/g, 'the type scale');
  assert.strictEqual(n, 3); assert.deepStrictEqual(gate('brand-kits', { 'uwg-docs/PROJECT-RULES.md': `# Project Rules: T\n## 1. The Bar\n${f}\n` }, /G11:/), []);
});
test('uwg-bans keys parse; placeholders are unset', () => {
  const { parseBans } = loadInternals(); const raw = parseBans(bansBlock());
  assert.deepStrictEqual([raw.check, raw.schemaVertical.length], [null, 0]);
  const b = parseBans(bansBlock().replace(/^check: <.*>/m, 'check: node -e 0').replace(/^schema-vertical: <[^>]*>/m, 'schema-vertical: local, saas'));
  assert.deepStrictEqual([b.check, b.schemaVertical.join()], ['node -e 0', 'local,saas']);
});
test('release headers block, filled, passes B11', () => {
  const s1 = artifact(4).match(/^## 1\. Automated Safety Floors[\s\S]*?(?=^## 2\.)/m)[0];
  const filled = s1.replace(/<policy>/, "script-src 'nonce-a' 'strict-dynamic'").replace(/<value>/g, 'x').replace('<live-url>', 'https://x.example/');
  assert.deepStrictEqual(gate('polish-launch', { 'uwg-docs/RELEASE-RECORD.md': `# R\n${filled}` }, /B11:/), []);
  assert.strictEqual(gate('polish-launch', { 'uwg-docs/RELEASE-RECORD.md': '# R\n## 1. Automated Safety Floors\nnone\n' }, /B11:/).length, 1);
});
test('release budget line points to build-standards; studio paths use step slugs', () => {
  const l = artifact(4).split('\n').find((x) => /CrUX Good/.test(x)); assert.match(l, /build-standards\.md` item 8/); assert.doesNotMatch(l, /2\.5|200|0\.1|60\s?KB/);
  const a8 = artifact(8); assert.doesNotMatch(a8, /studio\/step-/); assert.strictEqual((a8.match(/uwg-docs\/studio\/<brand-kits\|page-comps>\//g) || []).length, 2);
});
test('schema-vertical from the filled template passes G12', () => {
  const files = (block) => ({ 'uwg-docs/PROJECT-RULES.md': `# Project Rules: T\n## 5. Bans\n${block}\n` });
  assert.deepStrictEqual(gate('build-plumbing', files(bansBlock().replace(/^schema-vertical: <[^>]*>/m, 'schema-vertical: local, saas')), /G12:/), []);
  assert.strictEqual(gate('build-plumbing', files(bansBlock()), /G12:/).length, 1);
});
test('check: from the filled template satisfies B7', () => {
  const block = bansBlock().replace(/^check: <.*>/m, 'check: node -e 0');
  assert.deepStrictEqual(gate('build-plumbing', { 'uwg-docs/PROJECT-RULES.md': `# Project Rules: T\n## 5. Bans\n${block}\n` }, /B7:/), []);
});

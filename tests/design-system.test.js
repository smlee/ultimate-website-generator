'use strict';
// The Step 6 design-system gates (G1-G9, G12), on one good fixture (tests/fixtures/design-system) and one bad variant per gate.
const test = require('node:test');
const assert = require('node:assert');
const fs = require('fs');
const path = require('path');
const { uwg, mkProject, readState, fakeShots, REF_ROWS } = require('./helpers');

const FIX = path.join(__dirname, 'fixtures', 'design-system');
const rules = (vertical = 'local') => `# Project Rules: Fixture
## 1. The Bar
Reference work and the bar for this project, long enough to count.
${REF_ROWS}
## 2. Source-of-Truth Precedence
Owner words first, then primary documents, long enough to count.
## 3. Facts
Only facts from primary sources are used anywhere in this project.
## 4. Taste
Quiet, exact and warm; long enough to count as a real section.
## 5. Bans
\`\`\`uwg-bans
fonts: Comic Sans
${vertical == null ? '' : `schema-vertical: ${vertical}`}
\`\`\`
Bans are listed in the block above, long enough to count.
## 6. Decisions in Force
- **Roles:** design: Model A · code: Model A · critique: Model B · images only: none · chosen by: "Model A designs and codes", 2026-12-15
## 7. Structure
Home only for this fixture, long enough to count as structure.
`;
const SPEC = 'uwg-docs/design-system/index.html';
const capture = (dir, rel) => fakeShots(path.join(dir, rel));
// The good project at design-system; edit(dir) changes one file before the specimen is captured (unless capture is false).
function project({ edit, state, vertical, captureAfter = true } = {}) {
  const dir = mkProject({ files: { 'uwg-docs/PROJECT-RULES.md': rules(vertical) }, state: state || { version: 4, currentStep: 'design-system', approvals: {} } });
  fs.cpSync(FIX, dir, { recursive: true });
  if (edit) edit(dir);
  if (captureAfter) capture(dir, SPEC);
  return dir;
}
const rw = (dir, rel, f) => { const p = path.join(dir, rel); fs.writeFileSync(p, f(fs.readFileSync(p, 'utf8'))); };
const DS = 'uwg-docs/DESIGN-SYSTEM.md';
const gates = (out) => out.split('\n').filter((l) => /^(FAIL|WARN):\s+G([1-9]|12)( lint)?:/.test(l));
const check = (dir) => uwg(['check', dir]);
const fails = (dir, re) => { const r = check(dir); assert.ok(r.out.split('\n').some((l) => /^FAIL:/.test(l) && re.test(l)), `expected FAIL ${re}\n${r.out}`); };

test('good fixture passes, and approve binds the design-system files', () => {
  const dir = project(); const r = check(dir);
  assert.deepStrictEqual(gates(r.out), [], r.out);
  assert.strictEqual(r.status, 0, r.out);
  assert.strictEqual(uwg(['approve', dir, '--note', 'owner ok']).status, 0);
  const keys = Object.keys(readState(dir).approvals['design-system'].hashes);
  for (const k of ['DESIGN.md', '.impeccable/design.json', 'uwg-docs/DESIGN-SYSTEM.md', SPEC]) assert.ok(keys.includes(k), `${k} not in ${keys.join(', ')}`);
  assert.ok(!keys.some((k) => /\.png$/.test(k)), keys.join(', ')); // a new screenshot never undoes an approval
});

test('G1 frontmatter', () => {
  fails(project({ edit: (d) => rw(d, 'DESIGN.md', (s) => s.replace(/^---[\s\S]*?---\n/, '')) }), /G1: DESIGN\.md/);
  fails(project({ edit: (d) => rw(d, 'DESIGN.md', (s) => s.replace(/typography:[\s\S]*?(?=---)/, '')) }), /G1:/);
});
test('flow-map frontmatter fails G1 with the block-style hint', () => {
  fails(project({ edit: (d) => rw(d, 'DESIGN.md', (s) => s.replace(/colors:\n  primary: "#B8422E"\n  bg: "#faf7f2"\n/, 'colors: {primary: "#B8422E", bg: "#faf7f2"}\n')) }), /G1:.*block style/);
});
test('G2 brand colors in DESIGN.md, normalized', () => {
  fails(project({ edit: (d) => rw(d, 'uwg-docs/BRAND-KIT.md', (s) => s + '- Ink #123456 for text.\n') }), /G2:.*#123456/);
  const ok = project({ edit: (d) => { rw(d, 'uwg-docs/BRAND-KIT.md', (s) => s + '- Ink #abc for text.\n'); rw(d, 'DESIGN.md', (s) => s.replace('  bg: "#faf7f2"\n', '  bg: "#faf7f2"\n  ink: "#AABBCC"\n')); } });
  assert.deepStrictEqual(gates(check(ok).out), []);
});
test('G3 sections and placeholders', () => {
  fails(project({ edit: (d) => rw(d, DS, (s) => s.replace(/## 9\. Catalog[\s\S]*?(?=## 10)/, '')) }), /missing section: "## 9\. Catalog & Tests Plan"/);
  fails(project({ edit: (d) => rw(d, DS, (s) => s.replace('The one primary action per view', '<component name>')) }), /G3: DESIGN-SYSTEM\.md has unfilled placeholders/);
  const md = fs.readFileSync(path.join(FIX, DS), 'utf8');
  const { getSectionSlice } = require('./helpers').loadInternals();
  assert.notStrictEqual(getSectionSlice(md, '## 1. Tokens Used'), getSectionSlice(md, '## 10. Reference Work'));
});
test('G4 no color literals', () => { fails(project({ edit: (d) => rw(d, DS, (s) => s.replace('The one primary action per view', 'The one primary action, on #fff')) }), /G4:.*#fff/); });
test('G5 unique names', () => { fails(project({ edit: (d) => rw(d, DS, (s) => s.replace('| Header | Brand mark', '| Button | Brand mark')) }), /G5: component name "Button" appears in atom and organism/); });
test('G6 states and cells', () => {
  fails(project({ edit: (d) => rw(d, DS, (s) => s.replace('| primary, quiet | default, hover, focus-visible, active, disabled, loading, error, empty n/a: no content slot, success |', '| primary, quiet | default, hover |')) }), /G6: atom "Button" states cell does not name focus-visible, active, disabled, loading, error, empty, success/);
  fails(project({ edit: (d) => rw(d, DS, (s) => s.replace('full width under 480px', '-')) }), /G6: atom "Button" has empty responsive/);
  fails(project({ edit: (d) => rw(d, DS, (s) => s.replace('full width under 480px', 'n/a')) }), /G6: atom "Button" has empty responsive/);
  assert.deepStrictEqual(gates(check(project({ edit: (d) => rw(d, DS, (s) => s.replace('full width under 480px', 'n/a: static label')) })).out), []);
});
test('G7 comp pages mapped', () => {
  const add = (d) => { fs.copyFileSync(path.join(d, 'uwg-docs/comps/index.html'), path.join(d, 'uwg-docs/comps/about.html')); };
  fails(project({ edit: add }), /G7: comp about\.html is not listed in §6 Pages/);
  fails(project({ edit: (d) => { add(d); rw(d, DS, (s) => s.replace('| Home | index.html | Page Shell |', '| Home | index.html | Page Shell |\n| About | about.html | Hero |')); } }), /G7: §6 maps about\.html to template "Hero"/);
});
test('G8 motion rows', () => {
  fails(project({ edit: (d) => rw(d, DS, (s) => s.replace('| signature | header mark', '| mark-in | header mark').replace('| signature | `src/components/organisms', '| mark-in | `src/components/organisms')) }), /G8: DESIGN-SYSTEM\.md §7 has no row for the kit's signature move/);
  fails(project({ edit: (d) => rw(d, DS, (s) => s.replace('| 240ms | ease-out |', '| 240ms |  |')) }), /G8: motion row "fade-in" lacks easing/);
  fails(project({ edit: (d) => rw(d, DS, (s) => s.replace('| scroll-linked |', '| sometimes |')) }), /G8: motion row "fade-in" budget must be/);
  fails(project({ edit: (d) => rw(d, DS, (s) => s.replace('| primary, quiet | default', '| primary, quiet | default').replace('success | full width under 480px | native button, 44px target | fade-in |', 'success | full width under 480px | native button, 44px target | press-2 |')) }), /G8: "Button" names motion row "press-2"/);
});
test('G9 specimen', () => {
  fails(project({ edit: (d) => rw(d, SPEC, (s) => s.replace(' data-ds="Field"', '')) }), /G9: specimen .*has no data-ds block for Field/);
  fails(project({ edit: (d) => rw(d, SPEC, (s) => s.replace(' data-ds="Field"', '') + '<!-- <p data-ds="Field"></p> -->') }), /G9: specimen .*has no data-ds block for Field/); // a comment shows nothing
  assert.doesNotMatch(uwg(['check', project({ edit: (d) => rw(d, SPEC, (s) => s.replace(' data-ds="Field"', ' data-ds=Field')) })]).out, /no data-ds block/); // must pass: no quotes
  fails(project({ captureAfter: false }), /G9: specimen .*no desktop or phone screenshot/);
  fails(project({ edit: (d) => rw(d, SPEC, (s) => s.replace('"Cormorant Garamond",Georgia', '"Comic Sans",Georgia')) }), /G9 lint:.*Comic Sans/);
});
test('G12 a site of no listed kind says so: schema-vertical: none', () => {
  assert.doesNotMatch(uwg(['check', project({ vertical: 'none' })]).out, /G12/); assert.match(uwg(['check', project({ vertical: 'none, local' })]).out, /G12/);
});
test('G12 schema-vertical', () => {
  fails(project({ vertical: null }), /G12: uwg-bans .*needs "schema-vertical/);
  assert.deepStrictEqual(gates(check(project({ vertical: 'SaaS, local' })).out), []);
});

test('audit: parser and gate edge cases', () => {
  // G7 matches the comp cell exactly (about-index.html does not cover index.html)
  fails(project({ edit: (d) => { fs.copyFileSync(path.join(d, 'uwg-docs/comps/index.html'), path.join(d, 'uwg-docs/comps/about-index.html')); rw(d, DS, (s) => s.replace('| Home | index.html | Page Shell |', '| Home | about-index.html | Page Shell |')); } }), /G7: comp index\.html is not listed/);
  // DESIGN.md forms the official spec allows: inline comments, grouped colors, 4-space indent, a BOM
  for (const f of [(s) => s.replace('  bg: "#faf7f2"', '  bg: "#faf7f2" # paper'), (s) => s.replace('  primary: "#B8422E"\n  bg: "#faf7f2"', '  light:\n    primary: "#B8422E"\n    bg: "#faf7f2"'), (s) => s.replace(/\n  /g, '\n    '), (s) => '﻿' + s]) {
    const r = check(project({ edit: (d) => rw(d, 'DESIGN.md', f) })); assert.deepStrictEqual(gates(r.out), [], r.out);
  }
  // G8: "fade-in on press" names one row; backticks are fine; the signature row is found by ID only
  assert.deepStrictEqual(gates(check(project({ edit: (d) => rw(d, DS, (s) => s.replace('native button, 44px target | fade-in |', 'native button, 44px target | `fade-in` on press |')) })).out), []);
  fails(project({ edit: (d) => rw(d, DS, (s) => s.replace('| signature | header mark on first load', '| mark-in | after the signature header mark').replace('| signature | `src/components/organisms', '| mark-in | `src/components/organisms')) }), /G8: DESIGN-SYSTEM\.md §7 has no row for the kit's signature move/);
  // G4: a link anchor is not a color (#add or #1234 are valid CSS hex, so they still count)
  assert.deepStrictEqual(gates(check(project({ edit: (d) => rw(d, DS, (s) => s.replace('The one primary action per view', 'The one primary action, see [fade-in](#fade-in)')) })).out), []);
  // parseTable: a second table in one section
  const { parseDesignSystem } = require('./helpers').loadInternals();
  const md = fs.readFileSync(path.join(FIX, DS), 'utf8')
    .replace('## 3. Molecules', '| Name | Purpose | Variants | States | Responsive | A11y | Motion | Path |\n|---|---|---|---|---|---|---|---|\n\n## 3. Molecules');
  const sys = parseDesignSystem(md);
  assert.strictEqual(sys.comps.map((c) => c.name).join(', '), 'Button, Link, Field, Header, Page Shell'); // arrays from the vm sandbox are another realm
});

// ---- F9, F10 ----
test('F10 any combination of verticals passes', () => {
  for (const v of ['local', 'ecommerce', 'saas', 'local, saas', 'local, ecommerce', 'ecommerce, saas', 'saas, local, ecommerce']) assert.deepStrictEqual(gates(check(project({ vertical: v })).out), [], v);
  fails(project({ vertical: 'restaurant' }), /G12: .*"restaurant"/); fails(project({ vertical: 'local, restaurant' }), /G12: .*"restaurant"/);
});
test('F9 --auto stops for the owner when §9 lists components to retire', () => {
  const auto = { version: 4, currentStep: 'design-system', approvals: {}, autoMode: true };
  const s9 = (line) => (d) => rw(d, DS, (s) => s.replace('## 10. Reference Work', `${line}\n\n## 10. Reference Work`));
  for (const line of ['- **Retire:** `src/old/Card.tsx`, `src/old/Nav.tsx`', 'Components to retire: src/old/Card.tsx', '- **Retire:** `src/old/Card.tsx`; nothing else is retired', '- **Retire:** `src/old/Card.tsx`. None of the new components is retired', '- **Retire:** none of the atoms, only `src/old/Card.tsx`', '- **Retire:** none but src/old/Card.tsx', '- The old card is retired. Nothing else is']) {
    const dir = project({ state: auto, edit: s9(line) }); const r = uwg(['advance', dir]);
    assert.strictEqual(r.status, 2, line); assert.match(r.out, /retire/); assert.match(uwg(['status', dir]).out, /Gate:\s+PENDING.*retire/);
    assert.strictEqual(uwg(['approve', dir, '--note', 'owner: retire them']).status, 0); assert.strictEqual(uwg(['advance', dir]).status, 0);
  }
  for (const line of ['', '- **Retire:** none', '- **Retire:** n/a: new project', '- **Retire:** Nothing.', '- **Retire:** none (nothing is retired)', '- Nothing to retire.', 'None of the components is retired.']) { const r = uwg(['advance', project({ state: auto, edit: s9(line) })]); assert.strictEqual(r.status, 0, `${line}\n${r.out}`); }
});

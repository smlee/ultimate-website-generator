'use strict';
// The "ultimate" bar. G11 needs a reference row for the current step in PROJECT-RULES §1; every brief carries the bar block.
const test = require('node:test');
const assert = require('node:assert');
const fs = require('fs');
const path = require('path');
const { uwg, mkProject } = require('./helpers');

const row = (slug, urls = ['https://a.example', 'https://b.example', 'https://c.example'], note = true) =>
  `- **Reference work · ${slug}:** ${urls.map((u, i) => (note ? `${u} (studied thing ${i + 1})` : u)).join(' · ')}`;
const rules = (rows = '') => `# Project Rules: T\n## 1. The Bar\n- **Owner terms:** x\n${rows}\n## 2. Source-of-Truth Precedence\nx\n## 3. Facts\nx\n`;
const proj = (rulesMd, state) => mkProject({ files: { ...(rulesMd == null ? {} : { 'uwg-docs/PROJECT-RULES.md': rulesMd }), 'task.md': 't' }, state });
const g11 = (dir) => uwg(['check', dir]).out.split('\n').filter((l) => /G11:/.test(l));
const fresh = (slug) => ({ version: 4, currentStep: slug, approvals: {} });
const fails = (l, re) => assert.ok(l.some((x) => /^FAIL:/.test(x) && re.test(x)), l.join('\n') || '(no G11 line)');

test('3 refs pass', () => { assert.deepStrictEqual(g11(proj(rules(row('discovery')), fresh('discovery'))), []); });
test('2 refs fail', () => { fails(g11(proj(rules(row('discovery', ['https://a.example', 'https://b.example'])), fresh('discovery'))), /has 2 distinct URL\(s\)/); });
test('duplicate URLs fail', () => { fails(g11(proj(rules(row('discovery', ['https://a.example', 'https://a.example', 'https://a.example'])), fresh('discovery'))), /has 1 distinct URL\(s\)/); });
test('notes required', () => { fails(g11(proj(rules(row('discovery', undefined, false)), fresh('discovery'))), /has 0 distinct URL\(s\)/); });
test('wrong step row fails', () => { fails(g11(proj(rules(row('brand-kits')), fresh('page-comps'))), /no reference row for page-comps/); });
test('no rules fresh fails', () => {
  const dir = proj(null, fresh('discovery')); const r = uwg(['check', dir]);
  fails(r.out.split('\n').filter((l) => /G11:/.test(l)), /no PROJECT-RULES\.md/);
  assert.match(r.out, /Start uwg-docs\/PROJECT-RULES\.md now/);
});
test('brief carries bar', () => {
  const r = row('brand-kits'); const dir = proj(rules(r), fresh('discovery')); const out = path.join(dir, 'p.md');
  assert.strictEqual(uwg(['brief', dir, '--task', path.join(dir, 'task.md'), '--step', 'brand-kits', '--out', out]).status, 0);
  const p = fs.readFileSync(out, 'utf8');
  assert.ok(p.includes('The bar for this step') && p.includes(r.replace('- **Reference work · brand-kits:** ', '')) && p.includes('Animations/Transitions'), p.slice(0, 900));
  assert.strictEqual(uwg(['brief', dir, '--task', path.join(dir, 'task.md'), '--step', 'discovery', '--out', out]).status, 0);
  assert.match(fs.readFileSync(out, 'utf8'), /The bar for this step \(PROJECT-RULES §1, Reference work · discovery\):\*\* not recorded yet/);
});

test('audit: empty row, placeholder notes, the same site twice', () => {
  // an empty row does not borrow the next step's row
  fails(g11(proj(rules(`- **Reference work · discovery:**\n${row('psychology-ia')}`), fresh('discovery'))), /no reference row for discovery/);
  fails(g11(proj(rules(row('discovery', undefined, false).replace(/(https:\/\/\w\.example)/g, '$1 (<what was studied>)')), fresh('discovery'))), /has 0 distinct URL/);
  fails(g11(proj(rules(`- **Reference work · discovery:** https://a.example (TBD) · https://b.example (type) · https://c.example (hero)`), fresh('discovery'))), /has 2 distinct URL/);
  fails(g11(proj(rules(row('discovery', ['https://a.example', 'https://a.example/', 'https://A.example'])), fresh('discovery'))), /has 1 distinct URL/);
});

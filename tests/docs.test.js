'use strict';
// Docs stay inside their budgets and match the tool: line deltas, packet law lines, step numbers, model-neutral wording.
const test = require('node:test');
const assert = require('node:assert');
const fs = require('fs');
const path = require('path');
const { uwg, mkProject, packetLawLines } = require('./helpers');

const ROOT = path.resolve(__dirname, '..');
const read = (rel) => fs.readFileSync(path.join(ROOT, rel), 'utf8');
const lineCount = (s) => s.split('\n').length - (s.endsWith('\n') ? 1 : 0); // as wc -l counts a file that ends in a newline
const S1 = 'reference/step-1-discovery.md', S4 = 'reference/step-4-brand-kits.md', S5 = 'reference/step-5-page-comps.md';
function lawLines(step, archetype) {
  const dir = mkProject({ files: { 'uwg-docs/PROJECT-RULES.md': '# Project Rules: T\n## 1. The Bar\nx\n## 3. Facts\nx\n', 'task.md': 't' }, state: { version: 4, currentStep: 'discovery', approvals: {}, archetype } });
  const out = path.join(dir, 'p.md');
  assert.strictEqual(uwg(['brief', dir, '--task', path.join(dir, 'task.md'), '--step', step, '--out', out]).status, 0);
  return packetLawLines(fs.readFileSync(out, 'utf8'));
}

test('steps 1, 4 and 5 carry roles, reference work and motion', () => {
  assert.match(read(S1), /\*\*Roles \(who designs, codes, critiques/); assert.match(read(S1), /Reference work · discovery/);
  assert.match(read(S4), /\*\*Reference work · brand-kits\*\*/);
  assert.match(read(S5), /^7\. \*\*Motion is designed in the comp:\*\*/m); assert.match(read(S5), /Reference work · page-comps/);
});
test('step numbers follow the 8 steps', () => {
  for (const rel of [S4, S5]) for (const l of read(rel).split('\n')) assert.ok(!/Step 6 \(?Build|Step 6 Build/.test(l), `${rel}: ${l.slice(0, 120)}`);
  assert.match(read(S4), /Step 6 \(Design System\) and Step 7 \(Build\)/); assert.match(read(S5), /into Step 6 Design System/);
});
test('steps 1, 4 and 5 name no model and no Designers line', () => {
  for (const rel of [S1, S4, S5]) { assert.doesNotMatch(read(rel), /\b(claude|codex|gemini)\b/i, rel); assert.doesNotMatch(read(rel), /"Designers" line/, rel); }
});
test('rows written as Step 1 shows them satisfy G10 and G11', () => {
  const s1 = read(S1);
  const roles = s1.match(/Roles line \(`([^`]+)`\)/)[1].replace('design: …', 'design: Model A').replace('code: …', 'code: Model B').replace('critique: …', 'critique: Model C').replace('images only: …', 'images only: Model D').replace('<their words>', 'A designs').replace('<date>', '2026-12-15');
  const row = s1.match(/`(- \*\*Reference work · discovery:\*\*[^`]+)`/)[1].replace('discovery', 'brand-kits').replace(' · …', '');
  const refs = [1, 2, 3].map((n) => row.split(':** ')[1].replace('<url>', `https://ref${n}.example/`).replace('<what was studied>', 'the type scale')).join(' · ');
  const dir = mkProject({ files: { 'uwg-docs/PROJECT-RULES.md': `# Project Rules: T\n## 1. The Bar\n${row.split(':** ')[0]}:** ${refs}\n## 6. Decisions\n- **Roles:** ${roles}\n` }, state: { version: 4, currentStep: 'brand-kits', approvals: {}, archetype: '3' } });
  assert.doesNotMatch(uwg(['check', dir]).out, /G1[01]:/);
});

// Build-standards.md
const BS = 'reference/build-standards.md';
const bsItems = () => read(BS).split(/^(?=\d+\. \*\*)/m).slice(1);
test('build-standards: cap, 20 items, a source each', () => {
  const t = read(BS); assert.ok(lineCount(t) <= 90, `${lineCount(t)} lines`);
  assert.strictEqual(bsItems().map((i) => parseInt(i, 10)).join(), Array.from({ length: 20 }, (_, i) => i + 1).join());
  for (const i of bsItems()) assert.match(i, /Source: .*(https:\/\/|impeccable\/reference\/[\w-]+\.md|patterns\/0\d)/, i.split('\n')[0]);
  assert.doesNotMatch(t, /—/); assert.doesNotMatch(t, /\b(claude|codex|gemini)\b/i);
});
test('build-standards: the JS budget and the check: contents match the gates', () => {
  const { JS_BUDGET_KB } = require('./helpers').loadInternals(); const it = bsItems();
  assert.strictEqual(Number(it[7].match(/(\d+) KB gzipped/)[1]), JS_BUDGET_KB);
  assert.ok(it[11].replace(/\s+/g, ' ').includes('typecheck, lint, unit and interaction tests, axe a11y at error level, visual regression, build, budgets, dependency audit, secret scan'));
});
// The build and launch playbooks and the patterns point to build-standards.md
const S7 = 'reference/step-7-build-plumbing.md', S8 = 'reference/step-8-polish-launch.md';
const docs = () => ['reference', 'patterns'].flatMap((d) => fs.readdirSync(path.join(ROOT, d)).filter((f) => f.endsWith('.md')).map((f) => `${d}/${f}`));
test('budget numbers live only in build-standards.md', () => {
  const re = /LCP\s*[≤<]=?\s*2\.5|INP\s*[≤<]=?\s*200|CLS\s*[≤<]=?\s*0\.1|TTFB\s*[≤<]=?\s*0\.8|60\s?KB/;
  const hits = docs().filter((f) => f !== BS).flatMap((f) => read(f).split('\n').flatMap((l, i) => (re.test(l) ? [`${f}:${i + 1}`] : [])));
  assert.deepStrictEqual(hits, []); assert.match(read(BS), re);
});
test('build playbook: cap, role, inventory, standards', () => {
  const t = read(S7); assert.ok(lineCount(t) <= 31, `${lineCount(t)} lines`);
  for (const re of [/^# Step 7: /, /reference\/build-standards\.md/, /DESIGN-SYSTEM\.md/, /under `code:` on the PROJECT-RULES Roles line/, /into Step 8/]) assert.match(t, re);
});
test('launch playbook: standards, reference re-check, live headers', () => {
  const t = read(S8);
  for (const re of [/^# Step 8: /, /reference\/build-standards\.md/, /curl -sI <live-url>/, /re-check the PROJECT-RULES §1 reference row for polish-launch/, /never a silent overwrite/, /re-verifies Step 7/]) assert.match(t, re);
});
test('no old step number in the playbooks and patterns', () => {
  for (const f of [S7, S8, ...docs().filter((x) => x.startsWith('patterns/'))]) assert.doesNotMatch(read(f), /Step 6/, f);
  const p4 = read('patterns/04-seo-aeo-authority.md'); assert.strictEqual(lineCount(p4), 224);
  for (const re of [/\*\*Step 7 \(Pre-Deploy Local Build\)/, /\*\*Step 8 \(Post-Deploy Live/, /UWG Step 7\/8 Pre-Ship Gate Checklist/, /Step 7 built HTML/, /Step 8 live `curl/]) assert.match(p4, re);
  assert.match(read('patterns/02-cro-psychology-copy.md'), /Step 7 validation/);
});
// Studio-mode speaks of roles and agents, never of one vendor
const SM = 'reference/studio-mode.md';
test('studio-mode: the K/C section stays sliceable and short', () => {
  const t = read(SM); const a = t.indexOf('\n### Kit and comp rounds') + 1; const b = t.indexOf('\n### Design rounds D1') + 1; assert.ok(a > 0 && b > a);
  assert.ok(lineCount(t.slice(a, b)) <= 35, `${lineCount(t.slice(a, b))} lines`);
  const dir = mkProject({ files: { 'uwg-docs/PROJECT-RULES.md': '# Project Rules: T\n## 5. Bans\n```uwg-bans\nstudio: yes\n```\n', 'task.md': 't' }, state: { version: 4, currentStep: 'brand-kits', approvals: {}, archetype: '3' } });
  for (const step of ['brand-kits', 'page-comps']) {
    const out = path.join(dir, `${step}.md`); assert.strictEqual(uwg(['brief', dir, '--task', path.join(dir, 'task.md'), '--step', step, '--out', out]).status, 0);
    const p = fs.readFileSync(out, 'utf8'); assert.ok(p.includes('# 2a. Studio rounds'), step); assert.ok(packetLawLines(p) <= 285, `${step}: ${packetLawLines(p)}`);
  }
});
test('studio-mode: runner contract, one-model studio, convergence round, slug folders', () => {
  const t = read(SM);
  for (const re of [/several independent agents of one model/, /^4\. \*\*Roles are named per project\.\*\*/m, /^### Design-system round \(Step 6: converge, never choose\)$/m, /studio\/brand-kits\/<designer>\//, /^- \*\*Input:\*\*/m, /^- \*\*Empty output:\*\*/m]) assert.match(t, re);
  assert.doesNotMatch(t, /\b(claude|codex|gemini|agy)\b/i);
});
// The entry document
const skill = () => read('SKILL.md');
const description = () => skill().match(/^description: >-\n((?: {2}.*\n)+)/m)[1].replace(/\s+/g, ' ').trim();
test('SKILL.md: length, description limit and trigger', () => {
  assert.ok(lineCount(skill()) <= 90, `${lineCount(skill())} lines`);
  const d = description(); assert.ok(d.length <= 1024, `${d.length} characters`); // the documented Agent Skills limit
  assert.match(d, /8-step/); assert.match(d, /Design System/);
  assert.match(d, /Use whenever building or rebuilding a website for .* AND get visitors to act\.$/);
});
test('SKILL.md: every relative link resolves', () => {
  const links = [...skill().matchAll(/\]\((?!https?:)([^)#]+)\)/g)].map((m) => m[1]); assert.ok(links.length >= 10);
  for (const l of links) assert.ok(fs.existsSync(path.join(ROOT, l)), l);
});
test('SKILL.md: 8 steps in order, matching uwg', () => {
  const { STEPS } = require('./helpers').loadInternals(); const rows = skill().split('\n').filter((l) => /^\| \*\*\d\*\* \|/.test(l));
  assert.strictEqual(rows.map((r) => r.match(/\d/)[0]).join(''), '12345678');
  [...STEPS].forEach((s, i) => assert.ok(rows[i].includes(`](${s.playbook})`), `${i + 1}: ${s.playbook}`));
});
test('SKILL.md: new rules in, old wording out, no model names', () => {
  const t = skill(); assert.doesNotMatch(t, /7 (mechanically )?gated|7-[Ss]tep|Designers/); assert.doesNotMatch(t, /\b(claude|codex|gemini)\b/i);
  for (const re of [/Passing gates is the floor, not the finish/, /\*\*Foundations Before Code:\*\*/, /\*\*Roles Are Named, Critics Don't Score:\*\*/, /≤285 lines\/step/, /Unresolved claims block Steps 7-8/]) assert.match(t, re);
});
test('SKILL.md names only commands uwg has', () => {
  const help = uwg(['--help']).out; for (const c of new Set([...skill().matchAll(/`uwg ([a-z-]+)/g)].map((m) => m[1]))) assert.ok(help.includes(`uwg ${c} `), c);
});
// The changelog, and the files a public skill needs
test('CHANGELOG: the newest entry matches VERSION, and every file it names exists', () => {
  const entry = read('CHANGELOG.md').split(/^## /m)[1]; assert.strictEqual(entry.slice(0, 10).replace(/-/g, '.'), read('VERSION').trim());
  for (const [, f] of entry.matchAll(/`((?:reference|patterns|scripts|tests|examples)\/[\w./-]*)`/g)) assert.ok(fs.existsSync(path.join(ROOT, f)), f);
});
test('README: every relative link resolves, and its commands exist', () => {
  const t = read('README.md'); const links = [...t.matchAll(/\]\((?!https?:|#)([^)#]+)/g)].map((m) => m[1]); assert.ok(links.length > 3); for (const l of links) assert.ok(fs.existsSync(path.join(ROOT, l)), l);
  const help = uwg(['--help']).out; for (const [, c] of t.matchAll(/`uwg ([a-z-]+)/g)) assert.ok(help.includes(`uwg ${c} `), c);
});

// ---- F4, F9, F15, F18 ----
test('review: docs match what the gates do', () => {
  assert.doesNotMatch(read('SKILL.md') + read('CHANGELOG.md') + read('README.md'), /any framework/);
  assert.match(read(S7), /remove the (?:old )?components .*DESIGN-SYSTEM(?:\.md)? §9/i);
  const tpl = read('reference/templates.md'); assert.doesNotMatch(tpl, /4-Artifact|Steps 2, 3 & 4/); assert.match(tpl, /^- \*\*Retire:\*\* </m);
});

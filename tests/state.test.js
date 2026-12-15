'use strict';
// State v4 keyed by step slug, ordering, reopen and studio folders.
const test = require('node:test');
const assert = require('node:assert');
const fs = require('fs');
const path = require('path');
const { uwg, mkProject, readState, REF_ROWS } = require('./helpers');

const appr = (n) => ({ approvedAt: `2026-12-0${n}T00:00:00.000Z`, note: `approved ${n}`, hashes: { [`uwg-docs/F${n}.md`]: `h${n}` } });
const RULES = `# Project Rules: T\n## 1. The Bar\nx\n${REF_ROWS}\n## 3. Facts\nx\n`;

test('rejects an unknown v4 step', () => {
  const dir = mkProject({ state: { version: 4, currentStep: 6, approvals: {} } });
  const r = uwg(['check', dir]);
  assert.strictEqual(r.status, 2);
  assert.match(r.out, /step "6" is not a step of this skill/);
});

test('fresh start writes v4 at discovery', () => {
  const dir = mkProject();
  const r = uwg(['start', dir]);
  assert.strictEqual(r.status, 0, r.out);
  const s = readState(dir);
  assert.strictEqual(s.version, 4);
  assert.strictEqual(s.currentStep, 'discovery');
  assert.match(r.out, /Step 1 of 8/);
});

test('advance moves by slug, and a completed project names all 8 steps', () => {
  const sec = (h) => `${h}\n${'Real confirmed content for this section, long enough. '.repeat(2)}\n`;
  const brief = ['## 1. Commercial Definition of Winning', '## 2. Six-Dimension Profile', '## 3. Acquisition Intent', '## 4. Offer Engineering', '## 5. Complete Contact Service Spec', '## 6. Risk-to-Proof & Claims Ledger', '## 7. Asset Reality & Media Plan'].map(sec).join('\n');
  const dir = mkProject({ files: { 'uwg-docs/PROJECT-RULES.md': RULES, 'uwg-docs/BUSINESS-BRIEF.md': brief, 'PRODUCT.md': 'Confirmed product truth. '.repeat(10) }, state: { version: 4, currentStep: 'discovery', approvals: {} } });
  assert.strictEqual(uwg(['approve', dir, '--note', 'ok']).status, 0);
  const r = uwg(['advance', dir]);
  assert.strictEqual(r.status, 0, r.out);
  assert.match(r.out, /ADVANCED to Step 2/);
  const s = readState(dir);
  assert.strictEqual(s.currentStep, 'psychology-ia');
  assert.ok(s.approvals.discovery);
  const done = mkProject({ state: { version: 4, currentStep: 'polish-launch', completed: true, approvals: {} } });
  assert.match(uwg(['advance', done]).out, /all 8 UWG steps/i);
});

test('reopen supersedes approvals by slug', () => {
  const approvals = { discovery: appr(1), 'psychology-ia': appr(2), 'copy-narrative': appr(3), 'brand-kits': appr(4), 'page-comps': appr(5) };
  const dir = mkProject({ state: { version: 4, currentStep: 'page-comps', approvals } });
  const r = uwg(['reopen', dir, '--step', 'brand-kits', '--reason', 'the owner: rethink the look']);
  assert.strictEqual(r.status, 0, r.out);
  const s = readState(dir);
  assert.strictEqual(s.currentStep, 'brand-kits');
  assert.deepStrictEqual(Object.keys(s.approvals), ['discovery', 'psychology-ia', 'copy-narrative']);
  assert.deepStrictEqual(s.reopenHistory[0].supersededApprovals, { 'brand-kits': appr(4), 'page-comps': appr(5) });
  assert.strictEqual(s.reopenHistory[0].from, 'page-comps');
  assert.strictEqual(s.reopenHistory[0].to, 'brand-kits');
  const bad = uwg(['reopen', dir, '--step', '9', '--reason', 'x']);
  assert.strictEqual(bad.status, 2);
  const later = uwg(['reopen', dir, '--step', 'build-plumbing', '--reason', 'x']);
  assert.strictEqual(later.status, 2);
});

test('brief by slug or number', () => {
  const dir = mkProject({ files: { 'uwg-docs/PROJECT-RULES.md': RULES, 'task.md': 'task' }, state: { version: 4, currentStep: 'discovery', approvals: {} } });
  const a = path.join(dir, 'a.md'); const b = path.join(dir, 'b.md');
  assert.strictEqual(uwg(['brief', dir, '--task', path.join(dir, 'task.md'), '--step', 'design-system', '--out', a]).status, 0);
  assert.strictEqual(uwg(['brief', dir, '--task', path.join(dir, 'task.md'), '--step', '6', '--out', b]).status, 0);
  const ha = fs.readFileSync(a, 'utf8').split('\n')[0]; const hb = fs.readFileSync(b, 'utf8').split('\n')[0];
  assert.strictEqual(ha, '# UWG BRIEF PACKET: Step 6 (Design System & Component Foundation)');
  assert.strictEqual(ha, hb);
  const r = uwg(['brief', dir, '--task', path.join(dir, 'task.md'), '--step', 'design-system']);
  assert.strictEqual(r.status, 0, r.out);
  assert.ok(fs.readdirSync(path.join(dir, 'uwg-docs', 'briefs')).some((f) => /^design-system-\d+\.md$/.test(f)));
  assert.strictEqual(uwg(['brief', dir, '--task', path.join(dir, 'task.md'), '--step', 'nope', '--out', a]).status, 2);
});

test('renamed playbooks reach the Step 7 and Step 8 packets', () => {
  const dir = mkProject({ files: { 'uwg-docs/PROJECT-RULES.md': RULES, 'task.md': 'task' }, state: { version: 4, currentStep: 'discovery', approvals: {} } });
  const skill = path.resolve(__dirname, '..');
  for (const [n, file] of [['7', 'reference/step-7-build-plumbing.md'], ['8', 'reference/step-8-polish-launch.md']]) {
    const out = path.join(dir, `p${n}.md`);
    assert.strictEqual(uwg(['brief', dir, '--task', path.join(dir, 'task.md'), '--step', n, '--out', out]).status, 0);
    const first = fs.readFileSync(path.join(skill, file), 'utf8').split('\n').find((l) => l.startsWith('#'));
    assert.ok(fs.readFileSync(out, 'utf8').includes(first), `${file} heading missing from the Step ${n} packet`);
  }
});

// ---- F3, F9, F12, F17 ----
test('F12 an unusable state file stops with a clear error, exit 2, unchanged', () => {
  const st = (o) => JSON.stringify({ version: 4, approvals: {}, ...o });
  for (const body of [st({ version: 3, currentStep: 4 }), st({ version: 7, currentStep: 'discovery' }), st({}), st({ currentStep: 'nope' }), '{"currentStep":4}', '{bad', 'null']) {
    const dir = mkProject({ files: { '.uwg/state.json': body } }); const r = uwg(['status', dir]);
    assert.strictEqual(r.status, 2, body); assert.match(r.out, /^ERROR: .*state\.json/m); assert.doesNotMatch(r.out, /\n\s+at /);
    assert.strictEqual(fs.readFileSync(path.join(dir, '.uwg/state.json'), 'utf8'), body);
  }
});
test('F17 start refuses an existing project unless told to restart', () => {
  const dir = mkProject({ state: { version: 4, currentStep: 'page-comps', approvals: { 'brand-kits': appr(4) } } }); const was = fs.readFileSync(path.join(dir, '.uwg/state.json'), 'utf8');
  const r = uwg(['start', dir]); assert.strictEqual(r.status, 2); assert.match(r.out, /--restart/); assert.strictEqual(fs.readFileSync(path.join(dir, '.uwg/state.json'), 'utf8'), was);
  assert.strictEqual(uwg(['start', dir, '--restart']).status, 0); assert.strictEqual(readState(dir).currentStep, 'discovery');
});

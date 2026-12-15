'use strict';
// The Roles line (design, code, critique, images only, chosen by), gate G10, and the role in every brief.
const test = require('node:test');
const assert = require('node:assert');
const fs = require('fs');
const path = require('path');
const { uwg, mkProject } = require('./helpers');

const FULL = '- **Roles:** design: Model A · code: Model A · critique: Model B, fresh agents of Model A · images only: none · chosen by: "use A to design and code", 2026-12-15';
const rules = (line = '') => `# Project Rules: T\n## 1. The Bar\nx\n## 3. Facts\nx\n## 6. Decisions in Force\n${line}\n`;
const proj = (line, state) => mkProject({ files: { 'uwg-docs/PROJECT-RULES.md': rules(line), 'task.md': 't' }, state });
const g10 = (out) => out.split('\n').filter((l) => /G10:/.test(l));

test('fresh brand-kits no line fails', () => {
  const l = g10(uwg(['check', proj('', { version: 4, currentStep: 'brand-kits', approvals: {} })]).out);
  assert.ok(l.some((x) => /^FAIL:\s+G10: no Roles line\./.test(x)), l.join('\n'));
});

test('fresh build no line fails', () => {
  const l = g10(uwg(['check', proj('', { version: 4, currentStep: 'build-plumbing', approvals: {} })]).out);
  assert.ok(l.some((x) => /^FAIL:\s+G10: no Roles line\./.test(x)), l.join('\n'));
});

test('full line passes, with | or ; separators too', () => {
  assert.deepStrictEqual(g10(uwg(['check', proj(FULL, { version: 4, currentStep: 'page-comps', approvals: {} })]).out), []);
  assert.deepStrictEqual(g10(uwg(['check', proj(FULL.replace(/ · /g, ' | '), { version: 4, currentStep: 'page-comps', approvals: {} })]).out), []);
  assert.deepStrictEqual(g10(uwg(['check', proj(FULL.replace(/ · /g, '; '), { version: 4, currentStep: 'page-comps', approvals: {} })]).out), []);
});

test('chosen by checked', () => {
  for (const bad of [FULL.replace('"use A to design and code", 2026-12-15', '"ok", 2026-12-15'), FULL.replace(', 2026-12-15', '')]) {
    const l = g10(uwg(['check', proj(bad, { version: 4, currentStep: 'brand-kits', approvals: {} })]).out);
    assert.ok(l.some((x) => /^FAIL:.*lacks chosen by/.test(x)), l.join('\n'));
  }
});

test('placeholder rejected', () => {
  const l = g10(uwg(['check', proj(FULL.replace('code: Model A', 'code: <models or agents>'), { version: 4, currentStep: 'brand-kits', approvals: {} })]).out);
  assert.ok(l.some((x) => /^FAIL:.*lacks code\b/.test(x)), l.join('\n'));
});

test('brief states role, --role override, --role invalid', () => {
  const dir = proj(FULL, { version: 4, currentStep: 'discovery', approvals: {} });
  const out = path.join(dir, 'p.md'); const task = path.join(dir, 'task.md');
  assert.strictEqual(uwg(['brief', dir, '--task', task, '--step', 'page-comps', '--out', out]).status, 0);
  let p = fs.readFileSync(out, 'utf8');
  assert.ok(p.includes('**Your role:** design') && p.includes(FULL.replace('- **Roles:** ', '')), p.slice(0, 600));
  for (const [step, role] of [['brand-kits', 'design'], ['design-system', 'design'], ['build-plumbing', 'code'], ['polish-launch', 'critique']]) {
    assert.strictEqual(uwg(['brief', dir, '--task', task, '--step', step, '--out', out]).status, 0);
    assert.ok(fs.readFileSync(out, 'utf8').includes(`**Your role:** ${role}`), step);
  }
  assert.strictEqual(uwg(['brief', dir, '--task', task, '--step', 'page-comps', '--role', 'code', '--out', out]).status, 0);
  assert.ok(fs.readFileSync(out, 'utf8').includes('**Your role:** code'));
  const bad = uwg(['brief', dir, '--task', task, '--step', 'page-comps', '--role', 'painter', '--out', out]);
  assert.strictEqual(bad.status, 2); assert.match(bad.out, /--role must be one of design, code, critique, images only/);
});

test('status prints the Roles line or a reminder', () => {
  assert.match(uwg(['status', proj(FULL, { version: 4, currentStep: 'discovery', approvals: {} })]).out, /Roles:\s+design: Model A/);
  assert.match(uwg(['status', proj('', { version: 4, currentStep: 'discovery', approvals: {} })]).out, /Roles: not recorded yet/);
});

test('audit: parser edge cases', () => {
  const at = (line) => g10(uwg(['check', proj(line, { version: 4, currentStep: 'brand-kits', approvals: {} })]).out);
  // an empty Roles line does not swallow the next line
  const empty = proj('- **Roles:**\n- **Brand kit:** kit B', { version: 4, currentStep: 'discovery', approvals: {} });
  assert.doesNotMatch(uwg(['status', empty]).out, /Roles:\s+- \*\*Brand kit/);
  // ; or | inside the user's quoted words or a value does not split it
  assert.deepStrictEqual(at(FULL.replace('"use A to design and code"', '"A designs; B codes"').replace('critique: Model B, fresh agents of Model A', 'critique: Model B; fresh agents')), []);
  // none only for images only; filler and unclosed placeholders are unset
  assert.ok(at(FULL.replace('code: Model A', 'code: none')).some((x) => /lacks code\b/.test(x)));
  for (const v of ['TBD', '??', '...', '<Model A or B']) assert.ok(at(FULL.replace('critique: Model B, fresh agents of Model A', `critique: ${v}`)).some((x) => /lacks critique\b/.test(x)), v);
});

test('audit: every packet from brand-kits on states the role, even with no Roles line; --role needs a value', () => {
  const dir = proj('', { version: 4, currentStep: 'discovery', approvals: {} });
  const out = path.join(dir, 'p.md'); const task = path.join(dir, 'task.md');
  assert.strictEqual(uwg(['brief', dir, '--task', task, '--step', 'page-comps', '--out', out]).status, 0);
  assert.match(fs.readFileSync(out, 'utf8'), /\*\*Your role:\*\* design\. \*\*Roles:\*\* not recorded yet/);
  assert.strictEqual(uwg(['brief', dir, '--task', task, '--step', 'page-comps', '--out', out, '--role']).status, 2);
});

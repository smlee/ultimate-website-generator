'use strict';
// What UWG says when something it relies on is missing: a browser for screenshots, and the Impeccable skill.
const test = require('node:test');
const assert = require('node:assert');
const fs = require('fs');
const path = require('path');
const { spawnSync } = require('child_process');
const { uwg, mkProject } = require('./helpers');

test('capture without a browser says what to install, and writes no review page', () => {
  const dir = mkProject({ files: { 'uwg-docs/comps/index.html': '<h1>x</h1>' }, state: { version: 4, currentStep: 'page-comps', approvals: {} } });
  const r = uwg(['capture', dir, path.join(dir, 'uwg-docs/comps/index.html')], { env: { ...process.env, UWG_CHROME: '/nonexistent/chrome' } });
  assert.strictEqual(r.status, 2); assert.match(r.out, /no Chrome or Chromium found\. Install Google Chrome, or run `npx playwright install chromium`, or set UWG_CHROME/); assert.ok(!fs.existsSync(path.join(dir, 'uwg-docs/review-page-comps.html')));
});
test('without Impeccable, status and the design briefs say how to install it and how to go on; with it, they say nothing', () => {
  const home = mkProject({}); const skill = path.join(mkProject({}), 'uwg'); // a copy of the skill with nothing beside it
  for (const d of ['scripts', 'reference', 'patterns', 'VERSION']) fs.cpSync(path.join(__dirname, '..', d), path.join(skill, d), { recursive: true });
  const dir = mkProject({ files: { 'uwg-docs/PROJECT-RULES.md': '# Project Rules: T\n', 'task.md': 't' }, state: { version: 4, currentStep: 'discovery', approvals: {} } });
  const run = (...args) => { const r = spawnSync(process.execPath, [path.join(skill, 'scripts/uwg'), ...args], { encoding: 'utf8', env: { ...process.env, HOME: home, USERPROFILE: home } }); assert.strictEqual(r.status, 0, r.stdout + r.stderr); return r.stdout; };
  const packet = (step) => { const out = path.join(dir, 'p.md'); run('brief', dir, '--task', path.join(dir, 'task.md'), '--step', step, '--out', out); return fs.readFileSync(out, 'utf8'); };
  const note = /Impeccable.*was not found.*`npx impeccable install`.*UWG still works without it/;
  assert.match(run('status', dir), note); assert.match(packet('brand-kits'), note); assert.doesNotMatch(packet('discovery'), note);
  for (const at of [path.join(home, '.agents/skills/impeccable'), path.join(dir, '.claude/skills/impeccable'), path.join(skill, '../impeccable')]) {
    fs.mkdirSync(at, { recursive: true }); fs.writeFileSync(path.join(at, 'SKILL.md'), 'x'); const st = run('status', dir); assert.doesNotMatch(st, note); assert.ok(st.includes(`Impeccable:  ${path.resolve(at)}`), st); assert.doesNotMatch(packet('brand-kits'), note); fs.rmSync(at, { recursive: true });
  }
});

test('REQUIREMENTS.md has no minimum number of rows, only no empty list', () => {
  const at = (n) => uwg(['check', mkProject({ files: { 'uwg-docs/REQUIREMENTS.md': `# R\n${Array.from({ length: n }, (_, i) => `| ${i + 1} | need | source | Home | test |`).join('\n')}\n`, 'uwg-docs/EXPERIENCE-CONTRACT.md': '# C\n' }, state: { version: 4, currentStep: 'psychology-ia', approvals: {} } })]).out;
  assert.doesNotMatch(at(3), /REQUIREMENTS\.md/); assert.match(at(0), /REQUIREMENTS\.md has no numbered requirement rows/);
});
test('status without an archetype says when it is set', () => {
  const dir = mkProject({}); assert.match(uwg(['start', dir]).out, /Archetype: {3}not set yet.*uwg set-archetype/);
});
test('measure.mjs reports the status and the final address, and flags pages that are not data', { timeout: 120000 }, async () => {
  const text = 'A bicycle workshop with real words on its page. '.repeat(10);
  const pages = { '/ok': [200, `<h1>Shop</h1><p>${text}</p><a href="tel:1">call</a><a href="tel:1" style="display:none">call</a>`], '/denied': [403, `<h1>Denied</h1><p>${text}</p>`], '/wall': [200, '<title>Just a moment...</title><h1>Performing security verification</h1><p>This site checks every visitor.</p>'], '/empty': [200, '<div></div>'] };
  const srv = require('http').createServer((q, s) => { if (q.url === '/moved') return s.writeHead(302, { location: '/ok' }).end(); const [c, b] = pages[q.url] || [404, 'no']; s.writeHead(c, { 'content-type': 'text/html' }).end(`<!doctype html><body>${b}`); }); await new Promise((r) => srv.listen(0, '127.0.0.1', r)); const base = `http://127.0.0.1:${srv.address().port}`;
  const run = (u) => new Promise((r) => require('child_process').execFile(process.execPath, [path.join(__dirname, '../scripts/studio/measure.mjs'), u], (e, out) => r({ ...JSON.parse(out), code: e ? e.code : 0 })));
  const [ok, moved, denied, wall, empty, dead] = await Promise.all([...['/ok', '/moved', '/denied', '/wall', '/empty'].map((p) => run(base + p)), run('http://127.0.0.1:1/')]); srv.close();
  assert.deepStrictEqual([ok.status, ok.failed, ok.finalUrl, ok.tel, ok.code], [200, null, `${base}/ok`, 1, 0]); assert.strictEqual(moved.finalUrl, `${base}/ok`); assert.strictEqual(moved.failed, null);
  assert.deepStrictEqual([denied.status, denied.failed], [403, 'HTTP 403']); assert.match(wall.failed, /block or challenge page/); assert.match(empty.failed, /almost no text/); assert.match(dead.failed, /ERR_/); for (const x of [denied, wall, empty, dead]) assert.strictEqual(x.code, 1);
});

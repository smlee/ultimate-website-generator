'use strict';
// `uwg lint` shows progress and leaves no helper server behind, however it ends. Needs Chrome and /proc (Linux).
const test = require('node:test');
const assert = require('node:assert');
const fs = require('fs');
const path = require('path');
const { spawn } = require('child_process');
const { UWG, uwg, mkProject } = require('./helpers');

const page = '<!doctype html><html lang="en"><head><title>x</title></head><body><main><h1>x</h1><a href="?lang=en">EN</a> <a href="?lang=ko">KO</a> <a href="tel:+15550100199" style="display:block;font-size:40px">Call</a></main></body></html>';
const servers = (root) => fs.readdirSync('/proc').filter((p) => /^\d+$/.test(p)).filter((p) => { try { const c = fs.readFileSync(`/proc/${p}/cmdline`, 'utf8'); return c.includes('createServer') && c.includes(root); } catch { return false; } });
const until = async (f, ms) => { const end = performance.now() + ms; while (performance.now() < end) { if (f()) return true; await new Promise((r) => setTimeout(r, 100)); } return false; }; // a steady clock: the system one can jump (WSL corrects it)

test('F16 progress per page, and no server survives a normal end, SIGTERM or SIGKILL', { skip: process.platform !== 'linux' }, async () => {
  for (const signal of [null, 'SIGTERM', 'SIGKILL']) {
    const dir = mkProject({ state: { version: 4, currentStep: 'page-comps', approvals: {} }, files: { 'uwg-docs/PROJECT-RULES.md': '# Project Rules: L\n```uwg-bans\ncall-first: yes\n```\n', 'uwg-docs/comps/a.html': page, 'uwg-docs/comps/b.html': page } });
    const c = spawn(process.execPath, [UWG, 'lint', dir]); let out = ''; c.stdout.on('data', (d) => { out += d; }); c.stderr.on('data', (d) => { out += d; });
    const done = new Promise((r) => c.on('close', r));
    assert.ok(await until(() => servers(dir).length, 60000), `no helper server was started\n${out}`);
    if (signal) c.kill(signal);
    await done;
    assert.match(out, /1\/2 .*a\.html/); if (!signal) assert.match(out, /2\/2 .*b\.html/);
    assert.ok(await until(() => !servers(dir).length, 5000), `${signal || 'normal end'}: a helper server is still running`);
  }
});

test('N1 a built Next.js page is audited and captured with the styles the site serves', { skip: process.platform !== 'linux' }, () => {
  const build = (css) => mkProject({ state: { version: 4, currentStep: 'build-plumbing', approvals: {}, buildTarget: '.next/server/app' }, files: {
    'uwg-docs/PROJECT-RULES.md': '# Project Rules: L\n```uwg-bans\nfull-bleed-media: yes\n```\n', '.next/static/chunks/a.css': css, 'public/p.svg': '<svg xmlns="http://www.w3.org/2000/svg" width="900" height="900"><rect width="900" height="900"/></svg>',
    '.next/server/app/en.html': '<!doctype html><html lang="en"><head><link rel="stylesheet" href="/_next/static/chunks/a.css"></head><body><main><h1>x</h1><img alt="x" src="/_next/image?url=%2Fp.svg&amp;w=900&amp;q=75"></main></body></html>' } });
  const FULL = 'body{margin:0}img{display:block;width:100vw;height:400px}';
  const good = build(FULL); assert.doesNotMatch(uwg(['check', good]).out, /overflow|photo |could not run/);
  const bad = uwg(['check', build('img{width:50vw;height:400px}main{width:3000px}')]).out; assert.match(bad, /en\.html: horizontal overflow/); assert.match(bad, /photo .* fills 50%/); // the image itself loads
  const r = uwg(['capture', good, path.join(good, '.next/server/app/en.html')]); assert.strictEqual(r.status, 0, r.out);
  assert.ok(fs.statSync(path.join(good, 'uwg-docs/renders/en.desktop.png')).size > 1000);
});

test('N8 a killed lint takes its layout audit and browser with it', { skip: process.platform !== 'linux' }, async () => {
  const stat = (p) => { const s = fs.readFileSync(`/proc/${p}/stat`, 'utf8'); return +s.slice(s.lastIndexOf(')') + 2).split(' ')[1]; };
  const below = (top) => { const kids = new Map(); for (const p of fs.readdirSync('/proc').filter((x) => /^\d+$/.test(x))) { try { const pp = stat(p); kids.set(pp, [...(kids.get(pp) || []), +p]); } catch {} } const out = []; const go = (p) => { for (const k of kids.get(p) || []) { out.push(k); go(k); } }; go(top); return out; };
  const alive = (p) => { try { return fs.readFileSync(`/proc/${p}/stat`, 'utf8').split(') ').pop()[0] !== 'Z'; } catch { return false; } };
  for (const signal of ['SIGTERM', 'SIGKILL']) {
    const dir = mkProject({ state: { version: 4, currentStep: 'page-comps', approvals: {} }, files: { 'uwg-docs/PROJECT-RULES.md': '# Project Rules: L\n```uwg-bans\ncall-first: yes\n```\n', 'uwg-docs/comps/a.html': page } });
    const c = spawn(process.execPath, [UWG, 'lint', dir], { stdio: 'ignore' }); const done = new Promise((r) => c.on('close', r));
    assert.ok(await until(() => below(c.pid).length >= 3, 30000), 'no browser was started');
    await new Promise((r) => setTimeout(r, 1500)); const family = below(c.pid); c.kill(signal); await done;
    assert.ok(await until(() => !family.some(alive), 2000), `${signal}: still running ${family.filter(alive)}`);
  }
});

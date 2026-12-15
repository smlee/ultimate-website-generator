'use strict';
// One walker, one screenshot check, one approvalDrift, the new uwg-bans keys, and the capture kinds.
const test = require('node:test');
const assert = require('node:assert');
const fs = require('fs');
const path = require('path');
const { uwg, mkProject, fakeShots, loadInternals, REF_ROWS } = require('./helpers');

const KIT_ELEMENTS = ['wordmark', 'color', 'type', 'photo', 'material', 'voice', 'home-desktop', 'home-phone', 'signature'];
const RULES = `# Project Rules: T\n## 1. The Bar\nReference work and the bar for this project, long enough to count.\n${REF_ROWS}\n## 2. Source-of-Truth Precedence\nOwner words first, then primary documents, long enough.\n## 3. Facts\nOnly facts from primary sources are used anywhere here.\n## 4. Taste\nQuiet, exact and warm; long enough to count as real.\n## 5. Bans\n\`\`\`uwg-bans\nfonts: Comic Sans\n\`\`\`\nBans are listed in the block above, long enough.\n## 6. Decisions in Force\n- **Roles:** design: Model A · code: Model A · critique: Model B · images only: none · chosen by: \"Model A designs and codes\", 2026-12-15\n## 7. Structure\nHome, about and contact pages, long enough to count here.\n`;
const kitHtml = (tag) => `<!doctype html><html lang="en"><head><style>@media (prefers-reduced-motion: reduce){*{animation:none}}</style></head><body>${KIT_ELEMENTS.map((e) => `<section data-kit="${e}">${e} ${tag} ${'real board copy and specs '.repeat(4)}</section>`).join('')}</body></html>`;
const BK = '# Brand Kit\n## 1. Selected Direction & Demographic Calibration\nFeeling Rationale: every token ties to the feelings; Quality Prototype evidence is cited for each.\n## 2. Wordmark, Monogram & Usage Rules\nWordmark set in the display face with generous tracking and clear space.\n## 3. Proportional Color System\nInk #111111 at 60 percent, paper #fafafa at 30 percent, accent 10 percent.\n## 4. Typography\nOne serif for display and one sans for text, both licensed and hosted.\n## 5. Photography Physics\nNatural window light, real rooms, no stock, warm white balance throughout.\n';

const kit = (dir, x) => path.join(dir, `uwg-docs/brand-kits/brand-kit-${x}.html`);
function kitProject() {
  const files = { 'uwg-docs/PROJECT-RULES.md': RULES, 'uwg-docs/BRAND-KIT.md': BK };
  for (const x of ['a', 'b']) files[`uwg-docs/brand-kits/brand-kit-${x}.html`] = kitHtml(x);
  const dir = mkProject({ files, state: { version: 4, currentStep: 'brand-kits', approvals: {} } });
  for (const x of ['a', 'b']) fakeShots(kit(dir, x), { desktop: [2880, 40] });
  return dir;
}

test('a kit needs both screenshots; whether they are current is for the agent to see to', () => {
  const dir = kitProject(); fs.appendFileSync(kit(dir, 'a'), ' '); fs.writeFileSync(path.join(dir, 'uwg-docs/brand-kits/.renders.json'), '{"brand-kit-a.desktop.png":{"html":"x","png":"old"}}'); // an older project's records are ignored
  const ok = uwg(['check', dir]); assert.strictEqual(ok.status, 0, ok.out); assert.doesNotMatch(ok.out, /WARN/);
  fs.rmSync(kit(dir, 'a').replace('.html', '.phone.png'));
  const r = uwg(['check', dir]); assert.strictEqual(r.status, 2); assert.match(r.out, /brand-kit-a\.html: no phone screenshot \(run `uwg capture <dir> uwg-docs\/brand-kits\/brand-kit-a\.html`\)\. See reference\/step-4-brand-kits\.md §2/);
});
test('two boards with the same HTML count once', () => {
  const dir = kitProject(); fs.copyFileSync(kit(dir, 'a'), kit(dir, 'b')); assert.match(uwg(['check', dir]).out, /brand-kit-b\.html is identical to brand-kit-a\.html/);
});

test('kit board too narrow names the fix', () => {
  const dir = kitProject();
  fakeShots(kit(dir, 'b'), { desktop: [1200, 60] });
  const r = uwg(['check', dir]);
  assert.match(r.out, /brand-kit-b\.desktop\.png is 1200×60px; the desktop screenshot must be 2880px wide \(1440 CSS px at 2x\)/);
});

function compProject(phoneWidth) {
  const page = `<!doctype html><html lang="en"><body><main><h1>Home</h1><p>${'real copy '.repeat(40)}</p></main></body></html>`;
  const dir = mkProject({ files: { 'uwg-docs/PROJECT-RULES.md': RULES, 'uwg-docs/comps/index.html': page }, state: { version: 4, currentStep: 'page-comps', approvals: {} } });
  fakeShots(path.join(dir, 'uwg-docs/comps/index.html'), { phone: [phoneWidth, 1440] });
  return dir;
}

test('comp phone too narrow', () => {
  const r = uwg(['check', compProject(300)]);
  assert.match(r.out, /Page index\.html: index\.phone\.png is 300×1440px; the phone screenshot must be 360–430 CSS px wide/);
});

test('advance drift and added', () => {
  const dir = kitProject();
  assert.strictEqual(uwg(['approve', dir, '--note', 'owner chose a']).status, 0);
  fs.appendFileSync(path.join(dir, 'uwg-docs/BRAND-KIT.md'), '\nmore\n');
  let r = uwg(['advance', dir]);
  assert.strictEqual(r.status, 2);
  assert.match(r.out, /BLOCKED: Approved artifact\(s\) changed after approval \(uwg-docs\/BRAND-KIT\.md\)/);
  const d2 = kitProject();
  assert.strictEqual(uwg(['approve', d2, '--note', 'owner chose a']).status, 0);
  fs.writeFileSync(path.join(d2, 'uwg-docs/brand-kits/brand-kit-c.html'), kitHtml('c'));
  fakeShots(kit(d2, 'c'), { desktop: [2880, 40] });
  r = uwg(['advance', d2]);
  assert.match(r.out, /brand-kit-c\.html \(added\)/);
});

test('a new screenshot leaves an approval alone, a changed design does not', () => {
  const dir = kitProject(); assert.strictEqual(uwg(['approve', dir, '--note', 'owner chose a']).status, 0); fakeShots(kit(dir, 'a'), { desktop: [2880, 44] });
  const ok = uwg(['advance', dir]); assert.strictEqual(ok.status, 0, ok.out);
  const d2 = kitProject(); assert.strictEqual(uwg(['approve', d2, '--note', 'owner chose a']).status, 0); fs.appendFileSync(kit(d2, 'a'), ' ');
  assert.match(uwg(['advance', d2]).out, /changed after approval \(uwg-docs\/brand-kits\/brand-kit-a\.html\)/);
});
test('an approval covers every page and stylesheet in the step\'s folder', () => {
  const at = (dir, f) => path.join(dir, 'uwg-docs/brand-kits', f); const edit = (f) => { const dir = kitProject(); fs.mkdirSync(at(dir, 'css')); fs.writeFileSync(at(dir, 'css/kit.css'), 'a{}'); fs.writeFileSync(at(dir, 'parts.html'), 'x'); assert.strictEqual(uwg(['approve', dir, '--note', 'owner chose a']).status, 0); if (f) fs.appendFileSync(at(dir, f), ' '); return uwg(['advance', dir]); };
  const ok = edit(); assert.strictEqual(ok.status, 0, ok.out); assert.strictEqual(edit('notes.txt').status, 0); // must pass
  for (const f of ['css/kit.css', 'parts.html']) assert.ok(edit(f).out.includes(`changed after approval (uwg-docs/brand-kits/${f})`), f);
  assert.ok(edit('css/new.css').out.includes('uwg-docs/brand-kits/css/new.css (added)'));
});

test('the build step audits every built page: depth 6, dotfiles and UWG work folders skipped, linked files read', () => {
  const page = '<p>x</p>';
  const files = { 'a/b/c/d/e/f/g/x.html': page, 'a/b/c/d/e/f/y6.html': page, '.hidden/y.html': page, 'node_modules/z.html': page, 'uwg-docs/w.html': page, 'p/q/r.html': page, '_qa/k.html': page, 'concepts/c.html': page, 'top.html': page };
  const dir = mkProject({ files, state: { version: 4, currentStep: 'build-plumbing', approvals: {} } });
  fs.symlinkSync(path.join(dir, 'p/q/r.html'), path.join(dir, 'link.html'));
  const seen = [...new Set([...uwg(['check', dir]).out.matchAll(/Missing <main> landmark in (\S+)/g)].map((m) => m[1]))].sort().join(', ');
  assert.strictEqual(seen, 'a/b/c/d/e/f/y6.html, link.html, p/q/r.html, top.html');
});

test('parseBans new keys', () => {
  const { parseBans } = loadInternals();
  const block = (lines) => '```uwg-bans\nfonts: Comic Sans\n' + lines + '\n```\n';
  const b = parseBans(block('check: npm run check   # full suite\nschema-vertical: Local, SaaS'));
  assert.strictEqual(b.check, 'npm run check');
  assert.deepStrictEqual([...b.schemaVertical], ['local', 'saas']);
  const n = parseBans(block(''));
  assert.strictEqual(n.check, null);
  assert.deepStrictEqual([...n.schemaVertical], []);
});

test('placeholder values are unset', () => {
  const { parseBans } = loadInternals();
  const b = parseBans('```uwg-bans\nfonts: <banned fonts>\ncheck: <the project full check command>\nschema-vertical: <local | ecommerce | saas>\nhome-words-max: <n>\n```\n');
  assert.deepStrictEqual([...b.fonts], []); assert.strictEqual(b.check, null); assert.deepStrictEqual([...b.schemaVertical], []); assert.strictEqual(b.homeWordsMax, null);
  const c = parseBans('```uwg-bans\ncheck: <the full check command>   # e.g. npm run check\n```\n');
  assert.strictEqual(c.check, null);
});

test('isUnder rejects sibling prefix', () => {
  const { isUnder } = loadInternals();
  assert.strictEqual(isUnder('/a/bc', '/a/b'), false);
  assert.strictEqual(isUnder('/a/b/c', '/a/b'), true);
  assert.strictEqual(isUnder('/a/b', '/a/b'), false);
});

test('buildRoot defaults to project', () => {
  const { buildRoot } = loadInternals();
  assert.strictEqual(buildRoot('/p', {}), '/p');
  assert.strictEqual(buildRoot('/p', { buildTarget: 'out' }), '/p/out');
});

const PAGE = (t) => `<!doctype html><html lang="en"><body><main><h1>${t}</h1><p>${'real copy for the capture '.repeat(30)}</p></main></body></html>`;

test('capture rejects other paths', () => {
  const dir = mkProject({ files: { 'x.html': PAGE('x'), 'brand-kits/brand-kit-a.html': PAGE('k') }, state: { version: 4, currentStep: 'polish-launch', approvals: {}, buildTarget: 'out' } });
  const r = uwg(['capture', dir, path.join(dir, 'x.html')]);
  assert.strictEqual(r.status, 2);
  const top = mkProject({ files: { 'brand-kits/brand-kit-a.html': PAGE('k') }, state: { version: 4, currentStep: 'polish-launch', approvals: {} } });
  assert.strictEqual(uwg(['capture', top, path.join(top, 'brand-kits/brand-kit-a.html')]).status, 2, 'a kit folder outside uwg-docs is not a built page');
  assert.match(r.out, /capture takes an existing \.html in uwg-docs\/brand-kits\/, uwg-docs\/comps\/, uwg-docs\/design-system\/ or the build target/);
});

// What the owner decides is recorded after the decision, so `check` can pass before it; `approve` and `advance` cannot.
test('kits: check passes without BRAND-KIT.md and waits for the owner; approve and advance need it', () => {
  const dir = kitProject(); const bk = path.join(dir, 'uwg-docs/BRAND-KIT.md'); fs.rmSync(bk);
  const r = uwg(['check', dir]); assert.strictEqual(r.status, 0, r.out); assert.match(r.out, /PASS: {2}Step 4: brand kits ready, waiting for the owner's choice\. Record it before `uwg approve`: Missing uwg-docs\/BRAND-KIT\.md/);
  for (const c of [['approve', dir, '--note', 'owner chose a'], ['advance', dir]]) { const b = uwg(c); assert.strictEqual(b.status, 2); assert.match(b.out, /Missing uwg-docs\/BRAND-KIT\.md/); }
  fs.writeFileSync(bk, BK); assert.match(uwg(['check', dir]).out, /Step 4 mechanical checks passed/); assert.strictEqual(uwg(['approve', dir, '--note', 'owner chose a']).status, 0);
  fs.rmSync(bk); fs.rmSync(kit(dir, 'b')); const bad = uwg(['check', dir]); assert.strictEqual(bad.status, 2); assert.match(bad.out, /1 valid brand kit/); assert.doesNotMatch(bad.out, /brand kits ready/);
});
test('comps: check passes before EXPERIENCE-CONTRACT §6 records the approved comps; approve needs it', () => {
  const dir = compProject(390); const c = path.join(dir, 'uwg-docs/EXPERIENCE-CONTRACT.md'); fs.writeFileSync(path.join(dir, 'uwg-docs/BRAND-KIT.md'), BK); fs.writeFileSync(c, '# Contract\n## 5. Register\nOne language.\n## 6. Visual Direction, Comp Approval & Media Lock\n- <Chosen concept>\n');
  const r = uwg(['check', dir]); assert.strictEqual(r.status, 0, r.out); assert.match(r.out, /PASS: {2}Step 5: website ready, waiting for the owner's approval/);
  const b = uwg(['approve', dir, '--note', 'yes']); assert.strictEqual(b.status, 2); assert.match(b.out, /EXPERIENCE-CONTRACT\.md/);
  fs.writeFileSync(c, `# Contract\n## 6. Visual Direction, Comp Approval & Media Lock\nApproved comps at 1440x820 and 390x720: uwg-docs/comps/index.html, in the direction the owner chose on the review page. ${'More. '.repeat(10)}\n`); const ok = uwg(['approve', dir, '--note', 'yes']); assert.strictEqual(ok.status, 0, ok.out);
});
test('lint --kit finds the boards itself, and no lint passes on nothing', () => {
  const dir = kitProject(); const ok = uwg(['lint', dir, '--kit']); assert.strictEqual(ok.status, 0, ok.out); assert.match(ok.out, /LINT PASSED: 2 file/);
  fs.writeFileSync(kit(dir, 'b'), kitHtml('b').replace('<style>', '<style>h1{font-family:"Comic Sans"}')); assert.match(uwg(['lint', dir, '--kit']).out, /brand-kit-b\.html: font "Comic Sans" is banned/);
  fs.rmSync(path.join(dir, 'uwg-docs/brand-kits'), { recursive: true });
  for (const a of [['--kit'], [], [kit(dir, 'zz')]]) { const r = uwg(['lint', dir, ...a]); assert.strictEqual(r.status, 2, a.join()); assert.match(r.out, /nothing to check|no such file, or it is empty/); }
});
test('a curly apostrophe in the page matches a straight one in SOURCE-DATA', () => {
  const dir = mkProject({ files: { 'uwg-docs/PROJECT-RULES.md': RULES, 'uwg-docs/SOURCE-DATA.json': JSON.stringify({ lists: [{ name: 'services', match: 'present', items: ["Children's bikes"] }] }), 'a.html': '<p>Children\u2019s bikes</p>' }, state: { version: 4, currentStep: 'page-comps', approvals: {} } });
  const r = uwg(['lint', dir, path.join(dir, 'a.html'), '--site', '--static']); assert.strictEqual(r.status, 0, r.out);
});
const SITE_PAGE = (body) => `<!doctype html><html lang="en"><body><main><h1>x</h1><p>${'real copy '.repeat(40)}</p>${body}</main></body></html>`;
test('the website of Step 5 is whole: every link between its pages opens, straight from the disk', () => {
  const dir = compProject(390); const at = (f) => path.join(dir, 'uwg-docs/comps', f); const put = (f, body) => { fs.writeFileSync(at(f), SITE_PAGE(body)); fakeShots(at(f)); };
  put('about.html', '<a href="index.html">Home</a><i id="team"></i>');
  put('index.html', '<a href="about.html#team">About</a><a href="#x">x</a><b id="x"></b><a href="?lang=ko">KO</a><a href="tel:+15550100142">Call</a><a href="https://w.test/">w</a><a href="#top">Up</a>');
  assert.doesNotMatch(uwg(['check', dir]).out, /G13/);
  put('index.html', '<a href="about.html#gone">1</a><a href="/about">2</a><a href="shop.html">3</a>');
  for (const out of [uwg(['check', dir]).out, uwg(['lint', dir, at('index.html'), at('about.html'), '--site']).out]) { for (const l of ['about.html#gone', '/about', 'shop.html']) assert.ok(out.includes(`"${l}"`), `${l}\n${out}`); }
});
test('the brand kit can still change while the website is reviewed: approving the website covers it', () => {
  const dir = kitProject(); const st = path.join(dir, '.uwg/state.json'); const read = () => JSON.parse(fs.readFileSync(st, 'utf8')); const I = loadInternals();
  const ok = (r) => assert.strictEqual(r.status, 0, r.out); ok(uwg(['approve', dir, '--note', 'Kit A'])); const was = read().approvals['brand-kits'];
  const site = compProject(390); fs.cpSync(path.join(site, 'uwg-docs/comps'), path.join(dir, 'uwg-docs/comps'), { recursive: true });
  fs.writeFileSync(path.join(dir, 'uwg-docs/EXPERIENCE-CONTRACT.md'), `# C\n## 6. Visual Direction, Comp Approval & Media Lock\nReviewed on desktop and at 390x720 on mobile. ${'The owner liked the page. '.repeat(6)}\n`);
  fs.writeFileSync(st, JSON.stringify({ ...read(), currentStep: 'page-comps' })); fs.appendFileSync(kit(dir, 'a'), '<!-- calmer buttons -->');
  ok(uwg(['approve', dir, '--note', 'Website approved, calmer buttons'])); const now = read().approvals['brand-kits'];
  assert.notDeepStrictEqual(now.hashes, was.hashes); assert.match(now.note, /^Kit A; changed during the website review: Website approved, calmer buttons$/);
  assert.strictEqual([...I.approvalDrift(dir, I.stepBySlug('brand-kits'), now)].length, 0);
  fs.writeFileSync(kit(dir, 'a'), '<h1>broken kit</h1>'); const bad = uwg(['approve', dir, '--note', 'again']); assert.strictEqual(bad.status, 2); assert.match(bad.out, /brand-kit-a\.html/);
});

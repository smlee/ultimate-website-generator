'use strict';
// `uwg capture`: one desktop and one phone screenshot of each page, and the review page that shows them to the owner. Below: the local server and the browser it uses.
const test = require('node:test');
const assert = require('node:assert');
const fs = require('fs');
const path = require('path');
const { uwg, mkProject, mkPng, loadInternals } = require('./helpers');

const I = loadInternals();
const capture = (dir, ...pages) => { const r = uwg(['capture', dir, ...pages.map((p) => path.join(dir, p))], { timeout: 300000 }); assert.strictEqual(r.status, 0, r.out); return r.out; };
const project = (files, step, buildTarget) => mkProject({ files, state: { version: 4, currentStep: step, approvals: {}, ...(buildTarget ? { buildTarget } : {}) } });
const C = 'uwg-docs/comps/';

const design = (title, idea, color) => `<!doctype html><html lang="en"><head><meta name="viewport" content="width=device-width"><title>${title}</title>${idea}</head><body style="background:${color}"><h1>x</h1></body></html>`;
test('capture takes both screenshots of every design and puts them side by side on one page that needs no server', { timeout: 300000 }, () => {
  const K = 'uwg-docs/brand-kits/'; const dir = project({ [`${K}brand-kit-a.html`]: design('Paper &amp; <i>Clay</i>', '<meta name="uwg-idea" content="Warm &quot;paper&quot; <b>">', 'tan'), [`${K}brand-kit-b.html`]: design('', '', 'navy') }, 'brand-kits');
  const out = capture(dir, `${K}brand-kit-a.html`, `${K}brand-kit-b.html`); const at = path.join(dir, 'uwg-docs/review-brand-kits.html'); const html = fs.readFileSync(at, 'utf8'); const tags = I.readHtml(html);
  for (const x of ['a', 'b']) { assert.strictEqual(I.imageSize(path.join(dir, K, `brand-kit-${x}.desktop.png`)).width, 2880); assert.strictEqual(I.imageSize(path.join(dir, K, `brand-kit-${x}.phone.png`)).width, 780); }
  const refs = tags.flatMap((t) => [t.attrs.src, t.attrs.href]).filter(Boolean);
  for (const f of ['a.desktop.png', 'a.phone.png', 'a.html', 'b.desktop.png', 'b.phone.png', 'b.html']) assert.ok(refs.includes(`brand-kits/brand-kit-${f}`), f);
  for (const r of refs) assert.ok(!/^(?:\/|[a-z]+:)|\.\./i.test(r) && fs.existsSync(path.resolve(path.dirname(at), r)), r); // inside uwg-docs, and there
  assert.ok(!/<script/i.test(html) && !html.includes('<b>') && !html.includes('<i>')); const text = I.visibleText(tags);
  assert.ok(text.includes('Paper &amp; &lt;i&gt;Clay&lt;/i&gt;') && text.includes('Warm &quot;paper&quot; &lt;b&gt;') && text.includes('brand-kit-b'), text); // the name falls back to the file's
  assert.match(out, /REVIEW: +uwg-docs\/review-brand-kits\.html \(2 designs\)/); assert.match(out, /WARN: .*brand-kit-b\.html.*uwg-idea/); assert.doesNotMatch(out, /WARN: .*brand-kit-a/);
  assert.ok(!fs.existsSync(path.join(dir, K, '.renders.json')));
});
const JARGON = /\b(?:comps?|tokens?|signature move|studio round|archetype|[KC][1-3])\b/i; // words the person reviewing should never have to look up
test('the review pages explain themselves: first the brand kits, then the website, in plain words', { timeout: 300000 }, () => {
  const K = 'uwg-docs/brand-kits/'; const idea = '<meta name="uwg-idea" content="Warm">';
  const dir = project({ [`${K}brand-kit-a.html`]: design('Kit A', idea, 'tan'), [`${K}brand-kit-b.html`]: design('Kit B', idea, 'navy'), [`${C}index.html`]: design('Shop', idea, 'tan'), [`${C}about.html`]: design('About', idea, 'tan') }, 'page-comps');
  capture(dir, `${K}brand-kit-a.html`, `${K}brand-kit-b.html`); capture(dir, `${C}about.html`, `${C}index.html`);
  const page = (s) => { const html = fs.readFileSync(path.join(dir, `uwg-docs/review-${s}.html`), 'utf8'); return { html, text: I.visibleText(I.readHtml(html)), links: [...html.matchAll(/<a href="([^"]+)" target="_blank">([^<]+)</g)].map((m) => [m[1], m[2]]) }; };
  const kits = page('brand-kits'); assert.strictEqual(kits.html.match(/<h2>This is your brand kit<\/h2>/g).length, 2); assert.match(kits.text, /logo, colors, type, buttons and motion your website will be made from/);
  for (const q of [/Which one do you like/, /What don't you like/, /take from another one/, /Mixing is fine/]) assert.match(kits.text, q); assert.doesNotMatch(kits.text, /This is your website/);
  assert.deepStrictEqual(kits.links, [['brand-kits/brand-kit-a.html', 'Open the brand kit'], ['brand-kits/brand-kit-b.html', 'Open the brand kit']]);
  const site = page('page-comps'); assert.strictEqual(site.html.match(/<h2>This is your website, made with your brand kit<\/h2>/g).length, 1); assert.deepStrictEqual(site.links, [['comps/index.html', 'Open the website']]);
  for (const q of [/confusing or hard to use/, /What's missing/, /change the brand kit/]) assert.match(site.text, q);
  for (const x of [kits, site]) assert.doesNotMatch(x.text, JARGON);
});
test('the review page belongs to the step of the design: several designers, the specimen and a built page', { timeout: 300000 }, () => {
  const P = design('T', '<meta name="description" content="What it is">', 'tan'); const S = 'uwg-docs/studio/page-comps/';
  const dir = project({ [`${S}one/index.html`]: P, [`${S}two/index.html`]: P, 'uwg-docs/design-system/index.html': P, 'out/my page/index.html': P }, 'polish-launch', 'out');
  const out = capture(dir, `${S}one/index.html`, `${S}two/index.html`, 'uwg-docs/design-system/index.html', 'out/my page/index.html'); assert.doesNotMatch(out, /WARN:/);
  const page = (step) => fs.readFileSync(path.join(dir, `uwg-docs/review-${step}.html`), 'utf8');
  for (const d of ['one', 'two']) assert.ok(page('page-comps').includes(`src="studio/page-comps/${d}/index.phone.png"`), d);
  assert.ok(page('design-system').includes('What it is')); const built = page('polish-launch');
  assert.ok(built.includes('src="renders/my%20page__index.desktop.png"') && built.includes('out/my page/index.html') && !built.includes('<a ')); // a built page lies outside uwg-docs, so it is named and not linked
  for (const step of ['page-comps', 'design-system', 'polish-launch']) assert.doesNotMatch(page(step), /\.\.\//, step); // a review tool may serve only the page's own folder
});

test('the review page shows the screenshots side by side, and stacked at full width on a phone', { timeout: 300000 }, () => {
  const dir = project({ [`${C}index.html`]: design('T', '', 'tan') }, 'page-comps'); capture(dir, `${C}index.html`); const at = path.join(dir, 'uwg-docs/review-page-comps.html'); const html = fs.readFileSync(at, 'utf8');
  const probe = `<script>const [a,b]=[...document.querySelectorAll('figure')].map(f=>f.getBoundingClientRect());const w=innerWidth;document.body.innerHTML='<div style="display:block;height:'+(b.top>=a.bottom&&a.width>w*.8&&b.width>w*.8?3000:a.top===b.top&&b.left>=a.right?2000:1000)+'px"></div>'</script>`;
  fs.writeFileSync(at, html.replace('</body>', `${probe}</body>`));
  for (const [w, want] of [[390, 3000], [699, 3000], [1000, 2000]]) { const r = require('child_process').spawnSync(process.execPath, [path.join(__dirname, '../scripts/studio/fullshot.mjs'), `file://${at}`, path.join(dir, 'r.png'), String(w), '800', '1'], { encoding: 'utf8' }); assert.strictEqual(Math.floor(JSON.parse(r.stdout).height / 1000) * 1000, want, `${w}px`); }
});
test('a built page shows the local file where it names the site\'s own full address', { timeout: 300000 }, () => {
  const own = ['https://w.test/img/a.png', '//w.test/img/a.png', '/img/a.png', 'https://www.w.test/img/a.png'];
  const dir = project({ 'out/index.html': `<!doctype html><html lang="en"><head><link rel="canonical" href="https://w.test/"></head><body><main id="m"><h1>x</h1></main><script>for(const s of ${JSON.stringify(own)}){const i=new Image();i.onload=()=>{const d=document.createElement('div');d.style.height='3000px';m.append(d)};i.src=s}</script></body></html>`, 'out/img/a.png': mkPng(9, 9) }, 'polish-launch', 'out');
  capture(dir, 'out/index.html'); assert.ok(I.imageSize(path.join(dir, 'uwg-docs/renders/index.desktop.png')).height > 12000); // each image came from the build, not from the live site
});

test('a long page with smooth scrolling and a lazy image near the end is captured, not left waiting', { timeout: 300000 }, () => {
  const dir = project({ [`${C}index.html`]: '<!doctype html><html lang="en" style="scroll-behavior:smooth"><head><meta name="viewport" content="width=device-width"></head><body><h1 style="height:12000px">x</h1><img src="a.png" loading="lazy" alt="" width="9" height="9"><img src="never.png" loading="lazy" alt="" style="display:none"></body></html>', [`${C}a.png`]: mkPng(9, 9), [`${C}never.png`]: mkPng(9, 9) }, 'page-comps');
  const start = Date.now(); capture(dir, `${C}index.html`); assert.ok(Date.now() - start < 100000); assert.ok(I.imageSize(path.join(dir, C, 'index.phone.png')).height > 12000);
});

test('the capture server answers a byte range, so a video can seek as it does from a file', async () => {
  const dir = project({ 'uwg-docs/comps/v.webm': '0123456789' }, 'page-comps'); const url = I.builtUrl(dir, path.join(dir, C, 'v.webm'));
  for (const [range, status, body, head] of [[null, 200, '0123456789', null], ['bytes=2-4', 206, '234', 'bytes 2-4/10'], ['bytes=7-', 206, '789', 'bytes 7-9/10'], ['bytes=-3', 200, '0123456789', null]]) {
    const r = await fetch(url, { headers: range ? { range } : {} }); assert.deepStrictEqual([r.status, await r.text(), r.headers.get('content-range')], [status, body, head], range);
  }
});

test('R9 browsers started at the same moment never answer for each other', { timeout: 300000 }, async () => {
  const dir = project({ 'rnd.js': 'Math.random=()=>0.5', ...Object.fromEntries([1000, 2000].map((h) => [`${h}.html`, `<!doctype html><html lang="en"><meta name="viewport" content="width=device-width,minimum-scale=1"><body style="margin:0"><h1 style="margin:0;height:${h}px"><span style="display:inline-block;width:${h}px">page${h}</span></h1></body></html>`])) }, 'page-comps');
  const run = (script, h, ...args) => new Promise((ok) => require('child_process').execFile(process.execPath, [path.join(__dirname, '../scripts/studio', script), `file://${dir}/${h}.html`, ...args], { env: { ...process.env, NODE_OPTIONS: `--require ${dir}/rnd.js` } }, (e, out, err) => ok(out || `${e} ${err}`)));
  const jobs = [1000, 2000].flatMap((h) => [run('fullshot.mjs', h, path.join(dir, `${h}.png`), '800', '600').then((o) => [h, JSON.parse(o).height]), run('measure.mjs', h).then((o) => [h, JSON.parse(o).h]), run('layout-audit.mjs', h, '--width', '1500').then((o) => [h, JSON.parse(o).overflowX ? 2000 : 1000])]);
  for (const [want, got] of await Promise.all(jobs)) assert.strictEqual(got, want);
});

test('R10 the capture server keeps to the project: no secrets, no neighbor folder, no link that leads outside', async () => {
  const dir = project({ 'out/index.html': 'x', 'out/img/a.png': 'ok', 'out/.well-known/a.txt': 'ok', 'out/.env.local': 'secret', 'out/.git/config': 'secret', 'shared/b.png': 'ok', '.env': 'secret', [`${C}a.png`]: 'ok' }, 'polish-launch', 'out');
  fs.mkdirSync(`${dir}-near`); fs.mkdirSync(`${dir}/out-near`); for (const d of [`${dir}-near`, `${dir}/out-near`]) fs.writeFileSync(`${d}/s.txt`, 'secret'); const link = (to, at) => fs.symlinkSync(to, path.join(dir, at));
  link('../shared', 'out/shared'); link('../shared/b.png', 'out/b.png'); link(`${dir}-near`, 'out/near'); link(`${dir}-near/s.txt`, 'out/s.txt'); link('../.env', 'out/config.txt'); link(dir, 'uwg-docs/self');
  const get = async (root, url) => { const r = await fetch(new URL(url, I.builtUrl(root, path.join(root, 'x'), dir))); return r.status === 200 ? r.text() : r.status; };
  for (const url of ['/img/a.png', '/.well-known/a.txt', '/shared/b.png', '/b.png']) assert.strictEqual(await get(path.join(dir, 'out'), url), 'ok', url); // must pass
  for (const url of [`/${C}a.png`, '/out/img/a.png', '/out/shared/b.png', '/uwg-docs/self/shared/b.png']) assert.strictEqual(await get(dir, url), 'ok', url);
  const near = path.basename(dir) + '-near';
  for (const url of ['/.env.local', '/.git/config', '/near/s.txt', '/s.txt', '/config.txt', '/..%2fout-near/s.txt', '/_next/image?url=/../out-near/s.txt']) assert.strictEqual(await get(path.join(dir, 'out'), url), 404, url);
  for (const url of ['/.env', `/..%2f${near}/s.txt`, '/out/.env.local', '/uwg-docs/self/.env']) assert.strictEqual(await get(dir, url), 404, url);
  const next = project({ '.next/static/a.js': '1', '.next/server/app/en.html': 'x' }, 'polish-launch', '.next/server/app'); fs.symlinkSync(`${dir}-near`, path.join(next, 'public')); const nr = path.join(next, '.next/server/app');
  assert.strictEqual((await fetch(new URL('/s.txt', I.builtUrl(nr, path.join(nr, 'en.html'), next)))).status, 404); assert.strictEqual((await fetch(new URL('/_next/static/a.js', I.builtUrl(nr, path.join(nr, 'en.html'), next)))).status, 200);
});

'use strict';
// Every check that reads a page sees the same tags however they are written, and each new failure has a case beside it that must pass.
const test = require('node:test');
const assert = require('node:assert');
const fs = require('fs');
const path = require('path');
const { uwg, mkProject, mkPng, loadInternals, REF_ROWS } = require('./helpers');

const I = loadInternals();
const LD = '<script type="application/ld+json">{"@graph":[{"@id":"a"},{"@id":"b"}]}</script>';
const CSS = '@media (prefers-reduced-motion: reduce){*{transition:none}}';
const WORDS = 'Real words here. '.repeat(30);
const page = (head = '', body = '', url = 'https://w.test/') => `<!DOCTYPE html><html lang="en"><head><link rel="canonical" href="${url}"/>${head}</head><body><main><h1>x</h1><p>${WORDS}</p>${body}</main>${LD}</body></html>`;
const site = (extra = {}) => ({ 'site/index.html': page('<link rel="stylesheet" href="/css/a.css">'), 'site/css/a.css': CSS, 'site/robots.txt': 'User-agent: *\nAllow: /\n', ...extra });
const project = (files, bans = 'studio: no', buildTarget = 'site', step = 'build-plumbing') => mkProject({ files: { ...files, 'uwg-docs/PROJECT-RULES.md': `# Project Rules: T\n## 1. The Bar\n${REF_ROWS}\n## 5. Bans\n\`\`\`uwg-bans\ncheck: true\n${bans}\n\`\`\`\n` }, state: { version: 4, currentStep: step, approvals: {}, buildTarget } });
const lines = (files, bans, target) => { const r = uwg(['check', project(files, bans, target)]); assert.doesNotMatch(r.out, /\n\s+at /, r.out); return r.out.split('\n').filter((l) => /^(?:FAIL|WARN):/.test(l)); };
const has = (l, kind, re) => l.some((x) => x.startsWith(kind) && re.test(x));
const pageFails = (l) => l.filter((x) => /^FAIL/.test(x) && /\.html|B8|B9|font "|Staging|noindex/.test(x));

// ---- the reader itself ----
test('readHtml: any attribute order and quoting, comments and script text skipped, stray "<" harmless', () => {
  const tags = (h) => [...I.readHtml(h)].filter((t) => t.name && !t.close);
  for (const h of ['<link rel="stylesheet" href="/a.css">', "<LINK href='/a.css' rel='stylesheet'/>", '<link href=/a.css rel=stylesheet>', '<link\n  data-x="a > b"\n  REL = "stylesheet"\n  HREF = "/a.css" >']) {
    const [t] = tags(h); assert.strictEqual(t.name, 'link', h); assert.strictEqual(t.attrs.href, '/a.css', h); assert.strictEqual(t.attrs.rel, 'stylesheet', h);
  }
  assert.deepStrictEqual(tags('<!-- <main> --><script>"<main>"</script><style>a{}</style><p>a<b').map((t) => t.name), ['script', 'style', 'p', 'b']);
  assert.strictEqual(tags('<style lang=scss>a{b:c}</style>')[0].body, 'a{b:c}');
  assert.strictEqual(tags('<a href="/x?a=1&amp;b=2" style="background:url(&quot;/p.png&quot;)" hidden>')[0].attrs.href, '/x?a=1&b=2');
  assert.deepStrictEqual(tags('for(i=0;i<n;i++){}\n<style>x{}</style>').map((t) => t.name).slice(-1), ['style']); // source templates hold code too
  assert.strictEqual(I.visibleText(I.readHtml('<!DOCTYPE html><title>t</title><p>a <!-- no --> b</p><script>c</script> 1 < 2')), 't a b 1 < 2');
});
test('the page checks accept minified and reordered HTML', () => {
  const min = `<!DOCTYPE html><html lang=en><head><link href=https://w.test/ rel=canonical><link rel=stylesheet href=/css/a.css></head><body><main><h1>x</h1><p>${WORDS}</p><img src=/p.png alt=""></main><script type=application/ld+json>{"@graph":[{"@id":"a"},{"@id":"b"}]}</script></body></html>`;
  assert.deepStrictEqual(pageFails(lines(site({ 'site/index.html': min, 'site/p.png': 'p' }))), []);
});
test('the page checks see the same faults however they are written, and not what a comment holds', () => {
  const l = lines(site({ 'site/index.html': page('', '<form method=post action=mailto:a@b.c></form><img src=/p.png><a href=/x hreflang=english>x</a><!-- <h1>old</h1> -->') }));
  for (const re of [/fake mailto: form/, /missing alt/, /hreflang="english"/]) assert.ok(has(l, 'FAIL', re), `${re}\n${l.join('\n')}`); assert.ok(!has(l, 'FAIL', /<h1>/));
  const only = lines(site({ 'site/index.html': page().replace('<main>', '<!-- <main> --><div>').replace('</main>', '</div>') })); assert.ok(has(only, 'FAIL', /Missing <main>/));
});
test('lint sees dead links, forbidden domains and tel: links without quotes', () => {
  const l = lines(site({ 'site/index.html': page('', '<a href=#>x</a><a href=//old.example/a>y</a>') }), 'forbidden-domains: old.example\ncall-first: yes');
  for (const re of [/href="#"/, /forbidden domain old\.example/, /no tel: link/]) assert.ok(has(l, 'FAIL', re), `${re}\n${l.join('\n')}`);
  assert.ok(!has(lines(site({ 'site/index.html': page('', '<a class=c href=tel:+15550100199>Call</a>') }), 'call-first: yes'), 'FAIL', /no tel: link/));
});
test('the JS budget counts a script named by the site\'s own full address', () => {
  const heavy = require('crypto').randomBytes(90 * 1024).toString('base64');
  assert.ok(has(lines(site({ 'site/index.html': page('<script src=https://w.test/js/a.js></script>'), 'site/js/a.js': heavy })), 'FAIL', /B9: initial JS over/));
});

// ---- P1 ----
const KEY = `AIza${'Sy0_-'.repeat(7)}`;
test('P1 must pass: a static site with a Google Maps key or embed, with a warning to restrict the key', () => {
  const ok = (files) => { const l = lines(files); assert.ok(!has(l, 'FAIL', /B8/), l.join('\n')); assert.ok(has(l, 'WARN', /B8: a Google API key .*restrict/), l.join('\n')); };
  ok(site({ 'site/index.html': page(`<script async src="https://maps.googleapis.com/maps/api/js?key=${KEY}&callback=go"></script>`) }));
  ok(site({ 'site/index.html': page('', `<iframe title="Map" src="https://www.google.com/maps/embed/v1/place?key=${KEY}&q=x"></iframe>`) }));
  ok(site({ 'site/js/map.js': `const key="${KEY}"` })); ok(site({ 'src/Map.tsx': `// map\n'use client';\nconst key='${KEY}';` }));
  ok(site({ 'src/Find.tsx': `export const M=()=><iframe src="https://www.google.com/maps/embed/v1/place?key=${KEY}&q=x" />` })); // a server component: the address still ends up in the page
});
test('P1 a Google key in server code, config or docs still fails, and so does another secret on the same page', () => {
  for (const [f, text] of [['src/app/api/geo/route.ts', `const k='${KEY}'`], ['src/lib/geo.ts', `fetch('https://maps.googleapis.com/maps/api/geocode/json?key=${KEY}')`], ['config/app.json', `{"k":"${KEY}"}`], ['uwg-docs/notes.md', KEY], ['src/mixed.ts', `const a='https://maps.googleapis.com/maps/api/js?key=${KEY}';const b='${KEY}'`]]) assert.ok(has(lines(site({ [f]: text })), 'FAIL', new RegExp(`B8: .*${f.replace(/[.]/g, '\\.')}`)), f);
  const two = lines(site({ 'site/index.html': page(`<script>k="${KEY}";s="AKIAABCDEFGHIJKLMNOP"</script>`) })); assert.ok(has(two, 'FAIL', /B8: .*AWS access key/));
  const root = lines({ 'index.html': page(), 'robots.txt': 'x', 'api/send.js': `k='${KEY}'`, 'package.json': `{"k":"${KEY}"}` }, 'studio: no', '.'); assert.ok(has(root, 'FAIL', /B8: (?=.*api\/send\.js)(?=.*package\.json)/), root.join('\n'));
});
// ---- P7 ----
test('P7 the example key AWS prints in its documentation is not a secret; a real-looking one is', () => {
  assert.ok(!has(lines(site({ 'uwg-docs/notes.md': 'AKIAIOSFODNN7EXAMPLE' })), 'FAIL', /B8/));
  assert.ok(has(lines(site({ 'uwg-docs/notes.md': 'AKIAIOSFODNN7EXAMPLE then AKIAABCDEFGHIJKLMNOP' })), 'FAIL', /B8/));
});

// ---- P2 (the texts are what Next.js 16.2.11 writes) ----
const NF = '<!DOCTYPE html><html lang="en"><head><meta name="robots" content="noindex"/><title>404: This page could not be found.</title></head><body><div style="font-family:system-ui,Roboto"><h1 class="next-error-h1">404</h1><h2>This page could not be found.</h2></div></body></html>';
const STUB = '<!DOCTYPE html><html id="__next_error__"><head></head><body><template data-dgst="NEXT_REDIRECT;replace;/en;307;"></template></body></html>';
const next = (extra = {}) => ({ 'out/index.html': STUB, 'out/en.html': page(), 'out/404.html': NF, 'out/_not-found.html': NF, 'out/robots.txt': 'x', 'out/_next/static/chunks/a.js': 'a', 'out/_next/static/chunks/a.css': CSS, ...extra });
const BAD = `<!DOCTYPE html><html><head><meta name="robots" content="noindex"/></head><body><h1>a</h1><h1>b</h1><p style="font-family:'Comic Sans MS'">${WORDS}</p></body></html>`;
test('P2 must pass: a Next.js build with no custom error pages; every page Next.js wrote is named', () => {
  for (const extra of [{}, { 'src/app/[lang]/not-found.tsx': 'x', 'src/app/error.tsx': 'x', 'src/app/global-error.tsx': 'x' }]) { // these three leave Next.js's own page in the build
    const l = lines(next(extra), 'fonts: Roboto', 'out'); assert.deepStrictEqual(pageFails(l), []);
    for (const f of ['404.html (error page)', '_not-found.html (error page)', 'index.html (redirect)']) assert.ok(l.some((x) => /^WARN.*not checked, because Next\.js wrote them/.test(x) && x.includes(f)), `${f}\n${l.join('\n')}`);
  }
});
test('P2 the project\'s own pages are checked, whatever their name or markup', () => {
  const bad = (files, f) => { const l = lines(files, 'fonts: Comic Sans', 'out'); for (const re of [/exactly 1 <h1>/, /<main>/, /font "Comic Sans"/]) assert.ok(l.some((x) => /^FAIL/.test(x) && re.test(x) && x.includes(f)), `${f} ${re}\n${l.join('\n')}`); assert.ok(!l.some((x) => /not checked/.test(x) && x.includes(`${f} (`))); };
  bad(next({ 'out/500.html': BAD }), '500.html'); bad(next({ 'out/500/index.html': BAD }), '500/index.html'); bad(next({ 'out/404.html': BAD }), '404.html');
  bad(next({ 'out/fake.html': BAD.replace('<html>', '<html id="__next_error__">').replace('</body>', '<template data-dgst="NEXT_REDIRECT;replace;/en;307;"></template></body>') }), 'fake.html');
  const plain = { 'out/index.html': page(), 'out/404.html': NF, 'out/robots.txt': 'x', 'out/a.css': CSS }; for (const extra of [{}, { 'out/_next/x.txt': '' }]) assert.ok(has(lines({ ...plain, ...extra }, 'studio: no', 'out'), 'FAIL', /<main>.*404\.html/)); // an empty _next/ folder is not a Next.js build
});
test('P2 must pass: the project\'s own error page needs no search tags, and Next.js puts noindex on it', () => {
  const own = '<!DOCTYPE html><html lang="en"><head><meta name="robots" content="noindex"/></head><body><main><h1>We moved that page</h1><a href="/en">Home</a></main></body></html>';
  assert.deepStrictEqual(pageFails(lines(next({ 'out/404.html': own, 'out/500.html': own }), 'studio: no', 'out')), []);
});

// ---- P3 ----
test('P3 noindex counts in every spelling', () => {
  for (const m of ['<meta content="noindex" name="robots">', '<meta name="googlebot" content="noindex">', '<meta name=robots content=noindex>', '<meta name="robots" content="none">', '<META NAME="ROBOTS" CONTENT="follow, NOINDEX">', '<meta name="bingbot" content="nofollow,noindex"/>']) assert.ok(has(lines(site({ 'site/a.html': page(m) })), 'FAIL', /Staging leak.*site\/a\.html/), m);
  for (const m of ['<meta name="robots" content="index, follow, max-image-preview:none">', '<meta name="robots" content="max-image-preview: none, max-snippet:-1">', '<!-- <meta name="robots" content="noindex"> -->', '<meta name="description" content="noindex explained">']) assert.deepStrictEqual(pageFails(lines(site({ 'site/a.html': page(m) }))), [], m);
});
test('P3 X-Robots-Tag in the header config counts for the pages its rule covers', () => {
  const leaks = (extra, bans) => lines(site({ 'site/a.html': page(), 'site/ko/a.html': page(), ...extra }), bans).filter((x) => /^FAIL.*Staging leak/.test(x)).map((x) => x.match(/site\/\S+\.html/)[0]).sort();
  const all = ['site/a.html', 'site/index.html', 'site/ko/a.html'];
  assert.deepStrictEqual(leaks({ 'site/_headers': '/*\n  X-Frame-Options: DENY\n  X-Robots-Tag: noindex\n' }), all);
  assert.deepStrictEqual(leaks({ 'public/_headers': '/ko/*\n  x-robots-tag: googlebot: noindex, nofollow\n' }), ['site/ko/a.html']);
  assert.deepStrictEqual(leaks({ 'vercel.json': JSON.stringify({ headers: [{ source: '/(.*)', headers: [{ key: 'X-Robots-Tag', value: 'none' }] }] }) }), all);
  assert.deepStrictEqual(leaks({ 'vercel.json': JSON.stringify({ headers: [{ source: '/ko/:path*', headers: [{ key: 'X-Robots-Tag', value: 'noindex' }] }] }) }), ['site/ko/a.html']);
  assert.deepStrictEqual(leaks({ 'netlify.toml': '[[headers]]\n  for = "/*"\n  [headers.values]\n  X-Frame-Options = "DENY"\n[[headers]]\n  for = "/a"\n  [headers.values]\n  X-Robots-Tag = "noindex"\n' }), ['site/a.html']);
  // must pass: files and previews that are kept out of search on purpose, a comment, and a declared folder
  for (const h of ['/files/*\n  X-Robots-Tag: noindex\n', 'https://:project.pages.dev/*\n  X-Robots-Tag: noindex\n', '/*\n  # X-Robots-Tag: noindex\n  X-Frame-Options: DENY\n', '/*\n  X-Robots-Tag: max-image-preview:none\n']) assert.deepStrictEqual(leaks({ 'site/_headers': h }), [], h);
  assert.deepStrictEqual(leaks({ 'site/_headers': '/ko/*\n  X-Robots-Tag: noindex\n' }, 'noindex-pages: /ko/**   # translations stay hidden until they are complete'), []);
  const code = lines(site({ 'next.config.ts': "export default {headers:async()=>[{source:'/x',headers:[{key:'X-Robots-Tag',value:'noindex'}]}]}" })); assert.ok(has(code, 'WARN', /X-Robots-Tag noindex in next\.config\.ts/)); assert.ok(!has(code, 'FAIL', /Staging leak/));
});

// ---- P4 and P8 ----
const FONT = 'body{font-family:"Comic Sans MS"}';
const font = (head, files = {}, body = '') => lines(site({ 'site/index.html': page(head, body), 'site/css/f.css': FONT, ...files }), 'fonts: Comic Sans');
test('P4 P8 a banned font is found however the stylesheet is linked', () => {
  for (const [head, files] of [['<link rel=stylesheet href=/css/f.css>'], ["<link href='/css/f.css' rel='stylesheet'>"], ['<link rel="stylesheet" href="/css/i.css">', { 'site/css/i.css': '@import "f.css";' }], ['<link rel="stylesheet" href="/css/i.css">', { 'site/css/i.css': '@import url(/css/f.css) screen;' }], ['<style>@import"/css/f.css";</style>'], ['<link rel="stylesheet" href="/repo/css/f.css"><script src="/repo/a.js"></script>', { 'site/a.js': '1' }], ['<link rel="stylesheet" href="https://w.test/css/f.css">'], ['<link rel="stylesheet" href="//w.test/css/f.css?v=2">'], ['<link rel="stylesheet" href="/css/style?v=1">', { 'site/css/style': FONT }]]) assert.ok(has(font(head, files), 'FAIL', /site\/index\.html: font "Comic Sans"/), head);
  for (const head of ['<link rel="stylesheet" href="https://cdn.example/css/f.css">', '<!-- <link rel="stylesheet" href="/css/f.css"> -->', '<style>/* @import "/css/f.css"; */</style>']) assert.ok(!has(font(head), 'FAIL', /font "/), head);
  assert.ok(!has(font('<link rel="stylesheet" href="/css/a.css">', { 'site/css/a.css': `@import "a.css";${CSS}` }), 'FAIL', /font "/)); // a sheet that imports itself ends
});
test('P4 a local stylesheet that is not there is named', () => {
  const l = font('<link rel="stylesheet" href="/css/gone.css"><link rel="stylesheet" href="https://cdn.example/x.css">'); assert.ok(has(l, 'WARN', /1 local stylesheet\(s\) were not found.*\/css\/gone\.css \(site\/index\.html\)/), l.join('\n'));
});
// ---- P5 ----
test('P5 Home reached by a script from the root cannot be declared noindex; a script on a real Home names nothing', () => {
  const WHY = '   # translations stay hidden until they are complete'; const hide = '<meta name="robots" content="noindex">';
  for (const js of ['location.replace("/en/")', "window.location.href='/en'", 'location = "/en"', 'location.assign(`/en`)']) assert.ok(has(lines({ ...site({ 'site/en/index.html': page(hide) }), 'site/index.html': `<!DOCTYPE html><html lang="en"><body><script>${js}</script></body></html>` }, `noindex-pages: /en/**${WHY}`), 'FAIL', /covers Home in the default language/), js);
  assert.ok(!has(lines(site({ 'site/index.html': page('', '<script>if(navigator.language==="ko")location.replace("/ko/")</script>'), 'site/ko/index.html': page(hide) }), `noindex-pages: /ko/**${WHY}`), 'FAIL', /noindex/)); // must pass
});
// ---- P6 ----
test('P6 js-budget finds the measurement in the note, wherever it stands', () => {
  const ok = (v) => !has(lines(site(), `js-budget: ${v}`), 'FAIL', /js-budget/);
  for (const v of ['203   # the default is 60 KB; an empty page is 142.2 KB', '203   # an empty page is 142,2 KB', '203   # 142.2 KB measured, so 203 KB', '1200   # an empty page is 1,142 KB', '142   # an empty page is 142 KB']) assert.ok(ok(v), v);
  for (const v of ['260   # an empty page is 142.2 KB; our limit is 260 KB', '203   # the default is 60 KB', '203   # heavy']) assert.ok(!ok(v), v);
});

// ---- Q2-Q4 ----
test('Q2 must pass: a site built for a base path, named in a warning', () => {
  const l = lines({ 'out/index.html': page('<link rel="stylesheet" href="/repo/css/a.css"><script src="/repo/js/a.js"></script>', '<a href="/repo/about.html">a</a><img alt="" src="/logo.png">'), 'out/about.html': page('<link rel="stylesheet" href="/repo/css/a.css">'), 'out/css/a.css': `${CSS}${FONT}`, 'out/js/a.js': '1', 'out/logo.png': 'p', 'out/robots.txt': 'x' }, 'fonts: Comic Sans', 'out');
  assert.ok(has(l, 'FAIL', /out\/about\.html: font "Comic Sans"/)); assert.ok(has(l, 'WARN', /start with \/repo.*must be served/), l.join('\n')); assert.ok(!l.some((x) => /not found/.test(x)), l.join('\n'));
});
test('Q2 any other missing path stays missing', () => {
  const l = lines(site({ 'site/index.html': page('<link rel="stylesheet" href="/css/a.css"><link rel="stylesheet" href="/old/css/s.css"><script src="/static/v2/app.js"></script>'), 'site/css/s.css': FONT, 'site/app.js': '1' }), 'fonts: Comic Sans');
  assert.ok(has(l, 'WARN', /stylesheet\(s\) were not found.*\/old\/css\/s\.css/), l.join('\n')); assert.ok(has(l, 'WARN', /B9: .*\/static\/v2\/app\.js/)); assert.ok(!has(l, 'WARN', /must be served/)); assert.ok(!has(l, 'FAIL', /font "/));
  for (const head of ['<link rel="stylesheet" href="/old/css/s.css">', '<script src="/static/v2/app.js"></script>']) { // alone on the page it is no evidence of a base path either, and a capture shows what visitors get
    const d = project(site({ 'site/index.html': page(head), 'site/css/s.css': 'a{}', 'site/app.js': '1' })); const root = path.join(d, 'site'); assert.strictEqual(I.siteFile(root, '/old/css/s.css'), null); assert.strictEqual(I.siteFile(root, '/static/v2/app.js'), null); assert.ok(I.siteFile(root, '/css/s.css'));
  }
});
test('Q3 the Google key message names the public variable, and a Static Maps image counts as browser use', () => {
  const l = lines(site({ 'src/map.js': `new Loader({apiKey:'${KEY}'})` })); assert.ok(has(l, 'FAIL', /B8: .*src\/map\.js.*browser key \(Maps\).*VITE_.*NEXT_PUBLIC_.*PUBLIC_.*restrict/), l.join('\n'));
  for (const f of ['src/Shop.tsx', 'src/Shop.astro']) { const ok = lines(site({ [f]: `<img alt="map" src="https://maps.googleapis.com/maps/api/staticmap?center=x&key=${KEY}" />` })); assert.ok(!has(ok, 'FAIL', /B8/) && has(ok, 'WARN', /B8: a Google API key/), f); }
  const other = lines(site({ 'src/a.js': "k='AKIAABCDEFGHIJKLMNOP'" })); assert.ok(has(other, 'FAIL', /B8/) && !has(other, 'FAIL', /VITE_/)); // only for a Google key
});
test('Q4 404 and 500 are error pages at the site root and in a language folder, and ordinary names anywhere else', () => {
  const NI = '<meta name="robots" content="noindex">'; const at = (f, lang = 'en') => lines(site({ [f]: page(NI).replace('lang="en"', `lang="${lang}"`).replace(/<link rel="canonical"[^>]*>/, '') })).filter((x) => /^FAIL/.test(x) && x.includes(f));
  for (const [f, lang] of [['site/404.html'], ['site/500.html'], ['site/404/index.html'], ['site/ko/404.html', 'ko'], ['site/ko/404/index.html', 'ko'], ['site/zh-Hans/500.html', 'zh-Hans']]) assert.deepStrictEqual(at(f, lang), [], f); // must pass
  for (const f of ['site/blog/page/404/index.html', 'site/cars/500.html', 'site/locations/404.html', 'site/van/500.html', 'site/ko/cars/500.html']) for (const re of [/Staging leak/, /canonical/]) assert.ok(at(f).some((x) => re.test(x)), `${f} ${re}`);
});

// ---- reader and site edge cases ----
test('the reader follows the browser on empty and unclosed comments, title and textarea text, and self-closed components', () => {
  const names = (h) => [...I.readHtml(h)].filter((t) => t.name && !t.close).map((t) => t.name).join(' ');
  assert.strictEqual(names('<!--><p>a</p><!-- b --><i>'), 'p i'); assert.strictEqual(names('<!---><p>'), 'p'); assert.strictEqual(names('<p><!-- never closed <main>'), 'p');
  assert.strictEqual(names('<title>The <main> tag</title><textarea><h1></textarea><p>'), 'title textarea p'); assert.match(I.visibleText(I.readHtml('<title>The <main> tag</title>')), /The <main> tag/);
  assert.strictEqual(names('<Script src="/a.js" /><style>a{}</style><script>b</script>'), 'script style script'); assert.strictEqual(names('<svg><title/><path/></svg><title>x</title>'), 'svg title path title');
  const t0 = Date.now(); I.readHtml('<!--'.repeat(40000)); assert.ok(Date.now() - t0 < 2000);
});
test('a stylesheet loaded by preload, or by the address with www. added or removed, is read', () => {
  for (const head of ['<link rel="preload" as="style" href="/css/f.css" onload="this.rel=\'stylesheet\'">', '<link rel="stylesheet" href="https://www.w.test/css/f.css">']) assert.ok(has(font(head), 'FAIL', /font "Comic Sans"/), head);
});
test('noindex for Yandex counts, a rule for Google News only does not, and one this tool cannot place is named', () => {
  const leak = (extra) => has(lines(site(extra)), 'FAIL', /Staging leak/); const meta = (n) => ({ 'site/a.html': page(`<meta name="${n}" content="noindex">`) });
  assert.ok(leak(meta('yandex'))); assert.ok(!leak(meta('googlebot-news'))); assert.ok(!leak({ 'site/_headers': '/*\n  X-Robots-Tag: googlebot-news: noindex\n' }));
  for (const [f, text] of [['.htaccess', 'Header set X-Robots-Tag "noindex"'], ['vercel.json', JSON.stringify({ routes: [{ src: '/a', headers: { 'X-Robots-Tag': 'noindex' } }] })]]) assert.ok(has(lines(site({ [f]: text })), 'WARN', new RegExp(`X-Robots-Tag noindex in \\${f}|X-Robots-Tag noindex in ${f}`)), f);
});
test('a Google key in a browser script under js/api/ is a browser key; in a worker at the root of the site it is not', () => {
  assert.ok(!has(lines(site({ 'site/js/api/map.js': `k="${KEY}"` })), 'FAIL', /B8/)); assert.ok(has(lines(site({ 'site/_worker.js': `k="${KEY}"` })), 'FAIL', /B8: .*_worker\.js/));
});
test('a base path may have two folders, and the site may also load a script from outside it', () => {
  for (const extra of ['', '<script src="/_vercel/insights/script.js"></script>']) {
    const l = lines({ 'out/index.html': page(`<link rel="stylesheet" href="/docs/v2/css/a.css"><script src="/docs/v2/js/a.js"></script>${extra}`), 'out/css/a.css': `${CSS}${FONT}`, 'out/js/a.js': '1', 'out/robots.txt': 'x' }, 'fonts: Comic Sans', 'out');
    assert.ok(has(l, 'WARN', /start with \/docs\/v2,.*must be served/), l.join('\n')); assert.ok(has(l, 'FAIL', /font "Comic Sans"/));
  }
});
test('404 and 500 in a country folder are error pages too', () => {
  for (const f of ['site/us/404.html', 'site/en_US/500.html']) assert.ok(!lines(site({ [f]: page('<meta name="robots" content="noindex">') })).some((x) => /^FAIL/.test(x) && x.includes(f)), f);
});

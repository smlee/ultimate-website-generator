'use strict';
// The build step on a Next.js site. The fixtures copy the layout real Next 16.2.11 builds write
// (server build: .next/server/app; static export: out), checked against those builds when this was written.
const test = require('node:test');
const assert = require('node:assert');
const fs = require('fs');
const path = require('path');
const zlib = require('zlib');
const crypto = require('crypto');
const { uwg, mkProject, mkPng, loadInternals, REF_ROWS } = require('./helpers');

const LD = '<script type="application/ld+json">{"@graph":[{"@id":"a"},{"@id":"b"}]}</script>';
const JS = '<script src="/_next/static/chunks/framework.js" async=""></script>';
const content = (js = JS, body = `<h1>x</h1><p>${'Real words here. '.repeat(30)}</p>`) => `<!DOCTYPE html><html lang="en"><head><link rel="stylesheet" href="/_next/static/chunks/a.css"/><link rel="canonical" href="https://w.test/"/>${js}</head><body><main>${body}</main>${LD}</body></html>`;
const notFound = `<!DOCTYPE html><html lang="en"><head>${JS}<meta name="robots" content="noindex"/><title>404: This page could not be found.</title></head><body><div style="font-family:system-ui,Roboto,Arial"><h1>404</h1><h2>This page could not be found.</h2></div></body></html>`;
const globalError = `<!DOCTYPE html><html id="__next_error__"><head>${JS}<title>500: This page couldn’t load</title></head><body><div style="font-family:system-ui,Roboto,Arial"><h1>This page couldn’t load</h1></div></body></html>`;
const redirect = `<!DOCTYPE html><html id="__next_error__"><head>${JS}</head><body><template data-dgst="NEXT_REDIRECT;replace;/en;307;"></template></body></html>`;
const random = new Map();
const gz = (kb) => { if (!random.has(kb)) { let raw = crypto.randomBytes(kb * 1024); while (zlib.gzipSync(raw).length > kb * 1024) raw = raw.subarray(0, raw.length - 64); random.set(kb, raw); } return random.get(kb); };
const meta = (status) => JSON.stringify({ status, headers: {} });
const CSS = '@media (prefers-reduced-motion: reduce){*{transition:none}}';
const STATIC = { 'chunks/a.css': CSS, 'chunks/framework.js': gz(140), 'chunks/own.js': gz(70) };
const under = (at, files) => Object.fromEntries(Object.entries(files).map(([k, v]) => [at + k, v]));

const server = (extra = {}) => ({
  '.next/server/app/index.html': redirect, '.next/server/app/index.meta': meta(307), '.next/server/app/en.html': content(), '.next/server/app/en.meta': meta(undefined), '.next/server/app/en/about.html': content(),
  '.next/server/app/_not-found.html': notFound, '.next/server/app/_not-found.meta': meta(404), '.next/server/app/_global-error.html': globalError, '.next/server/app/_global-error.meta': meta(500),
  '.next/server/app/robots.txt/route.js': 'module.exports={}', '.next/server/app/robots.txt.body': 'User-Agent: *\nAllow: /\n',
  '.next/app-path-routes-manifest.json': JSON.stringify({ '/page': '/', '/[lang]/page': '/[lang]', '/[lang]/about/page': '/[lang]/about', '/_not-found/page': '/_not-found', '/robots.txt/route': '/robots.txt' }),
  '.next/prerender-manifest.json': JSON.stringify({ routes: { '/': { srcRoute: '/' }, '/en': { srcRoute: '/[lang]' }, '/en/about': { srcRoute: '/[lang]/about' } } }),
  ...under('.next/static/', STATIC), ...extra
});
const exported = (extra = {}) => ({ 'out/index.html': redirect, 'out/en.html': content(), 'out/en/about.html': content(), 'out/404.html': notFound, 'out/_not-found.html': notFound, 'out/robots.txt': 'User-Agent: *\nAllow: /\n', ...under('out/_next/static/', STATIC), ...extra });
const BUDGET = 'js-budget: 200   # an empty page of this setup is 140 KB (next 16.2.11), plus 60';
function check(files, bans = BUDGET, buildTarget = Object.keys(files)[0].startsWith('out') ? 'out' : '.next/server/app') {
  const dir = mkProject({ files: { ...files, 'uwg-docs/PROJECT-RULES.md': `# Project Rules: N\n## 1. The Bar\n${REF_ROWS}\n## 5. Bans\n\`\`\`uwg-bans\ncheck: true\n${bans}\n\`\`\`\n` }, state: { version: 4, currentStep: 'build-plumbing', approvals: {}, buildTarget } });
  const r = uwg(['check', dir]); assert.doesNotMatch(r.out, /EISDIR|\n\s+at /, r.out);
  return r.out.split('\n').filter((l) => /^(FAIL|WARN)/.test(l) && (/B9|noindex-pages|\.html|robots|reduced-motion media|built|rendered per request/.test(l)));
}
const failed = (l) => l.filter((x) => /^FAIL/.test(x));

for (const [name, build, at] of [['server build', server, '.next/server/app'], ['static export', exported, 'out']]) {
  test(`N1 ${name}: an ordinary Next.js site with a measured js-budget passes, and the raised budget is printed`, () => {
    const l = check(build(), `fonts: Roboto\n${BUDGET}`);
    assert.deepStrictEqual(failed(l), []);
    assert.strictEqual(l.filter((x) => /^WARN.*B9: .*200 KB.*140 KB \(next 16\.2\.11\)/.test(x)).length, 1, l.join('\n'));
    assert.ok(!l.some((x) => /not found under/.test(x)), l.join('\n'));
  });
  test(`N1 ${name}: page code over the declared budget fails, and so does a real content page that breaks the page checks`, () => {
    const l = failed(check(build({ [`${at}/en/about.html`]: content(`${JS}<script src="/_next/static/chunks/own.js"></script>`), [`${at}/ko.html`]: '<!DOCTYPE html><html><body><h1>a</h1><h1>b</h1></body></html>' })));
    assert.ok(l.some((x) => /B9: .*200 KB.*en\/about\.html 2\d\d\.\d KB/.test(x) && !/en\.html/.test(x)), l.join('\n'));
    for (const re of [/visible chars/, /<html lang/, /<main>/, /<h1>/, /canonical/, /ld\+json/]) assert.ok(l.some((x) => re.test(x) && x.includes(`${at}/ko.html`)), `${re}\n${l.join('\n')}`);
  });
  test(`N1 ${name}: without js-budget the default stays 60 KB`, () => {
    assert.ok(failed(check(build(), 'studio: no')).some((x) => /B9: .*60 KB.*en\.html 1\d\d\.\d KB/.test(x)));
  });
  test(`N1 ${name}: a build that holds only framework pages is not a built site`, () => {
    const files = Object.fromEntries(Object.entries(build()).filter(([k]) => !/\/en(?:\/about)?\.(?:html|meta)$/.test(k)));
    assert.ok(failed(check(files)).some((x) => /No built \.html/.test(x)));
  });
}

test('N1 js-budget needs its measurement beside it, and allows 60 KB on top of it at most', () => {
  for (const b of ['js-budget: 200', 'js-budget: 200   # next is heavy', 'js-budget: 900   # an empty page is 140 KB']) assert.ok(failed(check(exported(), b)).some((x) => /B9: js-budget/.test(x)), b);
  assert.ok(failed(check(exported(), 'js-budget: lots')).some((x) => /B9: js-budget/.test(x)));
  assert.deepStrictEqual(failed(check(exported({ 'out/en.html': content(''), 'out/en/about.html': content('') , 'out/404.html': content(''), 'out/_not-found.html': content(''), 'out/index.html': content('') }), 'js-budget: 40')), []); // stricter than the default needs no measurement
});
test('N1 robots: a file in public/ counts, a blocking robots.txt.body fails, a missing one fails', () => {
  const none = server(); delete none['.next/server/app/robots.txt.body']; delete none['.next/server/app/robots.txt/route.js'];
  assert.ok(failed(check(none)).some((x) => /Missing robots\.txt/.test(x)));
  assert.deepStrictEqual(failed(check({ ...none, 'public/robots.txt': 'User-agent: *\nAllow: /\n' })), []);
  assert.ok(failed(check(server({ '.next/server/app/robots.txt.body': 'User-Agent: *\nDisallow: /\n' }))).some((x) => /Staging leak: robots/.test(x)));
});
test('N1 a page rendered per request has no HTML to check, so it is named', () => {
  const l = check(server({ '.next/app-path-routes-manifest.json': JSON.stringify({ '/page': '/', '/[lang]/page': '/[lang]', '/live/page': '/live', '/robots.txt/route': '/robots.txt' }) }));
  assert.ok(l.some((x) => /^WARN.*rendered per request.*\/live/.test(x) && !/\[lang\]/.test(x)), l.join('\n'));
});
test('N1 the exemption is for framework pages only: elsewhere 404.html keeps its checks, and a 404 the project wrote is still linted', () => {
  assert.ok(failed(check({ 'out/index.html': content(''), 'out/404.html': '<html lang="en"><body>gone</body></html>', 'out/robots.txt': 'x', 'out/a.css': CSS }, 'studio: no', 'out')).some((x) => /404\.html/.test(x)));
  const own = exported({ 'out/404.html': notFound.replace('could not be found.', 'is world-class'), 'src/app/not-found.tsx': 'export default function N(){return null}' });
  assert.ok(failed(check(own, `phrases: world-class\n${BUDGET}`)).some((x) => /out\/404\.html: phrase/.test(x)));
});
test('N1 the client bundle of a server build is searched for secrets', () => {
  const dir = mkProject({ files: server({ '.next/static/chunks/leak.js': 'x="AKIAABCDEFGHIJKLMNOP"' }), state: { version: 4, currentStep: 'build-plumbing', approvals: {}, buildTarget: '.next/server/app' } });
  assert.match(uwg(['check', dir]).out, /B8: .*\.next\/static\/chunks\/leak\.js/);
});

// ---- last three gaps before the final check: deliberate noindex, banned fonts and capture hashes on root-absolute files ----
const hide = (html) => html.replace('<head>', '<head><meta name="robots" content="noindex, follow"/>');
const locales = { 'out/ko.html': hide(content()), 'out/ko/about.html': hide(content()), 'out/zh-Hans.html': hide(content()), 'out/zh-Hans/about.html': hide(content()) };
const WHY = '   # translations stay hidden until they are complete (src/i18n/metadata.ts)';
const leaks = (l) => failed(l).filter((x) => /noindex/.test(x));
test('noindex-pages: declared translated pages pass and are listed at every check, on both kinds of build', () => {
  for (const files of [exported(locales), server(Object.fromEntries(Object.entries(locales).map(([k, v]) => [k.replace('out/', '.next/server/app/'), v])))]) {
    const l = check(files, `${BUDGET}\nnoindex-pages: /ko/**, /zh-Hans/**${WHY}`); assert.deepStrictEqual(failed(l), []);
    const listed = l.find((x) => /^WARN:\s+noindex-pages: 4 /.test(x)); assert.ok(listed, l.join('\n'));
    for (const r of ['/ko,', '/ko/about', '/zh-Hans', '/zh-Hans/about', 'until they are complete']) assert.ok(listed.includes(r), listed);
  }
  const one = check(exported({ 'out/ko.html': hide(content()) }), `${BUDGET}\nnoindex-pages: ko.html, /ja/**${WHY}`); assert.deepStrictEqual(failed(one), []); assert.ok(one.some((x) => /noindex-pages: \/ja\/\*\* .*no noindex page/.test(x)), one.join('\n'));
  const stub = check(exported({ ...locales, 'out/ko/moved.html': hide(redirect) }), `${BUDGET}\nnoindex-pages: /ko/**, /zh-Hans/**${WHY}`); assert.ok(stub.some((x) => /noindex-pages: 4 /.test(x)), stub.join('\n')); // a redirect stub is not a hidden page
  // a site whose root page is the default-language Home, and one that names it with x-default only
  assert.deepStrictEqual(failed(check(exported({ 'out/index.html': content(), ...locales }), `${BUDGET}\nnoindex-pages: /ko/**, /zh-Hans/**${WHY}`)), []);
  const xd = exported(locales); delete xd['out/index.html']; xd['out/en.html'] = content().replace('<head>', '<head><link rel="alternate" hrefLang="x-default" href="https://w.test/en"/>');
  assert.deepStrictEqual(failed(check(xd, `${BUDGET}\nnoindex-pages: /ko/**, /zh-Hans/**${WHY}`, 'out')), []);
});
test('noindex-pages: what is not declared, not explained, or too wide still fails', () => {
  assert.strictEqual(leaks(check(exported(locales))).length, 4); // undeclared
  assert.deepStrictEqual(leaks(check(exported(locales), `${BUDGET}\nnoindex-pages: /ko/**${WHY}`)).map((x) => /zh-Hans/.test(x)), [true, true]);
  const refused = (files, v, re) => { const l = leaks(check(files, `${BUDGET}\nnoindex-pages: ${v}`, 'out')); assert.ok(l.some((x) => /^FAIL:\s+noindex-pages/.test(x) && re.test(x)), `${v}\n${l.join('\n')}`); assert.ok(l.some((x) => /Staging leak/.test(x)), v); };
  const all = exported({ ...locales, 'out/en.html': hide(content()) });
  refused(all, `/en${WHY}`, /Home/); refused(all, `/en/**, /ko/**${WHY}`, /Home/); // the root redirects to /en
  refused(exported({ ...locales, 'out/index.html': hide(content()) }), `/, /ko/**${WHY}`, /Home/);
  const xd = { ...all }; delete xd['out/index.html']; xd['out/en.html'] = hide(content()).replace('<head>', '<head><link rel="alternate" href="https://w.test/en" hreflang="x-default"/>'); refused(xd, `/en${WHY}`, /Home/);
  const unknown = { ...all }; delete unknown['out/index.html']; refused(unknown, `/en/**${WHY}`, /x-default/);
  refused(exported(locales), '/ko/**, /zh-Hans/**', /reason/); refused(exported(locales), '/ko/**   # <why>', /reason/); refused(exported(locales), '/ko/**   # x', /reason/);
  for (const g of ['**', '/**', '*', '*/**', '{ko,en}/**', '/*/about', '[a-z]*/**']) refused(exported(locales), g + WHY, /literal/);
});
test('banned fonts are found in root-absolute stylesheets, and a metric fallback is not a use of the font', () => {
  const font = (css, bans = 'Spectral, Arial', build = exported, at = 'out/_next/static/') => failed(check(build({ [`${at}chunks/a.css`]: CSS + css }), `fonts: ${bans}\n${BUDGET}`)).filter((x) => /font "/.test(x));
  const bad = 'h1{font-family:Spectral,serif}';
  assert.ok(font(bad).some((x) => /out\/en\.html: font "Spectral"/.test(x))); assert.ok(font(bad, 'Spectral', server, '.next/static/').length);
  assert.deepStrictEqual(font('@font-face{font-family:Geist Fallback;src:local("Arial");size-adjust:104%}h1{font-family:Geist,Geist Fallback}'), []);
  const plain = (href) => failed(check({ 'out/index.html': content('').replace('/_next/static/chunks/a.css', href), 'out/css/site.css': CSS + bad, 'out/robots.txt': 'x' }, 'fonts: Spectral', 'out')).filter((x) => /font "/.test(x)).length;
  assert.ok(plain('/css/site.css')); assert.ok(plain('/css/site.css?v=2')); assert.ok(plain('css/site.css')); assert.ok(!plain('https://cdn.example/css/site.css'));
  const dir = mkProject({ files: { ...exported({ 'out/_next/static/chunks/a.css': bad }), 'uwg-docs/PROJECT-RULES.md': '# Project Rules: N\n```uwg-bans\nfonts: Spectral\n```\n' }, state: { version: 4, currentStep: 'build-plumbing', approvals: {}, buildTarget: 'out' } });
  assert.match(uwg(['lint', dir, path.join(dir, 'out/en.html'), '--static']).out, /font "Spectral"/); // by hand too
});

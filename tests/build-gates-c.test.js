'use strict';
// Build gate B11 (security headers: config at Step 7, the live response at Step 8).
const test = require('node:test');
const assert = require('node:assert');
const fs = require('fs');
const path = require('path');
const { uwg, mkProject, readState, REF_ROWS } = require('./helpers');

const RULES = `# Project Rules: T\n## 1. The Bar\nReference work and the bar for this project, long enough.\n${REF_ROWS}\n## 6. Decisions in Force\n- **Roles:** design: Model A · code: Model A · critique: Model B · images only: none · chosen by: "Model A designs and codes", 2026-12-15\n`;
const GOOD_CSS = 'a { transition: transform .3s, opacity .3s; }\n@keyframes rise { from { transform: translateY(8px) } to { transform: none } }\n@media (prefers-reduced-motion: reduce) { * { animation: none; transition: none; } }\n';
const HEADERS = `module.exports = { headers: [
  { key: 'Content-Security-Policy', value: "default-src 'self'; object-src 'none'; base-uri 'self'; frame-ancestors 'self'" },
  { key: 'Strict-Transport-Security', value: 'max-age=63072000' }, { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' }, { key: 'Permissions-Policy', value: 'camera=()' } ] };\n`;
const CURL = (csp = 'Content-Security-Policy') => `# Release Record\n## 1. Automated Safety Floors\n\`\`\`\nHTTP/2 200\n${csp}: default-src 'self'; object-src 'none'; base-uri 'self'; frame-ancestors 'self'\nstrict-transport-security: max-age=63072000\nx-content-type-options: nosniff\nreferrer-policy: strict-origin-when-cross-origin\npermissions-policy: camera=()\n\`\`\`\n`;
// A fresh v4 project at the step.
function project({ step = 'build-plumbing', files = {} } = {}) {
  const dir = mkProject({ files: { 'uwg-docs/PROJECT-RULES.md': RULES } });
  assert.strictEqual(uwg(['start', dir]).status, 0);
  const s = readState(dir); s.currentStep = step; fs.writeFileSync(path.join(dir, '.uwg/state.json'), JSON.stringify(s));
  for (const [rel, body] of Object.entries(files)) { fs.mkdirSync(path.dirname(path.join(dir, rel)), { recursive: true }); fs.writeFileSync(path.join(dir, rel), body); }
  return dir;
}
const base = (step, extra = {}) => ({ 'src/a.css': GOOD_CSS, ...(step === 'polish-launch' ? { 'uwg-docs/RELEASE-RECORD.md': CURL() } : { 'next.config.js': HEADERS }), ...extra });
const lines = (dir, gate) => { const r = uwg(['check', dir]); return { r, l: r.out.split('\n').filter((x) => new RegExp(`^(FAIL|WARN):\\s+${gate}:`).test(x)) }; };
const none = (dir, gate) => { const { r, l } = lines(dir, gate); assert.deepStrictEqual(l, [], r.out); };
const fails = (dir, gate, re) => { const { r, l } = lines(dir, gate); assert.ok(l.some((x) => /^FAIL:/.test(x) && re.test(x)), `expected FAIL ${gate} ${re}\n${r.out}`); return r; };

for (const step of ['build-plumbing', 'polish-launch']) {
  test(`good headers pass at ${step}`, () => { const d = project({ step, files: base(step) }); none(d, 'B11'); });
}

test('real-shaped Next.js headers pass (next.config.ts plus src/proxy.ts)', () => {
  const fx = path.join(__dirname, 'fixtures', 'next-headers');
  const files = { 'src/a.css': GOOD_CSS, 'next.config.ts': fs.readFileSync(path.join(fx, 'next.config.ts'), 'utf8'), 'src/proxy.ts': fs.readFileSync(path.join(fx, 'src/proxy.ts'), 'utf8') };
  // this CSP has frame-ancestors and base-uri but no object-src: the one finding
  const { l } = lines(project({ files }), 'B11');
  assert.ok(l.length === 1 && /lacks CSP directive object-src \(/.test(l[0]), l.join('\n'));
  files['next.config.ts'] = files['next.config.ts'].replace(`"base-uri 'self'",`, `"base-uri 'self'",\n            "object-src 'none'",`);
  none(project({ files }), 'B11');
});
test('missing base-uri', () => { fails(project({ files: base('build-plumbing', { 'next.config.js': HEADERS.replace(" base-uri 'self';", '') }) }), 'B11', /CSP directive base-uri/); });
test('report-only ok at 7', () => { none(project({ files: base('build-plumbing', { 'next.config.js': HEADERS.replace("'Content-Security-Policy'", "'Content-Security-Policy-Report-Only'") }) }), 'B11'); });
test('no config', () => { const d = project({ files: { 'src/a.css': GOOD_CSS } }); fails(d, 'B11', /no deploy config, framework config or middleware/); });
test('step 8 report-only fails', () => { fails(project({ step: 'polish-launch', files: base('polish-launch', { 'uwg-docs/RELEASE-RECORD.md': CURL('Content-Security-Policy-Report-Only') }) }), 'B11', /enforcing/); });
test('step 8 no block', () => { fails(project({ step: 'polish-launch', files: base('polish-launch', { 'uwg-docs/RELEASE-RECORD.md': '# Release Record\n## 1. Automated Safety Floors\nheaders look fine\n' }) }), 'B11', /RELEASE-RECORD §1 needs the live `curl -sI <url>` output/); });

test('audit: B11 judges the final 2xx response and the enforcing policy, and finds nested configs', () => {
  const rec = (block) => `# Release Record\n## 1. Automated Safety Floors\n\`\`\`\n${block}\n\`\`\`\n`;
  const step8 = (block) => project({ step: 'polish-launch', files: base('polish-launch', { 'uwg-docs/RELEASE-RECORD.md': rec(block) }) });
  const all = CURL().match(/HTTP[\s\S]*?(?=\n```)/)[0];
  fails(step8(`${all.replace('HTTP/2 200', 'HTTP/2 301')}\n\nHTTP/2 200\nserver: x`), 'B11', /lacks content-security-policy/);
  fails(step8(all.replace('HTTP/2 200', 'HTTP/2 404')), 'B11', /is HTTP 404/);
  fails(step8(all.replace(/content-security-policy:.*/i, "content-security-policy: default-src 'self'\ncontent-security-policy-report-only: object-src 'none'; base-uri 'self'; frame-ancestors 'self'")), 'B11', /CSP directive object-src/);
  none(step8(`HTTP/1.1 301 Moved\nlocation: https://x/\n\n${all}`), 'B11');
  const sub = project({ files: { 'src/a.css': GOOD_CSS, 'web/next.config.ts': HEADERS, 'web/out/index.html': '<!doctype html>' } });
  const st = readState(sub); st.buildTarget = 'web/out'; fs.writeFileSync(path.join(sub, '.uwg/state.json'), JSON.stringify(st));
  none(sub, 'B11');
});

test('N3 B11 reads the _headers file in the build output', () => {
  const mk = (csp) => { const d = project({ files: { 'src/a.css': GOOD_CSS, 'out/index.html': '<h1>x</h1>', 'out/_headers': `/*\n  Content-Security-Policy: ${csp}\n  Strict-Transport-Security: max-age=1\n  X-Content-Type-Options: nosniff\n  Referrer-Policy: no-referrer\n  Permissions-Policy: camera=()\n` } }); const s = readState(d); s.buildTarget = 'out'; fs.writeFileSync(path.join(d, '.uwg/state.json'), JSON.stringify(s)); return d; };
  none(mk("default-src 'self'; object-src 'none'; base-uri 'none'; frame-ancestors 'none'"), 'B11');
  fails(mk("default-src 'self'"), 'B11', /CSP directive/);
});

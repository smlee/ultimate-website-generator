'use strict';
// Build gates B2 (foundations approved, no drift), B7 (the project's full check), B8 (secrets), B9 (initial JS budget).
const test = require('node:test');
const assert = require('node:assert');
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const zlib = require('zlib');
const { uwg, mkProject, readState, loadInternals, gitInit, REF_ROWS } = require('./helpers');

const rules = (bans) => `# Project Rules: T
## 1. The Bar
Reference work and the bar for this project, long enough to count.
${REF_ROWS}
## 2. Source-of-Truth Precedence
Owner words first, then primary documents, long enough to count.
## 3. Facts
Only facts from primary sources are used anywhere in this project.
## 6. Decisions in Force
- **Roles:** design: Model A · code: Model A · critique: Model B · images only: none · chosen by: "Model A designs and codes", 2026-12-15
## 5. Bans
\`\`\`uwg-bans
${bans}
\`\`\`
`;
const FOUNDATION = { 'uwg-docs/BRAND-KIT.md': 'kit', 'uwg-docs/EXPERIENCE-CONTRACT.md': 'contract', 'DESIGN.md': 'design', '.impeccable/design.json': '{}', 'uwg-docs/DESIGN-SYSTEM.md': 'system' };
const OK = 'check: node -e "process.exit(0)"\nschema-vertical: local';
function approveAll(dir, slugs = ['brand-kits', 'page-comps', 'design-system']) {
  const I = loadInternals(); const s = readState(dir); s.approvals = s.approvals || {};
  for (const slug of slugs) s.approvals[slug] = { approvedAt: new Date().toISOString(), note: 'ok', hashes: I.computeStepHashes(dir, I.stepBySlug(slug)) };
  fs.writeFileSync(path.join(dir, '.uwg/state.json'), JSON.stringify(s));
}
// A fresh v4 project at the given step whose foundations are approved.
function project({ step = 'build-plumbing', bans = OK, files = {}, state = {}, approve = true, git = false } = {}) {
  const dir = mkProject({ files: { ...FOUNDATION, 'uwg-docs/PROJECT-RULES.md': rules(bans) }, git });
  assert.strictEqual(uwg(['start', dir]).status, 0);
  const s = readState(dir); Object.assign(s, { currentStep: step }, state); fs.writeFileSync(path.join(dir, '.uwg/state.json'), JSON.stringify(s));
  if (approve) approveAll(dir);
  for (const [rel, body] of Object.entries(files)) { fs.mkdirSync(path.dirname(path.join(dir, rel)), { recursive: true }); fs.writeFileSync(path.join(dir, rel), body); }
  return dir;
}
const lines = (dir, gate) => { const r = uwg(['check', dir]); return { r, l: r.out.split('\n').filter((x) => new RegExp(`^(FAIL|WARN):\\s+${gate}:`).test(x)) }; };
const none = (dir, gate) => { const { r, l } = lines(dir, gate); assert.deepStrictEqual(l, [], r.out); };
const fails = (dir, gate, re) => { const { r, l } = lines(dir, gate); assert.ok(l.some((x) => /^FAIL:/.test(x) && re.test(x)), `expected FAIL ${gate} ${re}\n${r.out}`); return r; };
const gz = (kb) => { // bytes whose gzip is about kb KB
  let raw = crypto.randomBytes(kb * 1024); while (zlib.gzipSync(raw).length > kb * 1024) raw = raw.subarray(0, raw.length - 64); return raw;
};
const page = (src) => `<!doctype html><html lang="en"><head><title>x</title></head><body><main><h1>x</h1></main><script src="${src}"></script></body></html>`;

for (const step of ['build-plumbing', 'polish-launch']) {
  test(`good fixture has no B2, B7, B8, B9 at ${step}`, () => {
    const dir = project({ step, files: { 'index.html': page('/app.js'), 'app.js': gz(20) } });
    for (const g of ['B2', 'B7', 'B8', 'B9']) none(dir, g);
  });
  test(`B2 missing and drift at ${step}`, () => {
    let dir = project({ step }); const s = readState(dir); delete s.approvals['design-system']; fs.writeFileSync(path.join(dir, '.uwg/state.json'), JSON.stringify(s));
    fails(dir, 'B2', /no approval for design-system/);
    dir = project({ step }); fs.appendFileSync(path.join(dir, 'uwg-docs/BRAND-KIT.md'), ' edited'); fails(dir, 'B2', /uwg-docs\/BRAND-KIT\.md/);
  });
  test(`B7 pass, fail tail, missing at ${step}`, () => {
    none(project({ step }), 'B7');
    const r = fails(project({ step, bans: 'check: node -e "console.log(\'lint broke\');process.exit(3)"' }), 'B7', /exited 3/); assert.match(r.out, /lint broke/);
    fails(project({ step, bans: 'schema-vertical: local' }), 'B7', /no "check:" command/);
  });
  test(`B8 aws, env file, example ok, build output at ${step}`, () => {
    fails(project({ step, files: { 'src/config.ts': 'export const k = "AKIAABCDEFGHIJKLMNOP";' } }), 'B8', /src\/config\.ts \(AWS access key\)/);
    fails(project({ step, files: { '.env.production': 'X=1' } }), 'B8', /\.env\.production \(env file/);
    none(project({ step, files: { '.env.example': 'X=' } }), 'B8');
    fails(project({ step, state: { buildTarget: 'out' }, files: { 'out/app.js': '-----BEGIN RSA PRIVATE KEY-----\nabc' } }), 'B8', /out\/app\.js \(private key\)/);
  });
  test(`B9 over, under, CDN ignored at ${step}`, () => {
    fails(project({ step, files: { 'index.html': page('/app.js'), 'app.js': gz(70) } }), 'B9', /index\.html (69|70)\.\d KB/);
    none(project({ step, files: { 'index.html': page('/app.js'), 'app.js': gz(20) } }), 'B9');
    none(project({ step, files: { 'index.html': page('https://cdn.example/big.js') } }), 'B9');
  });
}

test('B8 reads source files', () => {
  const r = fails(project({ files: { 'src/config.ts': 'AKIAABCDEFGHIJKLMNOP' } }), 'B8', /src\/config\.ts/);
  assert.doesNotMatch(r.out, /TypeError/);
});

test('B8 reads every source extension', () => {
  for (const e of ['mts', 'cts', 'less']) fails(project({ files: { [`src/config.${e}`]: 'AKIAABCDEFGHIJKLMNOP' } }), 'B8', new RegExp(`src/config\\.${e}`));
});
test('B8 gitignored .env is not in the repo, so it passes', () => {
  const dir = project({ git: true, files: { '.gitignore': '.env\n', '.env': 'SECRET=1' } });
  none(dir, 'B8');
});

test('B2 design md refresh allowed at 8', () => {
  let dir = project({ step: 'polish-launch' }); fs.appendFileSync(path.join(dir, 'DESIGN.md'), ' refreshed'); fs.appendFileSync(path.join(dir, '.impeccable/design.json'), ' '); none(dir, 'B2');
  dir = project({ step: 'polish-launch' }); fs.appendFileSync(path.join(dir, 'uwg-docs/DESIGN-SYSTEM.md'), ' edited'); fails(dir, 'B2', /DESIGN-SYSTEM\.md/);
});

test('B7 runs the check command once per uwg check', () => {
  const dir = project({ bans: `check: node -e "require('fs').appendFileSync('runs.txt','x')"` });
  uwg(['check', dir]);
  assert.strictEqual(fs.readFileSync(path.join(dir, 'runs.txt'), 'utf8'), 'x');
});

test('B8 GitHub fine-grained token (gitleaks github-fine-grained-pat)', () => {
  fails(project({ files: { 'src/gh.ts': `const t = "github_pat_${'A1b2'.repeat(20)}Zz";` } }), 'B8', /src\/gh\.ts \(GitHub fine-grained token\)/);
});

test('audit: B9 and B8 never crash; every .env* blocks; key files are read', () => {
  let r = uwg(['check', project({ files: { 'index.html': page('/app%zz.js') + page('?v=1') + page('/') } })]);
  assert.doesNotMatch(r.out, /URIError|EISDIR|\n\s+at /, r.out);
  const dir = project({ state: { buildTarget: 'out' }, files: { 'out/index.html': page('/a.js') } }); fs.symlinkSync('/nonexistent/x', path.join(dir, 'out/gone.js'));
  r = uwg(['check', dir]); assert.doesNotMatch(r.out, /ENOENT|\n\s+at /, r.out);
  for (const f of ['.env.development.local', '.envrc']) fails(project({ files: { [f]: 'X=1' } }), 'B8', new RegExp(f.replace(/\./g, '\\.')));
  fails(project({ files: { 'deploy/server.pem': '-----BEGIN PRIVATE KEY-----\nabc' } }), 'B8', /deploy\/server\.pem \(private key\)/);
});
test('audit: the Step 8 sidecar refresh is bound by the polish-launch approval', () => {
  const I = loadInternals(); const dir = project({ step: 'polish-launch' });
  assert.ok(Object.keys(I.computeStepHashes(dir, I.stepBySlug('polish-launch'))).includes('.impeccable/design.json'));
});

// ---- F7, F14 ----
const warnLine = (dir, gate, re) => { const { r, l } = lines(dir, gate); assert.ok(l.some((x) => /^WARN:/.test(x) && re.test(x)), `expected WARN ${gate} ${re}\n${r.out}`); };
const doc = (head) => `<!doctype html><html lang="en"><head><title>x</title>${head}</head><body><main><h1>x</h1></main></body></html>`;
test('F7 B9 counts preloaded modules, static imports and unquoted src', () => {
  const t = (head, files) => project({ state: { buildTarget: 'out' }, files: { 'out/index.html': doc(head), ...files } });
  fails(t('<script type="module" src="/m.js"></script><link rel="modulepreload" href="/a.js">', { 'out/m.js': '1', 'out/a.js': gz(70) }), 'B9', /index\.html/);
  fails(t('<script type="module" src="/m.js"></script>', { 'out/m.js': 'import "./a.js";', 'out/a.js': gz(70) }), 'B9', /index\.html/);
  fails(t('<script src=/a.js></script>', { 'out/a.js': gz(70) }), 'B9', /index\.html/);
  none(t('<script type="module" src="/m.js"></script><link rel="modulepreload" href="/m.js">', { 'out/m.js': 'const x = () => import("./a.js");', 'out/a.js': gz(70) }), 'B9'); // counted once; a lazy import is not initial
});
test('F7 B9 names a local script it cannot find', () => {
  const d = project({ state: { buildTarget: '.next/server/app' }, files: { '.next/server/app/index.html': doc('<script src="/_next/static/chunks/main.js" async=""></script>'), '.next/static/chunks/other.js': gz(70) } });
  warnLine(d, 'B9', /_next\/static\/chunks\/main\.js/);
  none(project({ files: { 'index.html': doc('<script src="https://cdn.example/x.js"></script>') } }), 'B9');
});
test('F14 example env files pass; a real one says it must be git-ignored', () => {
  none(project({ files: { '.env.template': 'A=', '.env.sample': 'A=', '.env.local.example': 'A=' } }), 'B8');
  fails(project({ files: { '.env': 'A=1' } }), 'B8', /git-ignored/);
  fails(project({ files: { '.env.sample': 'K=AKIA' + 'ABCDEFGHIJKLMNOP' } }), 'B8', /\.env\.sample \(AWS access key\)/);
});

// ---- N4, N5 ----
test('N4 B8 reads project docs, review pages, scripts, Dockerfiles and undeclared build output', () => {
  const K = 'AKIA' + 'ABCDEFGHIJKLMNOP';
  for (const f of ['uwg-docs/notes.md', '.lavish/review.html', '.impeccable/a.json', 'deploy.sh', 'tools/sync.py', 'Dockerfile', 'docker/Dockerfile.prod', 'lib/a.rb', 'infra/main.tf', 'dist/app.js']) fails(project({ files: { [f]: `key = ${K}` } }), 'B8', new RegExp(`${f.replace(/\./g, '\\.')} \\(AWS access key\\)`));
  fails(project({ files: { 'build/.env': 'A=1' } }), 'B8', /build\/\.env \(env file/);
  none(project({ git: true, files: { '.gitignore': 'dist\n.lavish\nbuild\n', 'dist/app.js': K, '.lavish/a.html': K, 'build/.env': 'A=1' } }), 'B8'); // ignored by git, so not in the repo
  none(project({ files: { 'uwg-docs/notes.md': 'Keys start with AKIA; keep them in the host secret store.', 'deploy.sh': 'echo "$AWS_ACCESS_KEY_ID"', Dockerfile: 'FROM node:24\nARG TOKEN\n' } }), 'B8');
});
test('N5 B9 counts inline scripts and skips commented-out ones and page data', () => {
  const t = (head) => project({ files: { 'index.html': doc(head), 'app.js': gz(70) } }); const big = gz(70).toString('base64');
  fails(t(`<script>const x="${big}"</script>`), 'B9', /index\.html/);
  none(t('<!-- <script src="/app.js"></script> --><!-- <script src="/gone.js"></script> -->'), 'B9');
  none(t(`<script type="application/json">"${big}"</script><script>self.__next_f.push([1,"${big}"])</script>`), 'B9'); // data, not code
  fails(t('<script>const a = "<!--";</script><script src="/app.js"></script><script>const b = "-->";</script>'), 'B9', /index\.html/);
});

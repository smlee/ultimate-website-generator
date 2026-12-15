'use strict';
// Shared harness for the UWG tests. Every test drives the real CLI (the live path), never internal functions.
// Run: node --test tests/*.test.js   (set TMPDIR to keep the temporary projects somewhere disposable)
const fs = require('fs');
const os = require('os');
const path = require('path');
const { spawnSync } = require('child_process');
const zlib = require('zlib');
const crypto = require('crypto');
const vm = require('vm');

const UWG = path.resolve(__dirname, '..', 'scripts', 'uwg');

function uwg(args, opts = {}) {
  const r = spawnSync(process.execPath, [UWG, ...args], { encoding: 'utf8', timeout: opts.timeout || 120000, cwd: opts.cwd, env: opts.env || process.env });
  return { status: r.status, out: (r.stdout || '') + (r.stderr || ''), stdout: r.stdout || '', stderr: r.stderr || '' };
}

// files: { 'rel/path': 'content' | Buffer }; state: object written to .uwg/state.json as is
function mkProject({ files = {}, state = null, git = false } = {}) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'uwg-t-'));
  for (const [rel, body] of Object.entries(files)) {
    const p = path.join(dir, rel);
    fs.mkdirSync(path.dirname(p), { recursive: true });
    fs.writeFileSync(p, body);
  }
  if (state) {
    fs.mkdirSync(path.join(dir, '.uwg'), { recursive: true });
    fs.writeFileSync(path.join(dir, '.uwg', 'state.json'), JSON.stringify(state, null, 2));
  }
  if (git) gitInit(dir);
  return dir;
}

function gitInit(dir) {
  const g = (...a) => spawnSync('git', ['-C', dir, ...a], { encoding: 'utf8' });
  g('init', '-q'); g('config', 'user.email', 't@t'); g('config', 'user.name', 't'); g('add', '-A'); g('commit', '-qm', 'init', '--allow-empty');
  return g;
}

function readState(dir) { return JSON.parse(fs.readFileSync(path.join(dir, '.uwg', 'state.json'), 'utf8')); }

// Context-law count (SKILL.md, context law): playbook + slices (+ build-standards when embedded); the K/C studio section 2a is excluded.
function packetLawLines(packet) {
  const start = packet.indexOf('\n# 2. Step');
  const end = packet.search(/\n---\n# (?:3|4)\. /);
  const body = packet.slice(start, end === -1 ? undefined : end);
  return body.replace(/\n# 2a\.[\s\S]*?(?=\n---\n# 2[b-z]\.)/, '').split('\n').length;
}

// The CLI's own pure functions (parseBans, sourceHash, ...), loaded without running a command: the script runs in a
// sandbox whose process.exit throws, after `--help`. Use only for pure helpers no command exposes; gates are tested through uwg().
let _internals = null;
function loadInternals() {
  if (_internals) return _internals;
  const STOP = Symbol('exit');
  const proc = Object.create(process, { argv: { value: [process.execPath, UWG, '--help'] }, exit: { value: () => { throw STOP; } } });
  const ctx = { require, process: proc, console: { log() {}, error() {} }, __dirname: path.dirname(UWG), __filename: UWG, Buffer, URL, setTimeout, clearTimeout };
  vm.createContext(ctx);
  const src = fs.readFileSync(UWG, 'utf8').replace(/^#!.*\n/, '');
  try { vm.runInContext(src, ctx, { filename: UWG }); } catch (e) { if (e !== STOP) throw e; }
  // top-level const/let live in the context's script scope, not on its global object: read every name through the context
  _internals = new Proxy({}, { get: (_, name) => (typeof name === 'string' ? vm.runInContext(name, ctx) : undefined) });
  return _internals;
}

// A real PNG of random noise (incompressible, so it clears the 15 KB floor) of the given size; every call gives new bytes.
function mkPng(width, height) {
  const crc = (buf) => { let c = ~0; for (const b of buf) { c ^= b; for (let k = 0; k < 8; k++) c = (c >>> 1) ^ (0xEDB88320 & -(c & 1)); } return ~c >>> 0; };
  const chunk = (type, data) => { const len = Buffer.alloc(4); len.writeUInt32BE(data.length); const td = Buffer.concat([Buffer.from(type), data]); const c = Buffer.alloc(4); c.writeUInt32BE(crc(td)); return Buffer.concat([len, td, c]); };
  const ihdr = Buffer.alloc(13); ihdr.writeUInt32BE(width, 0); ihdr.writeUInt32BE(height, 4); ihdr[8] = 8; ihdr[9] = 0;
  const raw = crypto.randomBytes((width + 1) * height);
  for (let i = 0; i < raw.length; i += width + 1) raw[i] = 0; // filter byte per row
  return Buffer.concat([Buffer.from([0x89, 0x50, 0x4E, 0x47, 0x0D, 0x0A, 0x1A, 0x0A]), chunk('IHDR', ihdr), chunk('IDAT', zlib.deflateSync(raw)), chunk('IEND', Buffer.alloc(0))]);
}

// Writes a page's two screenshots at sizes the gates accept; a kit board needs { desktop: [2880, 40] }.
function fakeShots(html, { desktop = [1440, 820], phone = [390, 780] } = {}) {
  for (const [view, size] of Object.entries({ desktop, phone })) fs.writeFileSync(html.replace(/\.html$/, `.${view}.png`), mkPng(...size));
}

// G11: a PROJECT-RULES §1 reference row with 3 studied URLs for every step, for fixtures that must pass the bar gate.
const SLUGS = ['discovery', 'psychology-ia', 'copy-narrative', 'brand-kits', 'page-comps', 'design-system', 'build-plumbing', 'polish-launch'];
const REF_ROWS = SLUGS.map((slug) => `- **Reference work · ${slug}:** https://a.example (type scale) · https://b.example (signature hover) · https://c.example (scroll-linked hero)`).join('\n');

module.exports = { REF_ROWS, UWG, uwg, mkProject, gitInit, readState, packetLawLines, loadInternals, mkPng, fakeShots };

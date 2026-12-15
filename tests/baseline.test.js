'use strict';
// The shared harness works against the CLI as it is.
const test = require('node:test');
const assert = require('node:assert');
const { uwg, mkProject, packetLawLines } = require('./helpers');

test('status works on a fresh state', () => {
  const dir = mkProject({ state: { version: 4, currentStep: 'discovery', approvals: {} } });
  const r = uwg(['status', dir]);
  assert.strictEqual(r.status, 0, r.out);
  assert.match(r.out, /Step 1 of \d+/);
});

test('check fails without state', () => {
  const r = uwg(['check', '/nonexistent-uwg-project']);
  assert.strictEqual(r.status, 2);
  assert.match(r.out, /No UWG state found/);
});

test('packetLawLines excludes 2a', () => {
  const block = (n) => Array.from({ length: n }, (_, i) => `line ${i}`).join('\n');
  const packet = ['# UWG BRIEF PACKET', '---', '# 1. PROJECT-RULES.md', block(5),
    '---', '# 2. Step 4 playbook', block(10),
    '---', '# 2a. Studio rounds', block(31),
    '---', '# 2b. Pattern slices for this step', block(8),
    '---', '# 3. Artifact: x.md', block(4)].join('\n');
  // leading break + "# 2." heading + 10 lines + the two "---" rules + "# 2b." heading + 8 lines; the 31-line 2a section is gone
  assert.strictEqual(packetLawLines(packet), 1 + 1 + 10 + 2 + 1 + 8);
  assert.ok(!/Studio rounds/.test(packet.slice(packet.indexOf('# 2b.'))));
});

// Locate a Chromium binary for headless measurement (override with UWG_CHROME), and start it.
import fs from 'node:fs'; import path from 'node:path'; import { execSync, spawn } from 'node:child_process';
export const NO_CHROME = 'no Chrome or Chromium found. Install Google Chrome, or run `npx playwright install chromium`, or set UWG_CHROME to the full path of a browser';
export function findChrome() {
  if (process.env.UWG_CHROME) return fs.existsSync(process.env.UWG_CHROME) ? process.env.UWG_CHROME : null;
  const pw = path.join(process.env.HOME || '', '.cache', 'ms-playwright');
  if (fs.existsSync(pw)) {
    for (const d of fs.readdirSync(pw).sort().reverse()) {
      for (const rel of ['chrome-headless-shell-linux64/chrome-headless-shell', 'chrome-linux/chrome', 'chrome-linux64/chrome', 'chrome-mac/Chromium.app/Contents/MacOS/Chromium']) {
        const p = path.join(pw, d, rel); if (fs.existsSync(p)) return p;
      }
    }
  }
  const mac = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'; if (fs.existsSync(mac)) return mac;
  for (const c of ['google-chrome', 'chromium', 'chromium-browser', 'chrome']) { try { const p = execSync(`command -v ${c}`, { stdio: ['ignore', 'pipe', 'ignore'] }).toString().trim(); if (p) return p; } catch {} }
  return null;
}
export const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
// Starts the browser and opens its page. The browser picks a free port and prints it, so two runs at once never talk to each other's browser.
// send(method, params) answers with the reply; on[event](params) is called for events. null when the browser does not start in 30 s.
export async function openPage(chrome) {
  const proc = spawn(chrome, ['--headless=new', '--no-sandbox', '--hide-scrollbars', '--remote-debugging-port=0', 'about:blank'], { stdio: ['ignore', 'ignore', 'pipe'] }); process.on('exit', () => proc.kill()); stopWithParent(); // it never outlives this script, however that ends
  let said = ''; const port = await new Promise((r) => { setTimeout(r, 30000).unref(); proc.on('error', () => r()); proc.on('exit', () => r()); proc.stderr.on('data', (d) => { if (said === null) return; said += d; const m = said.match(/DevTools listening on ws:\/\/[^/]*:(\d+)\//); if (m) { said = null; r(m[1]); } }); });
  let page; for (let i = 0; port && !page && i < 50; i++) { try { page = (await (await fetch(`http://127.0.0.1:${port}/json/list`)).json()).find((t) => t.type === 'page'); } catch {} if (!page) await sleep(200); }
  if (!page) { proc.kill(); return null; }
  const ws = new WebSocket(page.webSocketDebuggerUrl); await new Promise((r) => ws.addEventListener('open', r));
  let id = 0; const pending = new Map(); const on = {};
  ws.addEventListener('message', (e) => { const m = JSON.parse(e.data); if (m.id) { pending.get(m.id)?.(m); pending.delete(m.id); } else on[m.method]?.(m.params); });
  const send = (method, params = {}) => new Promise((r) => { pending.set(++id, r); ws.send(JSON.stringify({ id, method, params })); });
  return { send, on, close: () => { ws.close(); proc.kill(); } };
}
// When uwg starts this script (UWG_PARENT_PID), stop with it, however it ends: a killed parent changes process.ppid on Linux and macOS. A run by hand is left alone.
function stopWithParent() {
  const parent = Number(process.env.UWG_PARENT_PID); if (!parent) return;
  setInterval(() => { if (process.ppid !== parent) process.exit(1); }, 250).unref();
}

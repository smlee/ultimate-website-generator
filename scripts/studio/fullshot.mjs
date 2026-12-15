// Full-page screenshot via CDP, keeping the real viewport height (so 100vh sections stay true).
// UWG studio: full-length screenshot that keeps the real viewport height.
// usage: node fullshot.mjs <url> <out.png> <width> <viewportHeight> [mobile] [scale]
// env UWG_SHOT_OPEN=1 opens every <details> before capture, so reviewers see collapsed content too.
// env UWG_SHOT_SITE=<host> is the site's own address without www.: what the page asks of it comes from the local server instead.
// Prints { out, width, height }.
import fs from 'node:fs';
import { findChrome, NO_CHROME, openPage, sleep } from './chrome.mjs';
const [url, out, W = '1440', VH = '900', mobile = '0', scale = '1'] = process.argv.slice(2);
const CH = findChrome(); if (!CH) { console.error(NO_CHROME); process.exit(2); }
setTimeout(() => { console.error('fullshot: timeout', url); process.exit(3); }, +(process.env.UWG_SHOT_TIMEOUT || 120000)).unref();
const browser = await openPage(CH); if (!browser) { console.error('fullshot: the browser did not start'); process.exit(3); }
const { send, on } = browser;
const site = process.env.UWG_SHOT_SITE; await send('Page.enable');
if (site) {
  on['Fetch.requestPaused'] = async ({ requestId, request }) => { const u = new URL(request.url); const r = await fetch(new URL(u.pathname + u.search, url)); send('Fetch.fulfillRequest', { requestId, responseCode: r.status, responseHeaders: [{ name: 'content-type', value: r.headers.get('content-type') || 'text/plain' }, { name: 'access-control-allow-origin', value: '*' }], body: Buffer.from(await r.arrayBuffer()).toString('base64') }); };
  await send('Fetch.enable', { patterns: ['', 'www.'].map((w) => ({ urlPattern: `*://${w}${site}/*` })) });
}
await send('Emulation.setDeviceMetricsOverride', { width: +W, height: +VH, deviceScaleFactor: +scale, mobile: mobile === '1' });
await send('Page.navigate', { url });
await sleep(6000);
// trigger lazy/scroll-reveal content, then return to top
await send('Runtime.evaluate', { expression: `(async()=>{document.querySelectorAll('img[loading=lazy]').forEach(i=>i.loading='eager');const go=(y)=>scrollTo({top:y,behavior:'instant'}),h=document.documentElement.scrollHeight;for(let y=0;y<h;y+=400){go(y);await new Promise(r=>setTimeout(r,60));}go(0);})()`, awaitPromise: true });
await send('Runtime.evaluate', { expression: "(()=>{const s=document.createElement('style');s.textContent='*{animation:none!important;transition:none!important}[class*=reveal],[class*=fade],[data-reveal],[data-aos]{opacity:1!important;transform:none!important;visibility:visible!important}';document.head.appendChild(s);document.querySelectorAll('.reveal').forEach(e=>e.classList.add('is-visible'))})()" }); await sleep(1500);
if (process.env.UWG_SHOT_OPEN) { await send('Runtime.evaluate', { expression: "document.querySelectorAll('details').forEach(d=>{if(!d.closest(\"header,nav,[role=navigation]\"))d.open=true})" }); await sleep(800); }
// wait until every image has loaded and decoded, fonts are ready and two frames have painted;
// without this a large hero (async decode) can be captured blank on a cold cache
await send('Runtime.evaluate', { expression: "(async()=>{await Promise.all([...document.images].map(i=>(i.complete?Promise.resolve():new Promise(r=>{i.addEventListener('load',r,{once:true});i.addEventListener('error',r,{once:true});setTimeout(r,8000);})).then(()=>i.decode?Promise.race([i.decode().catch(()=>{}),new Promise(r=>setTimeout(r,8000))]):0)));await document.fonts.ready;await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)));})()", awaitPromise: true }); await sleep(300);
const m = await send('Page.getLayoutMetrics');
const H = Math.ceil(m.result.cssContentSize.height);
// note: headless captureBeyondViewport can still drop a decoded image (seen on a 1440 hero, ~1 in 3 runs) although the DOM
// reports it complete and visible; check the fold of every capture before showing it, and recapture if blank
const shot = await send('Page.captureScreenshot', { format: 'png', captureBeyondViewport: true, clip: { x: 0, y: 0, width: +W, height: H, scale: 1 } });
fs.writeFileSync(out, Buffer.from(shot.result.data, 'base64'));
console.log(JSON.stringify({ out, width: +W, height: H }));
browser.close();

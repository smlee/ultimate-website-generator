#!/usr/bin/env node
// UWG studio: measure a rendered page the way a visitor sees it (any business type).
// usage: node measure.mjs <url|file> [--shots <prefix>] [--width 390] [--height 844]
// prints JSON: {url, finalUrl, status, failed, h, screens, words, h2, internalPages, tel (visible), deadHash, fonts[], colors[], opening[] (first visible headlines)}
// failed: null, or why this page is not data (no load, HTTP error, block or challenge page, almost no text); the exit code is then 1
import fs from 'node:fs'; import path from 'node:path';
import { findChrome, NO_CHROME, openPage, sleep } from './chrome.mjs';
const args = process.argv.slice(2); let url = args[0];
const opt = (k, d) => { const i = args.indexOf(k); return i > -1 ? args[i + 1] : d; };
if (!url) { console.error('usage: measure.mjs <url|file> [--shots prefix]'); process.exit(2); }
if (!/^[a-z]+:\/\//i.test(url)) url = 'file://' + path.resolve(url);
const W = +opt('--width', 390), H = +opt('--height', 844), shots = opt('--shots', null);
const CH = findChrome(); if (!CH) { console.log(JSON.stringify({ url, failed: NO_CHROME })); process.exit(1); }
const bail = (e) => { console.log(JSON.stringify({ url, failed: e })); process.exit(1); };
const killer = setTimeout(() => bail('timeout'), 70000);
const browser = await openPage(CH); if (!browser) bail('chrome-start'); const { send, on } = browser;
let doc = {}; on['Network.responseReceived'] = (e) => { if (e.type === 'Document' && e.frameId === main) doc = e.response; };
await send('Page.enable'); await send('Network.enable'); const main = (await send('Page.getFrameTree')).result.frameTree.frame.id;
await send('Emulation.setDeviceMetricsOverride', { width: W, height: H, deviceScaleFactor: 1, mobile: W < 800 });
const nav = await send('Page.navigate', { url }); if (nav.result?.errorText) bail(nav.result.errorText); await sleep(6000);
// reveal scroll-triggered content (any framework), then measure what a visitor would see
await send('Runtime.evaluate', { awaitPromise: true, expression: `(async()=>{for(let y=0;y<document.documentElement.scrollHeight&&y<80000;y+=500){scrollTo(0,y);await new Promise(r=>setTimeout(r,40));}scrollTo(0,0);const s=document.createElement('style');s.textContent='*{animation:none!important;transition:none!important}[class*=reveal],[class*=fade],[data-reveal],[data-aos]{opacity:1!important;transform:none!important;visibility:visible!important}';document.head.appendChild(s);})()` });
await sleep(1200);
const r = await send('Runtime.evaluate', { returnByValue: true, expression: `(()=>{const txt=document.body.innerText||'';const cjk=(txt.match(/[\\u3040-\\u30ff\\u3400-\\u9fff]/g)||[]).length;const words=txt.replace(/[\\u3040-\\u30ff\\u3400-\\u9fff]/g,' ').split(/\\s+/).filter(Boolean).length+Math.round(cjk/2);const h=document.documentElement.scrollHeight;const host=location.host;const links=[...document.querySelectorAll('a[href]')];const internal=new Set(links.map(a=>{try{const u=new URL(a.href,location.href);return (u.host===host&&u.pathname!==location.pathname&&!u.hash)?u.pathname:null}catch{return null}}).filter(Boolean));const fam={};const col={};for(const el of document.querySelectorAll('h1,h2,h3,p,a,button,li,span')){const cs=getComputedStyle(el);if(!el.offsetParent&&cs.position!=='fixed')continue;const f=cs.fontFamily.split(',')[0].replace(/["']/g,'').trim();const tag=/^H[1-3]$/.test(el.tagName)?'heading':'text';fam[tag+':'+f]=(fam[tag+':'+f]||0)+1;col[cs.color]=(col[cs.color]||0)+1;const bg=cs.backgroundColor;if(bg&&bg!=='rgba(0, 0, 0, 0)')col['bg '+bg]=(col['bg '+bg]||0)+1;}const top=(o,n)=>Object.entries(o).sort((a,b)=>b[1]-a[1]).slice(0,n).map(([k,v])=>k+' ×'+v);return {finalUrl:location.href,blocked:words<200&&/captcha|security verification|just a moment|access denied|you are (a )?human|not a robot|unusual traffic|checking your browser|request (was )?blocked/i.test(document.title+' '+txt),h,screens:+(h/${H}).toFixed(1),words,h2:document.querySelectorAll('h2').length,internalPages:internal.size,tel:[...document.querySelectorAll('a[href^="tel:"]')].filter(a=>a.getClientRects().length).length,deadHash:links.filter(a=>a.getAttribute('href')==='#').length,fonts:top(fam,6),colors:top(col,8),opening:(()=>{const vis=e=>{const r=e.getBoundingClientRect();return r.height>0&&r.top<1600};const h=[...document.querySelectorAll('h1,h2,[class*=hero] p,[class*=title]')].filter(vis).slice(0,3).map(e=>e.innerText.trim().replace(/\\s+/g,' ').slice(0,140)).filter(Boolean);return h})()}})()` });
if (shots) { const s = await send('Page.captureScreenshot', { format: 'jpeg', quality: 72 }); fs.writeFileSync(`${shots}-${W}.jpg`, Buffer.from(s.result.data, 'base64')); }
const { blocked, finalUrl = null, ...page } = r.result.result.value || {}; const status = doc.status || null; // a file has no status
const failed = !finalUrl ? 'the page could not be read' : status >= 400 ? `HTTP ${status}` : blocked ? 'a block or challenge page' : page.words < 20 ? 'almost no text' : null;
console.log(JSON.stringify({ url, finalUrl, status, failed, ...page })); clearTimeout(killer); browser.close(); process.exit(failed ? 1 : 0);

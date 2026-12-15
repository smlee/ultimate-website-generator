#!/usr/bin/env node
// UWG studio: audit a rendered page's layout the way a visitor meets it (any business type).
// usage: node layout-audit.mjs <url|file> [--width 1440] [--height 820]
// prints JSON: {url, width, overflowX, images:[{src, widthShare, top, inset}], closedDetails:[{summary, hasTable, navTarget}],
//               callPath:[{at, visibleTel}], brokenWords:[{word, where}], smallTargets:[{text, href, h}], lineStartPunct:[{text, where}]}  (callPath only on phone widths)
// - brokenWords: words split across two lines (a CJK word broken mid-syllable-group, or a Latin word wrapped mid-word because its
//   column is too narrow). Any language; append ?lang=xx or #hash to the URL to audit another language view.
// - smallTargets (phone widths): visible links and buttons under 44px tall (tel:, mailto: and every control).
// - images: content images taller than 200px, with their rendered width as a share of the viewport.
//   An image marked data-uwg-inset="<reason>" is reported with inset set and is never flagged.
// - closedDetails: <details> that are closed on load and hold a table, or are the target of a nav link.
// - callPath: at 25/50/75/95% of the page, whether a tel: link is visible inside the viewport and at least 40px tall.
import path from 'node:path';
import { findChrome, NO_CHROME, openPage, sleep } from './chrome.mjs';
const args = process.argv.slice(2); let url = args[0];
const opt = (k, d) => { const i = args.indexOf(k); return i > -1 ? args[i + 1] : d; };
if (!url) { console.error('usage: layout-audit.mjs <url|file> [--width 1440] [--height 820]'); process.exit(2); }
if (!/^[a-z]+:\/\//i.test(url)) url = 'file://' + path.resolve(url);
const W = +opt('--width', 1440), H = +opt('--height', W < 800 ? 720 : 820);
const CH = findChrome(); if (!CH) { console.log(JSON.stringify({ url, error: NO_CHROME })); process.exit(0); }
const bail = (e) => { console.log(JSON.stringify({ url, error: e })); process.exit(0); };
const killer = setTimeout(() => bail('timeout'), 80000);
const browser = await openPage(CH); if (!browser) bail('chrome-start'); const { send } = browser;
const evalv = async (expression) => (await send('Runtime.evaluate', { expression, returnByValue: true, awaitPromise: true })).result?.result?.value;
await send('Page.enable');
await send('Emulation.setDeviceMetricsOverride', { width: W, height: H, deviceScaleFactor: 1, mobile: W < 800 });
await send('Page.navigate', { url }); await sleep(5000);
await evalv(`(async()=>{for(let y=0;y<document.documentElement.scrollHeight&&y<80000;y+=500){scrollTo(0,y);await new Promise(r=>setTimeout(r,40));}scrollTo(0,0);})()`);
await sleep(600);
const base = await evalv(`(()=>{
  const iw=innerWidth, out={overflowX: document.documentElement.scrollWidth>iw+1, images:[], closedDetails:[]};
  for(const img of document.querySelectorAll('img')){
    const r=img.getBoundingClientRect(); const cs=getComputedStyle(img);
    if(r.height<200||r.width<1||cs.display==='none'||cs.visibility==='hidden') continue;
    let vis=r, el=img.parentElement; // clip by overflow-hidden ancestors
    while(el&&el!==document.body){const s=getComputedStyle(el);if(/hidden|clip/.test(s.overflow+s.overflowX)){const pr=el.getBoundingClientRect();vis={left:Math.max(vis.left,pr.left),right:Math.min(vis.right,pr.right)};}el=el.parentElement;}
    const w=Math.max(0,Math.min(iw,vis.right)-Math.max(0,vis.left));
    out.images.push({src:(img.currentSrc||img.src).split('/').pop(), widthShare:+(w/iw).toFixed(3), top:Math.round(r.top+scrollY), inset:img.closest('[data-uwg-inset]')?.getAttribute('data-uwg-inset')||null});
  }
  const navTargets=new Set([...document.querySelectorAll('header a[href*="#"], nav a[href*="#"]')].map(a=>{try{const u=new URL(a.href);return u.pathname===location.pathname?u.hash.slice(1):null}catch{return null}}).filter(Boolean));
  for(const d of document.querySelectorAll('details')){ if(d.open) continue;
    const ids=[d.id,...[...d.querySelectorAll('[id]')].map(e=>e.id)];
    out.closedDetails.push({summary:(d.querySelector('summary')?.innerText||'').trim().slice(0,60), hasTable:!!d.querySelector('table'), navTarget:ids.some(i=>navTargets.has(i))});
  }
  // words split across lines: a word whose range spans more than one line box
  out.brokenWords=[]; const seen=new Set();
  const tw=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT,{acceptNode:n=>{const e=n.parentElement;if(!e||/^(SCRIPT|STYLE|NOSCRIPT)$/.test(e.tagName))return 2;const cs=getComputedStyle(e);if(cs.display==='none'||cs.visibility==='hidden'||!e.getClientRects().length)return 2;return 1;}});
  let n; while((n=tw.nextNode())&&out.brokenWords.length<40){ const t=n.data; const re=/[\\p{L}\\p{N}'’]{3,}/gu; let m;
    while((m=re.exec(t))){ const r=document.createRange(); r.setStart(n,m.index); r.setEnd(n,m.index+m[0].length);
      const tops=new Set([...r.getClientRects()].filter(x=>x.width>0).map(x=>Math.round(x.top)));
      if(tops.size>1){ const k=m[0]; if(seen.has(k)) continue; seen.add(k); const e=n.parentElement; out.brokenWords.push({word:k, where:(e.closest('[id]')?.id||e.tagName.toLowerCase())}); } } }
  // punctuation that starts a line (a "·" or closing mark wrapped away from the word before it), any language
  out.lineStartPunct=[]; { const blockOf=e=>{while(e&&getComputedStyle(e).display.startsWith('inline'))e=e.parentElement;return e;};
    const rectAt=(node,i)=>{const r=document.createRange();r.setStart(node,i);r.setEnd(node,i+1);return [...r.getClientRects()].find(x=>x.width>0)||null;};
    const tw2=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT,{acceptNode:n=>{const e=n.parentElement;if(!e||/^(SCRIPT|STYLE|NOSCRIPT)$/.test(e.tagName))return 2;const cs=getComputedStyle(e);if(cs.display==='none'||cs.visibility==='hidden'||!e.getClientRects().length)return 2;return 1;}});
    let last=null; let n2; while((n2=tw2.nextNode())&&out.lineStartPunct.length<40){ const t=n2.data; const blk=blockOf(n2.parentElement);
      for(let i=0;i<t.length;i++){ const c=t[i]; if(c==='⁠'||c==='​') continue; if(/\\s/.test(c)){ last=null; continue; }
        if(/[·.,)\\]!?:;」』”’%]/.test(c)&&last&&last.blk===blk){ const a=rectAt(last.node,last.i), b=rectAt(n2,i);
          if(a&&b&&b.top>a.bottom-2&&b.left<a.left){ const e=n2.parentElement; out.lineStartPunct.push({text:(last.node.data.slice(Math.max(0,last.i-6),last.i+1)+' / '+t.slice(i,i+8)).replace(/⁠/g,''), where:(e.closest('[id]')?.id||e.tagName.toLowerCase())}); } }
        last={node:n2,i,blk}; } } }
  out.smallTargets=[];
  if(iw<800) for(const a0 of document.querySelectorAll('a[href],button,input:not([type=hidden]),summary')){ const a=a0.closest('label')||a0; const r=a.getBoundingClientRect(); const cs=getComputedStyle(a);
    if(r.width<=2||r.height<=2||cs.visibility==='hidden'||a.closest('[hidden]')) continue; if(r.height<44) out.smallTargets.push({text:(a.innerText||a.value||a.getAttribute('aria-label')||'').trim().slice(0,40), href:(a.getAttribute('href')||'').slice(0,40), h:Math.round(r.height)}); }
  return out;})()`);
const callPath = [];
if (W < 800) {
  for (const f of [0.25, 0.5, 0.75, 0.95]) {
    const v = await evalv(`(async()=>{const h=document.documentElement.scrollHeight-innerHeight;scrollTo(0,Math.round(h*${f}));await new Promise(r=>setTimeout(r,500));
      return [...document.querySelectorAll('a[href^="tel:"]')].some(a=>{const r=a.getBoundingClientRect();const cs=getComputedStyle(a);return r.height>=40&&r.top>=0&&r.bottom<=innerHeight&&r.width>0&&cs.visibility!=='hidden'&&+cs.opacity>0.5&&document.elementFromPoint(r.left+r.width/2,r.top+r.height/2)?.closest('a[href^="tel:"]')===a;});})()`);
    callPath.push({ at: f, visibleTel: !!v });
  }
}
console.log(JSON.stringify({ url, width: W, ...(base || { error: 'eval' }), callPath }));
clearTimeout(killer); browser.close(); process.exit(0);

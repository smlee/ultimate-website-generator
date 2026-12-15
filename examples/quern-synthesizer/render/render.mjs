// node render.mjs <jobs.json> [only]  -> writes PNGs. Runs WebGL2 in headless Chromium (CPU is fine).
import fs from 'node:fs';import path from 'node:path';import http from 'node:http';import {spawn} from 'node:child_process';
const D=import.meta.dirname,ch=process.env.UWG_CHROME||process.env.HOME+'/.cache/ms-playwright/chromium-1255/chrome-linux64/chrome';
const {jobs,font}=JSON.parse(fs.readFileSync(process.argv[2]));const only=process.argv[3]?.split(',');
const srv=http.createServer((q,r)=>{if(q.url=='/f')return r.end(fs.readFileSync(path.resolve(D,font)));if(q.url=='/s')return r.end(fs.readFileSync(D+'/scene.glsl'));r.setHeader('content-type','text/html');r.end(fs.readFileSync(D+'/page.html','utf8').replace('PRINTFONT','/f'));}).listen(+(process.env.PORT||4808),'127.0.0.1');
const p=spawn(ch,['--headless=new','--no-sandbox','--ignore-gpu-blocklist','--enable-gpu','--use-angle=vulkan','--enable-features=Vulkan','--disable-gpu-watchdog','--remote-debugging-port=0','about:blank'],{stdio:['ignore','ignore','pipe']});process.on('exit',()=>p.kill());
const port=await new Promise(r=>p.stderr.on('data',d=>{const m=/127\.0\.0\.1:(\d+)\//.exec(d);if(m)r(m[1]);}));let t;while(!t){t=(await (await fetch(`http://127.0.0.1:${port}/json/list`)).json()).find(x=>x.type=='page');}
const ws=new WebSocket(t.webSocketDebuggerUrl);await new Promise(r=>ws.onopen=r);let id=0;const P={};ws.onmessage=e=>{const m=JSON.parse(e.data);P[m.id]?.(m);};const send=(method,params={})=>new Promise(r=>{P[++id]=r;ws.send(JSON.stringify({id,method,params}));});
const ev=async x=>{const r=await send('Runtime.evaluate',{expression:x,awaitPromise:true,returnByValue:true});if(r.error||r.result.exceptionDetails)throw new Error(JSON.stringify(r.error||r.result.exceptionDetails).slice(0,1500));return r.result.result.value;};
await send('Page.navigate',{url:'http://127.0.0.1:'+(process.env.PORT||4808)});await new Promise(r=>setTimeout(r,800));console.log(await ev(`fetch('/s').then(r=>r.text()).then(init)`));
for(const j of jobs){if(only&&!only.some(o=>j.out.includes(o)))continue;const t0=Date.now();fs.mkdirSync(path.dirname(j.out),{recursive:true});
 if(j.strip){await ev(`window.S=document.createElement('canvas');S.width=${j.w*j.strip.length};S.height=${j.h};0`);for(let i=0;i<j.strip.length;i++)await ev(`render(${JSON.stringify({...j,ang:Array(6).fill(j.strip[i])})}).then(v=>{S.getContext('2d').drawImage(v,${i*j.w},0);0})`);await ev(`window.V=S;0`);}
 else await ev(`render(${JSON.stringify(j)}).then(v=>{window.V=v;0})`);
 const b=await ev(`V.toDataURL('image/png').split(',')[1]`);fs.writeFileSync(j.out,Buffer.from(b,'base64'));console.log(j.out,((Date.now()-t0)/1000).toFixed(1)+'s');}
process.exit();

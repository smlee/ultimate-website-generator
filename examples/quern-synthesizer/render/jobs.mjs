// node jobs.mjs <enamel,...|all> <outDir> [spp] > jobs.json   Colors, cameras and layers for every picture on the site.
const lin=h=>[1,3,5].map(i=>{const c=parseInt(h.slice(i,i+2),16)/255;return +(c<=.04045?c/12.92:((c+.055)/1.055)**2.4).toFixed(4);});
const C=(o)=>Object.fromEntries(Object.entries(o).map(([k,v])=>[k,lin(v)]));
export const ENAMEL={
 rhubarb:{cGround:'#196b47',cEnamel:'#ffa9ba',cKey:'#fff3e3',cBlack:'#0e3426',cKnob:'#0e3426',cSand:'#ffe7cf',cPlate:'#16302a',cLit:'#ff4f2e',cPrint:'#0c4a33',shadow:[.02,.16,.1]},
 fennel:{cGround:'#f5b301',cEnamel:'#16653f',cKey:'#f7edd5',cBlack:'#0b261a',cKnob:'#0b261a',cSand:'#ffe9ad',cPlate:'#10231b',cLit:'#ff5a2a',cPrint:'#ffe19a',shadow:[.42,.22,0]},
 beet:{cGround:'#ff8fa3',cEnamel:'#a90f2b',cKey:'#f9e4d4',cBlack:'#33050f',cKnob:'#33050f',cSand:'#ffe9d6',cPlate:'#2a1218',cLit:'#ffcf3f',cPrint:'#ffd0cb',shadow:[.5,.07,.16]},
 tomato:{cGround:'#8fc9ef',cEnamel:'#e2431e',cKey:'#fbeee0',cBlack:'#16324a',cKnob:'#16324a',cSand:'#fff0d8',cPlate:'#15222c',cLit:'#ffd23f',cPrint:'#ffe3cf',shadow:[.1,.28,.45]}};
const T=.26,top=(x=0,y=0,z=0)=>({cam:[x,y-20*Math.sin(T),z+20*Math.cos(T)],tgt:[x,y,z]});
const [,,which='all',out='out',spp='256']=process.argv;const N=+spp,jobs=[];
for(const [e,c] of Object.entries(ENAMEL)){ if(which!='all'&&!which.split(',').includes(e))continue; const {shadow,...k}=c,col=C(k),b={spp:N,col,shadow},ang=[-1.2,.6,.1,1.3,-.5,.3],p={...b,ang,glass:1,grains:1};
 jobs.push({out:`${out}/${e}-top.png`,w:1280,h:1920,...b,...top(),ortho:9.6,knobs:0},
  {out:`${out}/${e}-down.png`,w:1280,h:1920,...b,...top(),ortho:9.6,knobs:0,press:1,lit:1},
  {out:`${out}/${e}-knob.png`,w:160,h:160,...b,spp:N*1.5,...top(-.46,-1.83,.6),ortho:1,strip:Array.from({length:31},(_,i)=>(135-i*9)*Math.PI/180)},
  {out:`${out}/${e}-three.png`,w:1600,h:1200,...p,cam:[-5.5,-12,11.5],tgt:[.1,-.25,.3],fov:.56,aper:.05,focus:16.2,sand:[6,14,9]},
  {out:`${out}/${e}-low.png`,w:1800,h:900,...p,cam:[7.2,-13.2,4.2],tgt:[-.15,-.1,.42],fov:.40,aper:.1,focus:14.6,sand:[8,17,11]},
  {out:`${out}/${e}-knobs.png`,w:1400,h:1050,...p,cam:[-3.4,-6.6,3.2],tgt:[-.3,-1.75,.6],fov:.42,aper:.14,focus:5.9,sand:[6,14,9]},
  {out:`${out}/${e}-sand.png`,w:1500,h:1000,...p,cam:[-.8,-2.9,3.1],tgt:[.1,1.1,.75],fov:.5,aper:.1,focus:4.6,glass:0,sand:[6,14,9]});}
if(which=='all'||which.includes('glass'))jobs.push({out:`${out}/glass.png`,w:1280,h:1920,spp:64,mode:2,col:C(ENAMEL.beet),...top(),ortho:9.6});
console.log(JSON.stringify({font:'FamiljenGrotesk.ttf',jobs}));

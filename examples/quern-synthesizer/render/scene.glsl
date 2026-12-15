#version 300 es
// Quern: the instrument as signed distance fields, path traced. 1 unit = 100 design px.
precision highp float; precision highp int; precision highp sampler2D;
uniform sampler2D uPrev, uPrint, uSand; uniform vec2 uRes, uTile; uniform int uFrame, uSpp, uMode;
uniform vec3 uCam, uTgt; uniform float uOrtho, uFov, uAper, uFocus;
uniform vec3 cEnamel, cKey, cBlack, cKnob, cGround, cSand, cPlate, cLit, cPrint;
uniform float uPress, uLit, uKnobAng[6], uKnobs, uGlass, uGrains;
layout(location=0) out vec4 oCol; layout(location=1) out vec4 oAux;
const float PI=3.14159265; const vec2 DC=vec2(0.,1.45);
uint seed; float rnd(){ seed=seed*747796405u+2891336453u; uint w=((seed>>((seed>>28u)+4u))^seed)*277803737u; return float((w>>22u)^w)/4294967296.; }
float h21(vec2 p){ p=fract(p*vec2(123.34,456.21)); p+=dot(p,p+45.32); return fract(p.x*p.y); }
float smin(float a,float b,float k){ float h=max(k-abs(a-b),0.)/k; return min(a,b)-h*h*k*.25; }
float smax(float a,float b,float k){ return -smin(-a,-b,k); }
float rbox(vec3 p,vec3 b,float r){ vec3 q=abs(p)-b+r; return length(max(q,0.))+min(max(q.x,max(q.y,q.z)),0.)-r; }
float cyl(vec3 p,float r,float h,float f){ vec2 q=vec2(length(p.xy)-r,abs(p.z)-h)+f; return length(max(q,0.))+min(max(q.x,q.y),0.)-f; }
float rrect(vec2 p,vec2 b,float r){ vec2 q=abs(p)-b+r; return length(max(q,0.))+min(max(q.x,q.y),0.)-r; }
// materials: 1 enamel 2 white key 3 black key 4 knob 5 steel 6 plate 7 step cap 8 knob line 9 sand 10 rubber 0 ground
vec2 U(vec2 a,vec2 b){ return a.x<b.x?a:b; }
const float ZD=.98, ZS=.60, ZP=.74;
vec2 map(vec3 p){
  vec2 d=p.xy-DC; float rd=length(d);
  float disc=cyl(vec3(d,p.z-ZD*.5-.04),2.88,ZD*.5-.04,.17);
  vec2 sq=vec2(p.x,p.y+2.05); float s2=rrect(sq,vec2(2.88,2.38),.5);
  vec2 q=vec2(s2,abs(p.z-ZS*.5-.04)-ZS*.5+.04)+.14; float slab=length(max(q,0.))+min(max(q.x,q.y),0.)-.14;
  float body=smin(disc,slab,.16);
  body=smax(body,-cyl(vec3(d,p.z-ZD),2.29,ZD-ZP+.12,.02),.04);            // plate well
  body=smax(body,-(rrect(p.xy-vec2(0.,-3.48),vec2(2.785,.775),.11)+max(0.,.28-p.z)*9.),.035); // key bed
  float a=atan(d.x,d.y), n=2.*PI/16.; a=mod(a+n*.5,n)-n*.5; vec2 sp=vec2(sin(a),cos(a))*rd-vec2(0.,2.6);
  float sr=length(sp);
  body=smax(body,-max(sr-.195,ZD-.035-p.z),.012);
  vec2 r=vec2(body,1.);
  { vec2 c=vec2(sr-.172,abs(p.z-ZD+.01)-.075)+.05; float dome=.02*(1.-sr*sr/.03); c.y-=p.z>ZD?dome:0.; r=U(r,vec2(length(max(c,0.))+min(max(c.x,c.y),0.)-.05,7.)); }
  r=U(r,vec2(length(vec2(rd-2.315,p.z-ZD))-.042,5.));
  r=U(r,vec2(cyl(vec3(d,p.z-ZP+.1),2.26,.1,.015),6.));
  if(uKnobs>.5){ float kx=clamp(round(p.x/.92+2.5),0.,5.); vec3 k=p-vec3((kx-2.5)*.92,-1.83,ZS); float t=uKnobAng[int(kx)]; float c=cos(t),s=sin(t); k.xy=mat2(c,s,-s,c)*k.xy;
    float b=cyl(k-vec3(0.,0.,.07),.335+.0*k.z,.09,.05); b=smax(b,-(length(k.xy)-.25+ (k.z-.12)*-3.),.03);
    float w=.085+.035*smoothstep(.5,.1,k.z); float bar=rbox(k-vec3(0.,.02,.22),vec3(w,.335,.25),.06); b=smin(b,bar,.07);
    float ln=rbox(k-vec3(0.,.22,.455),vec3(.022,.12,.022),.01); r=U(r,vec2(b,4.)); r=U(r,vec2(ln,8.)); }
  { float kw=.69; float ki=clamp(round(p.x/kw+3.5),0.,7.); vec3 k=p-vec3((ki-3.5)*kw,-3.48,ZS*.5+.16-uPress*.115); float w=rbox(k,vec3(kw*.5-.018,.745,.22),.045);
    float bi=clamp(round(p.x/kw+3.),0.,6.); 
    float bx=(bi-3.)*kw; vec3 b=p-vec3(bx,-3.2,.66-uPress*.12); float bw=.205-.03*smoothstep(-.1,.3,b.z); float bk=(bi==2.||bi==6.)?9.:rbox(b-vec3(0.,0.,0.),vec3(bw,.465,.24),.05);
    if(bi!=2.&&bi!=6.) w=smax(w,-(rrect(p.xy-vec2(bx,-3.2),vec2(.235,.5),.05)),.02);
    r=U(r,vec2(w,2.)); r=U(r,vec2(bk,3.)); }
  if(uGrains>.5 && p.z<ZP+.12 && p.z>ZP-.02 && rd<2.25){ float cs=.034; vec2 g=floor(d/cs); float m=1.;
    for(int i=-1;i<=1;i++)for(int j=-1;j<=1;j++){ vec2 c=g+vec2(i,j); float h=h21(c+7.); vec2 jt=vec2(h21(c),h21(c+31.)); vec2 o=(c+.2+.6*jt)*cs; float den=texture(uSand,o/4.52+.5).r; if(h<den*1.25){ float rr=.011+.008*h21(c+3.); float z=ZP+rr*.7+den*den*.045*h21(c+9.); m=min(m,length(vec3(d-o,p.z-z))-rr);} }
    m=min(m,max(.018,0.)); if(m<.018) r=U(r,vec2(m*.8,9.)); else r.x=min(r.x,.018); }
  return r; }
vec3 nrm(vec3 p){ vec2 e=vec2(.0012,-.0012); return normalize(e.xyy*map(p+e.xyy).x+e.yyx*map(p+e.yyx).x+e.yxy*map(p+e.yxy).x+e.xxx*map(p+e.xxx).x); }
float box(vec2 p,vec2 b,float s){ vec2 q=smoothstep(b+s,b-s,abs(p)); return q.x*q.y; }
const vec3 L=normalize(vec3(-.52,.62,.95)); 
vec3 env(vec3 d){ vec3 c=mix(cGround*.55+.24,vec3(.95,.97,1.)*.62,smoothstep(-.1,.9,d.z));
  if(d.z>.02){ vec2 q=d.xy/d.z; c+=vec3(5.2,5.05,4.8)*box(q-vec2(-.62,.78),vec2(.42,.2),.03); c+=vec3(2.2,2.3,2.5)*box(q-vec2(1.35,.1),vec2(.12,1.1),.03); c+=vec3(1.1)*box(q-vec2(-.1,-1.9),vec2(1.6,.2),.08);} return c; }
bool hit(vec3 ro,vec3 rd,float tmax,out float t,out float m){ t=0.; m=0.; float tb=1e9;
  if(rd.z<0.) tb=-ro.z/rd.z;
  // bounding slab
  vec3 inv=1./rd, a=(vec3(-2.95,-4.5,-.0)-ro)*inv, b=(vec3(2.95,4.4,1.3)-ro)*inv; vec3 mi=min(a,b),ma=max(a,b); float t0=max(max(mi.x,mi.y),mi.z),t1=min(min(ma.x,ma.y),ma.z);
  if(t1>max(t0,0.)){ t=max(t0,0.); for(int i=0;i<150;i++){ vec2 h=map(ro+rd*t); if(h.x<.0006){ m=h.y; return true; } t+=h.x*.85; if(t>t1||t>tmax) break; } }
  if(tb<tmax){ t=tb; m=0.; return true; } return false; }
bool glass(vec3 ro,vec3 rd,float tm,out float t,out vec3 n){ float R=14.5; vec3 c=vec3(DC,ZD+.17-R); vec3 o=ro-c; float b=dot(o,rd),q=b*b-dot(o,o)+R*R; if(q<0.) return false; t=-b-sqrt(q); if(t<.001||t>tm) return false; vec3 p=ro+rd*t; if(length(p.xy-DC)>2.28||p.z<ZD-.05) return false; n=normalize(p-c); return true; }
vec3 cosdir(vec3 n){ float a=2.*PI*rnd(),z=2.*rnd()-1.; float r=sqrt(1.-z*z); return normalize(n+vec3(r*cos(a),r*sin(a),z)*.999); }
void mat(float m,vec3 p,inout vec3 n,out vec3 alb,out float f0,out float rough,out float metal,out vec3 em){ em=vec3(0.); metal=0.; f0=.045; rough=.02; alb=cEnamel;
  if(m<.5){ alb=cGround; f0=0.; rough=1.; }
  else if(m<1.5){ vec4 t=texture(uPrint,vec2(p.x/5.8+.5,p.y/8.7+.5)); if(n.z>.95) alb=mix(alb,cPrint,t.a); n=normalize(n+.004*vec3(sin(p.x*9.+sin(p.y*7.)),sin(p.y*8.+2.*sin(p.x*5.)),0.)); }
  else if(m<2.5){ alb=cKey; rough=.12; } else if(m<3.5){ alb=cBlack; rough=.1; } else if(m<4.5){ alb=cKnob; rough=.1; }
  else if(m<5.5){ alb=vec3(.82,.8,.77); metal=1.; rough=.12; } else if(m<6.5){ alb=cPlate; metal=.55; rough=.3; float a=length(p.xy-DC); n=normalize(n+.02*vec3(normalize(p.xy-DC)*sin(a*260.),0.)); }
  else if(m<7.5){ alb=mix(cKey,cLit,uLit); rough=.2; em=cLit*uLit*.42; } else if(m<8.5){ alb=vec3(.93,.9,.85); rough=.3; } else if(m<9.5){ alb=cSand*(.75+.4*h21(floor(p.xy/.03))); f0=.04; rough=.4; } }
void main(){ ivec2 px=ivec2(gl_FragCoord.xy); seed=uint(px.x)*1973u+uint(px.y)*9277u+uint(uFrame)*26699u+1u; for(int i=0;i<3;i++)rnd();
  vec3 f=normalize(uTgt-uCam), r=normalize(cross(f,vec3(0.,.0001,1.)+vec3(0.,1.,0.)*step(.999,abs(f.z)))), u=cross(r,f);
  vec4 C=vec4(0.),A=vec4(0.);
  for(int s=0;s<uSpp;s++){ vec2 uv=((gl_FragCoord.xy+vec2(rnd(),rnd())-.5)-.5*uRes)/uRes.y; vec3 ro,rd;
    if(uOrtho>0.){ ro=uCam+(r*uv.x+u*uv.y)*uOrtho; rd=f; } else { rd=normalize(f+(r*uv.x+u*uv.y)*uFov); vec3 fp=uCam+rd*(uFocus/dot(rd,f)); float a=2.*PI*rnd(),q=sqrt(rnd())*uAper; ro=uCam+(r*cos(a)+u*sin(a))*q; rd=normalize(fp-ro); }
    if(uMode==2){ float t; vec3 n; if(glass(ro,rd,1e9,t,n)){ float F=.045+.955*pow(1.-max(dot(-rd,n),0.),5.); vec3 e=env(reflect(rd,n)); float edge=smoothstep(2.28,2.2,length((ro+rd*t).xy-DC)); C+=vec4(e*F*edge,1.);} else C+=vec4(0.,0.,0.,1.); continue; }
    vec3 T=vec3(1.),R=vec3(0.); float obj=0.,gr=0.; bool first=true; bool spec=true; float pm=-1.;
    for(int b=0;b<6;b++){ float t,m; bool h=hit(ro,rd,200.,t,m); float tg; vec3 gn;
      if(uGlass>.5&&glass(ro,rd,h?t:1e9,tg,gn)){ float F=.045+.955*pow(1.-abs(dot(rd,gn)),5.); if(rnd()<F){ ro=ro+rd*tg+gn*.002; rd=reflect(rd,gn); if(first){obj=1.;first=false;pm=6.;} spec=true; continue; } }
      if(!h){ vec3 e=env(rd); if(!spec) e=min(e,vec3(1.1)); R+=T*e; break; }
      vec3 p=ro+rd*t; vec3 n=m<.5?vec3(0.,0.,1.):nrm(p); if(dot(n,rd)>0.) n=-n; vec3 alb,em; float f0,ro_,me; mat(m,p,n,alb,f0,ro_,me,em);
      if(first){ pm=m; obj=m<.5?0.:1.; }
      bool gp=first&&m<.5; first=false; R+=T*em;
      if(gp){ T=vec3(1.); alb=vec3(1.);} 
      float F=f0>0.?f0+(1.-f0)*pow(1.-max(dot(-rd,n),0.),5.):0.; ro=p+n*.003;
      if(rnd()<me){ T*=alb; rd=normalize(reflect(rd,n)+cosdir(n)*ro_*.9); if(dot(rd,n)<=0.) break; spec=true; continue; }
      if(rnd()<F){ rd=normalize(reflect(rd,n)+cosdir(n)*ro_*ro_*2.); if(dot(rd,n)<=0.) break; spec=true; continue; }
      T*=alb; { vec3 l=normalize(L+.16*(cosdir(L)-L*.5)); float nl=dot(n,l); if(nl>0.){ float t2,m2; if(!hit(ro,l,12.,t2,m2)) R+=T*nl*1.0*vec3(1.04,1.,.95); } }
      rd=cosdir(n); spec=false; float pr=max(T.x,max(T.y,T.z)); if(b>2){ if(rnd()>pr) break; T/=pr; } }
    R=min(R,vec3(6.)); if(obj>.5) { C+=vec4(R,1.); } else A.x+=dot(R,vec3(.33)); A.y+=1.-obj; A.z+=(pm==4.||pm==8.)?1.:0.; }
  ivec2 q=px; oCol=texelFetch(uPrev,q,0)*0.+C; oAux=A; }

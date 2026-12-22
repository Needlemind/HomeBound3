// ── Lighting: darkness with holes cut in it ──
// LIGHT_SCRATCH is a screen-sized layer to paint darkness into and cut light out of (destination-out), then
// lay over the scene. LAMP is the soft round glow around his helmet; torchBeam() is the cone of his head torch.
const LIGHT_SCRATCH=document.createElement('canvas'); LIGHT_SCRATCH.width=VW; LIGHT_SCRATCH.height=VH;
const LAMP=(()=>{ const R=38, cv=document.createElement('canvas'); cv.width=cv.height=R*2; const g=cv.getContext('2d');
  for(let y=0;y<R*2;y++) for(let x=0;x<R*2;x++){ const d=Math.hypot(x-R+0.5,y-R+0.5)/R;
    if(d<1){ const a=d<0.45?0.6:(1-d)/0.55*0.6; g.fillStyle=`rgba(0,0,0,${a.toFixed(2)})`; g.fillRect(x,y,1,1); } }
  return cv; })();
// ── Head torch: a cone from the helmet, raycast against walls so it never shines through them ──
const TORCH_LEN=122, TORCH_HALF=0.5, TORCH_RAYS=50;
let torchA=0;
function torchBeam(cx,cy){
  const M=LEVEL.mask, W=LEVEL.w, H=LEVEL.h;
  // tilt with the jump: up when rising, down when falling or wading
  const want=Math.max(-0.45,Math.min(0.5,P.vy*0.06))+(P.grnd?0.22:0.08);
  torchA+=(want-torchA)*0.15;
  const ox=P.x+5+P.dir*4, oy=P.y+5, sx=ox-cx, sy=oy-cy;
  const path=new Path2D(); path.moveTo(sx,sy);
  for(let i=0;i<=TORCH_RAYS;i++){
    const a=torchA+(-TORCH_HALF+i/TORCH_RAYS*TORCH_HALF*2), dx=Math.cos(a)*P.dir, dy=Math.sin(a);
    let d=TORCH_LEN;
    for(let t=4;t<TORCH_LEN;t+=2){ const x=Math.round(ox+dx*t), y=Math.round(oy+dy*t);
      if(x<0||y<0||x>=W||y>=H){ break; }
      if(M[y*W+x]===1){ d=t+3; break; } }                     // light the face it hits, not beyond
    path.lineTo(sx+dx*d, sy+dy*d);
  }
  path.closePath();
  // hard-banded falloff: stepped like an old palette, not a smooth airbrush
  const cut=LIGHT_SCRATCH.getContext('2d').createRadialGradient(sx,sy,0,sx,sy,TORCH_LEN);
  cut.addColorStop(0,'rgba(0,0,0,0.85)'); cut.addColorStop(0.5,'rgba(0,0,0,0.85)');
  cut.addColorStop(0.5,'rgba(0,0,0,0.6)'); cut.addColorStop(0.78,'rgba(0,0,0,0.6)');
  cut.addColorStop(0.78,'rgba(0,0,0,0.32)'); cut.addColorStop(1,'rgba(0,0,0,0)');
  const tint=ctx.createRadialGradient(sx,sy,0,sx,sy,TORCH_LEN);
  tint.addColorStop(0,'rgba(255,226,160,0.11)'); tint.addColorStop(0.5,'rgba(255,226,160,0.11)');
  tint.addColorStop(0.5,'rgba(255,226,160,0.06)'); tint.addColorStop(0.78,'rgba(255,226,160,0.06)');
  tint.addColorStop(0.78,'rgba(255,226,160,0.025)'); tint.addColorStop(1,'rgba(255,226,160,0)');
  return {path,cut,tint};
}

// ── Lit by the time of day: a sprite as the level's light would have it ──
// LEVEL.lit() gives the light he stands in, or nothing (drawn as he is). A light is
//   {id, side (1: from the right), low (0 overhead to 1 on the horizon), amb [r,g,b] (what the air does to every colour, 1 = nothing),
//    key '#hex' (the sun's edge on him), edge (its strength, 0-1), dim (how dark his far side goes, 0-1), shadow {len, a, col},
//    wide (a big thing: how many pixels deep that edge goes, 1), sky ['#hex', a, deep] (shiny metal: the sky in what faces up, a strong, fading over deep pixels),
//    lamps [[x, y, r]…] (lights of its own, on the sprite, which stay as they are)}
// litSprite(cv, L) makes the lit copy once and keeps it. Gold holds its colour whatever the light (Immortal's: it isn't the sun's to
// change), so in the dark his helmet is the warmest thing there.
const LIT=new WeakMap();
function litSprite(cv,L){
  if(!L) return cv; let m=LIT.get(cv); if(!m) LIT.set(cv,m=new Map()); let out=m.get(L.id); if(out) return out;
  const w=cv.width,h=cv.height; out=document.createElement('canvas'); out.width=w; out.height=h; const g=out.getContext('2d'); g.drawImage(cv,0,0);
  const img=g.getImageData(0,0,w,h), d=img.data, src=d.slice(), full=(x,y)=>x>=0&&y>=0&&x<w&&y<h&&src[(y*w+x)*4+3]>60;
  const wide=L.wide||1, reach=Math.max(4*wide,L.sky?L.sky[2]:0), sky=L.sky&&hex(L.sky[0]);
  const far=(x,y,dx,dy)=>{ let n=0; while(n<reach&&full(x+dx*(n+1),y+dy*(n+1))) n++; return n; };              // how many pixels in from an edge
  const key=hex(L.key), low=L.low??0.5, wrap=[0.3+0.4*low,1,0.42,0];            // (the outline takes a little, the pixel inside it most)
  for(let y=0;y<h;y++) for(let x=0;x<w;x++){ const i=(y*w+x)*4; if(!src[i+3]) continue;
    let c=[src[i],src[i+1],src[i+2]]; const mx=Math.max(...c), mn=Math.min(...c), hue=mx===c[0]&&mx>mn?60*(c[1]-c[2])/(mx-mn):-1, gold=hue>=37&&hue<56&&(mx-mn)/mx>0.4&&mx>80;
    const deep=far(x,y,0,-1), band=n=>n?Math.ceil(n/wide):0, S=band(far(x,y,L.side,0)), U=band(deep), B=band(far(x,y,-L.side,0)), lamp=(L.lamps||[]).some(([X,Y,r])=>(x-X)*(x-X)+(y-Y)*(y-Y)<r*r)||c[1]>240&&c[0]<120&&c[2]<170, lit=Math.min(1,Math.max((wrap[S]||0)*(0.45+0.55*low),(wrap[U]||0)*(0.85-0.5*low))), shade=Math.max(0,1-B/3)*(1-lit)*L.dim;
    const warm=!gold&&hue>=16&&hue<37&&(mx-mn)/mx>0.35&&mx>60, keep=lamp?1:gold?(L.gold??0.75):warm?(L.gold??0.75)*0.65:0;   // (his face, seen through the gold glass, holds most of its warmth too)
    c=c.map((v,k)=>{ let o=v*(L.amb[k]+(1-L.amb[k])*keep)*(1-shade*(1-keep*0.5)); const e=L.edge*lit*(gold?0.45:1)*(L.wide?(mx<100&&(!S||!U)?0.1:1):mx<40?0.7:1); return o+(key[k]*(0.55+0.45*mx/255)-o)*e; });
    if(sky&&!lamp&&mx>=40&&(mx-mn)/mx<0.45&&deep<L.sky[2]){ const a=L.sky[1]*(1-deep/L.sky[2])*mx/255; c=c.map((v,k)=>v+(sky[k]-v)*a); }
    d[i]=Math.max(0,Math.min(255,c[0])); d[i+1]=Math.max(0,Math.min(255,c[1])); d[i+2]=Math.max(0,Math.min(255,c[2])); }
  g.putImageData(img,0,0); m.set(L.id,out); return out;
}
// his shadow on the ground: away from the light, longer the lower it is, following the slope; fading as he leaves the ground
function castShadow(x,feet,w,L,high=60){
  const s=L&&L.shadow; if(!s) return; let g=1e9; const cols=LEVEL.colliders||[];
  const near=cols.filter(r=>r.x<x+s.len+w&&r.x+r.w>x-s.len-w&&r.y>=feet-24&&r.y<feet+high+24), top=X=>{ let t=1e9; for(const r of near) if(X>=r.x&&X<r.x+r.w&&r.y>=feet-12&&r.y<t) t=r.y; return t; };
  g=top(x); const up=g-feet; if(up>high||g>1e8) return; const k=1-Math.max(0,up)/high; ctx.fillStyle=s.col;
  let was=g; for(let i=-(w>>1);i<=s.len*k+(w>>1);i++){ const X=Math.round(x-L.side*i), t=top(X); if(Math.abs(t-was)>4) break; was=t; const u=Math.max(0,i)/(s.len+(w>>1)), e=i<0?1+i/(w/2+1):1-u;   // (it stops at an edge)
    ctx.globalAlpha=s.a*k*Math.min(1,e*1.7); ctx.fillRect(X,t,1,u<0.55?2:1); }
  ctx.globalAlpha=1;
}

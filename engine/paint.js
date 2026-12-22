// ═══ Painting helpers: palettes, seeded randomness, pixel buffers ═══
// Everything is drawn in code, at Amiga resolution. These are the shared tools for painting backgrounds,
// terrain and sprites into offscreen canvases, and for plotting single pixels and lines on the screen.
function rng(seed){ return ()=>{ seed|=0; seed=seed+0x6D2B79F5|0; let t=Math.imul(seed^seed>>>15,1|seed); t=t+Math.imul(t^t>>>7,61|t)^t; return ((t^t>>>14)>>>0)/4294967296; }; }
const HEX=new Map();                       // (each colour read once: painting a level reads the same few thousands of times)
function hex(h){ let v=HEX.get(h); if(!v){ v=[parseInt(h.slice(1,3),16),parseInt(h.slice(3,5),16),parseInt(h.slice(5,7),16)]; HEX.set(h,v); } return v; }

class Pix {
  constructor(w,h){ this.w=w; this.h=h; this.cv=document.createElement('canvas'); this.cv.width=w; this.cv.height=h;
    this.g=this.cv.getContext('2d'); this.img=this.g.createImageData(w,h); this.d=new Uint32Array(this.img.data.buffer); }
  set(x,y,c){ x=Math.round(x); y=Math.round(y); if(x<0||y<0||x>=this.w||y>=this.h) return;
    const [r,g,b]=typeof c==='string'?hex(c):c; this.d[y*this.w+x]=(255<<24)|(b<<16)|(g<<8)|r; }
  // tiling set: wraps horizontally so strips repeat seamlessly
  wset(x,y,c){ x=Math.round(x); this.set(((x%this.w)+this.w)%this.w,y,c); }
  get(x,y){ return this.d[y*this.w+x]>>>24; }
  done(){ this.g.putImageData(this.img,0,0); return this.cv; }
}

// periodic value noise along x (period P), free along y
function noise2(seed,P){
  const r=rng(seed), G=new Float32Array(P*64); for(let i=0;i<G.length;i++) G[i]=r();
  const s=t=>t*t*(3-2*t);
  return (x,y)=>{ const xi=Math.floor(x), yi=Math.floor(y), xf=s(x-xi), yf=s(y-yi);
    const a=(i,j)=>G[(((j%64)+64)%64)*P+(((i%P)+P)%P)];
    const top=a(xi,yi)+(a(xi+1,yi)-a(xi,yi))*xf, bot=a(xi,yi+1)+(a(xi+1,yi+1)-a(xi,yi+1))*xf;
    return top+(bot-top)*yf; };
}

// a clean pick from a palette by t in [0,1]: no dithering (Scott, 2026-12-22: "let's not be afraid to look sharp and beautiful").
// Between each pair of its colours lie `steps` - 1 blends, so a shape turns smoothly from light to dark in crisp bands.
const MIXES=new Map();                     // (each blend of two colours made once)
function mixOf(a,b,f,steps){ let m=MIXES.get(a); if(!m) MIXES.set(a,m=new Map()); let n=m.get(b); if(!n) m.set(b,n=[]); const k=steps*8+f;
  if(!n[k]){ const A=hex(a), B=hex(b); n[k]='#'+A.map((v,c)=>Math.round(v+(B[c]-v)*f/steps).toString(16).padStart(2,'0')).join(''); } return n[k]; }
function ramp(pal,t,x,y,steps=2){ const n=(pal.length-1)*steps+1, i=Math.max(0,Math.min(n-1,Math.floor(t*n)||0)), k=Math.floor(i/steps), f=i-k*steps; return f?mixOf(pal[k],pal[k+1],f,steps):pal[k]; }

// a stable pseudo-random number in [0,1) for a pair of integers: the same place always gets the same value
function hash2(a,b){ let h=Math.imul(a|0,374761393)+Math.imul(b|0,668265263)|0; h=Math.imul(h^(h>>>13),1274126177); return ((h^(h>>>16))>>>0)/4294967296; }

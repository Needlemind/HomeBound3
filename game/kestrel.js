// ═══ The Kestrel: his ship ═══
// HOMEBOUND's own ship, brought across from HB2 (its game/kestrel.js) at Scott's word, unchanged in shape and colour: a
// retro-futurist runabout, teardrop hull in polished chrome, glass bubble cockpit, swept fin, orange pin-stripe.
// KESTREL is the finished picture, 170 × 64: nose to the right, her struts' feet on the bottom rows, her middle about 88 in.

const KESTREL = (() => {
  const SHIP_W = 170, SHIP_H = 64;
  const inEll=(x,y,cx,cy,rx,ry)=>((x-cx)/rx)**2+((y-cy)/ry)**2<=1;
  const inTri=(x,y,a,b,c)=>{ const s=(p,q,r)=>(p[0]-r[0])*(q[1]-r[1])-(q[0]-r[0])*(p[1]-r[1]);
    const d1=s([x,y],a,b), d2=s([x,y],b,c), d3=s([x,y],c,a); return !((d1<0||d2<0||d3<0)&&(d1>0||d2>0||d3>0)); };
  const nearSeg=(x,y,x0,y0,x1,y1,w)=>{ const dx=x1-x0, dy=y1-y0, t=Math.max(0,Math.min(1,((x-x0)*dx+(y-y0)*dy)/(dx*dx+dy*dy)));
    return Math.hypot(x-(x0+dx*t),y-(y0+dy*t))<=w; };

  const METAL=['#2a3244','#4a5468','#7a86a0','#b8c2d4','#eef2f8'];
  const ORANGE=['#5e2a10','#b0481a','#f0842a','#ffc060'];
  const GLASS=['#0a1a30','#143656','#2a6a94','#6ac4e8'];
  const CYAN=['#0a3a4a','#1a8aa0','#4ae0f0','#c8ffff'];

  // Retro-futurist runabout: teardrop hull, glass bubble cockpit, swept fin.
  const hullH=x=> x<50||x>142 ? -1 : x>=100 ? 19*Math.sqrt(Math.max(0,1-((x-100)/42)**2)) : 19-8*Math.pow((100-x)/50,1.4);
  const hullMask=(x,y)=>{ const h=hullH(x);
    if(h>=0){ const dy=y-36; if(dy<0?-dy<=h:dy<=h*0.8) return true; }
    if(y>=19&&y<=21&&x>=95&&x<=129) return true;                 // dome rim
    return inTri(x,y,[54,44],[72,46],[48,57]);                   // lower fin
  };
  const DOME=(x,y)=>inEll(x,y,112,20,17,15)&&y<=20;

  const SHIP_PARTS = [
    { name:'THRUSTER',      m:(x,y)=>x>=31&&x<=51&&Math.abs(y-36)<=5+(51-x)*0.3,
      col:(x,y,v)=>(x>=45&&x<=47)?ramp(ORANGE,0.95-v,x,y):x<34?ramp(METAL,0.35-v*0.3,x,y):ramp(METAL,0.95-v*0.85,x,y) },
    { name:'FUEL CELL',     m:(x,y)=>inEll(x,y,90,54,15,4.5),
      col:(x,y,v)=>(((x-75)>>2)&1)&&x>79&&x<102?ramp(ORANGE,0.95-v*0.8,x,y):ramp(METAL,0.95-v,x,y) },
    { name:'LANDING STRUT', m:(x,y)=>nearSeg(x,y,74,49,66,59,1.2)||nearSeg(x,y,120,48,128,59,1.2)||inEll(x,y,65,61,2.6,2.6)||inEll(x,y,129,61,2.6,2.6),
      col:(x,y,v)=>y>=58?ramp(ORANGE,0.8-v*0.4,x,y):ramp(METAL,0.85-v*0.5,x,y) },
    { name:'HULL PLATE',    m:(x,y)=>inTri(x,y,[52,30],[78,27],[53,6])||(y>=5&&y<=7&&x>=49&&x<=57),
      col:(x,y,v)=>(y>=14&&y<=16)?ramp(ORANGE,0.9,x,y):ramp(METAL,1-v*0.65-(x>68?0.15:0),x,y) },
    { name:'COMMS ARRAY',   m:(x,y)=>(x>=84&&x<=85&&y>=8&&y<=19)||inEll(x,y,84.5,6,2.4,2.4)||(y===13&&x>=81&&x<=88),
      col:(x,y,v)=>y<=8?(inEll(x,y,84,5,1,1)?'#ffd0d0':'#e83a3a'):ramp(METAL,0.85-v*0.4,x,y) },
    { name:'COCKPIT DOME',  m:DOME,
      col:(x,y,v)=>{ const dx=x-112, dy=y-20, d=Math.hypot(dx/17,dy/15);
        if(d>0.7&&d<0.85&&dx<-2&&dy<-4) return '#f4fcff';
        if(d>0.52&&d<0.64&&dx<-4&&dy<-2) return '#a8e4f6';
        if(x===121&&y===10) return '#ffffff';
        if(d>0.88&&dx>2) return GLASS[3];
        return ramp(GLASS,0.7-v*0.75,x,y); } },
    { name:'REACTOR CORE',  m:(x,y)=>inEll(x,y,92,36,6,6),
      col:(x,y,v)=>{ const d=Math.hypot(x-92,y-36); return d>4.6?ramp(METAL,0.9-v*0.6,x,y):ramp(CYAN,1-d/4.6+0.1,x,y); } },
  ];

  function buildShipBody(){
    const p=new Pix(SHIP_W,SHIP_H);
    for(let y=0;y<SHIP_H;y++) for(let x=0;x<SHIP_W;x++){
      if(!hullMask(x,y)) continue;
      const edge=!hullMask(x-1,y)||!hullMask(x+1,y)||!hullMask(x,y-1)||!hullMask(x,y+1);
      if(edge){ p.set(x,y,y<36?'#4a5468':'#1a2030'); continue; }
      const h=Math.max(4,hullH(x)), dy=(y-36)/(y<36?h:h*0.8);              // -1 at the top of the hull, +1 at the keel
      let v;
      if(dy<-0.75) v=0.6+(dy+1)*0.9;                                        // the top edge rolling into the light
      else if(dy<-0.35) v=0.97;                                             // the bright band of sky on the chrome
      else if(dy<0.02) v=0.82-(dy+0.35)*0.9;
      else if(dy<0.14) v=0.18;                                              // the dark horizon line chrome always has
      else v=0.5-(dy-0.14)*0.45;                                            // the belly, in shadow
      if(x%14===0&&dy>-0.8&&dy<0.9) v-=0.18;                                // panel seams
      if(y>=44&&inTri(x,y,[54,44],[72,46],[48,57])) v=0.35+(57-y)/13*0.4;   // the lower fin
      p.set(x,y,ramp(METAL,Math.max(0,Math.min(0.999,v)),x,y));
      if(y===38&&x>58&&x<136) p.set(x,y,ramp(ORANGE,0.7,x,y));             // a pin-stripe down her side
    }
    return p.done();
  }

  // the whole ship: the chrome body, then each part over it in its own colours, with a dark outline round it
  const whole = (() => {
    const body = buildShipBody();
    const cv = document.createElement('canvas'); cv.width = SHIP_W; cv.height = SHIP_H;
    const g = cv.getContext('2d'); g.drawImage(body, 0, 0);
    for(const part of SHIP_PARTS){
      let x0 = SHIP_W, x1 = 0, y0 = SHIP_H, y1 = 0;
      for(let y = 0; y < SHIP_H; y++) for(let x = 0; x < SHIP_W; x++) if(part.m(x, y)){ x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); }
      for(let y = y0 - 1; y <= y1 + 1; y++) for(let x = x0 - 1; x <= x1 + 1; x++){
        const ins = part.m(x, y), out = !ins && (part.m(x - 1, y) || part.m(x + 1, y) || part.m(x, y - 1) || part.m(x, y + 1));
        if(ins){ g.fillStyle = part.col(x, y, (y - y0) / Math.max(1, y1 - y0)); g.fillRect(x, y, 1, 1); }
        else if(out && !hullMask(x, y)){ g.fillStyle = '#07060c'; g.fillRect(x, y, 1, 1); }
      }
    }
    return cv;
  })();
  return whole;
})();

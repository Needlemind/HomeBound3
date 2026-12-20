// ═══ Vistas: places to stop and look ═══
// A few spots in the world where, if the player stands still, the game stops pushing. Black bars close in,
// the HUD goes, the music drops away, the camera drifts out to the view, and a line or two of what's
// going through his head. Moving at any time lets the world come back, and so do 10 seconds of looking. Each spot glints faintly until it's
// been seen (HOMEBOUND 2: clearly; see drawVistaMarks); the first one you come near tells you what to do.

// A level lists its spots in its LEVELS entry: vistas:[{x, y (the ground he stands on), face (1 right, -1 left),
// look:[dx,dy] (how far the camera drifts; or a function of the vista's frame returning [dx,dy], to follow
// something moving), lines:[…what he thinks…], focus (optional: a depth to pull focus to while he looks; engine/depth.js), boost (optional: how many times softer what's off the focus goes)}]. A line can instead be {text, voice:'old'}:
// not his thought but a voice from the ancient past, pale and flickering (HOMEBOUND 2).
// sharp (optional): a function drawing, in world space, what must stay sharp while the focus is pulled away (where
// to go: a door, a socket), drawn over everything softened, under a veil of the water's dark (veil: its strength,
// 0.38 if not given; veilRGB: its colour, '4,10,16'), fading in with the view (drawVistaSharp, after the level's FG).
const VIS={lv:-1, spots:[], cur:null, still:0, t:0, k:0, cx:0, cy:0, hinted:false, duck:0};

function vistaReset(){
  VIS.lv=lv; VIS.cur=null; VIS.still=0; VIS.t=0; VIS.k=0; VIS.cx=0; VIS.cy=0;
  VIS.spots=((CUR&&CUR.vistas)||[]).map(s=>({...s, seen:false}));
}

const visMoveKey=()=>K['ArrowLeft']||K['ArrowRight']||K['KeyA']||K['KeyD']||K['Space']||K['ArrowUp']||K['KeyW']||K['ArrowDown']||K['KeyS'];
const visAt=s=>Math.abs(P.x+P.w/2-s.x)<20&&Math.abs(P.y+P.h-s.y)<8;
const visLineSpan=i=>[70+i*240, 70+i*240+220];          // when each thought is on screen
const VIS_HOLD=600;                                      // the view comes back to him after 10 seconds (or once his thoughts end, if later)
const visEnd=s=>Math.max(VIS_HOLD, visLineSpan(s.lines.length-1)[1]+20);

function updateVistas(){
  if(VIS.lv!==lv) vistaReset();
  if(mode!=='play'||paused||gameover||!VIS.spots.length){ VIS.k=0; VIS.cur=null; VIS.cx=VIS.cy=0; visDuck(0); return; }
  const calm=P.grnd&&Math.abs(P.vx)<0.05&&!visMoveKey();
  if(VIS.cur){
    const s=VIS.cur;
    if(!calm||!visAt(s)||VIS.t>=visEnd(s)){                  // he moves on, or he's had his look: the world comes back
      if(VIS.t>=visEnd(s)) s.seen=true;
      VIS.k=Math.max(0,VIS.k-0.06); if(VIS.k===0){ VIS.cur=null; VIS.t=0; } }
    else { VIS.t++; VIS.k=Math.min(1,VIS.k+1/50);
      if(!s.seen&&VIS.t>=visLineSpan(s.lines.length-1)[1]) s.seen=true; }
  } else {
    const s=VIS.spots.find(q=>!q.seen&&visAt(q));
    if(s&&calm){ if(++VIS.still>=60){ VIS.cur=s; VIS.t=0; VIS.still=0; P.dir=s.face; toastT=0; } }
    else VIS.still=0;
    // the first one he comes near: say what to do
    if(!VIS.hinted&&toastT<=0){ const n=VIS.spots.find(q=>!q.seen&&Math.abs(P.x+P.w/2-q.x)<46&&Math.abs(P.y+P.h-q.y)<30);
      if(n){ VIS.hinted=true; showToast(GAME.vistaHint||'A GOOD VIEW. STAND STILL A MOMENT TO TAKE IT IN',220); } }
  }
  const e=VIS.k*VIS.k*(3-2*VIS.k), L=VIS.cur?(typeof VIS.cur.look==='function'?VIS.cur.look(VIS.t):VIS.cur.look):[0,0];
  VIS.cx=L[0]*e; VIS.cy=L[1]*e;
  visDuck(e);
}
function visDuck(e){ const d=Math.round(e*20)/20; if(d!==VIS.duck){ VIS.duck=d; SND.duck&&SND.duck(d*0.6); } }

// what marks a spot (HOMEBOUND 2: made far easier to notice than HOMEBOUND's faint motes, which most players
// missed): a warm pool of light on the ground where he stands, motes rising from it, and an eye floating
// above, half open. Standing on the spot, the eye opens over the second he waits, then the view begins.
const VIS_EYE=['...kkkkk...','..kwwwwwk..','.kwwkkkwwk.','kwwkkKkkwwk','.kwwkkkwwk.','..kwwwwwk..','...kkkkk...'];   // w white, k dark, K the glint
function visGlow(x,y,r,a,col){                                // a soft additive glow (brightens whatever is behind); warm unless given a colour
  ctx.globalCompositeOperation='lighter';
  for(let k=r;k>0;k-=2){ ctx.globalAlpha=a*(1-k/(r+1))*0.5; ctx.fillStyle=col||'#ffc060'; ctx.beginPath(); ctx.arc(x,y,k,0,7); ctx.fill(); }
  ctx.globalCompositeOperation='source-over'; ctx.globalAlpha=1;
}
function drawVistaMarks(){
  for(const s of VIS.spots){ if(s.seen||s===VIS.cur) continue;
    if(s.x<camX-40||s.x>camX+VW+40) continue;
    const pulse=0.5+0.5*Math.sin(frame*0.06);
    ctx.globalCompositeOperation='lighter';                                                   // the pool of light where he stands
    for(let dx=-14;dx<=14;dx++){ const u=1-Math.abs(dx)/15;
      for(let dy=0;dy<4;dy++){ ctx.globalAlpha=(0.22+0.22*pulse)*u*(1-dy/4); ctx.fillStyle='#ffb040'; ctx.fillRect(Math.round(s.x+dx),s.y-1-dy,1,1); } }
    ctx.globalCompositeOperation='source-over'; ctx.globalAlpha=1;
    for(let i=0;i<8;i++){ const ph=(frame*0.7+i*15)%120, a=Math.sin(ph/120*Math.PI);           // motes rising
      if(a<0.15) continue;
      ctx.fillStyle=a>0.6?'#fff4d8':'#ffb040';
      ctx.fillRect(Math.round(s.x-12+i*3.4+Math.sin((frame+i*50)*0.04)*2), Math.round(s.y-2-ph*0.26), 1, a>0.6?2:1); }
    const on=visAt(s)?Math.min(1,VIS.still/60):0, open=0.35+0.65*on;                          // the eye, glowing
    const ex=Math.round(s.x-5), ey=Math.max(Math.round(camY)+4,Math.round(s.y-46+Math.sin(frame*0.05)*1.5)), lid=Math.round((1-open)*3);   // (kept on screen: a spot high in a level)
    visGlow(ex+5.5,ey+3.5,6+on*2,0.28+0.12*pulse+on*0.2);
    VIS_EYE.forEach((row,r)=>{ if(r<lid||r>6-lid) return;                                     // lids cover the top and bottom rows
      const lidRow=lid>0&&(r===lid||r===6-lid);
      for(let c=0;c<11;c++){ const ch=lidRow?(c>1&&c<9?'k':'.'):row[c]; if(ch==='.') continue;
        ctx.fillStyle=ch==='k'?'#2a1a0a':ch==='K'?'#ffffff':(on>0?'#ffffff':'#ffe8b0'); ctx.fillRect(ex+c,ey+r,1,1); } });
  }
}

function drawVistaSharp(cx,cy){                         // (or a level's own look, LEVEL.look: engine/depth.js depthLook)
  const W=depthLook(), s=W&&W.s; if(!s||!s.sharp||W.k<=0) return;
  const e=W.k*W.k*(3-2*W.k), veil=s.veil===undefined?0.38:s.veil;
  if(veil>0){ ctx.fillStyle=`rgba(${s.veilRGB||'4,10,16'},${(veil*e).toFixed(3)})`; ctx.fillRect(0,0,VW,VH); }
  ctx.save(); ctx.translate(-cx,-cy); ctx.globalAlpha=e; s.sharp(); ctx.restore(); ctx.globalAlpha=1;
}

function drawVistaOverlay(){
  if(VIS.k<=0) return;
  const e=VIS.k*VIS.k*(3-2*VIS.k), h=Math.round(26*e);
  ctx.fillStyle='#000'; ctx.fillRect(0,0,VW,h); ctx.fillRect(0,VH-h,VW,h);
  const s=VIS.cur; if(!s) return;
  s.lines.forEach((ln,i)=>{ const [a,b]=visLineSpan(i), t=VIS.t; if(t<a||t>=b) return;
    let al=Math.min(1,(t-a)/30,(b-t)/30)*e; if(al<=0) return;
    const text=typeof ln==='string'?ln:ln.text;
    if(ln.voice!=='old'){ ctx.globalAlpha=al; pxc(text,VH-16,'#ffd8a8'); ctx.globalAlpha=1; return; }
    drawOldVoice(text,VH-16,al); });
}
// a voice from the ancient past: cold and pale, and it doesn't hold steady. Now and then it dims for a moment, or
// slips a pixel and leaves a faint echo behind. (A level can speak with it outside a view too: the Reef's level 2,
// as he first pushes)
function drawOldVoice(text,y,al){
  const n=hash2(frame>>1,7), x=Math.round((VW-textW(text))/2), slip=n>0.08&&n<0.15?1:0;
  if(n<0.08) al*=0.35;
  if(slip){ ctx.globalAlpha=al*0.35; px(text,x-1,y,'#4a8a88'); }
  ctx.globalAlpha=al; px(text,x+slip,y,'#d4f0ea'); ctx.globalAlpha=1;
}
// the old voice, from the Lost City's lift on: heavenly (HOMEBOUND 2, DESIGN.md section 9, the owner's: "It shouldn't
// judder. It should be heavenly ... It is the key message of the game"). It never flickers or slips: its letters
// light one after another, gold, each in a soft halo of light that breathes slowly, and it holds as long as it's
// wanted, across a level's end into the next (HEAVEN is the game's, not a level's: it survives a level loading).
//   heavenSay(text)   it comes (if it isn't already saying this)      heavenFade(n)   it goes, over n frames
//   heavenSay(text, y, {step, dissolve})   step: frames between its letters lighting (HEAVEN_STEP); dissolve: frames
//                     the line before it takes to fade (HEAVEN.prev) while this one lights, a little after (HEAVEN_LAG)
//   heavenTick()      each frame (the game's tick: held moments, the end screen, a level loading)
//   drawHeaven()      over everything, wherever the game draws it     heavenA()       how much of it shows (0 to 1)
const HEAVEN={text:'',t:0,out:-1,n:120,y:34,step:7,prev:null}, HEAVEN_LAG=36, HEAVEN_RISE=9;
function heavenSay(text,y,o){ if(HEAVEN.text===text&&HEAVEN.out<0) return; o=o||{};
  HEAVEN.prev=o.dissolve&&HEAVEN.text&&heavenA()>0?{text:HEAVEN.text,t:HEAVEN.t,y:HEAVEN.y,step:HEAVEN.step,a:heavenA(),n:o.dissolve,k:0}:null;   // (the last, dissolving)
  HEAVEN.text=text; HEAVEN.t=HEAVEN.prev?-HEAVEN_LAG:0; HEAVEN.out=-1; HEAVEN.step=o.step||HEAVEN_STEP; if(y!=null) HEAVEN.y=y; }
function heavenFade(n){ if(!HEAVEN.text||HEAVEN.out>=0) return; HEAVEN.out=HEAVEN.t; HEAVEN.n=n||120; }
function heavenClear(){ HEAVEN.text=''; HEAVEN.out=-1; HEAVEN.prev=null; }
function heavenTick(){ const P0=HEAVEN.prev; if(P0){ P0.t++; if(++P0.k>=P0.n) HEAVEN.prev=null; }
  if(!HEAVEN.text) return; HEAVEN.t++; if(HEAVEN.out>=0&&HEAVEN.t-HEAVEN.out>=HEAVEN.n) heavenClear(); }
const heavenA=()=>!HEAVEN.text?0:HEAVEN.out<0?1:Math.max(0,1-(HEAVEN.t-HEAVEN.out)/HEAVEN.n);
const HEAVEN_S=2, HEAVEN_GAP=2, HEAVEN_STEP=7, HEAVEN_IN=40;   // its size; its letters' spacing (tracked out); each a little after the last, each lighting over this
const heavenWg=(t,g)=>textW(t)*HEAVEN_S+(HEAVEN_S+g)*(t.length-1)-(HEAVEN_S-1)*(t.length-1);
const heavenGap=t=>{ for(let g=HEAVEN_GAP;g>0;g--) if(heavenWg(t,g)<=VW-40) return g; return 0; };   // (a long line tracked in a little: a margin each side)
const heavenW=t=>heavenWg(t,heavenGap(t));
let HEAVEN_HALO=null;
function heavenHalo(){ if(HEAVEN_HALO) return HEAVEN_HALO; const cv=document.createElement('canvas'); cv.width=cv.height=64; const g=cv.getContext('2d'), q=g.createRadialGradient(32,32,0,32,32,32);
  for(const [t,a] of [[0,0.55],[0.25,0.34],[0.5,0.14],[0.75,0.04],[1,0]]) q.addColorStop(t,`rgba(255,212,130,${a})`); g.fillStyle=q; g.fillRect(0,0,64,64); return HEAVEN_HALO=cv; }
const HEAVEN_GOLD=['#f2cc6a','#e8b850','#d8a23e','#c68e30','#b07a24'];
function drawHeavenVoice(text,y,al,t,step=HEAVEN_STEP,lit=0){
  const S=HEAVEN_S, n=text.length, W=heavenW(text), G=heavenGap(text), x0=Math.round((VW-W)/2), breathe=0.8+0.2*Math.sin(t*0.035);
  const sm=ctx.imageSmoothingEnabled; ctx.imageSmoothingEnabled=true;
  let x=x0;
  for(let i=0;i<n;i++){ const ch=text[i], cw=(F[ch.toUpperCase()]||F[' ']).split(',')[0].length*S;
    const u=Math.max(lit,Math.min(1,(t-i*step)/HEAVEN_IN)), e=u*u*(3-2*u);
    if(e>0&&ch!==' '){ ctx.globalAlpha=al*e*0.75*breathe; ctx.drawImage(heavenHalo(),x+cw/2-14,y+2.5*S-12,28,24);   // each letter's own glow
      ctx.globalAlpha=al*e; pxs(ch,x,y,S,HEAVEN_GOLD); }                                                     // (gold, lit from above)
    x+=cw+S+G; }
  ctx.globalAlpha=1; ctx.imageSmoothingEnabled=sm;
}
function drawHeaven(){ const P0=HEAVEN.prev; if(P0){ const u=P0.k/P0.n; const e=u*u*(3-2*u); drawHeavenVoice(P0.text,P0.y-HEAVEN_RISE*e,P0.a*(1-e)*(1-e),P0.t,P0.step,1); }   // (whole as it goes, rising away)
  const a=heavenA(); if(a>0) drawHeavenVoice(HEAVEN.text,HEAVEN.y,a,HEAVEN.t,HEAVEN.step); }

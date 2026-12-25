// ═══════════════════════════════════════════
//  The engine: screen, text, state, and the frame
// ═══════════════════════════════════════════
// One canvas at Amiga resolution (320×200), scaled up with crisp pixels. 60 updates a second, counted in frames.
// loop() → update() → draw(). The engine knows nothing about any particular game: the game fills in
// LEVELS and GAME (see game/hb2.js), and gives every level a behaviour, L.play, whose hooks the
// frame calls at fixed points. The hooks, in the order a frame calls them, are listed in ARCHITECTURE.md.
const SCALE = 3, BASE_W = 320, WIDE_MAX = 520, VIEW_H = 200;
let VIEW_W = BASE_W;                             // the screen's width in game pixels: 320, and more on any screen wider than that, while a level's being played (fitView)
let VW = VIEW_W, VH = VIEW_H;                    // (let: wider while a drawn-back view's world is drawn, engine/view.js; the screen's own otherwise)
const c = document.getElementById('c');
c.width = VW*SCALE; c.height = VH*SCALE;
// On a computer, or a phone on its side, the game fills the screen while it's played: more of the world is seen, left and right, up to WIDE_MAX; nothing's stretched.
// (A phone's buttons lie over its bottom corners.) The title and the menus are laid out for 320, so they stay that, between the buttons.
// So nothing may keep VW from when it loaded. A scene that fixes camX by hand takes viewSpare() off it, to keep what it frames in the middle.
let viewEdge = 0;                                // how far in from the right the buttons sit (a notch, a round corner): the pause button keeps in line
const viewSpare = () => (VIEW_W-BASE_W)/2;
const wideNow = playing => playing&&innerWidth>innerHeight;
function fitView(playing){ const w=wideNow(playing)?Math.max(BASE_W,Math.min(WIDE_MAX,Math.round(VIEW_H*innerWidth/innerHeight/2)*2)):BASE_W; if(w===VIEW_W) return;
  camX+=(VIEW_W-w)/2; VIEW_W=VW=w; c.width=w*SCALE; ctx.setTransform(SCALE,0,0,SCALE,0,0); ctx.imageSmoothingEnabled=false; LIGHT_SCRATCH.width=w; fitScreen(); }
function fitScreen(){
  viewEdge=0;
  if(VIEW_W>BASE_W){ const sc=Math.min(innerWidth/VIEW_W,innerHeight/VIEW_H), r=document.getElementById('padR').getBoundingClientRect(); viewEdge=r.width?Math.ceil(Math.max(0,innerWidth-r.right-(innerWidth-VIEW_W*sc)/2)/sc):0; 
    const fits=VIEW_W<WIDE_MAX;                      // (within half a game pixel of the screen's shape: so to its very edges)
    c.style.width=(fits?innerWidth:Math.floor(VIEW_W*sc))+'px'; c.style.height=(fits?innerHeight:Math.floor(VIEW_H*sc))+'px'; return; }
  const coarse=matchMedia('(pointer:coarse)').matches, land=innerWidth>innerHeight;
  let aw=innerWidth, ah=innerHeight;
  if(coarse&&land) aw-=2*(document.getElementById('padR').offsetWidth+16);       // the title and menus: clear of the right-hand buttons (the left ones may lie over a corner)
  else if(coarse) ah-=190;                                             // room for the pad underneath
  const sc=Math.max(1,Math.min(aw/VW, ah/VH));
  c.style.width=Math.floor(VW*sc)+'px'; c.style.height=Math.floor(VH*sc)+'px';
}
fitScreen();
addEventListener('resize',fitScreen);
addEventListener('orientationchange',()=>setTimeout(fitScreen,200));
let ctx = c.getContext('2d');                     // (let: engine/depth.js points it at a layer while one draws)
ctx.scale(SCALE, SCALE);
ctx.imageSmoothingEnabled = false;

const FRAME_MS = 1000/60;
const G = 0.50, JUMP = -8.5, WALK = 1.10, FRIC = 0.55, MAXFALL = 9;
// running: keep going one way on open ground and he builds from a walk to a run. RUN_DELAY frames at a walk,
// then RUN_RAMP frames to reach RUN_MAX more speed. Stopping, turning, a wall, crouching or water resets it;
// in the air he keeps what he had (a running jump goes further). See movePlayer. A level can set its own
// pace (L.pace: walk, run, delay, ramp; see pace() in player.js), e.g. quicker in the Deep Run, slow at the end.
const RUN_DELAY = 24, RUN_RAMP = 36, RUN_MAX = 0.5;
let CAM_MAXY = WH - VH;

// ── 4×5 pixel font ────────────────────────
const F={
  A:'0110,1001,1111,1001,1001',B:'1110,1001,1110,1001,1110',
  C:'0111,1000,1000,1000,0111',D:'1110,1001,1001,1001,1110',
  E:'1111,1000,1110,1000,1111',F:'1111,1000,1110,1000,1000',
  G:'0111,1000,1011,1001,0111',H:'1001,1001,1111,1001,1001',
  I:'111,010,010,010,111',    J:'0111,0010,0010,1010,0110',
  K:'1001,1010,1100,1010,1001',L:'1000,1000,1000,1000,1111',
  M:'1001,1111,1111,1001,1001',N:'1001,1101,1011,1001,1001',
  O:'0110,1001,1001,1001,0110',P:'1110,1001,1110,1000,1000',
  Q:'0110,1001,1011,0110,0001',R:'1110,1001,1110,1010,1001',
  S:'0111,1000,0110,0001,1110',T:'111,010,010,010,010',
  U:'1001,1001,1001,1001,0110',V:'1001,1001,1001,0110,0100',
  W:'1001,1001,1111,1111,1001',X:'1001,0110,0110,0110,1001',
  Y:'101,101,010,010,010',    Z:'1111,0001,0110,1000,1111',
  '0':'0110,1011,1101,1001,0110','1':'010,110,010,010,111',
  '2':'0110,0001,0110,1000,1111','3':'1110,0001,0110,0001,1110',
  '4':'1001,1001,1111,0001,0001','5':'1111,1000,1110,0001,1110',
  '6':'0111,1000,1110,1001,0110','7':'1111,0001,0010,0100,0100',
  '8':'0110,1001,0110,1001,0110','9':'0110,1001,0111,0001,0110',
  ' ':'000,000,000,000,000',    '/':'001,001,010,100,100',
  '-':'000,000,111,000,000',    '!':'010,010,010,000,010', '?':'0110,1001,0010,0000,0010', "'":'1,1,0,0,0',
  '.':'000,000,000,000,010',    ':':'0,1,0,1,0',  ',':'00,00,00,01,10',
};
// each letter parsed once: its width, and its lit pixels as runs [x, y, length] along each row
const GLYPH={};
function glyph(ch){
  const g=GLYPH[ch]; if(g) return g;
  const rows=(F[ch]||F[' ']).split(','), runs=[], cells=[];
  rows.forEach((r,ry)=>{ for(let rx=0;rx<r.length;rx++) if(r[rx]==='1'){ cells.push([rx,ry]);
    if(rx>0&&r[rx-1]==='1') runs[runs.length-1][2]++; else runs.push([rx,ry,1]); } });
  return GLYPH[ch]={w:rows[0].length, rows, runs, cells};
}
// on whole pixels a run is one rectangle; off them (a letter sliding in), pixel by pixel as ever, so the edges blend the same
function px(text, x, y, col) {
  ctx.fillStyle = col||'#fff';
  const whole=Number.isInteger(x)&&Number.isInteger(y);
  for (const ch of text.toUpperCase()) {
    const g=glyph(ch);
    if(whole) for(const [rx,ry,n] of g.runs) ctx.fillRect(x+rx,y+ry,n,1);
    else for(const [rx,ry] of g.cells) ctx.fillRect(x+rx,y+ry,1,1);
    x += g.w+1;
  }
}
const textW = t => [...t.toUpperCase()].reduce((w,ch)=>w+glyph(ch).w+1,0)-1;
const pxc = (t,y,col) => px(t, (VW-textW(t))>>1, y, col);
// scaled pixel text with a per-row colour gradient
function pxs(text,x,y,s,cols){
  const whole=Number.isInteger(x)&&Number.isInteger(y)&&Number.isInteger(s);
  for(const ch of text.toUpperCase()){
    const g=glyph(ch);
    if(whole) for(const [rx,ry,n] of g.runs){ ctx.fillStyle=cols[ry]; ctx.fillRect(x+rx*s,y+ry*s,n*s,s); }
    else for(const [rx,ry] of g.cells){ ctx.fillStyle=cols[ry]; ctx.fillRect(x+rx*s,y+ry*s,s,s); }
    x+=(g.w+1)*s;
  }
}

// single pixels and Bresenham lines, in whatever space ctx is in
function plot(x,y,col){ctx.fillStyle=col;ctx.fillRect(Math.round(x),Math.round(y),1,1);}
function line(x0,y0,x1,y1,col){
  x0=Math.round(x0);y0=Math.round(y0);x1=Math.round(x1);y1=Math.round(y1);
  const dx=Math.abs(x1-x0),dy=-Math.abs(y1-y0),sx=x0<x1?1:-1,sy=y0<y1?1:-1;let e=dx+dy;
  ctx.fillStyle=col;
  for(;;){ctx.fillRect(x0,y0,1,1);if(x0===x1&&y0===y1)break;const e2=2*e;if(e2>=dy){e+=dy;x0+=sx;}if(e2<=dx){e+=dx;y0+=sy;}}
}

const HERO = buildHeroSprites();

// ── What the game plugs in ────────────────
// LEVELS: the game's levels in order, each {L (the level data), name, num, hint, password, song, bridge, vistas,
//   build() (paints bg and terrain the first time it's played), …anything else the game wants}.
// GAME: game-wide hooks and settings (id, titleSong, opening, newRun, onReset, goal, drawPickups, drawHUD,
//   drawBanners, drawTop, guide, drawEnd, drawTitle, menuBackdrop, password, morePasswords, plannedLevels, testPlay,
//   titleKey(e) and titleTap(p): the game's own title options, asked first; return true if handled).
// MODES: full-screen modes other than play, title, password and level select (the intro, the bridges):
//   MODES[name]={update, draw, key(e), tap(e), rain()}; optional down(e) and move(e): a finger (or the mouse) down,
//   and moving, before tap(e) on the lift (a list to drag).
const LEVELS=[], GAME={}, MODES={};
// the current level's behaviour; a level without one gets the plain engine: walk, jump, collect, exit
const NOPLAY={};
const levelPlay=()=>LEVEL.play||NOPLAY;

let lv=0, CUR=null;
function loadLevel(n){
  if(CUR&&CUR!==LEVELS[n]) terrainFree(CUR.terrain);   // (another level: its tiles let go, engine/terrain.js)
  lv=n; CUR=LEVELS[n]; if(!CUR.terrain) CUR.build();
  LEVEL=CUR.L; WW=LEVEL.w; WH=LEVEL.h; CAM_MAXY=WH-VH; SPAWN=LEVEL.spawn;
}

// ── State ─────────────────────────────────
let mode='title', titleT=0, overAt=0;
const TOUCH=window.matchMedia&&matchMedia('(pointer: coarse)').matches;
const endDelay=()=>{ const B=levelPlay(); return B.endDelay?B.endDelay():50; };   // how long the end of a level plays before its screen
const canReplay=()=>gameover&&frame-overAt>endDelay()+60;
let scoreAtStart=0;
let nagAt=-999, unlocked=false;
let orbs, parts, score, gameover, win, frame, blink, camX, camY, toast, toastT;
const STAND_H=22, CROUCH_H=19;                       // his height standing, and crouched or crawling (room for what he carries)
const P={x:0,y:0,vx:0,vy:0,w:10,h:STAND_H,crouch:false,slide:0,skim:0,crawlF:0,runT:0,runDir:0,grnd:false,dir:1,anim:0,at:0,inv:0,drop:0,on:'',
         apexY:0,push:0,pushV:0,afloat:false};
let SPAWN = null;

function reset(){
  if(typeof setTouchCrouch==='function') setTouchCrouch(false);
  score=scoreAtStart; gameover=false; win=false; frame=0; blink=0; parts=[];
  orbs = LEVEL.orbs.map((o,i)=>({...o, got:false, type:(i*7+(o.x>>4))%4, cool:0, loose:false, scored:false}));
  if(GAME.onReset) GAME.onReset();                   // the game clears whatever the last level left behind
  viewReset();                                        // the view as ever (engine/view.js)
  depthFocusReset();                                  // the focus back to the level's own (engine/depth.js)
  { const B=levelPlay(); if(B.start) B.start(LEVEL); }    // and the level sets itself up
  groundReset();                                      // springs still, ledges whole (engine/ground.js)
  unlocked=false; nagAt=-999;
  Object.assign(P,{x:SPAWN.x,y:SPAWN.y,vx:0,vy:0,grnd:false,dir:1,anim:0,at:0,inv:0,drop:0,on:'',
                   apexY:SPAWN.y,wet:false,push:0,pushV:0,afloat:false,h:STAND_H,crouch:false,slide:0,skim:0,runT:0,runDir:0});
  abilities('reset');
  camX=Math.max(0,Math.min(WW-VW,SPAWN.x-VW/2)); camY=Math.max(LEVEL.top||0,Math.min(CAM_MAXY,SPAWN.y-VH*0.55));   // start framed on him
  if(GAME.onPlayerReset) GAME.onPlayerReset();       // (after the framing: a game can place him and the camera its own way)
}
// reaching a level unlocks it (the level select offers every level up to the furthest one reached)
// arrivedFresh: true while a level is being begun by playing on into it from the one before (advance), not by
// choosing it (the level select, a password) or coming back to it; a level with saved checkpoints starts over then
// (HOMEBOUND 2: the Wreck). The level reads it in its play.start and clears it
let arriveNext=-1, arrivedFresh=false;
function beginLevel(n){ for(const k in K) K[k]=false;   // nothing held over from the last level (a scripted walk, a lost lift)
  arrivedFresh=arriveNext===n; arriveNext=-1; fitView(true);
  saveBest(n); paused=false; if(GAME.onBeginLevel) GAME.onBeginLevel(n); SND.setSong(LEVELS[n].song||'city'); loadLevel(n); vistaReset(); scoreAtStart=score; reset(); mode='play'; showToast(CUR.hint,240); }
function startAt(n){ if(GAME.newRun) GAME.newRun(n); score=0; saveBest(n); if(n===0&&GAME.opening){ GAME.opening(); return; } beginLevel(n); }   // a new game can open with a scene
function startGame(){ testRun=false; if(bestLevel()>0) openSelect(); else startAt(0); }
// end screen: continue to the next level (through its bridge scene, if it has one), or back to the title after the last one
function advance(){
  if(lv<LEVELS.length-1){ saveBest(lv+1); arriveNext=lv+1; const br=LEVELS[lv].bridge; if(br) startBridge(br,lv+1); else beginLevel(lv+1); }
  else { mode='title'; titleT=0; SND.setSong(GAME.titleSong); }
}
function startEngine(){ requestAnimationFrame(loop); }

// Guidance, the same everywhere:
//   cyan line   how something works, or what to do (first time only)
//   warm line   the story: what's happening (marked with a leading ~)
//   yellow arrow  where to go next (the game says where: GAME.guide)
let toastStory=false;
function showToast(t,dur){ if(!t){ toastT=0; return; } toastStory=t[0]==='~'; toast=toastStory?t.slice(1):t; toastT=dur||100; }

function burst(x,y,col,n){
  for(let i=0;i<n;i++) parts.push({x,y,vx:(Math.random()-0.5)*2.8,vy:(Math.random()-0.5)*2.8-0.8,life:14+Math.random()*22|0,col});
}

// ── Update (fixed 60fps) ──────────────────
// the rain's sound: the mode (a bridge scene) or the level decides how loud and how muffled
let rainKey='';
function rainNow(){
  const M=MODES[mode]; if(M) return M.rain?M.rain():[0,false];
  if(mode==='play'&&!paused){ const B=levelPlay(); if(B.rain){ const r=B.rain(); if(r) return r; } }
  return [0,false];
}
function update(){
  TL('tick');                                      // anonymous play log (off unless the game has one)
  { const [v,m]=rainNow(), key=v.toFixed(2)+m; if(key!==rainKey){ rainKey=key; SND.rain(v,m); } }
  { const M=MODES[mode]; if(M){ M.update(); frame++; return; } }
  if(mode==='title'||mode==='pass'||mode==='select'){ titleT++; frame++; if(passMsgT>0) passMsgT--; if(mode==='select') selUpdate(); return; }
  if(paused){ titleT++; return; }
  frame++; blink=(blink+1)%60;
  if(toastT>0) toastT--;
  parts=parts.filter(p=>p.life>0);
  parts.forEach(p=>{p.x+=p.vx;p.y+=p.vy;p.vy+=0.1;p.life--;});
  groundTick(levelPlay());                                   // springs, and ground that gives
  if(levelPlay().tick) levelPlay().tick();                   // runs even after the level is over: endings play out here
  if(GAME.tick) GAME.tick();                                 // the game's own every-frame state (held moments too)
  if(gameover) return;
  if(levelPlay().hold&&levelPlay().hold()) return;           // a held moment: a scene, a pause in the action, a respawn

  if(levelPlay().move) levelPlay().move(); else movePlayer(levelPlay());

  // camera: smooth follow on both axes
  updateVistas();                                                          // a place to stop and look: the camera drifts out to the view
  { const B=levelPlay(), tx=B.camX?B.camX():P.x-VW/2+P.w/2+VIS.cx, ty=B.camY?B.camY():P.y-VH*0.55+VIS.cy;
    camX+=(tx-camX)*(VIS.k>0?0.03:0.10);
    camY+=(ty-camY)*(VIS.k>0?0.03:0.08); }
  camX=Math.max(0,Math.min(WW-VW,camX));
  camY=Math.max(LEVEL.top||0,Math.min(CAM_MAXY,camY));          // (LEVEL.top: how high the camera can go, if there's more to a level than its top edge: less than 0)
  if(levelPlay().camera) levelPlay().camera();               // the last word on the camera

  if(levelPlay().update&&levelPlay().update()) return;       // the level's own world; true stops the frame here
  if(GAME.goal) GAME.goal();                       // pickups, the exit, winning
}

// ── Draw ──────────────────────────────────
// The camera's whole-pixel position, rounded relative to him: he and the camera each move by fractions, and
// rounding the two separately let them land on different frames, so when he moved slowly (crawling, wading)
// he flicked a pixel back and forth on screen and looked blurred. This way he only moves on screen when the
// gap between them really changes, and the world steps exactly when he does.
function camPixels(){
  const sx=Math.round(P.x)-Math.round(P.x-camX), sy=Math.round(P.y)-Math.round(P.y-camY);
  return [Math.max(0,Math.min(Math.max(0,WW-VW),sx)), Math.max(LEVEL.top||0,Math.min(CAM_MAXY,sy))];
}
function draw(){
  fitView(mode==='play');                            // (turned on its side, or upright again; or back to the title)
  syncJumpLabel(mode==='play'&&levelPlay().jumpLabel?levelPlay().jumpLabel():null);   // the touch Jump button's word: a level may rename it (the Deep Run's FAST)
  syncWatch(mode==='play'&&!paused&&!gameover&&!!levelPlay().watching&&!!levelPlay().watching());                    // (the touch buttons all but clear while there's only a scene to watch: play.watching)
  { const M=MODES[mode]; if(M){ M.draw(); return; } }
  if(mode==='title'){ GAME.drawTitle(titleT); return; }
  if(mode==='pass'){ drawPass(titleT); return; }
  if(mode==='select'){ drawSelect(titleT); return; }
  const B=levelPlay(), [cx,cy]=camPixels();
  if(B.preDraw) B.preDraw();                                          // e.g. shaking the screen
  const far=viewWhere(); viewWarm();                 // drawn back? the world's drawn in the wider view (engine/view.js)
  if(B.drawBackground){ if(far) viewBackground(B,far); else B.drawBackground(cx,cy); }
  else { ctx.fillStyle='#000'; ctx.fillRect(0,0,VW,VH); }
  if(far){ viewBegin(); try{ drawPlane(B,viewNow.cx,viewNow.cy); drawOver(B,viewNow.cx,viewNow.cy); } finally{ viewEnd(); } drawNear(B,cx,cy); }
  else { drawPlane(B,cx,cy); drawNear(B,cx,cy); drawOver(B,cx,cy); }
  if(B.drawWeather) B.drawWeather();
  if(GAME.drawBanners) GAME.drawBanners();

  { const g=GAME.guide?GAME.guide():null; if(g){ const q=viewWide()?viewPoint(g.x,g.y):null; drawGuideArrow(q?q[0]+camX:g.x,q?q[1]+camY:g.y); } }
  if(!(B.hideHUD&&B.hideHUD())&&GAME.drawHUD) GAME.drawHUD();
  if(B.drawHUD&&!gameover) B.drawHUD();
  if(toastT>0&&!gameover&&!paused&&!(B.hideToast&&B.hideToast())){ const w=textW(toast)+8; ctx.fillStyle=FRM.bg+'0.8)'; ctx.fillRect((VW-w)>>1,170,w,11); pxc(toast,173,toastStory?FRM.bronze[3]:FRM.text); }   // the Frame's colours (engine/menus.js)
  if(B.drawCaption) B.drawCaption();
  drawVistaOverlay();
  if(!gameover&&!(B.hidePauseBtn&&B.hidePauseBtn())) drawPauseBtn();
  if(B.drawOverlay) B.drawOverlay();
  if(paused) drawPause(titleT);
  if(B.drawTop) B.drawTop();                         // over everything, even the pause menu
  if(GAME.drawTop) GAME.drawTop();                   // the game's, over the level's (its cards: it says when, paused or not)
  if(gameover&&frame-overAt>endDelay()&&GAME.drawEnd) GAME.drawEnd(frame-overAt-endDelay());
}

// his plane: the ground, everything on it, and him
function drawPlane(B,cx,cy){
  if(LEVEL.water) drawWaterBack(cx,cy);
  const vh=Math.min(VH,WH-cy);                       // the camera can sink below the level in the ending
  // the world, his plane, is a depth layer (engine/depth.js): drawn as ever while it's in focus; softened when a
  // level pulls focus elsewhere. He and what he carries stay sharp, between the world behind and in front of him
  depthLayer(0,()=>{
    if(vh<VH){ ctx.fillStyle='#010308'; ctx.fillRect(0,vh,VW,VH-vh); }
    if(B.drawTerrain) B.drawTerrain(cx,cy,vh); else if(CUR.terrain.tiled) drawTerrainTiles(CUR.terrain,cx,cy,vh); else ctx.drawImage(CUR.terrain,cx,cy,VW,vh,0,0,VW,vh);
    ctx.save();
    ctx.translate(-cx,-cy);                          // world space from here
    if(GAME.drawPickups) GAME.drawPickups();
    parts.forEach(p=>{ctx.globalAlpha=Math.min(1,p.life/32);ctx.fillStyle=p.col;ctx.fillRect(p.x|0,p.y|0,2,2);});
    ctx.globalAlpha=1;
    if(B.drawWorld) B.drawWorld();
    ctx.restore();
  });
  ctx.save(); ctx.translate(-cx,-cy);
  if(!(B.hidePlayer&&B.hidePlayer())) { abilities('drawBack'); drawPlayer(); abilities('drawFront'); }
  ctx.restore();
  depthLayer(0,()=>{
    ctx.save(); ctx.translate(-cx,-cy);
    drawVistaMarks();
    if(B.drawWorldFront) B.drawWorldFront();
    ctx.restore();                                   // screen space from here
  });
}
function drawNear(B,cx,cy){
  if(B.drawFG) B.drawFG(cx,cy);                      // things nearer than he is
  drawVistaSharp(cx,cy);                             // a view's sharp things, over the softened world (engine/vistas.js)
}
function drawOver(B,cx,cy){
  if(B.drawLight) B.drawLight(cx,cy);                // darkness, lamps, tints
  if(B.drawGlow) B.drawGlow(cx,cy);                  // things that glow through the dark
  if(LEVEL.water) drawWaterFront(cx,cy);
}

// ── Main loop ─────────────────────────────
// A display never hands over exactly 16.667ms: its clock is rounded (to 1ms in some browsers, 0.1ms in others), it
// jitters, and it runs a hair off 60 (59.94, 60.05). Counted as given, a quarter of refreshes brought no update (the
// picture held: a stutter) and the next brought two (a jump). So a refresh within FRAME_SNAP of a 60th of a second
// counts as exactly one, and within 1ms of a 120th as exactly half: on those displays every update gets its own refresh, and
// the game runs at the display's pace (a 59.94 Hz screen plays a thousandth slower, unseen). Anything else (144 Hz,
// 50, 30) is counted as it comes. Nothing is drawn unless something was updated since the last draw.
const FRAME_SNAP=3;                                 // (ms: wide enough for a jittery clock, short of 50 Hz and 75 Hz, 3.3ms off)
let acc=0, prevT=0, drewAt=-1, steps=0;
function loop(now){
  requestAnimationFrame(loop);
  if(!prevT){prevT=now;return;}
  let dt=now-prevT; prevT=now;
  if(Math.abs(dt-FRAME_MS)<FRAME_SNAP) dt=FRAME_MS;
  else if(Math.abs(dt-FRAME_MS/2)<1) dt=FRAME_MS/2;   // (1ms: short of 144 Hz, 1.4ms off)
  acc+=dt;
  if(acc>FRAME_MS*4) acc=FRAME_MS;                 // (back from a hidden tab, or a long stall: no catching up)
  while(acc>=FRAME_MS-1e-6){update();steps++;acc-=FRAME_MS;}
  if(acc<0) acc=0;
  if(steps===drewAt) return;                        // nothing new to show
  drewAt=steps;
  // start every frame from a clean slate, so one drawing error can never leave the screen shifted or smeared
  ctx.setTransform(SCALE,0,0,SCALE,0,0); ctx.globalAlpha=1; ctx.setLineDash([]);
  try{ draw(); } catch(err){ console.error(err); }
}

// ═══ Phase 3 study: Lost Ground (the cap on ground lost to one knockback or fall) ═══
// Scott, 2026-12-21 (NOTES.md, "the planet's last attack and the cap on lost ground"): the three-part cap, with a
// short window after a hit, "though I would like to see it in action to be sure". This spot is that test. Its
// figures (CAP) are the ones to tune; K and J change them in play. A study, not art: the art pass is phase 4.
//
//   SHOVE      one knockback moves him no more than CAP.shove pixels; a ruler on the ground shows how far it was
//   LEDGE      a knockback never pushes him off the ledge he stands on: the shove stops at the edge
//   NO WINDOW  a swarm of keys (Airborne, Hunting) strikes five times in a row with nothing between hits: the danger
//   WINDOW     the same swarm, with CAP.window frames after a hit when nothing can hit him again
//   EARNED     a high path over a hollow: fall in and Immortal's root lifts him back to the last slab he stood on,
//              not to the start of the climb. Ground he has earned stays earned.
// The HUD shows the last failure's cost: the ground lost, and the seconds until he is back where he was.

const CAP = {shove: 48, window: 90, shoves: [32, 48, 64], windows: [0, 45, 90]};   // px; frames (90 = 1.5 s)
const LG_X = LB_LG + 20, LG_G = 300;
const LG = {
  ledge: {x: LG_X + 300, w: 180, top: 240},
  swarms: [{x0: LG_X + 560, x1: LG_X + 700, window: false, label: 'NO WINDOW'},
           {x0: LG_X + 780, x1: LG_X + 920, window: true, label: 'WINDOW'}],
  hollow: {x0: LG_X + 1020, x1: LG_X + 1200, floor: 330},
  marks: [LG_X, LG_X + 540, LG_X + 760, LG_X + 960],       // earned ground: once past one, no shove puts him behind it
  end: LB_LG + LB_LG_W,
};
// the ground: flat, a stepped ledge, flat again for the swarms, then a climb to a high path over a hollow
LEVEL = PG;
solid(LB_LG, LG_G, 360, 100);                                                       // SHOVE, and up to the ledge's steps
solid(LG_X + 260, 280, 20, 20); solid(LG_X + 280, 260, 20, 40);                     // the steps
solid(LG.ledge.x, LG.ledge.top, LG.ledge.w, 400 - LG.ledge.top);                   // the ledge
solid(LG_X + 480, LG_G, 540, 100);                                                  // down, the swarms, the foot of the climb
solid(LG_X + 960, 270, 30, 30); solid(LG_X + 990, 240, 30, 60);                     // the climb
solid(LG.hollow.x0, LG.hollow.floor, LG.hollow.x1 - LG.hollow.x0, 400 - LG.hollow.floor);   // the hollow's floor
solid(LG_X + 1020, 210, 40, 8); solid(LG_X + 1090, 210, 40, 8); solid(LG_X + 1164, 210, 36, 8);   // the high path's slabs
solid(LG.hollow.x1, 210, 20, 190);                                                  // its end, a tower; then down to the Lookbook
LEVEL = null;
PG.colliders = [...PG.solids, ...PG.plats];

const LG_VINES = [{x: LG_X + 190, g: LG_G}, {x: LG_X + 370, g: LG.ledge.top}].map(v => ({...v, reach: 0, cool: 0}));
for(const z of LG.swarms) Object.assign(z, {t: 0, cool: 0, keys: []});
const LG_S = {win: 0, shove: null, ruler: null, support: null, earned: LG_X, stand: null, rescue: 0, from: null,
              best: 0, pend: null, lostPx: null, lostS: null};
const lgIn = () => P.x > LB_LG - 40 && P.x < LG.end + 20;
const lgCapOn = () => P.x > LB_GR - 40 && P.x < LG.end + 20;           // the cap itself runs in the grass too (game/study-grass.js)
const lgMid = () => P.x + P.w / 2;

// what he's standing on, and how far it runs: every collider at the same height, touching, counts as one ledge
function lgSupport(){
  const feet = P.y + P.h, on = c => Math.abs(c.y - feet) < 1;
  const c = PG.colliders.find(c => on(c) && P.x + P.w > c.x && P.x < c.x + c.w); if(!c) return null;
  let a = c.x, b = c.x + c.w, grew = true;
  while(grew){ grew = false; for(const d of PG.colliders) if(on(d)){
    if(d.x < a && d.x + d.w >= a){ a = d.x; grew = true; } if(d.x + d.w > b && d.x <= b){ b = d.x + d.w; grew = true; } } }
  return {a, b, top: c.y};
}

// a failure costs something: the ground lost, and the time until he's back as far as he had got
function lgFailed(){ if(!LG_S.pend) LG_S.pend = {t: frame, best: LG_S.best, min: P.x}; }

// a hit: knockback, capped. Back the way he came, never more than CAP.shove, never off his ledge, never behind
// ground he has earned. With the window on, nothing can hit him again for CAP.window frames
function lgHit(srcX, windowOn){
  const S = LG_S; if(S.rescue) return false;
  if(S.win > 0) return false;                                                       // in the window: it glances off
  const away = srcX >= lgMid() ? -1 : 1, sup = S.support || {a: -1e9, b: 1e9};
  const lo = away < 0 ? Math.max(P.x - CAP.shove, sup.a, S.earned) : P.x;
  const hi = away > 0 ? Math.min(P.x + CAP.shove, sup.b - P.w) : P.x;
  S.shove = {lo, hi, from: P.x, to: P.x, away, t: 0};
  P.push = Math.ceil(CAP.shove / 3.2) + 1; P.pushV = 3.2 * away; P.vy = -2.6; P.grnd = false;
  GM_STATE.flash = 14; SND.sfx('drop');
  S.win = windowOn ? CAP.window : 0; P.inv = S.win;                               // (the window shown as HB2's flicker: for Scott)
  lgFailed(); return true;
}
// the clamp, each frame of a shove, before he moves (engine/player.js: beforeStep)
function lgBeforeStep(){
  const s = LG_S.shove; if(!s) return;
  const nx = P.x + P.vx;
  if(nx < s.lo){ P.vx = s.lo - P.x; P.push = 0; } else if(nx > s.hi){ P.vx = s.hi - P.x; P.push = 0; }
}

// ── a vine (the Garden of Moods' grab, on any ground): reaches when he's near, shoves him on contact ──
function lgVineTick(v){
  const near = Math.abs(lgMid() - v.x) < 46 && P.y + P.h > v.g - 40 && P.y + P.h <= v.g + 1;
  if(v.cool > 0) v.cool--;
  v.reach += ((near && v.cool <= 0 ? 1 : 0) - v.reach) * (v.cool > 0 ? 0.08 : 0.14);
  if(v.reach > 0.9 && v.cool <= 0 && lgHit(v.x, true)) v.cool = 150;
}
function lgVineDraw(v){
  const tx = lgMid(), ty = P.y + 8, restTop = v.g - 26, n = 14; let lx = v.x, ly = v.g;
  for(let i = 1; i <= n; i++){ const t = i / n, rx = v.x + Math.sin(t * 3 + frame / 60) * 2, ry = v.g - t * (v.g - restTop), k = v.reach * t * t;
    const x = rx + (tx - rx) * k, y = ry + (ty - ry) * k;
    ctx.strokeStyle = COL.wood[2]; ctx.lineWidth = i < 5 ? 2 : 1; ctx.beginPath(); ctx.moveTo(lx, ly); ctx.lineTo(x, y); ctx.stroke();
    if(i % 3 === 0){ ctx.fillStyle = COL.wood[0]; ctx.fillRect(Math.round(x) + (i & 2 ? 1 : -2), Math.round(y), 1, 1); }
    lx = x; ly = y; }
  ctx.fillStyle = v.reach > 0.15 ? COL.turned[0] : COL.wood[1]; ctx.fillRect(Math.round(lx) - 1, Math.round(ly) - 1, 2, 2);
}

// ── a swarm (Airborne, Hunting): its seed-head rattles (the tell), then five keys dive at him, 18 frames apart ──
const LG_KEYS = 5, LG_GAP = 18;
function lgSwarmTick(z){
  const inside = lgMid() > z.x0 && lgMid() < z.x1;
  if(z.cool > 0) z.cool--;
  if(!z.t && inside && z.cool <= 0){ z.t = 1; SND.sfx('tell'); }
  if(z.t){ z.t++;
    const k = z.t - 30;                                                                 // 30 frames of rattle, then the keys
    if(k > 0 && k % LG_GAP === 0 && k / LG_GAP <= LG_KEYS) z.keys.push({x: P.x + 70, y: P.y - 60, life: 0});
    if(k > LG_GAP * LG_KEYS + 40){ z.t = 0; z.cool = 240; } }
  for(const q of z.keys){ q.life++;
    const tx = lgMid(), ty = P.y + 10, dx = tx - q.x, dy = ty - q.y, d = Math.hypot(dx, dy) || 1;
    q.x += dx / d * 3.4; q.y += dy / d * 3.4;
    if(d < 6 || q.life > 90){ q.done = true; if(d < 6) lgHit(q.x + 20, z.window); burst(q.x, q.y, COL.wood[2], 4); } }
  z.keys = z.keys.filter(q => !q.done);
}
function lgSwarmDraw(z){
  const hx = z.x0 + 10, top = LG_G - 26, rattle = z.t && z.t < 30 ? ((frame >> 1) & 1) * 2 - 1 : 0;
  ctx.fillStyle = COL.wood[1]; ctx.fillRect(hx, top + 4, 1, 22);                                       // the stalk
  ctx.fillStyle = COL.wood[2]; ctx.fillRect(hx - 2 + rattle, top, 5, 5);                              // the seed-head
  if(!z.t || z.t < 30){ ctx.fillStyle = '#4a5868'; ctx.fillRect(hx - 4 + rattle, top - 2 - (z.t ? 1 : 0), 3, 1); ctx.fillRect(hx + 2 + rattle, top - 2 - (z.t ? 1 : 0), 3, 1); }   // its keys, lifting
  for(const q of z.keys){ const a = q.life * 0.6, wx = Math.round(Math.cos(a) * 3), wy = Math.round(Math.sin(a) * 1.5);
    ctx.fillStyle = '#4a5868'; ctx.fillRect(Math.round(q.x) + wx - 1, Math.round(q.y) + wy, 3, 1);   // the papery wing, spinning
    ctx.fillStyle = COL.wood[0]; ctx.fillRect(Math.round(q.x) - 1, Math.round(q.y) - 1, 2, 2); }       // the seed
  ctx.fillStyle = 'rgba(46,92,154,0.18)'; ctx.fillRect(z.x0, LG_G + 1, z.x1 - z.x0, 2);                // the zone, marked on the ground (study only)
}

// ── EARNED: fall into the hollow and Immortal's root lifts him back to the last slab he stood on ──
function lgRescueTick(){
  const S = LG_S, H = LG.hollow;
  if(!S.rescue && P.grnd && P.y + P.h >= H.floor - 1 && lgMid() > H.x0 && lgMid() < H.x1 && S.stand){
    S.rescue = 1; S.from = {x: P.x, y: P.y}; P.vx = P.vy = 0; S.shove = null; lgFailed(); }
  if(!S.rescue) return;
  const t = ++S.rescue, to = S.stand;
  if(t > 30 && t <= 90){ const k = (t - 30) / 60, e = k * k * (3 - 2 * k);
    P.y = S.from.y + (to.top - P.h - 3 - S.from.y) * e; P.x = S.from.x + (to.x - S.from.x) * e; }
  if(t > 90){ P.x = to.x; P.y = to.top - P.h; P.grnd = true; P.vy = 0; }
  if(t > 110) S.rescue = 0;
}
function lgRootDraw(){
  const S = LG_S; if(!S.rescue) return;
  const t = S.rescue, floor = LG.hollow.floor, x = t <= 30 ? S.from.x + P.w / 2 : lgMid();
  const top = t <= 30 ? floor - (floor - (P.y + P.h)) * (t / 30) : P.y + P.h;
  ctx.save(); ctx.globalAlpha = t > 90 ? 1 - (t - 90) / 20 : 1; lbRoot(x, floor, top); ctx.restore();
}

// ── each frame ──
function lgTick(){
  const S = LG_S;
  if(S.win > 0) S.win--;
  if(P.grnd){ S.support = lgSupport();
    for(const m of LG.marks) if(P.x >= m && m > S.earned) S.earned = m;
    if(lgMid() > LG_X + 960 && lgMid() < LG.end && S.support && S.support.top <= 270 && !S.rescue)
      S.stand = {x: Math.max(S.support.a, Math.min(S.support.b - P.w, P.x)), top: S.support.top}; }
  if(P.x < LG_X - 10){ S.earned = P.x < LB_LG ? 0 : LB_LG; S.stand = null; S.best = 0; }               // (walked back to the start: begin again)
  if(S.shove){ const h = S.shove; h.t++; h.to = h.away < 0 ? Math.min(h.to, P.x) : Math.max(h.to, P.x);
    // over once he has landed and stopped sliding, or is walking back the other way (else the clamp would catch him)
    if(h.t > 2 && P.grnd && P.push === 0 && P.vx * h.away < 0.08){ S.ruler = {from: h.from, to: h.to, y: P.y + P.h, t: frame}; S.shove = null; } }
  if(!S.pend) S.best = Math.max(S.best, P.x);
  else { S.pend.min = Math.min(S.pend.min, P.x);
    if(P.x >= S.pend.best){ S.lostPx = Math.round(S.pend.best - S.pend.min); S.lostS = (frame - S.pend.t) / 60; S.pend = null; } }
  for(const v of LG_VINES) lgVineTick(v);
  for(const z of LG.swarms) lgSwarmTick(z);
  lgRescueTick();
}
function lgDraw(){
  for(const v of LG_VINES) lgVineDraw(v);
  for(const z of LG.swarms) lgSwarmDraw(z);
  const r = LG_S.ruler;
  if(r && r.from > LB_LG && frame - r.t < 300){ const a = Math.min(r.from, r.to) + P.w / 2, b = Math.max(r.from, r.to) + P.w / 2, y = r.y + 3, n = String(Math.round(b - a));
    ctx.fillStyle = '#cfe4ff'; ctx.fillRect(Math.round(a), y, Math.round(b - a) + 1, 1); ctx.fillRect(Math.round(a), y - 2, 1, 5); ctx.fillRect(Math.round(b), y - 2, 1, 5);
    px(n, Math.round((a + b) / 2 - textW(n) / 2), y + 3, '#cfe4ff'); }
  for(const [x, t] of [[LG_X + 120, 'SHOVE'], [LG.ledge.x + 90, 'LEDGE'], ...LG.swarms.map(z => [(z.x0 + z.x1) / 2, z.label]), [LG_X + 1100, 'EARNED']])
    px(t, Math.round(x - textW(t) / 2), (t === 'LEDGE' ? LG.ledge.top : t === 'EARNED' ? 210 : LG_G) + 12, '#8aa8d0');
}
function lgHUD(){
  const S = LG_S, w = CAP.window ? (CAP.window / 60).toFixed(2).replace(/0$/, '') + 'S' : 'OFF';
  pxc(`SHOVE ${CAP.shove}PX  K     WINDOW ${w}  J`, 4, '#8aa8d0');
  if(S.lostS !== null) pxc(`LAST FAILURE: ${S.lostPx}PX LOST, BACK IN ${S.lostS.toFixed(1)}S`, 12, '#cfe4ff');
}

// ── wiring it into the Playground ──
PG_SIGNS.push([LB_LG, 'LOST GROUND']);
{ const tick0 = PG.play.tick, hold0 = PG.play.hold, step0 = PG.play.beforeStep, world0 = PG.play.drawWorld,
        front0 = PG.play.drawWorldFront, hud0 = PG.play.drawHUD, key0 = PG.play.key;
  PG.play.tick = function(){ if(tick0) tick0.call(this); if(lgCapOn() || LG_S.rescue) lgTick(); };
  PG.play.hold = function(){ return LG_S.rescue > 0 || (hold0 ? hold0.call(this) : false); };
  PG.play.beforeStep = function(){ if(step0) step0.call(this); lgBeforeStep(); };
  PG.play.drawWorld = function(){ world0.call(this); if(camX < LG.end + 20) lgDraw(); };
  PG.play.drawWorldFront = function(){ if(front0) front0.call(this); lgRootDraw(); };
  PG.play.drawHUD = function(){ if(hud0) hud0.call(this); if(lgIn()) lgHUD(); };
  PG.play.key = function(e){
    if(lgIn() && !e.repeat && (e.code === 'KeyK' || e.code === 'KeyJ')){
      const [list, f] = e.code === 'KeyK' ? [CAP.shoves, 'shove'] : [CAP.windows, 'window'];
      CAP[f] = list[(list.indexOf(CAP[f]) + 1) % list.length];
      showToast(f === 'shove' ? `SHOVE ${CAP.shove}PX` : `WINDOW ${CAP.window ? (CAP.window / 60).toFixed(2) + 'S' : 'OFF'}`, 90); return; }
    if(key0) key0.call(this, e); };
}

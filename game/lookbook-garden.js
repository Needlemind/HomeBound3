// ═══ The Lookbook: the Garden of Moods ═══
// The planet's living language (Visual Dictionary: Watching, Reaching, Knockback, Falls, Prodding, Moon), one station
// each, set off by walking past. Studies of how they move and read, not the art (phase 4). The planet is dark, woody
// and thorned; whatever of it turns on Barnes shows its blue.
//   WATCHING  rocks twist and plants turn to keep him in sight: early (slow and small) and late (bolder)
//   REACHING  three stages of the same vine: a twitch, a reach that stops short, then a grab
//   KNOCKBACK the grab shoves him back, and he flashes the planet's blue for a moment
//   FALLS     a pit: Immortal's gold root rises from below, catches him and puts him back. No fade to black
//   PRODDING  baby Moon prods a plant and it snaps, the same snap every time
//   MOON      child Moon, alone, hit by a twitching vine: his colour dims until he recovers

const GM = {
  ground: 300,
  watch: [{x: GM_X + 40, kind: 'rock', late: false}, {x: GM_X + 72, kind: 'plant', late: false},
          {x: GM_X + 118, kind: 'rock', late: true}, {x: GM_X + 150, kind: 'plant', late: true}],
  vines: [{x: GM_X + 220, stage: 0}, {x: GM_X + 275, stage: 1}, {x: GM_X + 330, stage: 2}],
  prod: {moon: GM_X + 470, plant: GM_X + 490},
  alone: {moon: GM_X + 570, vine: GM_X + 590},
};
for(const v of GM.vines) Object.assign(v, {reach: 0, cool: 0, shiver: 0});
const GM_STATE = {flash: 0, rescue: 0, from: null, snap: 0, dim: 0, hitT: 0};

// how far he is, and which way, from a thing at x (his middle)
const gmDx = x => (P.x + P.w / 2) - x;

// ── a rock that twists to keep him in sight: a pixel boulder with a cleft that slides toward him ──
const GM_ROCK = (() => { const w = 18, h = 13, T = new Pix(w, h);
  for(let y = 0; y < h; y++) for(let x = 0; x < w; x++){ const dx = (x - w / 2 + 0.5) / (w / 2), dy = (y - h + 0.5) / h;
    if(dx * dx + dy * dy > 1) continue; T.set(x, y, ramp(['#14161c', '#262a34', '#3a404c', '#565e6c'], 0.7 - dy * -0.2 - dx * 0.3 - y / h * 0.5, x, y)); }
  return T.done(); })();
function gmRock(o){
  const want = Math.max(-1, Math.min(1, gmDx(o.x) / 60)) * (o.late ? 1 : 0.35);   // late: bolder
  o.turn = (o.turn || 0) + (want - (o.turn || 0)) * (o.late ? 0.06 : 0.015);       // early: slow
  const x = o.x - 9, y = GM.ground - 13; ctx.drawImage(GM_ROCK, x, y);
  const cx = Math.round(o.x + o.turn * 6);                                          // the cleft: where it's facing
  ctx.fillStyle = '#0a0b0e'; ctx.fillRect(cx, y + 4, 1, 6); ctx.fillRect(cx + (o.turn > 0 ? 1 : -1), y + 6, 1, 3);
  if(o.late && Math.abs(o.turn) > 0.5){ ctx.fillStyle = COL.blue[0]; ctx.fillRect(cx, y + 5, 1, 2); }   // watching hard: its blue shows
}
// ── a plant that turns its head to follow him ──
function gmPlant(o){
  const want = Math.max(-1, Math.min(1, gmDx(o.x) / 50)) * (o.late ? 4 : 1.2);
  o.turn = (o.turn || 0) + (want - (o.turn || 0)) * (o.late ? 0.08 : 0.02);
  const top = GM.ground - 18;
  ctx.fillStyle = COL.wood[2];
  for(let y = 0; y < 16; y++){ const k = y / 16; ctx.fillRect(Math.round(o.x + o.turn * (1 - k) * (1 - k)), top + y + 2, 1, 1); }
  const hx = Math.round(o.x + o.turn);
  ctx.fillStyle = '#2e6a22'; ctx.fillRect(hx - 2, top, 5, 3); ctx.fillStyle = '#3a7a2a'; ctx.fillRect(hx - 1, top - 1, 3, 1);
  ctx.fillStyle = o.late && Math.abs(o.turn) > 2 ? COL.blue[0] : '#1e4a18';         // its eye: blue once it really looks
  ctx.fillRect(hx + (o.turn > 0 ? 1 : -1), top + 1, 1, 1);
}

// ── a vine: woody, thorned, rooted at x; reach 0 (curled at rest) to 1 (its tip at him) ──
function gmVinePath(v){
  const pts = [], tx = P.x + P.w / 2, ty = P.y + 8, n = 14;
  const restTop = GM.ground - 26;
  for(let i = 0; i <= n; i++){ const t = i / n;
    const rx = v.x + Math.sin(t * 3 + frame / 60) * 2 + v.shiver * Math.sin(frame * 1.7 + i) * t, ry = GM.ground - t * (GM.ground - restTop);
    const k = v.reach * t * t;                                                       // the tip leads; the root stays put
    pts.push([rx + (tx - rx) * k, ry + (ty - ry) * k]); }
  return pts;
}
function gmVineDraw(v){
  const pts = gmVinePath(v), hostile = v.reach > 0.15 || v.shiver > 0.5;
  for(let i = 1; i < pts.length; i++){ const [ax, ay] = pts[i - 1], [bx, by] = pts[i], w = i < 5 ? 2 : 1;
    ctx.strokeStyle = COL.wood[2]; ctx.lineWidth = w; ctx.beginPath(); ctx.moveTo(ax, ay); ctx.lineTo(bx, by); ctx.stroke();
    if(i % 3 === 0){ ctx.fillStyle = COL.wood[0]; ctx.fillRect(Math.round(bx) + (i & 2 ? 1 : -2), Math.round(by), 1, 1); }   // thorns
  }
  const [tx, ty] = pts[pts.length - 1];
  ctx.fillStyle = hostile ? COL.blue[0] : COL.wood[1]; ctx.fillRect(Math.round(tx) - 1, Math.round(ty) - 1, 2, 2);   // its tip: blue as it turns on him
}
function gmVineTick(v){
  const d = Math.abs(gmDx(v.x)), near = d < 46 && P.y > GM.ground - 60;
  if(v.cool > 0) v.cool--;
  if(v.stage === 0){ v.shiver += ((near ? 1.4 : 0) - v.shiver) * 0.2; v.reach += (0 - v.reach) * 0.2; return; }              // a twitch
  if(v.stage === 1){ const want = near ? (v.reach > 0.55 ? 0 : 0.6) : 0;                                                      // reaches, stops short,
    if(near && v.reach > 0.55) v.cool = 50; v.reach += ((v.cool > 0 ? 0 : want) - v.reach) * (v.cool > 0 ? 0.12 : 0.04); return; }   // pulls back scared
  // stage 2: the grab. It goes all the way, and when its tip reaches him it shoves him back: knockback
  v.reach += ((near && v.cool <= 0 ? 1 : 0) - v.reach) * (v.cool > 0 ? 0.08 : 0.14);
  if(v.reach > 0.9 && v.cool <= 0 && !GM_STATE.rescue){ const away = P.vx ? -Math.sign(P.vx) : (gmDx(v.x) >= 0 ? 1 : -1);   // back the way he came
    P.push = 14; P.pushV = 3.2 * away; P.vy = -2.6; P.grnd = false; P.inv = 0;
    GM_STATE.flash = 14; v.cool = 150; SND.sfx('drop'); }
}

// ── the pit, and Immortal's root (Visual Dictionary: Falls) ──
function gmFallsTick(){
  const S = GM_STATE;
  if(!S.rescue && P.x + P.w > GM_PIT.x && P.x < GM_PIT.x + GM_PIT.w && P.y + P.h > GM.ground + 30){
    const fromLeft = (S.lastSafe ?? GM_PIT.x - 20) < GM_PIT.x;
    S.rescue = 1; S.from = {x: P.x, y: P.y}; S.to = fromLeft ? GM_PIT.x - P.w - 4 : GM_PIT.x + GM_PIT.w + 4; P.vx = P.vy = 0; }
  if(P.grnd && P.y + P.h <= GM.ground + 1) S.lastSafe = P.x;
  if(!S.rescue) return;
  S.rescue++;
  const t = S.rescue, mid = GM_PIT.x + GM_PIT.w / 2;
  if(t > 30 && t <= 80){ const k = (t - 30) / 50, e = k * k * (3 - 2 * k);           // the root lifts him, then sets him on the edge
    P.y = S.from.y + (GM.ground - P.h - 3 - S.from.y) * e; P.x = S.from.x + (S.to - S.from.x) * Math.max(0, (k - 0.6) / 0.4); }
  if(t > 80){ P.y = GM.ground - P.h; P.grnd = true; P.vy = 0; }
  if(t > 100) S.rescue = 0;
}
function gmRootDraw(){
  const S = GM_STATE; if(!S.rescue) return;
  const t = S.rescue, mid = GM_PIT.x + GM_PIT.w / 2;
  const top = t <= 30 ? GM_PIT.floor - (GM_PIT.floor - (P.y + P.h)) * (t / 30) : P.y + P.h;   // grows up to him, then carries him
  const fade = t > 80 ? 1 - (t - 80) / 20 : 1;
  ctx.save(); ctx.globalAlpha = fade; lbRoot(mid, GM_PIT.floor, top); ctx.restore();
}
// a root of hers: gold light, thick, rising from below; its top flattens under his feet
function lbRoot(x, bottom, top){
  ctx.save(); ctx.globalCompositeOperation = 'lighter';
  for(let y = Math.round(top); y < bottom; y++){ const k = (y - top) / Math.max(1, bottom - top), w = 3 + Math.round(k * 4), sx = Math.round(x + Math.sin(y / 9 + frame / 40) * 2);
    ctx.fillStyle = COL.gold[0]; ctx.fillRect(sx - (w >> 1), y, w, 1); ctx.fillStyle = COL.gold[1]; ctx.fillRect(sx - (w >> 1), y, w - 1, 1);
    ctx.fillStyle = COL.white[0]; ctx.fillRect(sx - (w >> 1), y, 1, 1); }                                          // her highlight, down the lit side
  ctx.fillStyle = COL.gold[2]; ctx.fillRect(Math.round(x) - 6, Math.round(top), 12, 1);                         // the cradle under his feet
  ctx.restore();
  glow(x, top, {size: 22, colour: COL.gold[1], intensity: 0.55, pulse: 0.12}); glow(x, top, {size: 6, colour: COL.white[0], intensity: 0.7});
}

// ── prodding: baby Moon prods a plant and it snaps (the same snap, every time) ──
const GM_SNAP_EVERY = 150;
function gmProdDraw(){
  const {moon, plant} = GM.prod, t = frame % GM_SNAP_EVERY, s = MOON_SPR[0];
  const lean = t > 60 && t < 80 ? Math.round((t - 60) / 20 * 5) : t >= 80 && t < 90 ? 5 : 0;   // he drifts in and prods
  const snapping = t >= 80 && t < 96, k = snapping ? Math.min(1, (t - 80) / 4) : 0;
  ctx.drawImage(s, moon - (s.width >> 1) + lean, GM.ground - s.height - 6 - (t >= 82 && t < 96 ? 3 : 0));   // and jumps back
  // the snapper: two leaves on a stalk, open, then shut
  const top = GM.ground - 14; ctx.fillStyle = COL.wood[2]; ctx.fillRect(plant, top + 4, 1, 10);
  const open = snapping ? 1 - k : 1;
  ctx.fillStyle = snapping ? COL.blue[0] : '#2e6a22';
  for(let i = 0; i < 4; i++){ ctx.fillRect(plant - 1 - Math.round(open * 3) + (i >> 1), top + i, 1, 1); ctx.fillRect(plant + 1 + Math.round(open * 3) - (i >> 1), top + i, 1, 1); }
  ctx.fillStyle = '#1e4a18'; ctx.fillRect(plant - 1, top + 3, 3, 1);
}

// ── Moon alone, hit: he dims until he recovers ──
function gmAloneDraw(){
  const {moon, vine} = GM.alone, t = (frame + 70) % 240, s = MOON_SPR[1];
  const hit = t >= 40 && t < 46, dim = t >= 40 ? Math.max(0, 1 - (t - 40) / 150) : 0;   // dims at the hit, recovers slowly
  // the vine that flicks at him
  ctx.strokeStyle = COL.wood[2]; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(vine, GM.ground);
  const reach = t >= 30 && t < 50 ? Math.sin((t - 30) / 20 * Math.PI) : 0;
  const tipx = vine - reach * 14, tipy = GM.ground - 18 + reach * 4;
  ctx.quadraticCurveTo(vine + 3, GM.ground - 12, tipx, tipy); ctx.stroke();
  ctx.fillStyle = reach > 0.2 ? COL.blue[0] : COL.wood[1]; ctx.fillRect(Math.round(tipx) - 1, Math.round(tipy) - 1, 2, 2);
  const x = moon - (s.width >> 1) - (hit ? 2 : 0), y = GM.ground - s.height - 4 + Math.round(Math.sin(frame / 30));
  ctx.drawImage(s, x, y);
  if(dim > 0){ ctx.save(); ctx.globalAlpha = dim * 0.6; ctx.globalCompositeOperation = 'source-atop';   // his colour dims (darker, not see-through)
    ctx.drawImage(gmDark(s), x, y); ctx.restore(); }
  const slow = dim > 0 ? 'SLOWED' : '';
  if(slow && (frame >> 4) & 1) px(slow, moon - (textW(slow) >> 1), GM.ground - 34, '#4a6e9a');
}
const GM_DARK = new Map();
function gmDark(img){ if(GM_DARK.has(img)) return GM_DARK.get(img);
  const cv = document.createElement('canvas'); cv.width = img.width; cv.height = img.height; const g = cv.getContext('2d');
  g.drawImage(img, 0, 0); g.globalCompositeOperation = 'source-in'; g.fillStyle = '#1a0402'; g.fillRect(0, 0, cv.width, cv.height);
  GM_DARK.set(img, cv); return cv; }

// ── his flash of the planet's blue, after knockback ──
const GM_FLASH = document.createElement('canvas'), GM_FG = GM_FLASH.getContext('2d');
function gmFlashDraw(colour = COL.blue[0], most = 0.85){                     // (level 2 is trying a pale one)
  if(GM_STATE.flash <= 0) return;
  const F = playerFrame(); GM_FLASH.width = F.img.width; GM_FLASH.height = F.img.height;
  GM_FG.drawImage(F.img, 0, 0); GM_FG.globalCompositeOperation = 'source-in'; GM_FG.fillStyle = colour; GM_FG.fillRect(0, 0, GM_FLASH.width, GM_FLASH.height);
  GM_FG.globalCompositeOperation = 'source-over';
  ctx.save(); ctx.globalAlpha = Math.min(1, GM_STATE.flash / 6) * most; ctx.drawImage(GM_FLASH, F.x, F.y); ctx.restore();
}

// ── a backdrop of the verdant field: the planet's dark wood and hostile blue read against green, as they will there ──
function gmField(){
  const x0 = GM_X - 10, x1 = GM_X + 640, top = 226;
  for(let y = top; y < GM.ground; y++){ ctx.fillStyle = ramp(['#1e4a18', '#2e6a22', '#3a7a2a', '#5a9a3a'], 1 - (y - top) / (GM.ground - top) * 0.9, x0, y);
    ctx.fillRect(x0, y, GM_PIT.x - x0, 1); ctx.fillRect(GM_PIT.x + GM_PIT.w, y, x1 - GM_PIT.x - GM_PIT.w, 1); }
}

// ── wiring it into the Playground ──
const GM_LABELS = [[GM_X + 56, 'EARLY'], [GM_X + 134, 'LATE'], [GM_X + 220, 'TWITCH'], [GM_X + 275, 'STOPS SHORT'], [GM_X + 330, 'GRAB'],
                   [GM_PIT.x + GM_PIT.w / 2, 'FALL'], [GM_X + 480, 'PRODDING'], [GM_X + 580, 'MOON ALONE']];
PG_SIGNS.push([GM_X - 30, 'GARDEN OF MOODS']);
{ const tick0 = PG.play.tick, hold0 = PG.play.hold, world0 = PG.play.drawWorld, front0 = PG.play.drawWorldFront;
  PG.play.tick = function(){ if(tick0) tick0.call(this);
    if(Math.abs(P.x - GM_X - 300) < 500){ for(const v of GM.vines) gmVineTick(v); gmFallsTick(); }
    if(GM_STATE.flash > 0) GM_STATE.flash--; };
  PG.play.hold = function(){ return GM_STATE.rescue > 0 || (hold0 ? hold0.call(this) : false); };
  PG.play.drawWorld = function(){ world0.call(this);
    if(camX + VW < GM_X - 60 || camX > GM_X + 700) return;
    gmField();
    for(const o of GM.watch) o.kind === 'rock' ? gmRock(o) : gmPlant(o);
    for(const v of GM.vines) gmVineDraw(v);
    gmProdDraw(); gmAloneDraw();
    for(const [x, t] of GM_LABELS) px(t, x - (textW(t) >> 1), GM.ground + 6, '#8aa8d0'); };
  PG.play.drawWorldFront = function(){ if(front0) front0.call(this); gmRootDraw(); gmFlashDraw(); };
}

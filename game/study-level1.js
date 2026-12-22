// ═══ Phase 3 study: level 1's three new things (LEVEL_01.md) ═══
// Scott, 2026-12-22: "1. A - crouch as the bud is quite low. 2. Yes, but they're too far away to save it. 3. A - but also
// B (let's inject a note or two of Immortal theme here)." The player keeps control the whole way through.
//   THE KESTREL   from the hilltop he sees the ship below; vines wrap it and pull it under. He can run back: too late
//   BUDS          a low bud. Standing beside it, Moon strains and can't reach; crouch, and he presses it and the roots
//                 across the way draw back
//   THE RUNAWAY   the second bud opens a hollow. Moon is delighted; then two far notes of Immortal's theme, and he goes
//                 still, leaning right; then he's through the opening. In the bowl his flute is louder the nearer
//                 Barnes gets, and the flowers have all turned to look at Moon. The third bud won't open without him
// Each time it's played again he hides somewhere else. A study, not art: the Kestrel is a stand-in.

const L1_X = LB_L1 + 30, L1_G = 300;
const L1 = {
  ship: L1_X + 190, top: L1_X + 400, end: LB_L1 + LB_L1_W,
  take: 200,                                                                        // frames, from the first vine to turned soil
  buds: [{x: L1_X + 700, gate: 0}, {x: L1_X + 880, gate: 1, runaway: true}, {x: L1_X + 1420, gate: 2}],
  gates: [{x: L1_X + 760, y: 200, h: 100}, {x: L1_X + 940, y: 256, h: 44}, {x: L1_X + 1470, y: 200, h: 100}],
  bowl: [L1_X + 975, L1_X + 1400],
  rocks: [{x: L1_X + 1045, g: L1_G}, {x: L1_X + 1200, g: 262}, {x: L1_X + 1345, g: L1_G}],   // one of them hides Moon
  flowers: [600, 655, 820, 990, 1015, 1085, 1120, 1262, 1290, 1310, 1385].map(o => ({x: L1_X + o, turn: 0})),
};
LEVEL = PG;
solid(LB_L1, L1_G, LB_L1_W, 100);
solid(L1_X + 300, 270, 30, 30); solid(L1_X + 330, 240, 30, 60); solid(L1_X + 360, 210, 30, 90);     // the hill
solid(L1_X + 390, 180, 150, 120);
solid(L1_X + 540, 210, 30, 90); solid(L1_X + 570, 240, 30, 60); solid(L1_X + 600, 270, 30, 30);
solid(L1_X + 920, 180, 48, 76);                                                                       // the rock over the hollow
solid(L1_X + 1150, 262, 100, 38);                                                                     // the bowl's middle ledge
LEVEL = null;
for(const g of L1.gates) g.c = {x: g.x, y: g.y, w: 8, h: g.h, t: 'g'};                                 // (moved out of the level as it opens)
PG.colliders = [...PG.solids, ...PG.plats, ...L1.gates.map(g => g.c)];

const L1_S = {runs: 0};
function l1Reset(){
  Object.assign(L1_S, {take: 0, thud: false, near: null, crouchT: 0, hide: L1.rocks[(L1_S.runs + 1) % L1.rocks.length], flute: 0, found: false,
    moon: {mode: 'pack', t: 0, x: 0, y: 0, lean: 0, bud: null, placed: false}});
  L1_S.runs++;
  for(const b of L1.buds){ b.open = 0; b.pressed = false; b.shy = 0; }
  for(const g of L1.gates){ g.k = 0; g.c.y = g.y; }
  MUSIC.duck(0); L1_S.duck = 0;
}
l1Reset();
const l1In = () => P.x < L1.end - 20, l1Mid = () => P.x + P.w / 2;
const l1Duck = d => { if(L1_S.duck !== d){ L1_S.duck = d; MUSIC.duck(d); } };

// ── the Kestrel, taken: 0 (there) to 1 (gone). Time runs it; coming near only hurries it, so he is never in time ──
function l1ShipTick(){
  const S = L1_S;
  if(!S.take){ if(P.grnd && l1Mid() > L1.top + 20 && P.y + P.h <= 181){ S.take = 0.001; SND.sfx('tell'); l1Duck(0.6); } return; }
  if(S.take >= 1) return;
  const d = Math.abs(l1Mid() - L1.ship);
  S.take = Math.min(1, Math.max(S.take + 1 / L1.take, (170 - d) / 110));
  if(S.take > 0.45 && !S.thud){ S.thud = true; SND.sfx('drop'); }
  if(S.take > 0.45 && frame % 5 === 0) burst(L1.ship - 20 + Math.random() * 40, L1_G - 1, COL.wood[2], 2);
  if(S.take >= 1){ burst(L1.ship, L1_G - 2, COL.wood[2], 14); S.watched = 50; l1Duck(0); }
}
const l1Watching = () => L1_S.take > 0 && (L1_S.take < 1 || L1_S.watched-- > 0) && P.y + P.h < 215 && l1Mid() < L1.top + 90;

// ── Moon ──
function l1Moon(mode){ const M = L1_S.moon; M.mode = mode; M.t = 0; M.fx = M.x; M.fy = M.y; }
function l1MoonTick(){
  const S = L1_S, M = S.moon, mid = l1Mid(), px0 = mid - P.dir * 7, py0 = P.y + (P.crouch ? 6 : 5);        // (his feet, on the pack)
  const ease = k => k * k * (3 - 2 * k); M.t++;
  if(!M.placed){ M.x = px0; M.y = py0; M.placed = true; }
  const bud = P.grnd ? L1.buds.find(b => !b.pressed && Math.abs(mid - b.x) < 18 && P.y + P.h > L1_G - 2) : null;
  S.near = bud; S.crouchT = bud && P.crouch ? S.crouchT + 1 : 0;
  let lean = 0;
  if(M.mode === 'pack'){
    let tx = px0, ty = py0;
    if(bud && !P.crouch){ tx += (bud.x - px0) * 0.35; ty += 3 + Math.sin(frame / 3); lean = Math.sign(bud.x - px0) * 2; }  // he strains for it, and can't reach
    M.x += (tx - M.x) * 0.35; M.y += (ty - M.y) * 0.45;
    if(Math.abs(M.x - tx) > 30){ M.x = tx; M.y = ty; }
    if(S.crouchT > 10){ M.bud = bud; l1Moon('press'); }
  } else if(M.mode === 'press'){
    const k = ease(Math.min(1, M.t / 18)); M.x = M.fx + (M.bud.x - M.fx) * k; M.y = M.fy + (L1_G - 7 - M.fy) * k - Math.sin(k * Math.PI) * 6;
    if(M.t === 20){ M.bud.pressed = true; SND.sfx('moonYes'); burst(M.bud.x, L1_G - 8, COL.cold[1], 8); }
    if(M.t > 26) l1Moon('joy');
  } else if(M.mode === 'joy'){                                                                             // back to the pack, bouncing
    const k = Math.min(1, M.t / 14); M.x = M.fx + (px0 - M.fx) * k; M.y = M.fy + (py0 - M.fy) * k - Math.abs(Math.sin(M.t / 5)) * 6;
    if(M.t > 48) l1Moon(M.bud.runaway ? 'hear' : 'pack');
  } else if(M.mode === 'hear'){                                                                            // two far notes, and he goes still
    if(M.t === 1){ SND.sfx('call'); l1Duck(0.35); }
    M.x += (px0 - M.x) * 0.3; M.y += (py0 - 7 - M.y) * 0.08; lean = 3;
    if(M.t > 100) l1Moon('go');
  } else if(M.mode === 'go'){                                                                              // down, through the opening, and out of sight
    const gx = L1_X + 975, tx = M.x < gx ? gx : S.hide.x, ty = M.x < L1_X + 905 || (M.x >= gx && Math.abs(M.x - S.hide.x) < 50) ? S.hide.g : M.x < gx ? L1_G : S.hide.g - 34;
    const v = Math.min(3.4, M.t * 0.12), dx = tx - M.x, wantY = M.x < gx ? L1_G - 10 : ty - 5; lean = 3;
    M.x += Math.sign(dx) * Math.min(v, Math.abs(dx)); M.y += (wantY - M.y) * 0.14;
    if(M.x >= S.hide.x - 1 && Math.abs(M.y - wantY) < 1.5){ l1Moon('hid'); S.flute = 30; }
  } else if(M.mode === 'hid'){
    M.x = S.hide.x + 3; M.y = S.hide.g - 4 + Math.sin(frame / 25); lean = 3;                               // staring off to the right
    const d = Math.hypot(mid - M.x, P.y + P.h - S.hide.g);
    if(--S.flute <= 0){ const near = Math.max(0, 1 - d / 330); SND.sfx('moonNear', {gain: 0.12 + 1.1 * near * near}); S.flute = 150 - 70 * near; S.note = 40; }
    if(d < 30 && P.grnd) l1Moon('seen');
  } else if(M.mode === 'seen'){                                                                            // up over the rock, still staring right; then he notices his father
    const up = ease(Math.min(1, M.t / 24)); M.x = M.fx; M.y = M.fy + (S.hide.g - 19 - M.fy) * up; lean = M.t < 80 ? 3 : Math.sign(mid - M.x) * 3;
    if(M.t === 84){ S.found = true; SND.sfx('view'); l1Duck(0); }                                          // (his whole theme)
    if(M.t > 100) l1Moon('back');
  } else if(M.mode === 'back'){
    const k = ease(Math.min(1, M.t / 30)); M.x = M.fx + (px0 - M.fx) * k; M.y = M.fy + (py0 - M.fy) * k - Math.sin(k * Math.PI) * 10;
    if(M.t > 30){ M.bud = {}; l1Moon('joy'); }
  }
  M.lean += (lean - M.lean) * 0.12;
}
const l1Away = () => ['go', 'hid', 'seen'].includes(L1_S.moon.mode);
function l1Tick(){
  l1ShipTick();
  if(L1_S.note > 0) L1_S.note--;
  l1MoonTick();
  const S = L1_S, alone = l1Away();
  for(const b of L1.buds){
    b.open += ((b.pressed ? 1 : 0) - b.open) * 0.12;
    b.shy += ((alone && S.near === b && P.crouch ? 1 : 0) - b.shy) * 0.1;                                  // without Moon it only closes tighter
    const g = L1.gates[b.gate]; if(b.pressed && g.k < 1){ g.k = Math.min(1, g.k + 1 / 45); if(g.k > 0.7) g.c.y = -999; } }
  for(const f of L1.flowers){                                                                              // they turn to him; with Moon gone, to Moon
    const want = Math.max(-1, Math.min(1, ((alone ? S.moon.x : l1Mid()) - f.x) / 30)) * (alone ? 4 : 2.5); f.turn += (want - f.turn) * 0.05; }
}

// ── drawing ──
const L1_SHIP = (() => { const w = 26, h = 44, T = new Pix(w + 14, h);                                      // a stand-in: silver hull, bronze fins, dark glass
  for(let y = 0; y < h - 4; y++){ const r = y < 18 ? Math.sqrt(y / 18) * 10 : 10 - Math.max(0, y - 34) * 0.4;
    for(let x = -Math.floor(r); x <= r; x++) T.set(20 + x, y, ramp(COL.silver, 0.75 - x / 22, x, y)); }
  for(let y = 24; y < h; y++){ const o = Math.round(9 + (y - 24) * 0.42); for(let x = 9; x <= o; x++){ T.set(20 - x, y, COL.bronze[x === o ? 2 : 1]); T.set(20 + x, y, COL.bronze[x === o ? 1 : 0]); } }
  for(let y = 11; y < 18; y++) for(let x = -3; x <= 3; x++) if(x * x + (y - 14) * (y - 14) < 12) T.set(20 + x, y, x < 0 && y < 14 ? '#5a6c8c' : '#141c30');
  for(let x = -8; x <= 8; x++) T.set(20 + x, 24, COL.bronze[1]);
  return T.done(); })();
function l1ShipDraw(){
  const k = L1_S.take, x = L1.ship, up = Math.min(1, k / 0.25), wrap = Math.max(0, Math.min(1, (k - 0.2) / 0.25)), s = Math.max(0, (k - 0.45) / 0.55), sink = s * s * 54;
  ctx.fillStyle = COL.wood[k > 0.4 ? 1 : 2]; if(k > 0.2){ ctx.fillRect(x - 24, L1_G, 48, 3); for(let i = 0; i < 12; i++) ctx.fillRect(x - 24 + i * 4, L1_G - 1 - (hash2(i, 5) * 2 | 0), 3, 2); }   // turned soil
  if(k >= 1) return;
  ctx.save(); ctx.beginPath(); ctx.rect(x - 60, 0, 120, L1_G); ctx.clip();
  const tilt = s * 0.22 + (k > 0.45 ? Math.sin(frame * 0.9) * 0.012 : 0);
  ctx.translate(x, L1_G + sink); ctx.rotate(tilt); ctx.drawImage(L1_SHIP, -20, -44);
  if(k > 0) for(let v = 0; v < 6; v++){ const side = v & 1 ? 1 : -1, h = (18 + v * 4.5) * up; let lx = side * (22 + v), ly = 0;       // up its sides, then across it
    for(let i = 1; i <= 16; i++){ const t = i / 16, ny = -h * Math.min(1, t * 1.6), reach = Math.max(0, t - 0.55) / 0.45;
      const nx = side * (17 + Math.sin(t * 6 + v + frame / 14) * 2) * (1 - reach * wrap * 1.7);
      ctx.strokeStyle = COL.wood[i & 1 ? 1 : 2]; ctx.lineWidth = i < 9 ? 2 : 1.4; ctx.beginPath(); ctx.moveTo(lx, ly); ctx.lineTo(nx, ny + reach * wrap * 4); ctx.stroke();
      if(i % 4 === 0){ ctx.fillStyle = COL.wood[0]; ctx.fillRect(Math.round(nx) + side, Math.round(ny), 1, 1); }
      lx = nx; ly = ny + reach * wrap * 4; }
    ctx.fillStyle = COL.blue[0]; ctx.fillRect(Math.round(lx) - 1, Math.round(ly) - 1, 2, 2); }
  ctx.restore();
}
function l1BudDraw(b){
  const x = b.x, y = L1_G - 1, o = b.open, L = PL_LEAF[0], quiver = L1_S.near === b && !P.crouch && !l1Away() ? Math.sin(frame / 2) * 0.6 : 0;
  ctx.fillStyle = COL.wood[2]; ctx.fillRect(x - 5, y - 1, 11, 2); ctx.fillRect(x - 3, y - 2, 7, 1);         // the root-knot it sits on
  const w = 3 + o * 3 - b.shy, h = 6 - o * 3 + b.shy;
  for(let i = -1; i <= 1; i += 2){ plLine(x, y - 2, Math.round(x + i * w + quiver), Math.round(y - 2 - h), L[1]); plLine(x + i, y - 2, Math.round(x + i * (w + 1)), Math.round(y - 1 - h * 0.6), L[2]); }
  ctx.fillStyle = o > 0.5 ? COL.cold[2] : L[2]; ctx.fillRect(x - 2, Math.round(y - 5 + o), 5, 3);           // its heart: pale once it opens
  ctx.fillStyle = COL.cold[1]; ctx.fillRect(x, Math.round(y - 6 + o * 2), 1, 1);
}
function l1GateDraw(g){
  if(g.k >= 1) return; const h = g.h * (1 - g.k);                                                           // woody roots, drawing back up
  for(let r = 0; r < 4; r++){ let lx = g.x + r * 2.6, ly = g.y; for(let i = 1; i <= 10; i++){ const ny = g.y + h * i / 10, nx = g.x + r * 2.6 + Math.sin(i * 1.3 + r * 2) * 1.8;
    ctx.strokeStyle = COL.wood[(r + (i >> 2)) % 2 + 1]; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(lx, ly); ctx.lineTo(nx, ny); ctx.stroke();
    if((i + r) % 4 === 0){ ctx.fillStyle = '#5a4430'; ctx.fillRect(Math.round(nx) - 1, Math.round(ny), 1, 1); } lx = nx; ly = ny; } }
}
function l1FlowerDraw(f){
  const g = L1_G, h = 13 + hash2(f.x, 2) * 6 | 0, top = g - h;
  ctx.fillStyle = PL_LEAF[0][1]; for(let y = 0; y < h; y++){ const k = 1 - y / h; ctx.fillRect(Math.round(f.x + f.turn * k * k), top + y, 1, 1); }
  const hx = Math.round(f.x + f.turn); ctx.fillStyle = COL.cold[1]; ctx.fillRect(hx - 2, top - 2, 5, 3); ctx.fillStyle = COL.cold[2]; ctx.fillRect(hx - 1, top - 3, 3, 1);
  ctx.fillStyle = PL_LEAF[0][0]; ctx.fillRect(hx + Math.sign(Math.round(f.turn)), top - 1, 1, 1);
}
function l1MoonDraw(){
  const M = L1_S.moon, s = MOON_SPR[0], x = Math.round(M.x - s.width / 2), y = Math.round(M.y - s.height);
  for(let r = 0; r < s.height; r++) ctx.drawImage(s, 0, r, s.width, 1, x + Math.round(M.lean * (1 - r / s.height)), y + r, s.width, 1);   // (he has no face: his lean says where he's looking)
}
const l1Rock = r => ctx.drawImage(GM_ROCK, r.x - 14, r.g - 19, 27, 19);
const l1Seen = () => camX < L1.end + 20;
function l1Draw(){
  for(let y = 232; y < L1_G; y++){ ctx.fillStyle = ramp(['#16301a', '#1e4a18', '#2e6a22'], (y - 232) / 70, L1_X, y);                  // the field behind
    const inset = Math.max(0, 250 - y); ctx.fillRect(LB_L1 + inset, y, L1.end - LB_L1 - inset, 1); }
  for(const s of PG.solids){ if(s.x < LB_L1 || s.x >= L1.end) continue;                                      // the hill and ledges, whole, over it; and turf
    if(s.y < L1_G) ctx.drawImage(l1Block(s), s.x, s.y);
    ctx.fillStyle = PL_LEAF[0][0]; ctx.fillRect(s.x, s.y, s.w, 4); ctx.fillStyle = PL_LEAF[0][2]; ctx.fillRect(s.x, s.y, s.w, 1); }
  l1ShipDraw();
  for(const f of L1.flowers) l1FlowerDraw(f);
  for(const g of L1.gates) l1GateDraw(g);
  for(const b of L1.buds) l1BudDraw(b);
  if(l1Away() || L1_S.moon.mode === 'back') l1MoonDraw();
  for(const r of L1.rocks) l1Rock(r);
}
const L1_BLOCKS = new Map();
function l1Block(s){ if(L1_BLOCKS.has(s)) return L1_BLOCKS.get(s);
  const T = new Pix(s.w, s.h); for(let y = 0; y < s.h; y++) for(let x = 0; x < s.w; x++) T.set(x, y, ramp(['#1c140e', '#2a2018', '#3e3022'], 0.8 - y / 120 + PG_NOISE((s.x + x) * 0.06, (s.y + y) * 0.06) * 0.3, x, y));
  const cv = T.done(); L1_BLOCKS.set(s, cv); return cv; }

// ── wiring it into the Playground: first in the row, so R plays it again and G goes past it ──
PG_SIGNS.push([L1_X + 40, 'THE KESTREL'], [L1_X + 665, 'BUDS'], [L1_X + 1010, 'THE RUNAWAY']);
{ const tick0 = PG.play.tick, start0 = PG.play.start, world0 = PG.play.drawWorld, front0 = PG.play.drawWorldFront,
        hud0 = PG.play.drawHUD, key0 = PG.play.key, camX0 = PG.play.camX, camY0 = PG.play.camY;
  PG.play.start = function(L){ if(start0) start0.call(this, L); l1Reset(); };
  PG.play.tick = function(){ if(tick0) tick0.call(this); if(l1In()) l1Tick(); else if(L1_S.duck) l1Duck(0); };
  PG.play.camX = function(){ return l1In() && l1Watching() ? (l1Mid() + L1.ship) / 2 - VW / 2 : camX0 ? camX0.call(this) : P.x - VW / 2 + P.w / 2 + VIS.cx; };
  PG.play.camY = function(){ return l1In() && l1Watching() ? 132 : camY0 ? camY0.call(this) : P.y - VH * 0.55 + VIS.cy; };
  PG.play.drawWorld = function(){ if(l1Seen()) l1Draw(); world0.call(this); };
  PG.play.drawWorldFront = function(){ if(front0) front0.call(this); if(l1In() && !l1Away() && L1_S.moon.mode !== 'back') l1MoonDraw(); };
  PG.play.drawHUD = function(){ if(hud0) hud0.call(this); if(l1In()) px('R  AGAIN    G  GO PAST', 6, 6, '#8aa8d0'); };
  PG.play.key = function(e){
    if(l1In() && !e.repeat && (e.code === 'KeyR' || e.code === 'KeyG')){
      if(e.code === 'KeyR') l1Reset(); setCrouch(false);
      Object.assign(P, {x: e.code === 'KeyR' ? PG.spawn.x : L1.end + 5, y: 270, vx: 0, vy: 0}); return; }
    if(key0) key0.call(this, e); };
}

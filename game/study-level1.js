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

// The scenes themselves are game/field-kit.js, shared with level 1. This is their stretch of the Playground.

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
for(const o of [...L1.buds, ...L1.flowers]) o.g = L1_G;
Object.assign(L1, {shipG: L1_G, hides: L1.rocks, mouth: {x: L1_X + 975, g: L1_G},
  sees: () => P.grnd && l1Mid() > L1.top + 20 && P.y + P.h <= 181, watches: () => P.y + P.h < 215 && l1Mid() < L1.top + 90});
PG.colliders = [...PG.solids, ...PG.plats];
const L1K = fieldKit(PG, L1), L1_S = L1K.S, l1Reset = L1K.reset, l1In = () => P.x >= LB_L1 - 10 && P.x < L1.end - 20;


// ── drawing ──
const l1Seen = () => camX < L1.end + 20 && camX + VW > LB_L1 - 20;
function l1Field(x0, x1){
  for(let y = 232; y < L1_G; y++){ ctx.fillStyle = ramp(['#16301a', '#1e4a18', '#2e6a22'], (y - 232) / 70, L1_X, y);                  // the field behind
    const inset = Math.max(0, 250 - y); ctx.fillRect(x0 + inset, y, x1 - x0 - inset, 1); }
  for(const s of PG.solids){ if(s.x < x0 || s.x >= x1) continue;                                      // the hill and ledges, whole, over it; and turf
    if(s.y < L1_G) ctx.drawImage(l1Block(s), s.x, s.y);
    ctx.fillStyle = PL_LEAF[0][0]; ctx.fillRect(s.x, s.y, s.w, 4); ctx.fillStyle = PL_LEAF[0][2]; ctx.fillRect(s.x, s.y, s.w, 1); }
}
function l1Draw(){ l1Field(LB_L1, L1.end); L1K.draw(); }
const L1_BLOCKS = new Map();
function l1Block(s){ if(L1_BLOCKS.has(s)) return L1_BLOCKS.get(s);
  const T = new Pix(s.w, s.h); for(let y = 0; y < s.h; y++) for(let x = 0; x < s.w; x++) T.set(x, y, ramp(['#1c140e', '#2a2018', '#3e3022'], 0.8 - y / 120 + PG_NOISE((s.x + x) * 0.06, (s.y + y) * 0.06) * 0.3, x, y));
  const cv = T.done(); L1_BLOCKS.set(s, cv); return cv; }

// ── wiring it into the Playground: R plays it again and G goes past it ──
PG_SIGNS.push([L1_X + 40, 'THE KESTREL'], [L1_X + 665, 'BUDS'], [L1_X + 1010, 'THE RUNAWAY']);
{ const tick0 = PG.play.tick, start0 = PG.play.start, world0 = PG.play.drawWorld, front0 = PG.play.drawWorldFront,
        hud0 = PG.play.drawHUD, key0 = PG.play.key, camX0 = PG.play.camX, camY0 = PG.play.camY;
  PG.play.start = function(L){ if(start0) start0.call(this, L); l1Reset(); };
  PG.play.tick = function(){ if(tick0) tick0.call(this); if(l1In()) L1K.tick(); else if(L1_S.duck) L1K.duck(0); };
  PG.play.camX = function(){ return l1In() && L1K.watching() ? (l1Mid() + L1.ship) / 2 - VW / 2 : camX0 ? camX0.call(this) : P.x - VW / 2 + P.w / 2 + VIS.cx; };
  PG.play.camY = function(){ return l1In() && L1K.watching() ? 132 : camY0 ? camY0.call(this) : P.y - VH * 0.55 + VIS.cy; };
  PG.play.drawWorld = function(){ if(l1Seen()) l1Draw(); world0.call(this); };
  PG.play.drawWorldFront = function(){ if(front0) front0.call(this); if(l1In()) L1K.drawFront(); };
  PG.play.drawHUD = function(){ if(hud0) hud0.call(this); if(l1In()) px('R  AGAIN    G  GO PAST', 6, 6, '#8aa8d0'); };
  PG.play.key = function(e){
    if(l1In() && !e.repeat && (e.code === 'KeyR' || e.code === 'KeyG')){
      if(e.code === 'KeyR') l1Reset(); setCrouch(false);
      Object.assign(P, {x: e.code === 'KeyR' ? LB_L1 + 20 : L1.end + 5, y: 270, vx: 0, vy: 0}); return; }
    if(key0) key0.call(this, e); };
}

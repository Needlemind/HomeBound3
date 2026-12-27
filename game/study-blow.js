// ═══ Study: A BLOW MOVES EVERYTHING THAT'S LOOSE (level 6, LEVEL_06.md) ═══
// The four plain rooms where the blow was tried first: no story, no art. How it all works is game/blow.js, the same as in the level
// STEP    the ledge is too high to jump to. Off the boulder, it isn't
//         It starts in the middle of the row: so the first blow, wherever he's stood, it goes somewhere, and that's how he finds out. And the ledge is on the screen by the time he's on the first slab
// THROWN  the ledge is too high for that, too. But it goes up, on a level slab, higher than any ledge; and he can be on it
// ACROSS  both, over water
// THE DOOR  a bud lifts it, slowly. Moon can work the bud (level 2's), but every blow shakes him off, long before there's room to get under. The boulder's heavier: it goes on the bud, in its hollow, and stays there.
//         One move, the one from STEP. (The first go had the boulder prop the door itself. Scott: "I'm not sure how to work out the door (I like the idea, but not how it works in practice) - can we simplify that challenge?")
// THE SEE-SAW  he's been getting out of the boulder's way. This one comes down, over and over, on one end of a long slab; and there's a gap past the other. (Scott: "we play the same trick multiple times... can we be
//         a bit more inventive here?") So nothing's sent anywhere, or climbed on: he goes and stands where it'll throw him. The pebbles on the end go first. How far out he stands is how far he goes
// R: this one again. G: the next
const BL = {G: 300, WATER: 316};
const BL_ROOMS = [
  {x: 0, at: 30, y: 300, start: [1], cells: [[140, 1, 300], [228, 1, 300], [316, 0, 300]]},
  {x: 540, at: 556, y: 300, start: [1], cells: [[620, 1, 300], [708, 1, 300], [796, 1, 300]]},
  {x: 900, at: 916, y: 300, start: [0], cells: [[1010, 1, 300], [1122, 1, 300], [1234, 1, 300], [1346, 1, 300]]},
  {x: 1480, at: 1530, y: 300, start: [0], cells: [[1660, 1, 300], [1748, 0, 306]], door: {x: 1850, up: 56, bud: 1, at: 2}},
  {x: 2060, at: 2090, y: 300, start: [0], cells: [[2222, 0, 204, 1], [2288, 0, 300, -1]], saw: {x: 2330, y: 300, half: 56, cell: 1, pebs: 3}}];
LEVEL = PG;
solid(0, 300, 96, 100); solid(96, 318, 178, 82); solid(274, 300, 84, 100); solid(358, 219, 182, 181); solid(343, 219, 15, 12);                 // STEP: the rocking slabs' trough, a firm bit, the ledge
solid(540, 300, 36, 100); solid(576, 318, 262, 82); solid(838, 160, 62, 240); solid(823, 160, 15, 12);                                         // THROWN
solid(900, 300, 66, 100); solid(966, 362, 422, 38); solid(1388, 160, 62, 240); solid(1373, 160, 15, 12); solid(1450, 300, 166, 100);
// ACROSS
solid(1616, 318, 88, 82); solid(1704, 300, 28, 100); solid(1732, 306, 32, 94); solid(1764, 300, 2272 - 1764, 100); solid(1838, 0, 24, 240);          // THE DOOR: the slab's trough, the bud's hollow, and the rock the door hangs in
solid(2196, 204, 52, 40); solid(2272, 318, 116, 82); solid(2388, 344, 26, 56); solid(2414, 372, 206, 28); solid(2620, 230, LB_BT_W - 2620, 170); solid(2605, 230, 15, 12);          // THE SEE-SAW: the shelf the boulder's on, the slab's trough, a way back up out of the pit, and the ledge
LEVEL = null;
PG.colliders = [...PG.solids, ...PG.plats, ...PG.colliders.filter(c => !PG.solids.includes(c) && !PG.plats.includes(c))];
const BL_C = {ship: -9999, shipG: BL.G, take: 300, sees: () => false, watches: () => false, hides: [{x: 0, g: 0}], buds: [{x: 1748, g: BL.G + 6, gate: 0, hold: true}], gates: [{x: -900, y: 0, h: 1}], rocks: [], flowers: [], moonDoes: {}};
const BLK = fieldKit(PG, BL_C); BL_ROOMS[3].door.b = BL_C.buds[0];
const BLW = blowKit(PG, BLK, {rooms: BL_ROOMS, T: 240, ground: x => PG.solids.reduce((y, c) => c.y >= 220 && x >= c.x && x < c.x + c.w ? Math.min(y, c.y) : y, 1e6)}), BL_S = Object.assign(BLW.S, {lead: 64}), BL_STONES = BLW.stones, BL_SLABS = BLW.slabs, BL_DOOR = BLW.doors[0];
Object.assign(BL_C.moonDoes, {sit: BLW.sit, shaken: BLW.shaken});
const BL_PEBBLES = Array.from({length: 80}, (_, i) => { const x = 20 + i * 24 + hash2(i, 3) * 14; return {x, big: hash2(i, 5) < 0.3 ? 3 : 2, up: 5 + hash2(i, 7) * 9}; }).filter(p => !(p.x > 90 && p.x < 276 || p.x > 338 && p.x < 542 || p.x > 572 && p.x < 902 || p.x > 962 && p.x < 1452 || p.x > 1610 && p.x < 1796 || p.x > 1858));
const blIn = () => P.x < LB_BT_W, blRoom = () => { const m = l1Mid(); return m < 540 ? 0 : m < 900 ? 1 : m < 1480 ? 2 : m < 2060 ? 3 : 4; };
function blReset(){ BLK.reset(); BLW.reset(); }
function blTick(){ Object.assign(PG, {water: BL.WATER, waterX: [966, 1388]}); LG_S.support = null; LG_S.earned = 0; l2Knock(); BLW.tick(); BLK.tick(); BLW.after(); }

// ── drawing it, plain ──
const BL_BALL = (() => { const n = 34, T = new Pix(n, n), C = (n - 1) / 2; for(let y = 0; y < n; y++) for(let x = 0; x < n; x++){ const dx = x - C, dy = y - C, a = Math.atan2(dy, dx), r = Math.hypot(dx, dy) + Math.sin(a * 5) * 0.7; if(r > 16.3) continue; const seam = Math.abs(dy * 0.8 - dx * 0.5 + Math.sin(dx * 0.5) * 1.6) < 0.8 || Math.abs(dx + dy * 0.3 - 6) < 0.7 && dy > -3; T.set(x, y, r > 15.2 ? '#2e2a30' : seam ? '#4c444c' : dx + dy < -13 ? '#b4aab0' : dx + dy < 4 ? '#8a7f88' : '#6e646e'); } return T.done(); })();
// far off: a great block, going slowly up, and coming down on the beat
function blFar(){ const S = BL_S, u = S.u, T = S.T, k = u < 14 ? 0 : u < T - 12 ? TK.ease((u - 14) / (T - 40)) : 1 - Math.pow((u - T + 12) / 12, 2), [l, t, r, b] = viewBox(), x = Math.round((l + r) / 2 + 40 - (camX % 4000) * 0.05), y = 118 - Math.round(74 * k), F = (c, X, Y, w, h) => { ctx.fillStyle = c; ctx.fillRect(X, Y, w, h); };
  F('#1b2a4c', x - 74, 132, 150, b - 132); F('#243660', x - 74, 132, 150, 2); F('#2a3d6a', x - 34, y - 56, 68, 70); F('#3a5080', x - 34, y - 56, 68, 2); F('#1f2f56', x - 34, y + 4, 68, 10); F('#16223f', x - 8, y - 200, 16, 144);
  if(u < 40){ const a = 1 - u / 40; ctx.globalAlpha = 0.5 * a; F('#8aa0c8', x - 44 - u * 1.6, 124 - u * 0.2, 88 + u * 3.2, 9); ctx.globalAlpha = 1; } }
function blDraw(){ const F = (c, x, y, w, h) => { ctx.fillStyle = c; ctx.fillRect(Math.round(x), Math.round(y), w, h); };
  for(const c of BL_SLABS){ if(c.x < camX - 60 || c.x > camX + VW + 60) continue; const wet = c.x > 960 && c.x < 1400; for(let i = 0; i < 6; i++) F(i ? '#3a5080' : '#4a6e9a', c.x - 3 - i, c.y + 9 + i * 2, 7 + i * 2, 2); if(wet) F('#2e4070', c.x - 8, c.y + 21, 17, 42);
    for(const b of c.bits){ F('#56708e', b.x, b.y, 8, 9); F('#d8e6f4', b.x, b.y, 8, 1); F('#34486a', b.x, b.y + 7, 8, 2); } F('#34486a', c.x - BLOW.HALF, c.bits[0].y, 1, 9); F('#34486a', c.x + BLOW.HALF - 1, c.bits[9].y, 1, 9); }
  for(const W of BLW.saws){ F('#3a5080', W.x - 5, W.y + 9, 11, 9); F('#4a6e9a', W.x - 3, W.y + 7, 7, 3); for(const b of W.bits){ F('#56708e', b.x, b.y, 8, 9); F('#d8e6f4', b.x, b.y, 8, 1); F('#34486a', b.x, b.y + 7, 8, 2); } F('#34486a', W.x - W.half, W.bits[0].y, 1, 9); F('#34486a', W.x + W.half - 1, W.bits.at(-1).y, 1, 9);
    for(const p of W.loose){ F('#8a7f88', p.x - 3, p.y - 5, 7, 5); F('#b4aab0', p.x - 2, p.y - 6, 4, 2); } F('#3a5080', 2196, 204, 52, 40); F('#d8e6f4', 2196, 204, 52, 1); for(let i = 0; i < 26; i++) F('#2a3d6a', 2198 + i, 244 + i * 2.2, 5, 3); }
  { const D = BL_DOOR, b = BL.G - Math.round(D.h), n = 62; F('#2a3d6a', 1838, 0, 24, 240); F('#4a6e9a', 1838, 0, 1, 240); F('#4a6e9a', 1838, 239, 24, 1); ctx.save(); ctx.beginPath(); ctx.rect(D.x - 6, 238, 12, 62); ctx.clip(); F('#6a5a48', D.x - 4, b - n, 8, n); for(let y = b - 6; y > b - n; y -= 14) F('#4a3e32', D.x - 4, y, 8, 2); F('#a8937a', D.x - 4, b - n, 1, n); F('#c8b498', D.x - 4, b - 2, 8, 2); ctx.restore(); }
  const u = BL_S.u, T = BL_S.T; for(const p of BL_PEBBLES){ const k = u / 22, h = k < 1 && BL_S.blows ? p.up * 4 * k * (1 - k) : 0; F('#8a7f88', p.x, BL.G - p.big - h, p.big + 1, p.big); }
  for(const s of BL_STONES){ const wob = !s.fly && T - u < BLOW.TELL ? (frame >> 1 & 1) * ((BLOW.TELL - T + u) / BLOW.TELL > 0.45 ? 1 : 0) : 0; if(s.fly) F('rgba(4,8,18,0.5)', s.x - 12, BL.G, 24, 2); ctx.save(); ctx.translate(Math.round(s.x + (s.fly ? 0 : 5 * (s.room.cells[s.i].tip || 0))) + wob, Math.round(s.y - 16)); ctx.rotate(Math.round((s.rot + (s.fly ? 0 : 0.3 * (s.room.cells[s.i].tip || 0))) * 10) / 10); ctx.drawImage(BL_BALL, -17, -17); ctx.restore(); }
  for(const [x, y] of [[372, 219], [846, 160], [1396, 160], [1900, 300], [2660, 230]]){ const b = Math.round(Math.sin(frame / 14) * 2); for(let i = 0; i < 7; i++) F('#f4efe6', x + b + i, y - 30 + i, 2, 14 - i * 2); F('#f4efe6', x + b - 10, y - 25, 10, 4); }          // (the way on)
  BLK.draw(); }
PG_SIGNS.push([60, 'STEP'], [548, 'THROWN'], [906, 'ACROSS'], [1500, 'THE DOOR'], [2070, 'THE SEE-SAW']);
{ const y0 = PG.water, x0 = PG.waterX, play = PG.play, tick = play.tick, start = play.start, back = play.drawBackground, world = play.drawWorld, front = play.drawWorldFront, hud = play.drawHUD, key = play.key, step = play.beforeStep;
  play.start = function(L){ if(start) start.call(this, L); blReset(); };
  play.tick = function(){ if(tick) tick.call(this); if(blIn()) blTick(); else if(PG.water !== y0) Object.assign(PG, {water: y0, waterX: x0}); };
  play.beforeStep = function(){ if(step) step.call(this); if(blIn()) BLW.step(); };
  play.drawBackground = function(cx, cy){ back.call(this, cx, cy); if(blIn()) blFar(); };
  play.drawWorld = function(){ const j = blIn() && BL_S.jolt > 0 ? Math.round(Math.sin(BL_S.jolt * 1.9) * BL_S.jolt / 13) : 0; if(j) ctx.translate(0, j); if(camX < LB_BT_W + 20) blDraw(); world.call(this); if(j) ctx.translate(0, -j); };
  play.drawWorldFront = function(){ if(front) front.call(this); if(blIn()){ BLK.drawFront(); ctx.fillStyle = 'rgba(70,146,160,0.4)'; ctx.fillRect(966, BL.WATER, 422, 46); ctx.fillStyle = '#d6efe8'; ctx.fillRect(966, BL.WATER, 422, 1); } };
  const cam = play.camX; play.camX = function(){ if(!blIn()) return cam ? cam.call(this) : P.x - VW / 2 + 5; const q = blRoom(), l = q === 4 ? P.x > 2180 ? 100 : 0 : q === 0 || q === 3 ? 64 : 44; BL_S.lead += ((P.x > 1380 && P.x < 1480 || P.x > 1880 && q < 4 || P.x > 2640 ? 0 : l) - BL_S.lead) * 0.04; return P.x - VW / 2 + 5 + BL_S.lead; };          // (where he's got to get to is on the screen)
  play.drawHUD = function(){ if(hud) hud.call(this); if(blIn() && !TOUCH) px('R  AGAIN    G  NEXT', 6, 6, '#8aa8d0'); };
  play.key = function(e){ if(blIn() && !e.repeat && (e.code === 'KeyR' || e.code === 'KeyG')){ const n = blRoom() + (e.code === 'KeyG' ? 1 : 0), r = BL_ROOMS[n] || {at: LB_BT_W + 5, y: BL.G}; setCrouch(false); Object.assign(P, {x: r.at, y: r.y - P.h, vx: 0, vy: 0, push: 0}); LG_S.shove = null; blReset(); return; }
    if(key) key.call(this, e); }; }

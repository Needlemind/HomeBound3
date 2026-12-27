// ═══ Study: A BLOW MOVES EVERYTHING THAT'S LOOSE (level 6, LEVEL_06.md) ═══
// Scott, 2026-12-26: "Steady beat, and yes, build the boulder room first". One boulder, too heavy to push; and far off, something comes down, every four seconds, for ever. Plain: no story, no art
//   the blow     bounces the boulder. On level ground it goes straight up, high, and down again. On a slab that's tipping, it goes over to the next one, that way
//   the slabs    rock on a stone, under Barnes's weight. So where he stands is where it goes: it comes right over his head. In its middle, up on the boulder, he tips nothing
//   and he       has till the next blow to get round to the far side of it, or he's sent it back again
// STEP    the ledge is too high to jump to. Off the boulder, it isn't
//         It starts in the middle of the row: so the first blow, wherever he's stood, it goes somewhere, and that's how he finds out. And the ledge is on the screen by the time he's on the first slab
// THROWN  the ledge is too high for that, too. But it goes up, on a level slab, higher than any ledge; and he can be on it
// ACROSS  both, over water
// THE DOOR  a bud lifts it, slowly. Moon can work the bud (level 2's), but every blow shakes him off, long before there's room to get under. The boulder's heavier: it goes on the bud, in its hollow, and stays there.
//         One move, the one from STEP. (The first go had the boulder prop the door itself. Scott: "I'm not sure how to work out the door (I like the idea, but not how it works in practice) - can we simplify that challenge?")
// NO TRAPS  the boulder only ever goes from slab to slab, and there's no way off the ends. What comes down on him knocks him back (level 2's 48 pixels). R: this one again. G: the next
const BL = {T: 240, TELL: 74, G: 300, R: 16, H: 31, UP: 122, AIR: 92, OVER: 66, HOP: 42, HALF: 40, TIP: 5, WATER: 316};
const BL_ROOMS = [
  {x: 0, at: 30, y: 300, start: 1, cells: [[140, 1], [228, 1], [316, 0]]},
  {x: 540, at: 556, y: 300, start: 1, cells: [[620, 1], [708, 1], [796, 1]]},
  {x: 900, at: 916, y: 300, start: 0, cells: [[1010, 1], [1122, 1], [1234, 1], [1346, 1]]},
  {x: 1480, at: 1530, y: 300, start: 0, cells: [[1660, 1], [1748, 0, 6]]}];
// how far up it is (h), and how fast it's coming down (v). SLOW: with Moon on the bud. A blow comes before it's up as far as Barnes is high, crawling
const BL_DOOR = {x: 1850, h: 0, v: 0, up: 56, SLOW: 0.045, room: 3, i: 1, c: {x: 1846, y: 0, w: 8, h: 300, t: 'g'}}, blWedged = () => { const s = BL_STONES[BL_DOOR.room]; return s.i === BL_DOOR.i && !s.fly; };
const BL_SLABS = [], BL_STONES = [];
for(const [r, R] of BL_ROOMS.entries()){ R.cells = R.cells.map(([x, rock, dip]) => { const c = {x, y: BL.G + (dip || 0), rock: !!rock, tip: 0, want: 0, bits: []}; if(rock){ for(let i = 0; i < 10; i++) c.bits.push({x: x - BL.HALF + i * 8, y: c.y, w: 8, h: 9, t: 'g', slope: true, u: (i - 4.5) / 4.5}); BL_SLABS.push(c); } return c; });
  BL_STONES.push({room: R, r, c: {x: 0, y: -9999, w: BL.R * 2, h: BL.H - 1, t: 'g'}}); }
LEVEL = PG;
solid(0, 300, 96, 100); solid(96, 318, 178, 82); solid(274, 300, 84, 100); solid(358, 219, 182, 181); solid(343, 219, 15, 12);                 // STEP: the rocking slabs' trough, a firm bit, the ledge
solid(540, 300, 36, 100); solid(576, 318, 262, 82); solid(838, 160, 62, 240); solid(823, 160, 15, 12);                                         // THROWN
solid(900, 300, 66, 100); solid(966, 362, 422, 38); solid(1388, 160, 62, 240); solid(1373, 160, 15, 12); solid(1450, 300, 166, 100);
// ACROSS
solid(1616, 318, 88, 82); solid(1704, 300, 28, 100); solid(1732, 306, 32, 94); solid(1764, 300, LB_BT_W - 1764, 100); solid(1838, 0, 24, 240);          // THE DOOR: the slab's trough, the bud's hollow, and the rock the door hangs in
LEVEL = null;
PG.colliders = [...PG.solids, ...PG.plats, ...PG.colliders.filter(c => !PG.solids.includes(c) && !PG.plats.includes(c)), ...BL_SLABS.flatMap(c => c.bits), ...BL_STONES.map(s => s.c), BL_DOOR.c];
const BL_C = {ship: -9999, shipG: BL.G, take: 300, sees: () => false, watches: () => false, hides: [{x: 0, g: 0}], buds: [{x: 1748, g: BL.G + 6, gate: 0, hold: true}], gates: [{x: -900, y: 0, h: 1}], rocks: [], flowers: [], moonDoes: {
  // on the bud, till a blow has him off it; and he's shaking before it does
  sit(M){ const u = BL_S.t % BL.T, w = u > BL.T - BL.TELL * 0.6 ? (frame >> 1 & 1) * 2 - 1 : 0; M.x += (M.bud.x + w - M.x) * 0.5; M.y = M.bud.g - 7 - Math.abs(Math.sin(M.t / 14)); return w * 2; },
  shaken(M, px0, py0){ const k = TK.ease(M.t / 26); M.x = M.fx + (px0 - M.fx) * k; M.y = M.fy + (py0 - M.fy) * k - Math.sin(k * Math.PI) * 26; if(M.t >= 26) BLK.moon('pack'); return -4 * Math.cos(M.t / 3); }}};
const BLK = fieldKit(PG, BL_C), BL_S = {t: 0, jolt: 0, blows: 0, lead: 64};
const BL_PEBBLES = Array.from({length: 80}, (_, i) => { const x = 20 + i * 24 + hash2(i, 3) * 14; return {x, big: hash2(i, 5) < 0.3 ? 3 : 2, up: 5 + hash2(i, 7) * 9}; }).filter(p => !(p.x > 90 && p.x < 276 || p.x > 338 && p.x < 542 || p.x > 572 && p.x < 902 || p.x > 962 && p.x < 1452 || p.x > 1610 && p.x < 1796 || p.x > 1858));
const blIn = () => P.x < LB_BT_W, blRoom = () => { const m = l1Mid(); return m < 540 ? 0 : m < 900 ? 1 : m < 1480 ? 2 : 3; };
const blTop = s => s.y - BL.H, blOver = s => P.x + P.w > s.x - BL.R && P.x < s.x + BL.R, blOn = s => P.grnd && blOver(s) && Math.abs(P.y + P.h - blTop(s)) < 3;
const blFloor = c => { let y = 999; for(const b of c.bits) if(P.x + P.w > b.x && P.x < b.x + b.w) y = Math.min(y, b.y); return y; };
function blReset(){ Object.assign(BL_S, {t: 0, jolt: 0}); Object.assign(BL_DOOR, {h: 0, v: 0}); for(const c of BL_SLABS){ c.tip = c.want = 0; for(const b of c.bits) b.y = c.y; } for(const s of BL_STONES) Object.assign(s, {i: s.room.start, x: s.room.cells[s.room.start].x, y: BL.G, rot: 0, fly: null}); BLK.reset(); blPlace(); }
function blPlace(){ BL_DOOR.c.h = BL.G - Math.round(BL_DOOR.h); for(const s of BL_STONES){ s.c.x = s.x - BL.R; s.c.y = s.fly && !(P.y + P.h <= blTop(s) + 4) ? -9999 : blTop(s); } }
const blNear = x => Math.max(0, 1 - Math.abs(x - l1Mid()) / 420);

// ── the slabs ── he's stood on one, left or right of its middle: down goes that end
function blSlabs(){ const m = l1Mid(), up = BL_STONES.some(blOn); for(const c of BL_SLABS){ const on = P.grnd && !up && P.x + P.w > c.x - BL.HALF && P.x < c.x + BL.HALF && Math.abs(P.y + P.h - blFloor(c)) < 2.5; c.want = on && Math.abs(m - c.x) > 7 ? Math.sign(m - c.x) : 0;
    c.tip += (c.want - c.tip) * 0.16; for(const b of c.bits) b.y = c.y + Math.round(BL.TIP * c.tip * b.u); if(on) P.y = blFloor(c) - P.h; } }
// ── the blow ──
function blBlow(){ const S = BL_S; S.jolt = 26; S.blows++; SND.hit('ridgeFall'); SND.hit('stoneLand', 0.7); for(let i = 0; i < 12; i++) burst(camX + Math.random() * VW, BL.G - 1, '#6a80a4', 1);
  for(const s of BL_STONES){ if(s.fly) continue; const c = s.room.cells[s.i], D = BL_DOOR, there = s.r === D.room, d = Math.abs(c.tip) > 0.5 ? Math.sign(c.tip) : 0, to = d ? s.room.cells[s.i + d] : null; if(there && s.i === D.i) continue;          // (down in the bud's hollow, it isn't loose any more)
    s.fly = to ? {t: 0, n: BL.HOP, h: BL.OVER, x0: s.x, x1: to.x, i: s.i + d} : {t: 0, n: d ? 24 : BL.AIR, h: d ? 14 : BL.UP, x0: s.x, x1: s.x, i: s.i}; if(blNear(s.x) > 0) burst(s.x, s.y - 2, '#b8c4ca', 6); }
  const M = BLK.S.moon; if(M.mode === 'sit'){ M.bud.pressed = false; SND.sfx('moonNear', {gain: 0.7}); burst(M.x, M.y, '#ff7a40', 5); BLK.moon('shaken'); } }
// ── the door ── up, slowly, while Moon's on the bud; let go, and it drops. With the boulder on it, up it goes, and it stays up
function blDoor(){ const D = BL_DOOR, M = BLK.S.moon, b = BL_C.buds[0], h0 = D.h, w = blWedged(); if(w){ if(!b.pressed){ b.pressed = true; SND.sfx('drop'); } if(M.mode === 'press' || M.mode === 'sit') BLK.moon('shaken'); }
  if(w || M.mode === 'sit'){ D.v = 0; D.h = Math.min(D.up, D.h + (w ? 1 : D.SLOW)); if(!h0) SND.hit('stoneRoll', 0.8); if(h0 < D.up && D.h === D.up) SND.hit('stoneLand', 0.8); return; }
  D.v += 0.1; D.h -= D.v; if(D.h <= 0){ if(h0 > 1){ SND.hit('stoneLand', 0.8 * blNear(D.x)); burst(D.x, BL.G, '#b8c4ca', 6); } D.h = D.v = 0; } }
function blStone(s){ const on = blOn(s), x0 = s.x, y0 = s.y, f = s.fly; if(f){ const k = ++f.t / f.n; s.x = f.x0 + (f.x1 - f.x0) * k; s.y = BL.G - f.h * 4 * k * (1 - k) + (s.room.cells[f.i].y - BL.G) * k; s.rot += Math.sign(f.x1 - f.x0) * 0.12;
    if(k >= 1){ s.fly = null; s.i = f.i; s.x = f.x1; s.y = s.room.cells[s.i].y; SND.hit('stoneLand', 0.3 + 0.7 * blNear(s.x)); burst(s.x, s.y - 2, '#b8c4ca', 8); } }
  const top = blTop(s), feet = P.y + P.h;
  if(on || s.fly && s.y < y0 && P.vy >= 0 && blOver(s) && feet <= y0 - BL.H + 4 && feet > top){ P.x += s.x - x0; P.y = top - P.h; P.vy = Math.max(0, P.vy); return; }        // (whoever's on it goes with it)
  if(!ov(P.x, P.y, P.w, P.h, s.x - BL.R, top, BL.R * 2, BL.H - 1)) return;
  if(s.fly){ if(s.y > y0) lgHit(s.x, true); return; }
  if(feet < top + 9) P.y = top - P.h; else P.x = P.x + P.w / 2 < s.x ? s.x - BL.R - P.w : s.x + BL.R; }
function blTick(){ const S = BL_S; S.t++; if(S.jolt > 0) S.jolt--; Object.assign(PG, {water: BL.WATER, waterX: [966, 1388]}); LG_S.support = null; LG_S.earned = 0; l2Knock();
  const u = S.t % BL.T; if(u >= BL.T - BL.TELL && (u - BL.T + BL.TELL) % 18 === 0) SND.hit('stoneRoll', 0.4 + 0.6 * (u - BL.T + BL.TELL) / BL.TELL); blSlabs(); if(u === 0) blBlow(); BL_STONES.forEach(blStone); BLK.tick(); blDoor(); blPlace(); }

// ── drawing it, plain ──
const BL_BALL = (() => { const n = 34, T = new Pix(n, n), C = (n - 1) / 2; for(let y = 0; y < n; y++) for(let x = 0; x < n; x++){ const dx = x - C, dy = y - C, a = Math.atan2(dy, dx), r = Math.hypot(dx, dy) + Math.sin(a * 5) * 0.7; if(r > 16.3) continue; const seam = Math.abs(dy * 0.8 - dx * 0.5 + Math.sin(dx * 0.5) * 1.6) < 0.8 || Math.abs(dx + dy * 0.3 - 6) < 0.7 && dy > -3; T.set(x, y, r > 15.2 ? '#2e2a30' : seam ? '#4c444c' : dx + dy < -13 ? '#b4aab0' : dx + dy < 4 ? '#8a7f88' : '#6e646e'); } return T.done(); })();
// far off: a great block, going slowly up, and coming down on the beat
function blFar(){ const S = BL_S, u = S.t % BL.T, k = u < 14 ? 0 : u < BL.T - 12 ? TK.ease((u - 14) / (BL.T - 40)) : 1 - Math.pow((u - BL.T + 12) / 12, 2), [l, t, r, b] = viewBox(), x = Math.round((l + r) / 2 + 40 - (camX % 4000) * 0.05), y = 118 - Math.round(74 * k), F = (c, X, Y, w, h) => { ctx.fillStyle = c; ctx.fillRect(X, Y, w, h); };
  F('#1b2a4c', x - 74, 132, 150, b - 132); F('#243660', x - 74, 132, 150, 2); F('#2a3d6a', x - 34, y - 56, 68, 70); F('#3a5080', x - 34, y - 56, 68, 2); F('#1f2f56', x - 34, y + 4, 68, 10); F('#16223f', x - 8, y - 200, 16, 144);
  if(u < 40){ const a = 1 - u / 40; ctx.globalAlpha = 0.5 * a; F('#8aa0c8', x - 44 - u * 1.6, 124 - u * 0.2, 88 + u * 3.2, 9); ctx.globalAlpha = 1; } }
function blDraw(){ const F = (c, x, y, w, h) => { ctx.fillStyle = c; ctx.fillRect(Math.round(x), Math.round(y), w, h); };
  for(const c of BL_SLABS){ if(c.x < camX - 60 || c.x > camX + VW + 60) continue; const wet = c.x > 960 && c.x < 1400; for(let i = 0; i < 6; i++) F(i ? '#3a5080' : '#4a6e9a', c.x - 3 - i, c.y + 9 + i * 2, 7 + i * 2, 2); if(wet) F('#2e4070', c.x - 8, c.y + 21, 17, 42);
    for(const b of c.bits){ F('#56708e', b.x, b.y, 8, 9); F('#d8e6f4', b.x, b.y, 8, 1); F('#34486a', b.x, b.y + 7, 8, 2); } F('#34486a', c.x - BL.HALF, c.bits[0].y, 1, 9); F('#34486a', c.x + BL.HALF - 1, c.bits[9].y, 1, 9); }
  { const D = BL_DOOR, b = BL.G - Math.round(D.h), n = 62; F('#2a3d6a', 1838, 0, 24, 240); F('#4a6e9a', 1838, 0, 1, 240); F('#4a6e9a', 1838, 239, 24, 1); ctx.save(); ctx.beginPath(); ctx.rect(D.x - 6, 238, 12, 62); ctx.clip(); F('#6a5a48', D.x - 4, b - n, 8, n); for(let y = b - 6; y > b - n; y -= 14) F('#4a3e32', D.x - 4, y, 8, 2); F('#a8937a', D.x - 4, b - n, 1, n); F('#c8b498', D.x - 4, b - 2, 8, 2); ctx.restore(); }
  const u = BL_S.t % BL.T; for(const p of BL_PEBBLES){ const k = u / 22, h = k < 1 && BL_S.blows ? p.up * 4 * k * (1 - k) : 0; F('#8a7f88', p.x, BL.G - p.big - h, p.big + 1, p.big); }
  for(const s of BL_STONES){ const wob = !s.fly && BL.T - u < BL.TELL ? (frame >> 1 & 1) * ((BL.TELL - BL.T + u) / BL.TELL > 0.45 ? 1 : 0) : 0; if(s.fly) F('rgba(4,8,18,0.5)', s.x - 12, BL.G, 24, 2); ctx.save(); ctx.translate(Math.round(s.x + (s.fly ? 0 : 5 * (s.room.cells[s.i].tip || 0))) + wob, Math.round(s.y - 16)); ctx.rotate(Math.round((s.rot + (s.fly ? 0 : 0.3 * (s.room.cells[s.i].tip || 0))) * 10) / 10); ctx.drawImage(BL_BALL, -17, -17); ctx.restore(); }
  for(const [x, y] of [[372, 219], [846, 160], [1396, 160], [1900, 300]]){ const b = Math.round(Math.sin(frame / 14) * 2); for(let i = 0; i < 7; i++) F('#f4efe6', x + b + i, y - 30 + i, 2, 14 - i * 2); F('#f4efe6', x + b - 10, y - 25, 10, 4); }          // (the way on)
  BLK.draw(); }
PG_SIGNS.push([60, 'STEP'], [548, 'THROWN'], [906, 'ACROSS'], [1500, 'THE DOOR']);
{ const y0 = PG.water, x0 = PG.waterX, play = PG.play, tick = play.tick, start = play.start, back = play.drawBackground, world = play.drawWorld, front = play.drawWorldFront, hud = play.drawHUD, key = play.key, step = play.beforeStep;
  play.start = function(L){ if(start) start.call(this, L); BL_S.blows = 0; blReset(); };
  play.tick = function(){ if(tick) tick.call(this); if(blIn()) blTick(); else if(PG.water !== y0) Object.assign(PG, {water: y0, waterX: x0}); };
  // a tipped slab's low end is a little below what's next to it: he walks up that, and doesn't catch on it
  play.beforeStep = function(){ if(step) step.call(this); if(!blIn() || !P.grnd || P.push > 0 || Math.abs(P.vx) < 0.1) return; const x = P.x + P.vx, feet = P.y + P.h; let top = feet;
    for(const c of PG.colliders) if(c.t === 'g' && x + P.w > c.x && x < c.x + c.w && c.y < top && c.y >= feet - 7) top = c.y; if(top < feet && !PG.colliders.some(c => c.t === 'g' && ov(x, top - P.h, P.w, P.h - 0.5, c.x, c.y, c.w, c.h))) P.y = top - P.h; };
  play.drawBackground = function(cx, cy){ back.call(this, cx, cy); if(blIn()) blFar(); };
  play.drawWorld = function(){ const j = blIn() && BL_S.jolt > 0 ? Math.round(Math.sin(BL_S.jolt * 1.9) * BL_S.jolt / 13) : 0; if(j) ctx.translate(0, j); if(camX < LB_BT_W + 20) blDraw(); world.call(this); if(j) ctx.translate(0, -j); };
  play.drawWorldFront = function(){ if(front) front.call(this); if(blIn()){ BLK.drawFront(); ctx.fillStyle = 'rgba(70,146,160,0.4)'; ctx.fillRect(966, BL.WATER, 422, 46); ctx.fillStyle = '#d6efe8'; ctx.fillRect(966, BL.WATER, 422, 1); } };
  const cam = play.camX; play.camX = function(){ if(!blIn()) return cam ? cam.call(this) : P.x - VW / 2 + 5; const q = blRoom(), l = q === 0 || q === 3 ? 64 : 44; BL_S.lead += ((P.x > 1380 && P.x < 1480 || P.x > 1880 ? 0 : l) - BL_S.lead) * 0.04; return P.x - VW / 2 + 5 + BL_S.lead; };          // (where he's got to get to is on the screen)
  play.drawHUD = function(){ if(hud) hud.call(this); if(blIn() && !TOUCH) px('R  AGAIN    G  NEXT', 6, 6, '#8aa8d0'); };
  play.key = function(e){ if(blIn() && !e.repeat && (e.code === 'KeyR' || e.code === 'KeyG')){ const n = blRoom() + (e.code === 'KeyG' ? 1 : 0), r = BL_ROOMS[n] || {at: LB_BT_W + 5, y: BL.G}; setCrouch(false); Object.assign(P, {x: r.at, y: r.y - P.h, vx: 0, vy: 0, push: 0}); LG_S.shove = null; blReset(); return; }
    if(key) key.call(this, e); }; }

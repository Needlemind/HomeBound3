// ═══ Study: IT HOLDS WHATEVER IT BITES (level 6, LEVEL_06.md) ═══
// Scott, 2026-12-26: "This level should take everything we've trained the player for in this area, and ramp it up... We've become too story obsessed, and forgotten
// this is meant to be played." So the puzzles come first: three plain rooms, no story and no art, first in the Playground (Bible Rule #5). One rule, and what follows from it:
//   a Snapper bites whatever goes into its mouth, and holds on to it     Barnes, it knocks back. A boulder, or a log's branch, jams it open
//   its mouth full, it can't bite                                        so he can go through, over what's in there
//   Moon's tap makes it let go                                           Down beside it asks him. What it had comes out on the side he asked from. A tap opens it: it doesn't make it safe
// ONE BOULDER  the boulder's up on a ledge behind him; roll it in
// THE LOG      a jaw has the log he needs, and it's off as soon as it's let go. So where does he ask from?
// TWO JAWS     and one boulder; and between them ground that rises and falls, so there's a time to roll it on, and a time to roll it off
// NO TRAPS     he's only ever put out of a mouth on the side he went in; boulders can't leave their room (a little step each end); the log always comes back. R: the room again. G: the next one
const BT = {G: 300, T: 252, U: 214, WATER: 310, OPEN: 49, JAM: 62, SHUT: 110, R: 12, H: 25, V: 0.72, SPIT: 52, NEAR: 50, PLATE: 300};
const BT_JAWS = [{x: 400, g: BT.G}, {x: 600, g: BT.G}, {x: 1110, g: BT.T}, {x: 1360, g: BT.U}].map((j, i) => ({...j, i, hood: {x: j.x - 11, y: 0, w: 22, h: 40, t: 'g'}}));
const BT_ROOMS = [{x: 0, at: 40, y: BT.G}, {x: 480, at: 500, y: BT.G}, {x: 860, at: 894, y: BT.T}, {x: 1480, at: LB_BT_W + 5, y: BT.G}];
const BT_PLATE = {x: 1190, y: BT.T, w: 70, h: 148, t: 'g'};
const BT_LOG = {w: 64, home: 636, far: 823, c: {x: 604, y: BT.WATER - 5, w: 64, h: 5, t: 'p'}};
const BT_STONES = [{home: 215}, {home: 1000}].map(s => ({...s, c: {x: s.home - BT.R, y: -9999, w: BT.R * 2, h: BT.H - 1, t: 'g'}}));
LEVEL = PG;
solid(0, 300, 612, 100); solid(170, 262, 80, 38); solid(170, 254, 5, 8); solid(474, 292, 5, 8);                    // ONE BOULDER: the ledge, with a lip behind it; and the step that keeps the boulder in
solid(612, 356, 248, 44);                                                                                          // THE LOG: the pool's bed; out of it, there's only the ledge
solid(860, BT.T, 330, 148); solid(884, BT.T - 8, 5, 8); solid(1190, 396, 70, 4); solid(1260, BT.U, 210, 186); solid(1465, BT.U - 8, 5, 8);
for(let y = BT.U + 1; y < BT.G; y++) PG.solids.push({x: 1470 + (y - BT.U - 1) * 2, y, w: 2, h: 400 - y, t: 'g', slope: true});
solid(1470 + (BT.G - BT.U - 1) * 2, BT.G, LB_BT_W - 1470 - (BT.G - BT.U - 1) * 2, 100);
for(const j of BT_JAWS) solid(j.x - 16, 0, 32, j.g - 80);                                                          // (rock down to each jaw: there's no going over)
LEVEL = null;
PG.colliders = [...PG.solids, ...PG.plats, ...PG.colliders.filter(c => !PG.solids.includes(c) && !PG.plats.includes(c)), BT_PLATE, BT_LOG.c, ...BT_JAWS.map(j => j.hood), ...BT_STONES.map(s => s.c)];
const BT_FLOOR = PG.solids.filter(s => s.x < LB_BT_W && s.y > 100).concat(BT_PLATE);
const btY = x => { let y = 400; for(const s of BT_FLOOR) if(x >= s.x && x < s.x + s.w && s.y < y) y = s.y; return y; };

const BT_C = {ship: -9999, shipG: BT.G, take: 300, sees: () => false, watches: () => false, hides: [{x: 0, g: 0}], buds: [], gates: [], rocks: [], flowers: [], moonDoes: {
  // to the jaw, a tap, and home
  tap(M, px0, py0){ const j = BT_S.asked, side = BT_S.side, k = TK.ease(M.t / 16) * (1 - TK.ease((M.t - 20) / 16)); M.x = px0 + (j.x + side * 13 - px0) * k; M.y = py0 + (j.g - 26 - py0) * k;
    if(M.t === 17) btLetGo(j, side); if(M.t > 37){ M.bud = {}; BTK.moon('joy'); } return -side * 4; }}};
const BT_S = {t: 0, asked: null, side: 1, told: 0, near: 0};
const BTK = fieldKit(PG, BT_C);
const btIn = () => P.x < LB_BT_W, btRoom = () => { let r = 0; BT_ROOMS.forEach((q, i) => { if(l1Mid() >= q.x) r = i; }); return Math.min(2, r); };
const btDown = () => K.ArrowDown || K.KeyS || touchCrouch, btOnStone = () => P.grnd && BT_STONES.find(s => Math.abs(P.y + P.h - (s.y - BT.H)) < 3 && P.x + P.w > s.x - BT.R && P.x < s.x + BT.R) || null;
const btOnLog = () => P.grnd && P.on === 'p' && Math.abs(P.y + P.h - BT_LOG.c.y) < 2 && P.x + P.w > BT_LOG.c.x && P.x < BT_LOG.c.x + BT_LOG.w;
function btReset(){ Object.assign(BT_S, {t: 0, asked: null, told: 0, near: 0}); for(const j of BT_JAWS) Object.assign(j, {hold: null, shut: 0, q: 0, o: 1, side: Math.sign(l1Mid() - j.x) || -1});
  for(const s of BT_STONES) Object.assign(s, {x: s.home, y: btY(s.home), vy: 0, rot: 0, in: null, fly: null, go: 0, falls: 0}); Object.assign(BT_LOG, {x: BT_LOG.home, v: 0, way: 1, wait: 0}); BT_JAWS[1].hold = BT_LOG; BTK.reset(); btPlace(); }
function btSnap(j){ j.q = 10; SND.hit('podLeaf'); SND.hit('podRise', 0.8, j.i); burst(j.x, j.g - 16, PL_TIPS[1], 5); }
function btLetGo(j, side){ const h = j.hold; if(!h) return; j.hold = null; SND.hit('podOpen'); SND.sfx('moonYes'); burst(j.x, j.g - 24, PL_TIPS[1], 6);
  if(h === BT_LOG){ h.way = 1; h.wait = 0; } else { h.in = null; const x1 = j.x + side * BT.SPIT; h.fly = {t: 0, n: 26, x0: h.x, y0: h.y, x1, y1: btY(x1)}; } }
function btPlace(){ for(const s of BT_STONES){ s.c.x = s.x - BT.R; s.c.y = s.fly ? -9999 : s.y - BT.H; } BT_LOG.c.x = BT_LOG.x - BT_LOG.w / 2;
  for(const j of BT_JAWS){ const over = Math.abs(j.x - l1Mid()) < 11 + P.w / 2, top = j.g - 82; j.hood.y = top; j.hood.h = j.shut ? (over ? 1 : 82) : 82 - (j.hold ? BT.JAM : BT.OPEN); } }

// ── each frame ──
function btPlate(){ const u = BT_S.t % BT.PLATE, k = u < 90 ? 0 : u < 150 ? TK.ease((u - 90) / 60) : u < 240 ? 1 : 1 - TK.ease((u - 240) / 60), y = Math.round(BT.T + (BT.U - BT.T) * k), p = BT_PLATE, dy = y - p.y; if(!dy) return;
  const on = P.grnd && Math.abs(P.y + P.h - p.y) < 1.5 && P.x + P.w > p.x && P.x < p.x + p.w; p.y = y; if(on) P.y = y - P.h; }
function btLog(){ const L = BT_LOG, j = BT_JAWS[1]; if(j.hold === L){ L.v = 0; L.x += (L.home - L.x) * 0.3; return; } const ride = btOnLog();
  if(L.wait > 0){ L.wait--; L.v = 0; } else { const to = L.way > 0 ? L.far : L.home, left = Math.abs(to - L.x); L.v += (L.way * Math.min(1.3, 0.2 + left * 0.05) - L.v) * 0.08;
    if(left < 1.5){ if(L.way > 0){ L.way = -1; L.wait = 120; } else if(!j.shut){ j.hold = L; btSnap(j); } L.v = 0; } }
  L.x += L.v; if(ride) P.x += L.v; }
function btStone(s){ const x0 = s.x, y0 = s.y, on = btOnStone() === s, d = (K.ArrowRight || K.KeyD ? 1 : 0) - (K.ArrowLeft || K.KeyA ? 1 : 0);
  if(s.fly){ const f = s.fly, k = ++f.t / f.n; s.x = f.x0 + (f.x1 - f.x0) * k; s.y = f.y0 + (f.y1 - f.y0) * k * k - 34 * 4 * k * (1 - k); s.rot += Math.sign(f.x1 - f.x0) * 0.15; if(k < 1) return; s.fly = null; s.y = btY(s.x); SND.hit('stoneLand'); burst(s.x, s.y - 2, '#b8c4ca', 8); }
  else if(s.in){ s.x += (s.in.x - s.x) * 0.3; s.y = s.in.g; }
  else { const feet = P.y + P.h, by = d && P.grnd && !on && feet > s.y - 18 && feet < s.y + 12 && Math.abs(d > 0 ? P.x + P.w - s.x + BT.R : P.x - s.x - BT.R) < 2.3; let v = by ? d * BT.V : 0; if(v) s.go = d * 1.3; else if(!s.vy && !s.falls) s.go = 0; if(!v && s.falls){ v = s.go; if(!s.vy){ s.go *= 0.97; if(Math.abs(s.go) < 0.15) s.falls = 0; } }          // (off a ledge, it rolls on a bit)
   
    if(v && btY(s.x + Math.sign(v) * 11 + v) < s.y - 5) v = 0; s.x += v; if(v && BT_S.t % 16 === 0) SND.hit('stoneRoll');
    for(const j of BT_JAWS) if((j.shut || j.hold) && Math.abs(s.x - j.x) < 23 && Math.abs(s.y - j.g) < 30) s.x = j.x + (Math.sign(x0 - j.x) || j.side) * 23;                             // (a shut one's a wall to it, too)
    for(const q of [1, -1]) if(btY(s.x + q * 11) < s.y - 6) s.x -= q * 0.9; if(!by) for(const q of [1, -1]) if(btY(s.x + q * 25) < s.y - 5) s.x -= q * 0.5;          // (off the side of a wall, so there's room to get behind it)
    const g = Math.min(btY(s.x - 4), btY(s.x), btY(s.x + 4)); if(s.y < g - 3 || s.vy > 0){ if(g - s.y > 20) s.falls = 1; s.vy += 0.5; s.y += s.vy; if(s.y >= g){ if(s.vy > 2) SND.hit('stoneLand', Math.min(1, s.vy / 6)); s.y = g; s.vy = 0; } } else s.y = g;
    for(const j of BT_JAWS) if(!s.vy && !j.hold && !j.shut && Math.abs(s.x - j.x) < 7 && Math.abs(s.y - j.g) < 4){ s.in = j; j.hold = s; btSnap(j); SND.hit('stoneIn'); } }
  s.rot += (s.x - x0) / BT.R; const top = s.y - BT.H;
  if(on){ P.x += s.x - x0; P.y += s.y - y0; } else if(ov(P.x, P.y, P.w, P.h, s.x - BT.R, top, BT.R * 2, BT.H - 1)){ if(P.y + P.h < top + 9) P.y = top - P.h; else P.x = P.x + P.w / 2 < s.x ? s.x - BT.R - P.w : s.x + BT.R; } }
function btJaws(){ const m = l1Mid(); for(const j of BT_JAWS){ if(j.q > 0) j.q--; if(j.shut > 0) j.shut--; const dx = m - j.x, by = Math.abs(P.y + P.h - j.g) < 60;
    if(!j.shut && !j.hold && by && Math.abs(dx) < 14){ j.shut = BT.SHUT; btSnap(j); LG_S.win = 0; lgHit(m - j.side, true); P.x = j.x + j.side * 16.5 - P.w / 2; P.slide = P.runT = 0; }
    if(Math.abs(dx) >= 14) j.side = Math.sign(dx); const to = j.shut ? 0.03 : j.hold ? 1.15 : 1 + 0.03 * Math.sin(frame / 38 + j.i); j.o += (to - j.o) * (to < j.o ? 0.5 : 0.12); } }
function btAsk(){ const S = BT_S, m = l1Mid(), j = BT_JAWS.find(j => j.hold && Math.abs(m - j.x) < BT.NEAR && Math.abs(m - j.x) >= 14 && Math.abs(P.y + P.h - j.g) < 30), ok = j && P.grnd && !btOnStone() && BTK.S.moon.mode === 'pack';
  S.near = ok && Math.abs(P.vx) < 0.1 ? S.near + 1 : 0; if(S.near > 40 && !S.told && btRoom() === 0) showToast(TOUCH ? 'ACTION TO ASK MOON' : 'DOWN TO ASK MOON', 20);
  if(!ok || !btDown() || Math.abs(P.vx) > 0.8) return; S.told = 1; S.asked = j; S.side = j.side; if(btOnLog()) setTouchCrouch(false); BTK.moon('tap'); }
function btTick(){ BT_S.t++; Object.assign(PG, {water: BT.WATER, waterX: [612, 860]}); LG_S.support = null; LG_S.earned = 0; l2Knock(); btPlate(); btLog(); BT_STONES.forEach(btStone); btJaws(); btAsk(); BTK.tick(); btPlace(); }

// ── drawing it: plain, but for the jaws, which are level 6's ──
const BT_BALL = (() => { const T = new Pix(26, 26); for(let y = 0; y < 26; y++) for(let x = 0; x < 26; x++){ const dx = x - 12.5, dy = y - 12.5, r = Math.hypot(dx, dy); if(r > 12.6) continue; const crack = Math.abs(dx * 0.4 + dy * 0.9 + Math.sin(dx * 0.7) * 1.4 - 2) < 0.7 || Math.abs(dx * 0.9 - dy * 0.3 + 3) < 0.6 && dy < 1; T.set(x, y, r > 11.6 ? '#3a4650' : crack ? '#56646e' : dx + dy < -9 ? '#c4ced2' : '#8e9ca4'); } return T.done(); })();
function btJawDraw(j, part){ const J = JW, n = Math.max(0, Math.min(23, Math.round(j.o * 20))), a = l3JawArt(n, 2, j.i % 3, j.hold ? 23 : n), x = j.x - J.X + (j.q ? j.q % 4 < 2 ? 1 : -1 : 0), y = j.g - J.G; if(part) ctx.drawImage(a, 0, J.G - 2, J.W, 6, x, y + J.G - 2, J.W, 6); else ctx.drawImage(a, x, y); }
function btDraw(){ const F = (c, x, y, w, h) => { ctx.fillStyle = c; ctx.fillRect(Math.round(x), Math.round(y), w, h); };
  { const p = BT_PLATE; F('#203456', p.x, p.y, p.w, 396 - p.y); F('#cfe4ff', p.x, p.y, p.w, 1); for(let y = p.y + 14; y < 396; y += 14) F('#2e4c74', p.x + 4, y, p.w - 8, 1); }
  for(const j of BT_JAWS){ F('#203456', j.x - 16, 0, 32, j.g - 80); F('#2e4c74', j.x - 16, 0, 2, j.g - 80); F('#4a6e9a', j.x - 16, j.g - 81, 32, 1); btJawDraw(j); }
  { const L = BT_LOG, x = L.c.x, y = L.c.y; F('#5a3e2e', x, y, L.w, 11); F('#8a6446', x + 1, y + 1, L.w - 2, 4); F('#a8825c', x + 2, y, L.w - 4, 1); F('#5a3e2e', x - 5, y - 44, 4, 50); F('#8a6446', x - 4, y - 44, 2, 50); F('#5a3e2e', x - 3, y + 1, 5, 6); }          // (its branch stands up: that's what props the jaw)
  for(const s of BT_STONES){ ctx.save(); ctx.translate(Math.round(s.x), Math.round(s.y - 13)); ctx.rotate(Math.round(s.rot * 4) / 4); ctx.drawImage(BT_BALL, -13, -13); ctx.restore(); }
  BTK.draw(); }
PG_SIGNS.push([130, 'ONE BOULDER'], [500, 'THE LOG'], [950, 'TWO JAWS']);
{ const y0 = PG.water, x0 = PG.waterX, play = PG.play, tick = play.tick, start = play.start, world = play.drawWorld, front = play.drawWorldFront, hud = play.drawHUD, key = play.key, taken = play.downTaken;
  play.start = function(L){ if(start) start.call(this, L); btReset(); };
  play.tick = function(){ if(tick) tick.call(this); if(btIn()) btTick(); else if(PG.water !== y0) Object.assign(PG, {water: y0, waterX: x0}); };
  play.downTaken = function(){ return btIn() ? btOnLog() : !!(taken && taken.call(this)); };                        // (on the log, Down's only for asking: it won't drop him in)
  play.drawWorld = function(){ if(camX < LB_BT_W + 20) btDraw(); world.call(this); };
  play.drawWorldFront = function(){ if(front) front.call(this); if(btIn()){ BTK.drawFront(); ctx.fillStyle = 'rgba(70,146,160,0.4)'; ctx.fillRect(612, BT.WATER, 248, 46); ctx.fillStyle = '#d6efe8'; ctx.fillRect(612, BT.WATER, 248, 1); for(const j of BT_JAWS) btJawDraw(j, true); } };
  play.drawHUD = function(){ if(hud) hud.call(this); if(btIn() && !TOUCH) px('R  AGAIN    G  NEXT', 6, 6, '#8aa8d0'); };
  play.key = function(e){ if(btIn() && !e.repeat && (e.code === 'KeyR' || e.code === 'KeyG')){ const r = BT_ROOMS[btRoom() + (e.code === 'KeyG' ? 1 : 0)]; setCrouch(false); Object.assign(P, {x: r.at, y: r.y - P.h, vx: 0, vy: 0, push: 0}); LG_S.shove = null; btReset(); return; }
    if(key) key.call(this, e); }; }

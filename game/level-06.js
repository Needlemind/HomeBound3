// ═══ Level 6: the start of the mountains, the rough version (LEVEL_06.md) ═══
// It goes straight on from level 5, on the same ground (level-06-land.js), with S.six counting: 0 in the other levels; in this one, frames since it began.
// Scott: "We've become too story obsessed, and forgotten this is meant to be played." So it's four puzzles, and then a run
//   THE BLOW   far off, the giants; on a steady beat; and everything loose jumps (game/blow.js: how it works, and the slabs, the boulders and the doors)
//              A bar of the music's a blow. If they've slipped (he paused; a phone was busy) it goes a shade quicker or slower till they haven't, as level 5's breath does
//   MOON       wants to stay and watch. On the brow he's down off his father's back, and out on the end of a slab, jumping when it lands
//   THE RIDE   (game/ride.js) and that's the slab that breaks loose, and takes them down
//   BARNES     hurries him on
//   THE PLAYER puts what he's learnt together: Moon on a bud (2), the skim (4), a boulder to stand on, and to be thrown by (5)
//   THE SINKING  he comes down on the end of a see-saw, and the boulder goes into the hole the water's running out of (l6Sink)
//   THE BIG ONE  one boulder, a bud and a hole: the boulder goes in the hole, and Moon on the bud lets the water in (l6Flood). Then up, and a race with a boulder to the end of a see-saw
//   THE POOL   isn't the lake: it's up on the mountain, so the water's wherever he is (l6Water). Its current's as level 4's is: short of halfway to the slabs it takes him back, and past that it carries him on to the far side
// NO TRAPS     the boulders always come back within reach; the pool puts him back where he skims from, or on to the far side; the basin's boulder is always there to be flung, and once it has been the water's up for good; and once a boulder's on a bud its door's open for good
// ONE VIEW     draws back, on the brow, for the giants
//   S.over  frames of the end    S.saw6  the brow's been seen    S.look6  how far the view leans on ahead, to where he's got to get to
const L6 = {BLACK: 20, UP: 110, FREE: 230, T: 230, FLOW: 1.35, TURN: 0.5, END: 430};
const l6On = () => CUR && CUR.L === F1 && CUR.num === 6;
for(const R of F6.rooms) if(R.door) R.door.b = F1_C.buds.find(b => b.x === R.cells[R.door.bud][0]);
for(const R of F6.rooms) if(R.cells.length === 1) R.cells[0][2] = f1y(R.cells[0][0]);
const l6Late = () => { const bar = SND.bar(); if(bar === null) return 0; const d = bar - (L6K.S.f / L6.T) % 1; return Math.max(-0.08, Math.min(0.08, (d - Math.round(d)) * L6.T)); };
const l6High = () => l3Clamp((l1Mid() - F6.marks.start) / (F6.marks.brow - F6.marks.start));
// the ground, or the top of a rock that's standing on it
const l6Ground = x => { let y = f1y(x); for(const k of F6.rocks) if(k[1] + k[3] > y - 4 && x >= k[0] && x < k[0] + k[2]) y = Math.min(y, f1Top(k, Math.floor(x))); return y; };
const L6K = blowKit(F1, F1K, {rooms: F6.rooms, T: L6.T, slow: 0.07, ground: l6Ground, late: l6Late, loud: () => F1_S.over > 200 ? 0.5 : 0.55 + 0.45 * l6High(), dust: () => faLight().earth[3], off: b => l2Up(b)});
L6K.place(true);
const L6R = rideKit(F1, {x0: F6.marks.ride, y0: f1y(F6.marks.ride + 300), u: () => L6K.S.u, T: () => L6.T});
const l6Riding = () => F1_S.six > 0 && l1Mid() > F6.marks.brow - 160;                                       // (from the brow on, it's The Ride's: game/ride.js)

// ── Moon ──
{ const D = F1_C.moonDoes, sit = D.sit; Object.assign(D, {
  sit(M, a, b){ return F1_S.six ? L6K.sit(M) : sit.call(D, M, a, b); }, shaken: L6K.shaken,
  // out on the end of the slab, to watch; and there he stays, all the way down. Every blow, he jumps
ride6(M){ const k = TK.ease(M.t / 26), [x, y, lean] = L6R.moonAt(), u = L6K.S.u, hop = !L6R.S.free && k >= 1 && u < 22 ? Math.sin(u / 22 * Math.PI) * 11 : 0; M.x = M.fx + (x - M.fx) * k; M.y = M.fy + (y - M.fy) * k - Math.sin(k * Math.PI) * 22 - hop; return lean; }}); }

// ── the pool ──
function l6Water(){ if(P.afloat && l6InPool()) F1_S.deep6 = true; else if(P.grnd || P.skim) F1_S.deep6 = false; const w = F6.marks.water, up = l1Mid() > w.a - 260 && (P.y < LK.Y - 60 || l1Mid() > w.b + 60); F1.water = l1Mid() > F6.marks.brow - 100 ? 0 : up ? w.y : LK.Y;          // (none, on the way down: that's a valley, lower than the lake, and dry)
  F1.waterX = up ? [w.a, w.b] : [LK.SHORE - 30, F5.end]; if(l6InSink()){ const k = F6.marks.sink; F1.water = k.y; F1.waterX = [k.a, k.b]; } if(l6InBig()){ const k = F6.marks.flood; F1.water = k.y; F1.waterX = [k.a, k.b]; } }
const l6Flow = x => { const w = F6.marks.water; const u = (x - w.a) / (w.slabs - w.a); return u <= 0 || u >= 1 ? 0 : u > L6.TURN ? L6.FLOW * 0.6 : -L6.FLOW * l3Clamp((x - w.a) / 40 + 0.25); };
const l6InPool = () => F1_S.six > 0 && P.y + P.h < LK.Y - 60 && l1Mid() > F6.marks.water.a && l1Mid() < F6.marks.water.b;

// the sinking: with the boulder in the hole, up it comes, to a little under the ledge
const l6Sunk = () => { const s = F6.rooms[4].stones[0]; return s.i === 1 && !s.fly; };
function l6Sink(){ const w = F6.marks.sink, S = F1_S; if(!l6Sunk()){ w.y = w.low; S.rise = 0; return; } S.rise++; const v = 0.62 * Math.min(1, S.rise / 60, (w.y - w.full) / 24 + 0.12); w.y = Math.max(w.full, w.y - v);
  if(w.y > w.full && S.rise % 5 === 0) burst(w.a + 20 + Math.random() * (w.b - w.a - 40), w.y - 1, '#d6efe8', 1); }
const l6InSink = () => l1Mid() > F6.marks.basin - 120 && l1Mid() < F6.marks.out + 120;
// the big one: the sluice lets it in, and the hole lets it out, as fast. With the boulder in the hole it stays; and once there's enough of it the gate floats, and Moon needn't
const l6Big = () => { const R = F6.rooms[5], s = R.stones[0]; return {R, s, D: R.door, w: F6.marks.flood, plug: s.i === 2 && !s.fly}; };
function l6Flood(){ const {D, w, plug} = l6Big(), S = F1_S, on = D.h > 2; if(on) S.tried = true; if(!plug){ const to = on ? w.f - 5 : w.low; w.y += Math.max(-0.4, Math.min(0.12, to - w.y)); return; }
  if(D.float || on) w.y = Math.max(w.full, w.y - (D.float ? 0.66 * Math.min(1, (w.y - w.full) / 24 + 0.12) : 0.6)); if(!D.float && w.y < w.f - 16){ D.float = true; SND.sfx('splash'); }
  if(D.float && w.y > w.full && S.six % 5 === 0) burst(w.a + 20 + Math.random() * (w.b - w.a - 40), w.y - 1, '#d6efe8', 1); }
const l6InBig = () => l1Mid() > F6.marks.big - 100 && l1Mid() < F6.marks.shelf2 + 70;
// which part of it he's in: its room, or null
const l6Room = () => { const m = l1Mid(), M = F6.marks; return m < M.step - 40 ? null : m < M.saw - 40 ? F6.rooms[1] : m < M.door - 100 ? F6.rooms[2] : m < M.doorway + 30 ? F6.rooms[3] : m < M.basin - 60 ? null : m < M.big - 60 ? F6.rooms[4] : m < M.shelf2 ? F6.rooms[5] : m < M.top ? F6.rooms[6] : null; };
// the brow: the view draws back for the giants, and they're stood on the slab to watch. It comes home as that breaks loose (or if he goes back)
function l6Brow(){ const S = F1_S, m = l1Mid(), M = F6.marks, R = L6R.S; if(!S.saw6 && m > M.brow && P.grnd){ S.saw6 = 1; viewTo(0.6, {frames: 80}); if(S.moon.mode === 'pack') l5Moon('ride6'); } else if(S.saw6 === 1 && (R.free || m < M.brow - 160)){ S.saw6 = 2; viewHome(60); }
  if(R.done === 1 && !R.on){ R.done = 2; if(S.moon.mode === 'ride6') l5Joy(); } else if(R.free && !R.done && S.moon.mode === 'pack' && !S.over) l5Moon('ride6'); }
// the level's as deep as its lowest ground, but the view goes no lower than the lake's till he's up at the brow
function l6Deep6(){ WH = F6.h; CAM_MAXY = l1Mid() > F6.marks.brow - 300 ? WH - VH : F1.h - VH; }
// ── the end ── he walks on. Moon's down behind him, for one more look back
function l6End(){ const S = F1_S; if(!S.over){ if(l1Mid() < F6.marks.end || !P.grnd) return; S.over = 1; } const t = ++S.over; l2Hold(); P.dir = 1; if(t === 30) l5Moon('look5'); if(t > 40 && t < 110) K.ArrowRight = true; if(t > L6.END && !gameover){ gameover = win = true; overAt = frame; P.vx = 0; } }
// the arrow, for a player who's stood still eight seconds: the bud, if its door's shut and there's a boulder that could go on it; or the boulder; or the way on
function l6Guide(){ const S = F1_S, m = l1Mid(), R = l6Room(); if(S.over || S.idle < 480 || l6Riding() && L6R.S.on) return null; if(l6Riding() && !L6R.S.done) return {x: L6R.S.x, y: L6R.S.y - 40}; if(R && R.door?.sluice){ const {s, D, w, plug} = l6Big(); return w.y < w.f - 90 ? {x: F6.marks.shelf2 + 30, y: w.full - 34} : plug || !S.tried ? {x: D.b.x, y: D.b.g - 40} : {x: s.x, y: s.y - 48}; } if(R && R.lob){ const s = R.stones[0]; return S.idle % 480 < 240 ? {x: s.x, y: s.y - 48} : {x: R.saw.x + 40, y: R.saw.y - 34}; } if(R && R.sink) return l6Sunk() ? {x: F6.marks.out + 40, y: F6.marks.sink.full - 30} : l1Mid() > F6.marks.rock - 32 && P.y < R.saw.y - 60 ? {x: R.saw.x + R.saw.half - 12, y: R.saw.y - 34} : {x: F6.marks.rock, y: R.saw.y - 80}; if(R && R.saw) return {x: R.saw.x + 40, y: R.saw.y - 34}; if(R){ const last = R.cells.at(-1), D = R.door, sh = D && !L6K.wedged(D); if(sh) return {x: D.b.x, y: D.b.g - 40}; if(!D || D.at < R.cells.length){ const s = R.stones.filter(s => !D || s.i !== D.bud).sort((a, b) => b.x - a.x)[0]; return s.i < R.cells.length - 1 ? {x: s.x, y: s.y - 48} : {x: last.x + 54, y: last.y - 160}; } } return {x: m + 90, y: f1y(m + 90) - 34}; }

{ const play = F1.play, start = play.start, tick = play.tick, hud = play.drawHUD, world = play.drawWorld, front = play.drawWorldFront, camx = play.camX, guide = F1.guide, now = F1.musicNow, watching = play.watching, before = play.beforeStep, wind = play.wind, noPause = play.hidePauseBtn;
  play.start = function(){ start.call(this); const S = F1_S, on = l6On(); Object.assign(S, {six: on ? 1 : 0, saw6: 0, look6: 0, rise: 0, low6: 0, tried: false, deep6: false}); L6K.reset(!on); F6.marks.sink.y = F6.marks.sink.low; F6.marks.flood.y = F6.marks.flood.low; L6R.reset(); if(!on) return;
    S.four = L4.FREE + 1; S.lit = 1; L4.wall.x = F6.marks.start - 86; F1.top = LK.Y - 1000; for(const c of F1_C.crumbs) c.got = c.x < F6.marks.start; F1K.moon('pack'); S.moon.placed = false; };
  play.beforeStep = function(){ if(before) before.call(this); if(F1_S.six){ lgBeforeStep(); L6K.step(); } };
  play.tick = function(){ const S = F1_S; if(S.six && S.six < L6.FREE) l2Hold(); if(S.six){ l2Knock(); LG_S.support = null; LG_S.earned = 0; l6Sink(); l6Flood(); l6Water(); l6Deep6(); const n = L6K.S.blows; L6K.tick(); if(l6Riding()){ if(L6K.S.blows > n) L6R.blow(); L6R.tick(); } } tick.call(this); if(!S.six) return; S.six++; L6K.after(); l6Brow(); l6End(); };
  play.wind = function(){ const S = F1_S; return l6InPool() ? !P.skim && !P.grnd && (P.wet || S.deep6) ? l6Flow(l1Mid()) : 0 : wind.call(this); };          // (it's got him through a hop as well, or he could hop all the way over)
  play.camX = function(){ const S = F1_S, x = camx.call(this); if(!S.six) return x; S.look6 += ((l1Mid() > F6.marks.first && l1Mid() < F6.marks.brow - 60 ? Math.max(0, (l6Room()?.saw ? 100 : 64) - Math.abs(S.lead)) : 0) - S.look6) * 0.03;
    // in a basin it holds all of it, so the boulder's never out of sight, nor the hole; and on a narrow screen as much as keeps him on it
    const m = l1Mid(), w = [F6.marks.sink, F6.marks.flood].find(w => m > w.a + 6 && m < w.b); if(w){ const e = VW / 2 - 44; return Math.max(m - e, Math.min(m + e, (w.a + w.b) / 2)) - VW / 2; }
    return x + S.look6; };
  play.drawWorld = function(){ const S = F1_S, j = S.six && L6K.S.jolt > 0 ? Math.round(Math.sin(L6K.S.jolt * 1.9) * L6K.S.jolt / 13) : 0; if(j) ctx.translate(0, j); if(S.six){ l6Draw(); L6R.draw(); if(S.moon.mode === 'ride6' && S.moon.t > 26 && L6R.S.free) [S.moon.x, S.moon.y] = L6R.moonAt(); } world.call(this); if(j) ctx.translate(0, -j); };
  play.drawWorldFront = function(){ front.call(this); if(F1_S.six){ l6Front(); L6R.drawFront(); } };
  const camy = play.camY, back = play.drawBackground, was = play.camX;
  play.camX = function(){ const x = was.call(this); return l6Riding() && (L6R.S.free || L6R.S.on) ? L6R.cam.x() : x; };
  play.camY = function(){ const S = F1_S, y0 = camy.call(this); if(S.six) S.low6 += ((l1Mid() > F6.marks.basin + 6 && l1Mid() < F6.marks.out - 60 || l1Mid() > F6.marks.big + 6 && l1Mid() < F6.marks.shelf2 ? 34 : 0) - S.low6) * 0.04; const y = y0 - (S.six ? S.low6 : 0); return l6Riding() && (L6R.S.free || L6R.S.on) ? L6R.cam.y() : y; };
  play.move = function(){ if(l6Riding()) L6R.move(this); else movePlayer(this); };
  // it's a long way down, and the lake's view was only made for a little: from the brow on, it hardly moves
  play.drawBackground = function(cx, cy){ const b = F6.marks.browY; back.call(this, cx, F1_S.six && cy > b ? b + (cy - b) * 0.34 : cy); };
  F1.guide = () => F1_S.six ? l6Guide() : guide();
  F1.musicNow = () => { const S = F1_S, m = l1Mid(), M = F6.marks; return !S.six ? now() : S.over || L6R.S.done ? 'still' : L6R.S.free ? 'slide' : m > M.brow ? 'summit' : m > M.big - 60 ? 'snow' : m > M.pool - 200 ? 'ice' : m > M.step - 100 ? 'frost' : 'thaw'; };          // (colder as the scenery is: game/score-rocks.js)
  play.watching = () => F1_S.six > 0 && (F1_S.six < L6.FREE || F1_S.over > 0) || watching();
  play.hidePauseBtn = () => F1_S.six ? F1_S.over > 0 : noPause();
  play.drawHUD = function(){ const S = F1_S, t = S.six; hud.apply(this, arguments); if(!t) return; const a = 1 - TK.ease((t - L6.BLACK) / (L6.UP - L6.BLACK)); if(a > 0){ ctx.globalAlpha = a; ctx.fillStyle = '#000'; ctx.fillRect(0, 0, VW, VH); ctx.globalAlpha = 1; } if(t > 30 && t < 230) l2Card(t - 30); }; }
// straight to the big one, from the title, while it's being made; or to the brow (tests/ride.js)
const bigGo = () => l6Go(F6.marks.big - 90), rideGo = () => l6Go(F6.marks.brow - 110);
function l6Go(x){ testRun = true; beginLevel(6); const S = F1_S; S.six = L6.FREE; for(const c of F1_C.crumbs) c.got = true; Object.assign(P, {x, y: f1y(x + 5) - P.h - 1, vx: 0, vy: 0}); S.moon.placed = false; l6Deep6(); camX = x - VW / 2; camY = P.y - VH * 0.55; }

// ═══ Level 6: the start of the mountains, the rough version (LEVEL_06.md) ═══
// It goes straight on from level 5, on the same ground (level-06-land.js), with S.six counting: 0 in the other levels; in this one, frames since it began.
// Scott: "We've become too story obsessed, and forgotten this is meant to be played." So it's four puzzles, and then a run
//   THE BLOW   far off, the giants; on a steady beat; and everything loose jumps (game/blow.js: how it works, and the slabs, the boulders and the doors)
//              A bar of the music's a blow. If they've slipped (he paused; a phone was busy) it goes a shade quicker or slower till they haven't, as level 5's breath does
//   MOON       wants to stay and watch. On the brow he's down off his father's back, jumping when it lands
//   BARNES     hurries him on
//   THE PLAYER puts what he's learnt together: Moon on a bud (2), the skim (4), a boulder to stand on, and to be thrown by (5)
//   THE POOL   isn't the lake: it's up on the mountain, so the water's wherever he is (l6Water). Its current's as level 4's is: short of halfway to the slabs it takes him back, and past that it carries him on to them
// NO TRAPS     the boulders always come back within reach; the pool puts him back where he skims from, or on to the slabs; and once a boulder's on a bud its door's open for good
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

// ── Moon ──
{ const D = F1_C.moonDoes, sit = D.sit; Object.assign(D, {
  sit(M, a, b){ return F1_S.six ? L6K.sit(M) : sit.call(D, M, a, b); }, shaken: L6K.shaken,
  // down on the ground, in front of his father, to watch. He jumps when it lands. And when he looks round, he's being left behind
  watch6(M, px0, py0){ const x = M.at ?? (M.at = l1Mid() + 22), k = TK.ease(M.t / 20), u = L6K.S.u, g = f1y(x) - 1; if(M.t > 30 && Math.abs(l1Mid() - x) > 84){ l5Joy(); SND.sfx('moonYes'); return 0; }
    M.x = M.fx + (x - M.fx) * k; M.y = M.fy + (g - M.fy) * k - Math.sin(k * Math.PI) * 12 - (k >= 1 && u < 22 ? Math.sin(u / 22 * Math.PI) * 11 : 0); return 4; }}); }

// ── the pool ──
function l6Water(){ if(P.afloat && l6InPool()) F1_S.deep6 = true; else if(P.grnd || P.skim) F1_S.deep6 = false; const w = F6.marks.water, up = l1Mid() > w.a - 260 && P.y < LK.Y - 60; F1.water = up ? w.y : LK.Y; F1.waterX = up ? [w.a, w.b] : [LK.SHORE - 30, F5.end]; }
const l6Flow = x => { const w = F6.marks.water; const u = (x - w.a) / (w.slabs - w.a); return u <= 0 || u >= 1 ? 0 : u > L6.TURN ? L6.FLOW * 0.6 : -L6.FLOW * l3Clamp((x - w.a) / 40 + 0.25); };
const l6InPool = () => F1_S.six > 0 && P.y + P.h < LK.Y - 60 && l1Mid() > F6.marks.water.a && l1Mid() < F6.marks.water.b;

// which part of it he's in: its room, or null
const l6Room = () => { const m = l1Mid(), M = F6.marks; return m < M.step - 40 ? null : m < M.thrown - 60 ? F6.rooms[1] : m < M.door - 40 ? F6.rooms[2] : m < M.doorway + 30 ? F6.rooms[3] : m < M.pool - 120 ? null : m < M.both - 40 ? F6.rooms[4] : m < M.brow - 200 ? F6.rooms[5] : null; };
function l6Brow(){ const S = F1_S, m = l1Mid(), M = F6.marks; if(!S.saw6 && m > M.brow && P.grnd){ S.saw6 = 1; viewTo(0.6, {frames: 80}); if(S.moon.mode === 'pack') l5Moon('watch6'); } else if(S.saw6 === 1 && (m > M.run || m < M.brow - 160)){ S.saw6 = 2; viewHome(80); } }
// ── the end ── he walks on. Moon's down behind him, for one more look back
function l6End(){ const S = F1_S; if(!S.over){ if(l1Mid() < F6.marks.end || !P.grnd) return; S.over = 1; } const t = ++S.over; l2Hold(); P.dir = 1; if(t === 30) l5Moon('look5'); if(t > 40 && t < 110) K.ArrowRight = true; if(t > L6.END && !gameover){ gameover = win = true; overAt = frame; P.vx = 0; } }
// the arrow, for a player who's stood still eight seconds: the bud, if its door's shut and there's a boulder that could go on it; or the boulder; or the way on
function l6Guide(){ const S = F1_S, m = l1Mid(), R = l6Room(); if(S.over || S.idle < 480) return null; if(R){ const last = R.cells.at(-1), D = R.door, sh = D && !L6K.wedged(D); if(sh) return {x: D.b.x, y: D.b.g - 40}; if(!D || D.at < R.cells.length){ const s = R.stones.filter(s => !D || s.i !== D.bud).sort((a, b) => b.x - a.x)[0]; return s.i < R.cells.length - 1 ? {x: s.x, y: s.y - 48} : {x: last.x + 54, y: last.y - 160}; } } return {x: m + 90, y: f1y(m + 90) - 34}; }

{ const play = F1.play, start = play.start, tick = play.tick, hud = play.drawHUD, world = play.drawWorld, front = play.drawWorldFront, camx = play.camX, guide = F1.guide, now = F1.musicNow, watching = play.watching, before = play.beforeStep, wind = play.wind, noPause = play.hidePauseBtn;
  play.start = function(){ start.call(this); const S = F1_S, on = l6On(); Object.assign(S, {six: on ? 1 : 0, saw6: 0, look6: 0, deep6: false}); L6K.reset(!on); if(!on) return;
    S.four = L4.FREE + 1; S.lit = 1; L4.wall.x = F6.marks.start - 86; F1.top = LK.Y - 1000; for(const c of F1_C.crumbs) c.got = c.x < F6.marks.start; F1K.moon('pack'); S.moon.placed = false; };
  play.beforeStep = function(){ if(before) before.call(this); if(F1_S.six){ lgBeforeStep(); L6K.step(); } };
  play.tick = function(){ const S = F1_S; if(S.six && S.six < L6.FREE) l2Hold(); if(S.six){ l2Knock(); LG_S.support = null; LG_S.earned = 0; l6Water(); L6K.tick(); } tick.call(this); if(!S.six) return; S.six++; L6K.after(); l6Brow(); l6End(); };
  play.wind = function(){ const S = F1_S; return l6InPool() ? !P.skim && !P.grnd && (P.wet || S.deep6) ? l6Flow(l1Mid()) : 0 : wind.call(this); };          // (it's got him through a hop as well, or he could hop all the way over)
  play.camX = function(){ const S = F1_S, x = camx.call(this); if(!S.six) return x; S.look6 += ((l1Mid() > F6.marks.first && l1Mid() < F6.marks.brow - 60 ? Math.max(0, 64 - Math.abs(S.lead)) : 0) - S.look6) * 0.03; return x + S.look6; };
  play.drawWorld = function(){ const S = F1_S, j = S.six && L6K.S.jolt > 0 ? Math.round(Math.sin(L6K.S.jolt * 1.9) * L6K.S.jolt / 13) : 0; if(j) ctx.translate(0, j); if(S.six) l6Draw(); world.call(this); if(j) ctx.translate(0, -j); };
  play.drawWorldFront = function(){ front.call(this); if(F1_S.six) l6Front(); };
  F1.guide = () => F1_S.six ? l6Guide() : guide();
  F1.musicNow = () => { const S = F1_S, m = l1Mid(), M = F6.marks; return !S.six ? now() : S.over ? 'out' : m > M.run ? 'down' : m > M.brow ? 'top' : m > M.pool - 200 ? 'shoulder' : m > M.step ? 'climb' : 'foot'; };          // (level 5's, lent: game/score-ridge.js)
  play.watching = () => F1_S.six > 0 && (F1_S.six < L6.FREE || F1_S.over > 0) || watching();
  play.hidePauseBtn = () => F1_S.six ? F1_S.over > 0 : noPause();
  play.drawHUD = function(){ const S = F1_S, t = S.six; hud.apply(this, arguments); if(!t) return; const a = 1 - TK.ease((t - L6.BLACK) / (L6.UP - L6.BLACK)); if(a > 0){ ctx.globalAlpha = a; ctx.fillStyle = '#000'; ctx.fillRect(0, 0, VW, VH); ctx.globalAlpha = 1; } if(t > 30 && t < 230) l2Card(t - 30); }; }

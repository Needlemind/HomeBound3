// ═══ Level 7: up among them, the rough version (LEVEL_07.md) ═══
// It goes straight on from level 6, on the same ground (level-07-land.js), with S.seven counting: 0 in the other levels; in this one, frames since it began.
// Scott, 2026-12-29: "Ok, enough of the playground business... Let's just actually build the level, and don't forget the warring mountains in the background". So the rooms he'd played in the
// Playground (The Step, What's Under It, The Squeeze, The Gully) are here, on real ground; and with them the pool, the edge, and the war (level-07-art.js)
//   THE SNOWBALL  is the one new thing (snowball.js). Each room's got one of its own, B7[0] to B7[5]
//   1 THE STEP    a ledge too high. Roll the ball away from it, to grow it; bring it back; climb. "I like the snowball trick... The idea is clear from the first one"
//   2 UNDER       the same again, and the biggest there is leaves him short: it's for clearing the snow off an eye-plant. And then it comes down after him
//   3 THE SQUEEZE the ball goes through first, and grows on the far side. It always fits: "The snowball should not be allowed to get too big to fit through the squeeze"
//   4 THE GULLY   the Creepers strike, for the first time. Drawing back, as they always have from him, is how they wind up. They'll have the ball off him; and then they haven't got him
//   5 THE POOL    under the ice: too wide to skim, and the ice is too low to leap. There's a rock out in the middle, and a big ball lodges on it. A skim carries him over that, and it flings him on
//   6 THE EDGE    of a ravine, with the war on the far side of it. Moon knows what to do: he pushes a snowball off. He nearly goes with it, and laughs. Barnes tells him no, and holds on tighter. And
//                 it's the answer. A small one breaks up on the way down. A big one gets there; and what it brings down fills the ravine
//   THE END       that's the mountain that was holding the other one off. It comes over, slowly, on top of them. A gold tendril comes up, and holds it. Barnes doesn't look round. Moon does
// NO TRAPS     nothing hurts for longer than a knock (BIBLE.md: 48 pixels, and then a second and a half); every hole has a way up out of it; the pool puts him back; there's always another ball
const L7 = {BLACK: 20, UP: 110, FREE: 230, FLOW: 1.35, KICK: 4.5, BIG: 34, FLOAT: 30, END: 640};
const l7On = () => CUR && CUR.L === F1 && CUR.num === 7;
const M7 = F7.marks, l7X = (id, x) => M7[id].x + x, l7Y = (id, y) => M7[id].y + y;
F7.plant.gate = F1_C.gates.length - 1;
// each room's figures, where they are in the world
const X7 = {
  step: {WALL: M7.stepWall, LEDGE: l7Y('step', 200)}, squeeze: {WALL: M7.sqWall, LEDGE: l7Y('squeeze', 200)},
  gully: {IN: l7X('gully', 600), PIT: l7X('gully', 932), STEP: l7X('gully', 952), END: l7X('gully', 1020), G: l7Y('gully', 300), DEEP: l7Y('gully', 384), RIM: l7Y('gully', 184), AT: l7X('gully', 356), FIR: l7X('gully', 318)}};
const l7Cheer = () => { l5Joy(); SND.sfx('moonYes'); }, l7Low = (id, wall, y) => x => x >= wall ? l7Y(id, y) : F7.at(Math.max(F7.X0, Math.round(x)));
const B7 = [
  snowKit(F1, {ground: l7Low('step', M7.stepWall, 293), from: l7X('step', 34), wall: M7.stepWall, at: l7X('step', 402), size: 16, enough: L7.BIG, onBig: l7Cheer}),
  snowKit(F1, {ground: l7Low('under', M7.underWall, 293), from: l7X('under', 13), wall: M7.underWall, at: l7X('under', 402), size: 16, enough: 999, onSmash(){ U7.jolt = 30; U7.heap = 1; }}),
  snowKit(F1, {ground: l7Low('squeeze', M7.sqWall, 293), from: l7X('squeeze', 13), wall: M7.sqWall, at: l7X('squeeze', 80), size: 12, enough: L7.BIG, onBig: l7Cheer, gap: {x: M7.gap, to: M7.gap + 40, fits: 19.5},          // (a dusting this side, and deep on the other)
    fresh: x => { const u = x - M7.squeeze.x; return u < 230 ? 0 : u < 238 ? (u - 230) / 8 * 0.4 : u > 387 && u < 433 ? 0 : u < 390 ? 0.4 : 1; }}),
  snowKit(F1, {ground: x => Math.min(X7.gully.G, F7.at(Math.round(x))), from: l7X('gully', 13), wall: X7.gully.IN + 80, at: X7.gully.AT, size: 14, enough: L7.BIG, heal: 1 / 700, fresh: x => x < l7X('gully', 338) ? 1 : 0.35, onBig: l7Cheer}),
  snowKit(F1, {ground: x => Math.min(l7Y('pool', 312), F7.at(Math.round(x))), from: l7X('pool', 13), wall: M7.water.a + 60, at: l7X('pool', 356), size: 14, enough: L7.BIG, heal: 1 / 700, fresh: x => x < l7X('pool', 338) ? 1 : 0.35, onBig: l7Cheer}),
  snowKit(F1, {ground: x => Math.min(M7.rim, F7.at(Math.round(x))), from: l7X('edge', 13), wall: M7.lip + 60, at: l7X('edge', 402), size: 14, enough: 999, heal: 1 / 700, fresh: x => x < l7X('edge', 338) ? 1 : 0.35})];
const l7Near = (k, r = 460) => l1Mid() > B7[k].from - r && l1Mid() < B7[k].wall + r;
// another ball, off the fir over it, once there isn't one. at: where it lands
const D7 = [];
function l7Drop(k, at, busy){ const B = B7[k].S, q = D7[k] || (D7[k] = {t: 0}), g = F7.at(Math.round(at)); if(B.gone > 70 && !busy && !q.t){ B7[k].again(); B7[k].seize(); q.t = 1; SND.hit('crumble', 0.5); burst(at, g - 70, '#f2f8ff', 10); }
  if(q.t){ const t = q.t++; B.x = at; B.hy = Math.min(g, g - 62 + t * t * 0.12); if(B.hy >= g){ q.t = 0; B7[k].letGo(); burst(at, g - 2, '#f2f8ff', 10); SND.hit('stoneLand', 0.3); } } }

// ── 2, under ── the plant's in the snow. Once it's clear it shakes itself, and then gives a wriggle now and again till it's pressed; and then the great ball he's made comes down after him
const U7 = {bare: false, show: 0, up: 0, rv: 0, jolt: 0, heap: 0, GO: 178}, UP7 = F7.plant;
const l7Jig = () => { const t = U7.up; if(!t || UP7.pressed) return 0; const u = t < 60 ? t : (t - 60) % 110, k = t < 60 ? 1 - u / 60 : u < 34 ? Math.sin(u / 34 * Math.PI) * 0.7 : 0; return Math.round(Math.sin(u * 0.75) * 3.4 * k); };
const l7ByPlant = () => F1_S.seven > 0 && !U7.bare && P.grnd && Math.abs(l1Mid() - UP7.x) < 60;
{ const kt = F1K.tick, bud = FP.bud; F1K.tick = function(){ const S = F1_S; if(S.seven){ if(l7ByPlant()) S.hint = UP7.x; S.meek = Math.max(S.meek || 0, S.meek7); } return kt.apply(this, arguments); };          // (by where it's buried, Moon keeps low, and leans to it)
  FP.bud = (b, q) => bud(b === UP7 ? {...b, x: b.x + l7Jig()} : b, q); }
function l7Under(){ const S = B7[1].S, B = UP7, half = B7[1].half(), clear = Math.abs(S.x - B.x) > half + 4;
  if(!U7.bare && clear && B7[1].snow(B.x) < 0.5){ U7.bare = true; burst(B.x, B.g - 4, '#f2f8ff', 14); SND.sfx('crumb1'); }
  B.up += ((U7.bare && Math.abs(S.x - B.x) > 4 ? 1 : 0) - B.up) * 0.14;
  if(U7.bare){ U7.up++; if(!B.pressed && (U7.up < 40 ? U7.up % 5 === 0 : (U7.up - 60) % 110 === 6)) burst(B.x, B.g - 24, '#f2f8ff', 3); }
  if(B.pressed || B.up < 0.8 || F1_S.moon.mode === 'press'){ B.rise *= 0.85; U7.rv = 0; } else { U7.rv = (U7.rv + (27 - B.rise) * 0.05) * 0.86; B.rise = Math.max(0, Math.min(34, B.rise + U7.rv)); } B.look = Math.max(-1, Math.min(1, (l1Mid() - B.x) / 20)); B.blink = frame % 170 < 7;
  if(B.pressed && U7.show < 400) U7.show++; if(U7.jolt > 0) U7.jolt--;
  if(B.pressed && !S.loose && !S.gone){ if(S.x > M7.underWall - 130) S.pin = false; else if(U7.show < U7.GO){ S.pin = true; if(U7.show > U7.GO - 45 && U7.show % 6 === 0){ burst(S.x + half * 0.7, F7.at(Math.round(S.x)) - 3, '#e6f0fa', 4); SND.hit('crumble', 0.5); } } else { B7[1].chase(); SND.hit('stoneRoll', 1); } } }
const l7Glance = () => U7.show > 8 && U7.show < 130 && l1Mid() < M7.underWall - 60, l7Quiver = () => UP7.pressed && U7.show > U7.GO - 45 && U7.show < U7.GO && !B7[1].S.gone ? frame >> 1 & 1 : 0;

// ── 4, the gully ──
const T7 = {TELL: 24, LASH: 9, WIN: CAP.window, LIFT: 26, HOLD: d => Math.max(46, Math.min(400, 60 + (d - 25) * 19)), DAZE: 26}, G7 = {};
const g7Vine = (u, up, shy) => ({x: l7X('gully', u), up, shy, g: up ? X7.gully.G : X7.gully.RIM, x1: 0, y1: 0, hot: 0, ph: hash2(u, 5) * 6, len: 30 + 14 * hash2(u, 9)});
const V7 = [...[478, 522, 556].map(x => g7Vine(x, 1, 1)), ...[618, 684, 752, 828, 904].map(x => g7Vine(x, 1)), ...[596, 650, 718, 790, 868].map(x => g7Vine(x, 0))];          // the first three only shrink from him. up: from the floor; or over the rim, hanging
const g7In = () => { const X = X7.gully; return P.x + P.w > X.PIT && P.x < X.END && P.y + P.h > X.G + 12; };          // he's down the crack
const g7Rest = v => v.up ? [v.x + Math.sin(frame / 41 + v.ph) * 7, v.g - v.len + Math.sin(frame / 29 + v.ph) * 2] : [v.x + Math.sin(frame / 37 + v.ph) * 8, v.g + v.len + 4 + Math.sin(frame / 31 + v.ph) * 2];
function l7Gully(){ const S = G7, X = X7.gully, K4 = B7[3], B = K4.S, m = l1Mid(); if(S.win > 0) S.win--; if(S.lash > 0) S.lash--; if(S.daze > 0) S.daze--;
  // the ball: it's in, and it's gone
  if(!S.busy && !B.held && !B.gone && B.x + K4.half() > X.IN + 6){ K4.seize(); Object.assign(S, {busy: 1, d0: B.d, x0: B.x, hold: T7.HOLD(B.d), wind: 0, who: null}); if(Math.abs(m - B.x) < 60) P.runT = 0; SND.sfx('slither'); SND.sfx('drop'); burst(B.x, X.G - B.d / 2, '#f2f8ff', 14); }
  if(S.busy){ const t = S.busy++, k = TK.ease(t / T7.LIFT), u = Math.max(0, (t - T7.LIFT) / S.hold), tug = 2 + 5 * u; B.d = S.d0 * (1 - 0.42 * Math.min(1, u));
    B.x = S.x0 + (X.IN + 52 - S.x0) * k + k * (Math.sin(t / 7) * tug + Math.sin(t / 3.1) * tug * 0.3); B.hy = X.G - 74 * k + k * Math.sin(t / 5) * 2; B.rot += Math.sin(t / 7) * 0.03;
    if(t % (u > 0.6 ? 5 : 11) === 0){ burst(B.x + (hash2(t, 3) - 0.5) * B.d, B.hy - B.d * 0.2, '#e6f0fa', u > 0.6 ? 4 : 2); SND.hit('crumble', 0.2 + 0.4 * u); } if(t % 46 === 20) SND.sfx('slither', {gain: 0.5});
    if(u >= 1){ K4.smash(); S.busy = 0; S.daze = T7.DAZE; } }
  l7Drop(3, X.AT, S.busy);
  // him. They see him coming, however fast; and wind up, back, away from him, as if they were afraid
  const back = P.dir < 0 && P.vx < 0.1 && P.push <= 0, near = X.IN - (m + Math.max(0, P.vx) * T7.TELL), shield = !B.held && !B.gone && B.x > m && B.x - m < K4.half() + 26, fast = m > X.PIT - 24 && P.vx > 2.45;
  const him = !S.busy && !S.daze && !S.over && near < 0 && m > X.IN - 90 && m < X.END - 14 && !g7In() && !back && !shield && !fast;
  if(him && S.win <= T7.TELL){ if(!S.wind){ S.who = V7.filter(v => !v.shy).reduce((a, v) => Math.abs(v.x - m - 34) < Math.abs(a.x - m - 34) ? v : a); SND.sfx('tell'); } S.wind++;
    if(S.wind >= T7.TELL && !S.win){ S.wind = 0; S.lash = T7.LASH; if(m > X.IN - 16) g7Hit(); else S.win = 30; } }
  else if(!him) S.wind = Math.max(0, S.wind - 2);
  // over, and safe. They come after him, and fall short
  if(!S.over && P.grnd && P.x + P.w > X.END && !g7In()){ S.over = 1; if(S.busy){ K4.smash(); S.busy = 0; } S.daze = 0; if(m < X.END + 60){ SND.sfx('slither'); SND.hit('crumble', 0.4); } } else if(S.over){ S.over++; if(m < X.IN || g7In()) S.over = 0; }
  const scared = S.busy || !(m > X.IN - 70 && m < X.END) ? 0 : 0.7; F1_S.cower += (scared - F1_S.cower) * 0.12;
  for(const v of V7) g7Move(v); }
function g7Hit(){ Object.assign(G7, {struck: 1, hits: G7.hits + 1, win: T7.WIN}); P.slide = 0; if(P.crouch && canStand()) setCrouch(false); Object.assign(P, {push: 14, pushV: -3.3, vy: -2.6, grnd: false, runT: 0}); GM_STATE.flash = 14; SND.sfx('drop'); burst(l1Mid(), P.y + 12, '#e6f0fa', 6); }
// where each one's tip wants to be
function g7Move(v){ const S = G7, X = X7.gully, B = B7[3].S, m = l1Mid(), hy = P.y + 12, d = m - v.x, a = Math.abs(d), r = g7Rest(v), i = V7.indexOf(v); let to = r, e = 0.08, hot = 0; const from = Math.sign(-d) || 1;
  if(v.shy){ if(a < 62 && !S.struck){ to = [v.x + from * 16, v.g - 9]; e = 0.16; } else if(S.struck && a < 90){ to = [v.x + Math.sign(d) * 12, v.g - v.len + 3]; e = 0.05; } }          // (they're not afraid any more)
  else if(S.busy){ const t = S.busy, q = i / 10 * Math.PI * 2 + 0.4, late = (i % 5) * 3; if(t > late){ to = [B.x + Math.cos(q) * B.d * 0.46, B.hy - B.d / 2 + Math.sin(q) * B.d * 0.46]; e = 0.34; hot = 1; } }
  else if(S.daze){ to = [r[0] - from * 6, r[1]]; e = 0.14; hot = 0.5; }
  else if(S.over && S.over < 74 && v.x > X.PIT - 180 && m < X.END + 130){ const k = Math.sin(Math.min(1, S.over / 74) * Math.PI); to = [Math.min(m - 15 - (i % 4) * 7, X.END + 34 - (i % 4) * 9) * k + r[0] * (1 - k), (X.G - 14 - (i % 5) * 9) * k + r[1] * (1 - k)]; e = 0.3; hot = 1; }
  else if(S.who === v && S.lash){ to = m > X.IN - 16 || S.win > 40 ? [m, hy] : [X.IN - 12, hy]; e = 0.75; hot = 1; }
  else if(S.who === v && S.wind){ to = [v.x + from * (18 + S.wind * 0.6) + Math.sin(frame * 1.5) * 1.2, v.up ? v.g - 16 : v.g + 14]; e = 0.2; hot = S.wind > 6 ? 1 : 0.4; }
  else if(g7In() && v.x > X.PIT - 90){ to = [v.x + (X.PIT + 6 - v.x) * 0.7, X.G - 14 - v.len * 0.4]; e = 0.05; }          // over the edge, looking down at him
  else if(a < 70 && !S.struck){ to = [v.x + from * 14, v.up ? v.g - 12 : v.g + 18]; e = 0.14; }                               // shrinking, as they always have
  else if(a < 90){ to = [r[0] + Math.sign(d) * 14, r[1] + (v.up ? 4 : 6)]; hot = 0.25; }
  v.x1 += (to[0] - v.x1) * e; v.y1 += (to[1] - v.y1) * e; v.hot += (hot - v.hot) * 0.25; }

// ── 5, the pool ── the current comes to meet him, so there's no swimming it. A ball that's big enough goes right out on it, and lodges on the rock; a small one's gone before it gets there
// (and every so often a lump comes down off the ice on to the rock, sits there, and breaks up: that's the place, and that's what sits on it)
const PL7 = {}, PL_PAD = {x: 0, y: -9999, w: 44, h: 6, t: 'p'}; F1.colliders.push(PL_PAD);
const l7InPool = () => F1_S.seven > 0 && l1Mid() > M7.water.a && l1Mid() < M7.water.b && P.y + P.h > M7.water.y - 60;
function l7Pool(){ const W = M7.water, S = PL7, B = B7[4].S, near = l7Near(4, 1200); F1.water = near ? W.y : 0; F1.waterX = [W.a, W.b]; if(!near) return;
  if(P.afloat && l7InPool()) S.deep = true; else if(P.grnd || P.skim) S.deep = false;
  if(!S.go && !S.set && !B.gone && !B.held && B.x > W.a - 2){ B7[4].seize(); Object.assign(S, {go: 1, x0: B.x, d0: B.d, big: B.d >= L7.FLOAT}); burst(B.x, W.y, '#eaf6fb', 16); SND.sfx('splash'); }
  if(S.go){ const t = S.go++, to = S.big ? W.rock : W.a + 86, k = 1 - Math.pow(1 - Math.min(1, t / 120), 2.2); B.x = S.x0 + (to - S.x0) * k; B.rot += (1 - k) * 0.09; B.hy = W.y + S.d0 * 0.72 - 3 * Math.cos(t / 9) * (1 - k); if(!S.big) B.d = S.d0 * (1 - 0.8 * Math.min(1, t / 130)); if(t % 9 === 0) burst(B.x - 8, W.y - 1, '#eaf6fb', 2);
    if(t >= 126){ S.go = 0; if(S.big){ S.set = 1; SND.hit('stoneLand', 0.5); burst(B.x, W.y - 2, '#f2f8ff', 14); l7Cheer(); } else { B7[4].smash(); } } }
  if(S.set){ S.set++; B.hy = W.y + S.d0 * 0.72 + Math.sin(frame / 24) * 0.8 + (S.kick > 0 ? S.kick / 3 : 0); if(S.kick > 0) S.kick--; Object.assign(PL_PAD, {x: W.rock - 22, y: W.y - 1}); }
  else { PL_PAD.y = -9999; l7Drop(4, l7X('pool', 356), S.go); const t = S.lump = (S.lump + 1) % 420; if(t === 14){ burst(W.rock, W.y - 2, '#f2f8ff', 12); SND.hit('crumble', 0.4 * Math.max(0, 1 - Math.abs(l1Mid() - W.rock) / 420)); } if(t === 150) burst(W.rock, W.y - 5, '#e6f0fa', 12); } }
const l7Flow = x => x > M7.water.b - 70 ? 0.8 : -L7.FLOW * l3Clamp((x - M7.water.a) / 40 + 0.25);

// ── 6, the edge ── E7.moon: frames since Moon got down to show him. E7.t: since a ball went over; E7.big: if it was a good one. E7.fill: how deep the snow is in the ravine. E7.fin: the end
const E7 = {}, E7_SNOW = {x: M7.lip, y: -9999, w: M7.far - M7.lip, h: 400, t: 'g'}, E7_DEEP = M7.floor - M7.rim; F1.colliders.push(E7_SNOW);
const ET7 = {FALL: 34, HIT: 200, ROAR: 262, HERE: 402, FULL: 470, HOME: 500, DONE: 600, SHORT: 120};
const L7_SEE = {x: M7.lip, y: M7.rim, at: [0.24, 0.68]};          // (drawn back, it's both sides of the ravine that there is to see)
function l7Fill(){ E7_SNOW.y = E7.fill < 1 ? -9999 : M7.floor - Math.round(E7.fill); if(E7.fill >= 1 && P.x + P.w > M7.lip && P.x < M7.far && P.y + P.h > E7_SNOW.y){ P.y = E7_SNOW.y - P.h; if(P.vy > 0) P.vy = 0; } }          // (if he's down there, up he comes with it)
Object.assign(F1_C.moonDoes, {
  // down, and along to the edge, and a shove. It goes, and so, nearly, does he
  show7(M, px0, py0){ const t = M.t, g = M7.rim - 1, a = M7.lip - 34, s = E7.lump, saved = E7.saved; if(saved){ const k = TK.ease((E7.moon - saved) / 22); M.x = M7.lip + 5 + (px0 - M7.lip - 5) * k; M.y = g + 22 + (py0 - g - 22) * k - Math.sin(k * Math.PI) * 8; if(k >= 1) l7Cheer(); return -3; }
    if(t < 34){ const k = TK.ease(t / 34); M.x = M.fx + (a - M.fx) * k; M.y = M.fy + (g - M.fy) * k - Math.abs(Math.sin(k * Math.PI * 3)) * 9; return 3; } if(t < 58){ M.x = a; M.y = g - (t % 12 < 6 ? 2 : 0); return 4; }          // (look!)
    const k = Math.min(1, (t - 58) / 44); if(k < 1){ M.x = a + 30 * k; M.y = g; if(!s.fall) s.x = Math.max(s.x, M.x + 9); return 5; } const u = t - 102; if(u < 34){ M.x = M7.lip - 4 + 5 * Math.min(1, u / 26); M.y = g + Math.sin(u * 0.7) * 0.7; return Math.sin(u * 0.5) * 6; }          // (teetering)
    const f = Math.min(1, (u - 34) / 9); M.x = M7.lip + 5; M.y = g + 22 * f * f + (f >= 1 ? Math.sin(t / 5) : 0); if(u === 36) SND.sfx('moonNear', {gain: 1}); return Math.sin(t / 5) * 4; },
  // up on the pack still, held; but he's turned round to look. He saw
  see7(M, px0, py0){ const t = M.t; if(t > 240){ F1K.moon('pack'); return 0; } const k = TK.ease(t / 16) * (1 - TK.ease((t - 215) / 25)); M.x = px0 - 1 * k; M.y = py0 - 4 * k; return -7 * k; }});          // over; and hanging on
function l7Edge(){ const S = E7, B = B7[5].S, m = l1Mid(), near = l7Near(5, 700); if(!near && !S.t && !S.fin) return;
  // Moon shows him
  if(!S.moon && !S.t && m > M7.lip - 150 && m < M7.lip && P.grnd && F1_S.moon.mode === 'pack'){ S.moon = 1; S.lump = {x: M7.lip - 24, y: M7.rim, vy: 0, fall: 0, rot: 0}; F1K.moon('show7'); }
  else if(S.moon && S.moon < 9999){ const t = S.moon++, s = S.lump; l2Hold(); if(s.x > M7.lip + 2 && s.y < M7.floor + 40){ s.fall++; s.vy += 0.3; s.y += s.vy; s.x += 0.9; s.rot += 0.1; if(s.fall === 30) l7Away(false, 8); }
    if(t === 100) viewTo(0.56, {frames: 70, ...L7_SEE}); if(!S.saved && t > 128 && m < M7.lip - 13) K.ArrowRight = true; if(!S.saved && t > 142 && m >= M7.lip - 16 && P.grnd) S.saved = t;
    // and his father says no, and means it: a shake of the head, and back from the edge
    if(S.saved){ const u = t - S.saved; P.dir = u < 76 ? 1 : u < 84 ? -1 : u < 92 ? 1 : u < 100 ? -1 : u < 108 ? 1 : -1; if(u > 72) S.held = true; if(u > 118 && u < 170) K.ArrowLeft = true; if(u === 150) viewHome(80); if(u > 215){ S.moon = 9999; B.gone = 60; } } }
  if(S.held && !S.fin) F1_S.cower += (1 - F1_S.cower) * 0.2;          // (from here he holds him tight; and Moon doesn't cheer the ball)
  // the ball: over the edge
  if(S.moon === 9999 && !S.over && !B.gone && !B.held && B.x > M7.lip + 1){ B7[5].seize(); S.over = {x: B.x, y: M7.rim, vy: 0, d: B.d, big: B.d >= L7.BIG}; if(S.over.big){ viewTo(0.55, {frames: 70, ...L7_SEE}); S.big = true; } else viewTo(0.62, {frames: 60, ...L7_SEE}); }
  if(S.over){ const o = S.over; o.vy += 0.3; o.y += o.vy; B.x = o.x += 1.1; B.hy = o.y; B.rot += 0.07; if(o.y > M7.floor - S.fill + 4){ B7[5].smash(); burst(o.x, M7.floor - S.fill, '#f2f8ff', 30); if(o.big) B.gone = -1e9; S.over = null; l7Away(o.big, o.d); } }
  if(!S.big && S.moon === 9999) l7Drop(5, l7X('edge', 356), S.over || S.t);
  if(S.t){ const t = S.t++; W7.ball = {t, big: S.big, d: S.d};
    if(!S.big){ if(t === ET7.SHORT){ W7.shrug = 1; SND.hit('crumble', 0.5); } if(t > ET7.SHORT + 30 && S.fill < S.to) S.fill = Math.min(S.to, S.fill + 0.25); if(t === ET7.SHORT + 40 && !(S.moon < 9999)) viewHome(80); if(t > ET7.SHORT + 90){ S.t = 0; W7.ball = null; } }
    else { if(t === ET7.HIT){ SND.hit('stoneLand', 1); W7.hush = 1; } if(t === ET7.ROAR - 24) SND.hit('ridgeFall', 0.7); if(t === ET7.ROAR){ SND.hit('ridgeOut'); SND.hit('ridgeFall', 1); } if(t > ET7.ROAR && t < ET7.FULL && t % 22 === 0) SND.hit('stoneRoll', 0.5 + 0.5 * (t - ET7.ROAR) / 200); W7.snow = Math.max(0, t - ET7.ROAR);
      if(t > ET7.HERE) S.fill = Math.max(S.fill, E7_DEEP * TK.ease((t - ET7.HERE) / (ET7.FULL - ET7.HERE))); if(t === ET7.HOME) viewHome(110); if(t > ET7.DONE){ S.t = 0; S.done = true; W7.ball = null; } } }
  l7Fill();
  // the end. He's across, and he walks on. (Walks: he doesn't know)
  if(!S.fin && S.fill >= E7_DEEP - 1 && !S.t && m > M7.far + 60 && P.grnd) S.fin = 1;
  if(S.fin){ const t = S.fin++; l2Hold(); P.runT = 0; if(P.slide || P.crouch) P.slide = 0; if(t > 20) K.ArrowRight = true; if(t === 1) viewTo(0.5, {frames: 110, at: [0.84, 0.74]}); W7.fall = t; F1_S.cower *= 0.95;
    if(t === 60 || t === 130 || t === 175) SND.hit('ridgeFall', 0.5 + t / 350); if(t === W7F.CATCH){ SND.hit('ridgeFall', 1); SND.hit('stoneLand', 1); S.jolt = 34; } if(t === W7F.CATCH + 40) F1K.moon('see7'); if(S.jolt > 0) S.jolt--;
    if(t > L7.END && !gameover){ gameover = win = true; overAt = frame; P.vx = 0; } } }
function l7Away(big, d){ Object.assign(E7, {t: 1, big, d, to: Math.min(40, E7.fill + 13)}); if(!big) E7.big = false; }

// ── every frame ──
function l7Slides(){ const m = l1Mid(), S = F1_S; if((P.slide || P.crouch) && P.grnd && Math.abs(m - S.last7) < 12 && Math.abs(m - S.last7) > 0.05) for(let k = 0; k < 6; k++){ if(m < B7[k].from || m > B7[k].wall) continue; if(k === 1 && !U7.bare && Math.abs(m - UP7.x) < 26) continue;          // (the plant's deeper than a slide goes)
      if(B7[k].strip(Math.min(m, S.last7) - 4, Math.max(m, S.last7) + 4) > 0.5){ burst(m - P.dir * 3, P.y + P.h - 3, '#fbfdff', P.slide ? 5 : 1); if(frame % 5 === 0) SND.hit('crumble', 0.2); } } S.last7 = m; }
function l7Reset(){ for(const b of B7) b.reset(); B7[5].park(); D7.length = 0; Object.assign(U7, {bare: false, show: 0, up: 0, rv: 0, jolt: 0, heap: 0}); UP7.up = UP7.rise = 0;
  Object.assign(G7, {win: 0, wind: 0, lash: 0, who: null, struck: 0, hits: 0, busy: 0, hold: 0, d0: 0, x0: 0, daze: 0, over: 0, fly: 0}); for(const v of V7){ v.hot = 0; [v.x1, v.y1] = g7Rest(v); }
  Object.assign(PL7, {go: 0, set: 0, big: false, kick: 0, lump: 200, deep: false}); PL_PAD.y = -9999; Object.assign(E7, {moon: 0, saved: 0, held: false, lump: null, over: null, t: 0, big: false, d: 0, fill: 0, to: 0, done: false, fin: 0, jolt: 0}); E7_SNOW.y = -9999; w7Reset(); }
const l7HaulTo = (q, by) => { const f = P.y + P.h; if(!P.grnd && P.vy > -3 && (K.ArrowRight || K.KeyD) && P.x + P.w >= q.WALL - 2 && P.x < q.WALL && f > q.LEDGE && f <= q.LEDGE + by){ P.y = q.LEDGE - P.h; P.vy = 0; P.vx = Math.max(P.vx, 1); } };          // a hand's breadth short, and he hauls himself up
// where he is: which room, or null
const l7Room = () => { const m = l1Mid(), at = [M7.stepWall, M7.underEnd, M7.sqWall, M7.over, M7.water.b, M7.far], from = B7.map(b => b.from); for(let k = 0; k < 6; k++) if(m > from[k] - 20 && m < at[k]) return k; return null; };
// the arrow, for a player who's stood still a good while: the next thing to do
function l7Guide(){ const S = F1_S, m = l1Mid(), k = l7Room(); if(S.idle < 720 || E7.fin || E7.t || E7.moon && E7.moon < 9999) return null; if(k === null) return {x: m + 90, y: f1y(m + 90) - 34};
  const Q = B7[k], B = Q.S, g = x => F7.at(Math.round(x)), out = {x: 0, y: 0}, at = (x, y) => Object.assign(out, {x, y}), behind = () => at(B.x + Q.half() + 8, g(B.x) - Math.max(28, B.d + 8)), up = () => at(B.x - 60, g(B.x - 60) - 14), on = () => at(B.x, Q.top() - 8), left = () => at(B.x - Q.half() - 8, g(B.x) - Math.max(28, B.d + 8)), grow = () => m < B.x ? behind() : up();
  if(k === 0) return B.d < L7.BIG ? grow() : B.x < l7X('step', 405) ? on() : at(M7.stepWall + 12, X7.step.LEDGE - 8);
  if(k === 1) return UP7.pressed ? at(M7.underWall + 4, l7Y('under', 247)) : U7.bare ? at(UP7.x, UP7.g - 26) : grow();
  if(k === 2) return !B.thru ? m > M7.gap + 40 ? at(M7.gap + 44, l7Y('squeeze', 262)) : m > B.x ? left() : at(B.x + 40, g(B.x + 40) - 14) : m < M7.gap ? at(M7.gap - 6, l7Y('squeeze', 256)) : B.d >= L7.BIG ? B.x < M7.sqWall - 60 ? on() : at(M7.sqWall + 12, X7.squeeze.LEDGE - 8) : at(B.x + (B.x > l7X('squeeze', 600) ? -60 : 60), g(B.x) - 14);
  if(k === 3){ const X = X7.gully; return G7.busy ? at(X.END + 12, X.G - 14) : B.gone || B.held ? null : g7In() ? at(X.PIT + 6, X.G - 10) : B.d < L7.BIG ? grow() : m > B.x ? left() : at(X.IN + 10, X.G - 16); }
  if(k === 4) return PL7.set ? at(M7.water.rock, M7.water.y - 18) : B.gone || B.held ? null : B.d < L7.BIG ? grow() : m > B.x ? left() : at(M7.water.a, M7.water.y - 18);
  if(E7.done) return at(M7.far + 30, M7.rim - 30); return B.gone || B.held ? null : B.d < L7.BIG ? grow() : m > B.x ? left() : at(M7.lip, M7.rim - 14); }

{ const play = F1.play, start = play.start, tick = play.tick, hud = play.drawHUD, world = play.drawWorld, front = play.drawWorldFront, camx = play.camX, camy = play.camY, guide = F1.guide, now = F1.musicNow, watching = play.watching, before = play.beforeStep, wind = play.wind, noPause = play.hidePauseBtn, skimOn = play.skimOn, fg = play.drawFG, back = play.drawBackground, onSkim = play.onSkim;
  // (the other levels' ground's a long way back, so none of it's looked at while he's up here)
  const ALL = F1.colliders, old = new Set(F1.solids.filter(s => s.x + s.w < F7.X0 - 900)), HERE = () => ALL.filter(c => !old.has(c));
  play.start = function(){ F1.colliders = ALL; start.call(this); const S = F1_S, on = l7On(); Object.assign(S, {seven: on ? 1 : 0, look7: 0, low7: 0.55, meek7: 0, last7: 0}); l7Reset(); if(!on){ for(const b of B7) b.park(); return; }
    F1.colliders = HERE(); L6K.reset(true); S.four = L4.FREE + 1; S.lit = 1; L4.wall.x = M7.start - 86; F1.top = LK.Y - 1000; WH = F7.h; CAM_MAXY = WH - VH; for(const c of F1_C.crumbs) c.got = c.x < M7.start; F1K.moon('pack'); S.moon.placed = false; S.last7 = l1Mid(); };
  play.beforeStep = function(){ if(before) before.call(this); if(!F1_S.seven) return; const X = X7.gully; lgBeforeStep(); l7HaulTo(X7.step, 7); l7HaulTo(X7.squeeze, 7); l7HaulTo({WALL: X.END, LEDGE: X.G}, 13);
    // a leap at full tilt carries: the boots hold him up a little
    if(P.grnd) G7.fly = 0; else if(!G7.fly && P.vy < -4 && P.vx > 2.45 && P.x > X.PIT - 60 && P.x < X.END) G7.fly = 1; if(G7.fly && P.vx > 1.5) P.vy -= 0.09; };
  play.tick = function(){ const S = F1_S; if(!S.seven) return tick.call(this); if(S.seven < L7.FREE) l2Hold(); WH = F7.h; CAM_MAXY = WH - VH; l2Knock(); LG_S.support = null; LG_S.earned = 0;
    l7Slides(); B7.forEach((b, k) => { if(l7Near(k)) b.tick(); }); if(l7Near(1)) l7Under(); if(l7Near(3, 700)) l7Gully(); else if(l1Mid() < M7.lip - 260) S.cower *= 0.9; if(B7[1].S.loose) S.cower += (0.35 - S.cower) * 0.12; l7Pool(); l7Edge(); S.meek7 += ((l7ByPlant() ? 1 : 0) - S.meek7) * 0.1; w7Tick();
    tick.call(this); S.seven++; };
  play.wind = function(){ return F1_S.seven && l7InPool() ? !P.skim && !P.grnd && (P.wet || PL7.deep) ? l7Flow(l1Mid()) : 0 : wind.call(this); };
  play.skimOn = function(on){ if(F1_S.seven && on === 'p' && Math.abs(l1Mid() - M7.water.rock) < 40){ P.skimV = Math.sign(P.skimV) * L7.KICK; PL7.kick = 14; burst(l1Mid(), M7.water.y - 4, '#f2f8ff', 14); SND.hit('stoneLand', 0.5); return true; } return skimOn.call(this, on); };
  play.onSkim = function(x, v, n){ if(!F1_S.seven) return onSkim.apply(this, arguments); burst(x - P.dir * 3, M7.water.y - 1, '#eaf6f0', 2 + Math.round(v)); SND.hit('skim', 0.35 + 0.15 * v, n - 2); };
  play.camX = function(){ const S = F1_S; if(!S.seven) return camx.call(this); const m = l1Mid(), k = l7Room(), u = k === null ? 0 : m - (B7[k].from - (k ? 13 : 34)), X = X7.gully;
    if(l7Glance()) return M7.underWall - VW * 0.6; if(E7.moon && E7.moon < 9999) return M7.lip - VW * 0.6;
    const to = k === null ? 24 : k < 2 ? k && B7[1].S.loose ? 20 : m > [M7.stepWall, M7.underWall][k] ? 30 : 62 - 40 * l3Clamp((u - 300) / 60) : k === 2 ? m < M7.gap ? 40 : m < M7.sqWall - 90 ? 30 : 16 : k === 3 ? u < 330 ? 50 : m < X.IN - 90 ? 26 : 66 : k === 4 ? 70 : u < 300 ? 66 : 90;
    S.look7 += (to - S.look7) * 0.05; return m - VW / 2 + S.look7 + S.lead * 0.45; };
  play.camY = function(){ const S = F1_S; if(!S.seven) return camy.call(this); if(l7Glance()) return l7Y('under', 150); const k = l7Room(), m = l1Mid(); S.low7 += ((k === null ? 0.58 : k === 1 ? 0.68 : k === 5 ? 0.66 : 0.64) - S.low7) * 0.04;
    const f = P.y + P.h, y = k === 3 ? Math.min(f, X7.gully.G + 58) : k === 4 && m > M7.water.a - 120 ? M7.water.y : f; return y - 24 - VH * S.low7 + (U7.jolt ? Math.sin(U7.jolt * 1.3) * U7.jolt / 6 : 0) + (E7.jolt ? Math.sin(E7.jolt * 1.7) * E7.jolt / 9 : 0); };
  play.drawBackground = function(cx, cy){ F1_S.seven ? w7Background(cx, cy, () => back.call(this, cx, cy)) : back.call(this, cx, cy); };
  play.drawWorld = function(){ if(F1_S.seven) l7Draw(); world.call(this); if(F1_S.seven) l7Over(); };
  play.drawWorldFront = function(){ front.call(this); if(F1_S.seven) l7Front(); };
  play.drawFG = function(cx, cy){ if(F1_S.seven) l7Air(cx, cy); else fg.call(this, cx, cy); };
  F1.guide = () => F1_S.seven ? l7Guide() : guide();
  F1.musicNow = () => { const S = F1_S, m = l1Mid(); return !S.seven ? now() : E7.fin ? 'summit' : E7.big && E7.t > ET7.HIT ? 'still' : m > B7[5].from - 500 ? 'summit' : m > B7[4].from - 200 ? 'ice' : m > B7[3].from - 200 ? 'snow' : m > B7[2].from - 200 ? 'ice' : 'frost'; };          // (level 6's, lent, till it has its own)
  play.watching = () => F1_S.seven > 0 && (F1_S.seven < L7.FREE || E7.fin > 0 || E7.moon > 0 && E7.moon < 9999) || watching();
  play.hidePauseBtn = () => F1_S.seven ? E7.fin > 0 : noPause();
  play.drawHUD = function(){ const S = F1_S, t = S.seven; hud.apply(this, arguments); if(!t) return; const a = 1 - TK.ease((t - L7.BLACK) / (L7.UP - L7.BLACK)); if(a > 0){ ctx.globalAlpha = a; ctx.fillStyle = '#000'; ctx.fillRect(0, 0, VW, VH); ctx.globalAlpha = 1; } if(t > 30 && t < 230) l2Card(t - 30); }; }
// straight to a place in it (tests, and while it's being made)
function l7Go(x){ testRun = true; beginLevel(7); const S = F1_S; S.seven = L7.FREE; for(const c of F1_C.crumbs) c.got = true; Object.assign(P, {x: x - 5, y: f1y(x) - P.h - 1, vx: 0, vy: 0}); S.moon.placed = false; S.last7 = x; camX = x - VW / 2; camY = P.y - VH * 0.55; }

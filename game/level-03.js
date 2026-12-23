// ═══ Level 3: Boots, the rough version (LEVEL_03.md) ═══
// Wanting something badly, and being given it by someone you can't see. Dusk, the same day, on the same ground carried on (level-03-land.js), so it's level 1's
// world again, F1, with S.three counting: 0 in the other levels; in this one, frames since it began.
// THE SNAPPERS (Scott's logic, 2026-12-23). They never hurt him, never trap him, and never respond to him at all: only to Moon.
//   1 when Barnes stands still, Moon taps the nearest shut one, from either side of it, and it opens
//   2 they don't respond to Barnes, whatever he's doing
//   3 Moon's tap travels: it runs on ahead down the row, opening each just before Barnes gets there, as far as a Stop Point. That opens only to a tap of its own
//   4 each snaps shut behind him, once he's clear; never on him
// "The snappers force him down the path, the path itself tries to catch him out": boulders, ditches, and
// THE PIT  he can't clear it on foot. He falls short, once, and at the bottom of it he's given the boots: "epic, as
//   though something universally important has happened": huge, and the sky answers, to the start of Immortal's own piece. l3Epic
// THE BOOTS  have no button: the longer he runs, the faster he goes, gold at his heels; stopping loses it. Then a long run, downhill, all the way to the lake
// THE FIRST HALF, before any of that, is grass and an eye-plant and one door, as the last two levels were; and THE NIGHT, after it, is level-03-night.js
//   S.boots  he has them    S.epic  frames of it    S.fails  times the pit has had him    S.flew  he's been at full tilt in them    S.lake  frames of the end
const L3 = {X: 13090, WALL: 12990, BLACK: 40, UP: 200, CARD: 130, FREE: 230, TRIES: 1, FAST: 1.1, MORE: 0.35, HILL: 0.3, BEAT: 20, wall: {x: 12980, y: -999, w: 10, h: 900, t: 'g'}};
F1.colliders.push(L3.wall);
const l3On = () => CUR && CUR.L === F1 && CUR.num === 3;
const l3Clamp = v => Math.max(0, Math.min(1, v));

// ── the snappers ── (o: how open, 0 shut to 1 wide. shut: he can't pass. sec: which stretch it's in, between two Stop Points; a Stop Point ends its own)
const L3_JAWS = (() => { let sec = 0; return F3.jaws.filter(j => Math.abs(f1y(j.x - 16) - f1y(j.x + 16)) < 14).sort((a, b) => a.x - b.x).map((j, i) => { const q = {...j, i, sec, g: f1y(j.x), o: 0, shut: true, hot: false, open: false, q: 0, c: {x: j.x - 11, y: -999, w: 22, h: j.stop ? 180 : 150, t: 'g'}}; if(j.stop) sec++; return q; }); })();
for(const j of L3_JAWS) F1.colliders.push(j.c);
const L3_EYE = F1_C.buds.find(b => b.look);
function l3Snap(j){ const S = F1_S, near = l3Clamp(1 - Math.abs(j.x - l1Mid()) / 300), v = (j.stop ? 1.3 : 1) * (0.25 + 0.75 * near); j.q = 10; MUSIC.tap('podLeaf', 0.8 * v); MUSIC.tap(['podA', 'podB', 'podC'][S.scale++ % 3], v);     // (leaves clapped together, and the hollow of the pod behind them. No notes: it's a plant)
  if(near > 0.3) burst(j.x, j.g - 20, PL_TIPS[1], 4); }
// the shut one Moon would tap: the nearest, on the side Barnes is facing if there's one there
function l3Next(){ const m = l1Mid(), y = P.y + P.h; let best = null, bd = 64; for(const j of L3_JAWS){ if(!j.shut || Math.abs(y - j.g) > 60) continue; const d = Math.abs(j.x - m) + ((j.x - m) * P.dir < 0 ? 24 : 0); if(d < bd){ best = j; bd = d; } } return best; }
function l3Tap(j){ const S = F1_S; j.open = true; S.awake.add(j.stop ? 'g' + j.i : j.sec); if(j.stop) S.awake.add(j.sec + 1).add(j.sec); S.taps++; S.scale = 0; S.tapped = null; }
function l3Rows(){ const S = F1_S, m = l1Mid(), v = P.vx, moving = Math.abs(v) > 0.3, dir = Math.sign(v), still = P.grnd && Math.abs(v) < 0.05 && !P.crouch;
  S.still = still ? S.still + 1 : 0;
  if(S.still > L3.BEAT && !S.epic && !S.lake && S.three > L3.FREE && S.moon.mode !== 'prod' && S.moon.mode !== 'fetch'){ const j = l3Next(); if(j){ S.tapped = j; F1K.moon('prod'); } }          // 1
  for(const j of L3_JAWS){ const d = j.x - m, far = Math.abs(d), over = far < 18; if(far > 900 && !j.open && j.o < 0.01){ j.c.y = l3On() ? j.g - j.c.h + 2 : -999; continue; }
    if(!j.stop && S.awake.has(j.sec) && moving && d * dir > 0 && far < 56 + Math.abs(v) * 24 && !S.epic) j.open = true;                                                                    // 3
    if(j.open && !over && (d * dir < 0 && far > 26 && moving || far > 300 || !j.stop && S.still > 30 && far > 60)) { j.open = false; if(far < 90 && moving) l3Snap(j); }                    // 4
    const want = j.open || over && !j.shut ? 1.15 : 0.03 + 0.03 * Math.sin((frame + j.i * 23) / 38), k = S.epic > EP.HUSH + 30 && S.epic < EP.SINK ? 0 : want > 1 ? 0.2 : 0.34;
    j.o += (want - j.o) * k; j.hot = j.open; if(j.q > 0) j.q--;
    if(want < 1 && j.o < 0.45 && !over) j.shut = true; if(want > 1 && j.o > 0.3) j.shut = false; j.c.y = j.shut ? j.g - j.c.h + 2 : -999; } }

const l3Leaf = hot => hot ? ['#2f6a58', '#62b08a', '#b8eeb6'] : (faLight().life || {leaf: PL_LEAF[0]}).leaf;
// one of them: a hooded jaw hung from a thorned stalk, and its other half in the turf below; he goes between
// A Stop Point is another shape, so he can tell it a long way off, and not by its colour: half as big again, on two stalks, crowned with spines, its hood
// bound shut by roots until it's tapped
const JW = {W: 68, H: 108, X: 27, G: 102}, JX = {W: 112, H: 152, X: 56, G: 146};
const l3JawArt = (n, hot, big) => faGet('jaw' + n + (hot ? 'h' : '') + (big ? 'b' : ''), () => { const J = big ? JX : JW, z = big ? 1.5 : 1, T = new Pix(J.W, J.H), o = n / 20, C = l3Leaf(hot), D = ['#0c1626', ...C], cx = J.X, G = J.G, H = (35 - 7 * Math.min(1, o)) * z, yb = Math.round(G - 20 * z - 28 * o), yr = Math.round(G - 2 - 20 * Math.max(0, 1 - o)), tip = faLight().life ? faLight().life.tips : PL_TIPS;
  for(const e of big ? [-1, 1] : [1]){ const p0 = [cx + e * (big ? 38 : 20), G + 3], p1 = [cx + e * (big ? 56 : 30), G - 98 * z], p2 = [cx + e * 2, yb - H + 2];
  for(let i = 0; i <= 90; i++){ const t = i / 90, x = (1 - t) * (1 - t) * p0[0] + 2 * t * (1 - t) * p1[0] + t * t * p2[0], y = (1 - t) * (1 - t) * p0[1] + 2 * t * (1 - t) * p1[1] + t * t * p2[1], w = t < 0.5 ? 2 : 1;
    for(let q = -w; q <= w; q++) for(let s = 0; s < 2; s++) T.set(x + q, y + s, q === w ? C[2] : q === -w ? D[0] : C[1]); if(i % (big ? 9 : 14) === 7){ T.set(x + e * (w + 1), y - 1, C[2]); T.set(x + e * (w + 2), y - 2, tip[0]); if(big) T.set(x + e * (w + 3), y - 3, tip[0]); } } }
  for(const [d, up] of [[-9, 7], [8, 6], [13, 3]]) for(let i = 0; i <= Math.abs(d); i++){ const u = i / Math.abs(d); const q = cx + (big ? 38 : 20) + d * u; T.set(q, G - up * Math.sin(u * 2.4), C[1]); T.set(q, G + 1 - up * Math.sin(u * 2.4), C[0]); }
  const lobe = (y, w, v, dark) => { for(let x = -Math.round(w); x <= Math.round(w); x++){ const u = x / Math.max(1, w), rib = Math.abs(((u * 2.6 + 9.5) % 1) - 0.5) > 0.4; T.set(cx + x, y, ramp(D, 0.5 + u * 0.22 + v * 0.3 - (rib ? 0.2 : 0) - dark, x, y)); } };
  for(let y = Math.round(yb - H); y <= yb; y++){ const v = (yb - y) / H; lobe(y, 16 * z * Math.sqrt(Math.max(0, 1 - v * v)), v, Math.abs(y - yb) < 2 ? 0.1 : 0); }
  for(let y = yr; y <= G + 3; y++){ const v = (y - yr) / Math.max(1, G + 3 - yr); lobe(y, 17 * z * (1 - 0.3 * v * v), -v * 0.6, 0.08); }
  for(let x = -Math.round(15 * z); x <= 15 * z; x++){ T.set(cx + x, yb + 1, '#6a2c48'); T.set(cx + x, yr - 1, '#6a2c48'); }                                              // the inside of the lip
  for(let i = big ? -9 : -6; i <= (big ? 9 : 6); i++){ const L = Math.round(9 * z * (1 - Math.abs(i) / (big ? 16 : 11))); for(let k = 0; k < L; k++){ const out = Math.sign(i) * k * 0.28 * o; T.set(cx + i * 2.4 + out, yb + 1 + k, tip[k > L - 3 ? 0 : 1]);
      if(k < (o > 0.5 ? L - 4 : L)) T.set(cx + i * 2.4 + 1.2 + out, yr - 1 - k, tip[k > L - 3 ? 0 : 1]); } }
  if(big){ for(let i = -4; i <= 4; i++){ const x = cx + i * 5, top = yb - H * Math.sqrt(1 - (i / 5.4) ** 2), L = 13 - Math.abs(i) * 1.6; for(let k = 0; k < L; k++){ T.set(x + i * k * 0.13, top - k, k > L - 4 ? tip[0] : C[2]); if(k < L * 0.6) T.set(x + 1 + i * k * 0.13, top - k, C[0]); } }                     // its crown
    if(n < 4) for(const e of [-1, 1]) for(let i = 0; i <= 60; i++){ const t = i / 60, x = cx + e * (26 - 52 * t), y = G - 4 - t * (H + 8) + Math.sin(t * 9) * 2; for(let q = 0; q < 3; q++) T.set(x, y + q, COL.wood[q ? 1 : 2]); if(i % 12 === 6){ T.set(x, y - 1, COL.wood[2]); T.set(x + e, y - 2, tip[1]); } } }                // and the roots that bind it
  return T.done(); });
function l3Jaw(j, part){ const J = j.stop ? JX : JW, a = l3JawArt(Math.max(0, Math.min(23, Math.round(j.o * 20))), j.hot, !!j.stop), y = j.g - J.G, x = j.x - J.X + (j.q ? j.q % 4 < 2 ? 1 : -1 : 0); if(part) ctx.drawImage(a, 0, J.G - 2, J.W, 6, x, y + J.G - 2, J.W, 6); else ctx.drawImage(a, x, y); }

// ── Moon ──
Object.assign(F1_C.moonDoes, {
  prod(M, px0, py0){ const S = F1_S, j = S.tapped, t = M.t, first = !S.taps || S.first; if(!j && t < 12){ M.bud = {}; F1K.moon('joy'); return 4; } if(j){ M.jx = j.x; M.jy = j.g - (j.stop ? 32 : 24); S.first = !S.taps; }          // out, a tap, and back: from whichever side he's on
    const e = Math.sign(M.jx - px0) || 1, k = t < 12 ? TK.ease(t / 12) : 1 - TK.ease((t - 14) / 14), tx = px0 + e * Math.min(48, Math.max(0, Math.abs(M.jx - px0) - 14)), b = TK.ease(t / 10);
    M.x = M.fx + (px0 + (tx - px0) * k - M.fx) * b; M.y = M.fy + (py0 + (M.jy - py0) * k - M.fy) * b; if(t === 12 && j){ MUSIC.tap('podOpen', 0.8); burst(M.jx - e * 12, M.jy, PL_TIPS[1], 5); l3Tap(j); if(first) S.armT = 64; }
    if(t > 28){ M.bud = {}; F1K.moon('joy'); } return 4 * e; },
  quiet(M, px0, py0){ M.x += (px0 - 1 - M.x) * 0.1; M.y += (py0 + 4 - M.y) * 0.1; return 0; },
  // he's not looking at the boots
  gaze(M, px0, py0){ M.x += (px0 + 3 - M.x) * 0.06; M.y += (py0 - 5 - M.y) * 0.06; return 4; },
});

// ── the boots ── no button. Scott: "He runs, and the longer he runs, the faster he goes, with gold at his heels... stopping feels like a loss."
function l3Boots(){ const S = F1_S, up = S.boots && !S.lake ? TK.ease((P.runT - 24) / 130) : 0, more = up > 0 ? TK.ease((P.runT - 170) / 260) : 0, moving = Math.abs(P.vx) > 0.4;
  F1.grace = S.boots ? 5 : 0;                                                      // (at this speed a jump pressed a moment late still counts: engine/player.js)
  F1.pace.run = RUN_MAX + L3.FAST * up + L3.MORE * more + more * Math.max(RN.HIGH * S.high, L3.HILL * TK.ease((l1Mid() - F3.marks.last) / 500)); S.tilt += ((moving ? up : 0) - S.tilt) * (moving ? 0.1 : 0.05); if(S.tilt > 0.8) S.flew = true;
  const dark = S.lake > 90; S.lit += ((S.boots && !dark ? 1 : 0) - S.lit) * (dark ? 0.025 : 0.05);
  S.heel.unshift([l1Mid() - P.dir * 3, P.y + P.h - 1]); if(S.heel.length > 22) S.heel.pop();
  if(S.boots && P.grnd && S.tilt > 0.25 && frame % (S.tilt > 0.7 ? 2 : 4) === 0) S.motes.push({x: l1Mid() - P.dir * 5, y: P.y + P.h - 2, vx: -P.dir * Math.random() * 0.8, vy: -0.2 - Math.random() * 0.8, t: 0, n: 20 + Math.random() * 24});
  for(const p of S.motes){ p.t++; p.x += p.vx; p.y += p.vy; p.vy *= 0.96; } S.motes = S.motes.filter(p => p.t < p.n);
  S.lead += (P.dir * (74 * S.tilt + 26 * more) - S.lead) * 0.035; }
const L3_SHOD = new WeakMap();
function l3Shod(img){ let c = L3_SHOD.get(img); if(!c){ c = document.createElement('canvas'); c.width = img.width; c.height = img.height; const g = c.getContext('2d'); g.drawImage(img, 0, 0); const top = 8 + STAND_H - 4; g.globalCompositeOperation = 'source-atop'; g.fillStyle = COL.gold[1]; g.globalAlpha = 0.72; g.fillRect(0, 0, img.width, img.height); g.globalAlpha = 1; g.globalCompositeOperation = 'source-over'; g.clearRect(0, 0, img.width, top); L3_SHOD.set(img, c); } return c; }
function l3BootsDraw(){ const S = F1_S; if(S.lit < 0.02) return; const F = playerFrame(), x = l1Mid(), y = P.y + P.h - 1, t = S.tilt;
  ctx.save(); ctx.globalCompositeOperation = 'lighter';
  if(t > 0.05) for(let i = 1; i < S.heel.length; i++){ const [ax, ay] = S.heel[i - 1], [bx, by] = S.heel[i], a = t * S.lit * (1 - i / S.heel.length); ctx.globalAlpha = a * 0.75; ctx.strokeStyle = i < 6 ? COL.gold[2] : COL.gold[1]; ctx.lineWidth = 2.6 * (1 - i / S.heel.length) + 0.4; ctx.beginPath(); ctx.moveTo(ax, ay); ctx.lineTo(bx, by); ctx.stroke(); }
  for(const p of S.motes){ ctx.globalAlpha = 0.9 * (1 - p.t / p.n); ctx.fillStyle = COL.gold[p.t < 8 ? 2 : 1]; ctx.fillRect(Math.round(p.x), Math.round(p.y), 1, 1); } ctx.restore();
  ctx.globalAlpha = S.lit; ctx.drawImage(l3Shod(F.img), F.x, F.y); ctx.globalAlpha = 1;
  glow(x, y, {size: 11 + 15 * t, colour: COL.gold[1], intensity: (0.3 + 0.35 * t) * S.lit, pulse: 0}); }

// ── the boots, given ── S.epic counts it: he sits; everything stops, and the flowers look at the ground in front of him; the view goes back till he's a speck
// under the sky; a point of gold on the far horizon, and it comes, underground, along roots nobody knew were there; a beat; then the sky answers
const EP = {HUSH: 70, BACK: 150, OUT: 330, POINT: 350, COME: 440, REACH: 670, LIGHT: 725, STARS: 740, IN: 960, HOME: 1110, STAND: 1080, SINK: 1060, END: 1190, Z: 0.2};
// (in the pit: down on its floor)
const l3InPit = () => { const q = F3.pit, m = l1Mid(); return m > q.x && m < q.x + q.w && P.y + P.h > q.y + q.d - 12; };
function l3Epic(){ const S = F1_S, down = l3InPit();
  if(down && !S.down && P.grnd){ S.down = 1; if(!S.boots){ S.fails++; S.sulk = 80; } } else if(S.down && down) S.down++; else if(!down) S.down = 0;
  if(!S.epic){ if(S.boots) return; if(S.fails >= L3.TRIES && S.down) l2Hold();                    // (he stays down)
    if(!P.grnd) return; const spent = S.fails >= L3.TRIES && S.down > 70, given = S.fails > 0 && S.idle > 1200;     // (or he's given up)
    if(!spent && !given) return; S.epic = 1; S.bx = l1Mid(); viewTo(EP.Z, {wait: EP.BACK, frames: EP.OUT - EP.BACK, x: S.bx, y: P.y + P.h, at: [0.5, 0.8], sky: 120}); S.seenBoots = !!SAVE.get('sawBoots', 0); S.roots = l3Roots(S.bx); F1K.moon('quiet'); }
  const t = ++S.epic; l2Hold(); P.dir = 1; P.runT = 0; S.sulk = S.armT = 0; if(TOUCH && K.Space) l3Skip();
  if(t > EP.HUSH && t < EP.SINK) for(const f of F1_C.flowers) if(Math.abs(f.x - S.bx) < 300) f.turn += ((f.x < S.bx + 14 ? 6 : -6) - f.turn) * 0.16;
  if(t === EP.POINT) SND.sfx('pingFar'); if(t === EP.IN) viewHome(EP.HOME - EP.IN);
  if(t === EP.LIGHT){ S.boots = true; S.lit = 1; SAVE.set('sawBoots', 1); }
  S.stars = Math.max(S.stars, TK.ease((t - EP.STARS) / 230)); if(t === EP.SINK) F1K.moon('gaze');
  if(t >= EP.END){ S.epic = 0; M3back(); } }
const M3back = () => { F1_S.moon.bud = {}; F1K.moon('joy'); };
function l3Skip(){ const S = F1_S; if(S.epic > 20 && S.seenBoots && S.epic < EP.IN){ S.epic = EP.IN; viewHome(EP.HOME - EP.IN); S.boots = true; S.lit = 1; S.stars = 1; } }
// her roots: one long one, from the far right to his feet, forking all the way; and away from him to the left, once it has reached him
function l3Roots(bx){ const R = [], y0 = x => f1y(Math.max(0, Math.min(F1.w - 1, x))), deep = x => { const d = Math.abs(x - bx), k = TK.ease(d / 130); return y0(x) + 3 + k * (62 + 24 * Math.sin(x / 83) + 12 * Math.sin(x / 31)); };
  for(const s of [1, -1]){ const main = []; for(let d = 0; d <= 1040; d += 8) main.push([bx + s * d, deep(bx + s * d)]); R.push({s, d0: 0, main: true, pts: main});
    for(let i = 0; i < 38; i++){ const d = 20 + i * 27 + hash2(i, 71 + s) * 20, n = 8 + hash2(i, 72 + s) * 20 | 0, up = hash2(i, 73 + s) < 0.4 ? -1 : 1, pts = []; let x = bx + s * d, y = deep(x), a = up * (0.35 + hash2(i, 74 + s) * 0.7);
      for(let q = 0; q <= n; q++){ if(y < y0(x) + 7) break; pts.push([x, y]); a += (hash2(i * 31 + q, 75 + s) - 0.5) * 0.55 - (up > 0 ? 0.01 : -0.02); x += -Math.cos(a) * 9 * (hash2(i, 76) < 0.8 ? 1 : -1); y += Math.sin(a) * 9; } R.push({s, d0: d, pts}); } }
  return R; }
// what the view draws back to (engine/view.js: it's the level itself): the sky's answer and the point of gold behind the land, and the light coming through it
function l3Far(cx, cy){ const S = F1_S, t = S.epic; if(!t) return;
  const front = t < EP.STARS || t > EP.STARS + 230 ? 0 : (t - EP.STARS) / 230; if(front){ const y = 128 - front * 150, g = ctx.createLinearGradient(0, y - 34, 0, y + 46); g.addColorStop(0, 'rgba(255,248,236,0)'); g.addColorStop(0.4, `rgba(255,240,206,${0.26 * (1 - front)})`); g.addColorStop(1, 'rgba(255,248,236,0)'); ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = g; ctx.fillRect(0, 0, VW, VH); ctx.restore(); }
  const hx = 268, hy = l3Line(hx, cx, cy), p = TK.ease((t - EP.POINT) / 70) * (1 - TK.ease((t - EP.LIGHT) / 120)); if(p > 0){ glow(hx, hy, {size: 4 + 10 * p, colour: COL.gold[0], intensity: 0.8 * p, pulse: 0.12}); glow(hx, hy, {size: 2.4, colour: COL.white[0], intensity: p, pulse: 0}); } }     // (on the farthest hills)
function l3Coming(){ const S = F1_S, t = S.epic; if(!t) return; const z = viewZ(), bx = S.bx, by = P.y + P.h;      // (sizes are the screen's, so they're over z)
  const run = l3Clamp((t - EP.COME) / (EP.REACH - EP.COME)), at = 1040 * (1 - run * run * (1.6 - 0.6 * run)), left = t > EP.LIGHT ? (t - EP.LIGHT) * 7 : 0, fade = 1 - TK.ease((t - EP.SINK + 60) / 90);
  if(run > 0 && fade > 0){ const path = new Path2D(); for(const R of S.roots){ const n = R.s > 0 ? (R.main ? 0 : (R.d0 - at) / 9) : (R.main ? left / 8 : (left - R.d0) / 9);
      if(R.main && R.s > 0) R.pts.forEach(([x, y], i) => { if(i * 8 < at) return; i * 8 < at + 8 ? path.moveTo(x, y) : path.lineTo(x, y); });
      else R.pts.forEach(([x, y], i) => { if(i > n) return; i ? path.lineTo(x, y) : path.moveTo(x, y); }); }
    ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.lineCap = ctx.lineJoin = 'round'; for(const [w, al, c] of [[4, 0.13, COL.gold[0]], [1.5, 0.3, COL.gold[0]], [0.55, 0.85, COL.gold[1]]]){ ctx.globalAlpha = al * fade; ctx.lineWidth = w / z; ctx.strokeStyle = c; ctx.stroke(path); } ctx.restore();
    if(run < 1){ const q = S.roots[0].pts[Math.min(130, Math.round(at / 8))]; glow(q[0], q[1], {size: 16 / z, colour: COL.gold[1], intensity: 0.8, pulse: 0}); glow(q[0], q[1], {size: 5 / z, colour: COL.white[0], intensity: 1, pulse: 0}); } }
  if(t >= EP.LIGHT){ const u = t - EP.LIGHT, flash = Math.exp(-u / 60), home = 1 - TK.ease((t - EP.HOME) / 40); glow(bx, by - 1, {size: (12 + 90 * flash) / z + 14, colour: COL.gold[1], intensity: (0.45 + 0.4 * flash) * home, pulse: 0}); glow(bx, by - 1, {size: (5 + 22 * flash) / z, colour: COL.white[0], intensity: (0.35 + 0.65 * flash) * home, pulse: 0});
    if(u < 200) for(const s of [-1, 1]){ const x = bx + s * u * 1.5 / z; if(x > camX - 130 && x < camX + VW + 130) glow(x, f1y(x), {size: 26 / z, colour: COL.gold[1], intensity: 0.5 * (1 - u / 200), pulse: 0}); } } }        // (he's lit; and it goes out across the land, both ways)

// ── the stars ── all of them, from the horizon up; and they stay (behind the clouds and the hills: field-art.js draws them)
const l3Line = (x, cx, cy) => { const L = faLight(), lift = (cy - 400) * 0.1; return Math.min(...L.layers.slice(0, 3).map(D => D.y - FA.TOP - lift * (0.6 + D.k * 3) + faTop(D, (((x + cx * D.k) % FA.W) + FA.W) % FA.W))); };
F1.sky = () => { const S = F1_S, k = S.stars * (S.lake ? 1 - nkS(NT.LIGHT, NT.DAY) : 1); if(!S.three || NT.day || NT.drawing) return; nightSky(); if(k <= 0) return; const cool = '#e4e8ff', warm = '#fff8ec', t = S.lake ? frame : S.three, [ox, oy] = NT_POLE, A = S.turn || 0, more = l3Clamp(A * 8), M = 110;
  const way = faGet('way', () => { const c = document.createElement('canvas'); c.width = (VW + 2 * M) * SCALE; c.height = (150 + 2 * M) * SCALE; const g = c.getContext('2d'); g.scale(SCALE, SCALE); g.translate(M, M); for(let i = 0; i < 330; i++){ const u = -0.12 + 1.44 * hash2(i, 81), x = u * VW * 1.1 - 10, y = 128 - u * 128 + (hash2(i, 82) - 0.5) * 34, r = 9 + hash2(i, 83) * 17, q = g.createRadialGradient(x, y, 0, x, y, r); q.addColorStop(0, `rgba(186,184,232,${0.05 * l3Clamp((u + 0.1) * 3)})`); q.addColorStop(1, 'rgba(186,184,232,0)'); g.fillStyle = q; g.fillRect(x - r, y - r, r * 2, r * 2); } return c; });
  ctx.save(); ctx.globalAlpha = l3Clamp(k * 1.6 - 0.6); ctx.save(); ctx.translate(ox, oy); ctx.rotate(-A); ctx.drawImage(way, -ox - M, -oy - M, VW + 2 * M, 150 + 2 * M); ctx.restore();
  const ca = Math.cos(A), sa = Math.sin(A), run = S.lake ? 0.009 * more * (1 - nkE(NT.DAY - 120, NT.DAY)) : 0;                                       // (turning, each leaves a little of itself behind)
  for(let i = 0; i < (more ? 620 : 260); i++){ const out = i >= 260, band = i % 3 === 0, u = hash2(i, 84), x0 = out ? ox + Math.cos(u * 6.283) * (90 + 270 * hash2(i, 86)) : u * VW, y0 = out ? oy + Math.sin(u * 6.283) * (90 + 270 * hash2(i, 86)) : band ? 128 - u * 116 + (hash2(i, 85) - 0.5) * 40 : hash2(i, 86) * 134;
    if(out && x0 > 0 && x0 < VW && y0 > 0 && y0 < 134) continue; const on = l3Clamp((k * 165 - (134 - y0)) / 16) * (out ? more : 1), x = ox + (x0 - ox) * ca + (y0 - oy) * sa, y = oy + (y0 - oy) * ca - (x0 - ox) * sa; if(on <= 0 || y < 0 || y > 150 || x < -4 || x > VW + 4) continue;
    const big = hash2(i, 87) < 0.1, X = Math.round(x * 3) / 3, Y = Math.round(y * 3) / 3; ctx.globalAlpha = on * (big ? 0.95 : 0.35 + 0.5 * hash2(i, 88)) * (0.75 + 0.25 * Math.sin(t / (22 + i % 30) + i)); ctx.fillStyle = hash2(i, 89) < 0.25 ? warm : cool; const s = big ? 1.4 : 0.9; ctx.fillRect(X, Y, s, s);
    if(run){ ctx.strokeStyle = ctx.fillStyle; ctx.lineWidth = s * 0.7; const a = ctx.globalAlpha; ctx.globalAlpha = a * 0.45; ctx.beginPath(); ctx.moveTo(X + s / 2, Y + s / 2); ctx.lineTo(X + s / 2 - (y - oy) * run, Y + s / 2 + (x - ox) * run); ctx.stroke(); ctx.globalAlpha = a; }
    if(big || on < 1 && !out){ ctx.globalAlpha *= on < 1 ? 0.8 : 0.35; const r = on < 1 ? 3 : 2; ctx.fillRect(X - r, Y + s / 3, r * 2 + s, s / 3); ctx.fillRect(X + s / 3, Y - r, s / 3, r * 2 + s); } } ctx.restore(); };

// the arrow, for a player who's stood still: on, or up out of the pit
function l3Guide(){ const S = F1_S, m = l1Mid(); if(S.epic || S.lake || S.three < L3.FREE) return null; if(l3InPit()) return S.idle > 150 ? {x: F3.pit.x + 14, y: F3.pit.y + 40} : null; if(S.idle < 480) return null; const B = F3.boxes[0]; if(!L3_EYE.pressed && m > F3.marks.eye - 60 && m < F3.marks.door) return P.y + P.h > F3.perch[1] + 10 ? {x: B[0] + B[2] / 2, y: B[1] - 14} : {x: L3_EYE.x, y: L3_EYE.g - 30}; return {x: m + 90, y: f1y(m + 90) - 30}; }        // (or the first ledge up to the plant he's walked under)

{ const play = F1.play, start = play.start, tick = play.tick, key = play.key, camx = play.camX, camy = play.camY, hud = play.drawHUD, world = play.drawWorld, front = play.drawWorldFront, fg = play.drawFG, back = play.drawBackground, guide = F1.guide, pose = F1.pose, now = F1.musicNow, noPause = play.hidePauseBtn, before = play.beforeStep, weather = play.drawWeather;
  // the world's far below where the first two levels' were by the end, and what's behind it shouldn't rise up the screen by as much: from here the hills go by at a quarter
  const high = cy => F1_S.three ? cy < 320 ? cy : 320 + (cy - 320) * 0.24 : cy;
  play.start = function(){ start.call(this); const S = F1_S, on = l3On(); F1.grace = 0; S.three = on ? 1 : 0; nightStart(); runStart(); L3.wall.y = on ? 0 : -999;
    Object.assign(S, {boots: false, epic: 0, fails: 0, down: 0, flew: false, lake: 0, sulk: 0, taps: 0, first: false, armT: 0, scale: 0, still: 0, tapped: null, awake: new Set(), tilt: 0, lit: 0, stars: 0, lead: 0, heel: [], motes: [], roots: []});
    for(const j of L3_JAWS){ Object.assign(j, {o: 0, shut: on, hot: false, open: false, q: 0}); j.c.y = on ? j.g - j.c.h + 2 : -999; } if(!on) return;
    Object.assign(S, {take: 1, show: 4, settled: 0.5, look: -1, walked: true, jumped: true, crawled: true, found: true, free2: true});
    Object.assign(LG_S, {win: 0, shove: null, support: null, earned: 0, rescue: 0, pend: null}); GM_STATE.flash = 0;
    Object.assign(F1E.R, {on: false, gone: 1, free: true, x: 8180}); F1E.E.clock = 1e6; for(const s of F1_STIRS) s.t = 99; for(const m of F1_HEAPS) m.k = 1; for(const c of F1_C.crumbs) c.got = c.x < L3.X; };
  play.tick = function(){ const S = F1_S; nightLet(); if(!S.three) return tick.call(this); S.three++; if(!S.epic && !S.lake && l1Mid() < F3.marks.snap) l2Grass(); else S.cower = 0; tick.call(this); l2Knock();
    if(S.three < L3.FREE) l2Hold(); if(S.sulk > 0) S.sulk--; if(S.armT > 0) S.armT--;
    S.arm = S.armT > 0 ? Math.min(1, S.arm + 0.08) : Math.max(0, S.arm - 0.06);
    { const q = F3.perch; LG_S.support = P.grnd && Math.abs(P.y + P.h - q[1]) < 2 && P.x + P.w > q[0] && P.x < q[0] + q[2] ? {a: q[0], b: q[0] + q[2], top: q[1]} : LG_S.shove ? LG_S.support : null; }       // (the grass on the ledge never knocks him off it)
    l3Rows(); l3Epic(); runTick(); l3Boots(); l3Lake(); };
  play.beforeStep = function(){ if(F1_S.three) return lgBeforeStep(); if(before) before.call(this); };
  play.key = function(e){ if(F1_S.three && F1_S.lake && !e.repeat && (e.code === 'Space' || e.code === 'Enter')) return nightSkip(); if(F1_S.epic && !e.repeat && (e.code === 'Space' || e.code === 'Enter')) return l3Skip(); key.call(this, e); };
  play.camX = function(){ const S = F1_S; if(!S.three) return camx.call(this); const x = l1Mid() - VW / 2 + S.lead + (S.lake ? 96 * TK.ease((S.lake - 40) / 160) : 0), at = f1Glance(); return x + (at ? (at.g.x - VW / 2 - x) * at.k : 0); };
  play.camY = function(){ return camy.call(this) + (F1_S.three ? 30 * TK.ease(F1_S.high) : 0); };                       // (on the high road he can see the low one)
  play.drawWorld = function(){ if(F1_S.three) runDraw(); world.call(this); if(F1_S.three) l3Water(); for(const j of L3_JAWS) if(j.x > camX - 60 && j.x < camX + VW + 60) l3Jaw(j); };
  play.drawWorldFront = function(){ if(F1_S.three){ l3BootsDraw(); for(const j of L3_JAWS) if(j.x > camX - 60 && j.x < camX + VW + 60) l3Jaw(j, true); } front.call(this); l3Coming(); };
  const pre = play.preDraw, top = play.drawTop; play.preDraw = function(){ nightLet(); nightHold(); if(pre) pre.call(this); }; play.drawTop = function(){ nightLet(); if(top) top.call(this); };
  play.drawBackground = function(cx, cy){ const S = F1_S, y = high(cy), now = frame; if(S.three && S.lake) frame = now + S.sky; try { nightSun(() => back.call(this, cx, y)); } finally { frame = now; } l3Far(cx, y); };
  play.drawWeather = function(){ if(weather) weather.call(this); if(F1_S.three && F1_S.lake) nightDawn(); };
  play.drawFG = function(cx, cy){ fg.call(this, cx, cy); const k = F1_S.three && !NT.day && !NT.drawing ? 0.55 * TK.ease((l1Mid() - LK.SHORE + 12000) / 11500) : 0; if(k > 0){ ctx.save(); ctx.globalCompositeOperation = 'multiply'; ctx.globalAlpha = k; ctx.fillStyle = '#5a5e9c'; ctx.fillRect(0, 0, VW, VH); ctx.restore(); } if(F1_S.three && F1_S.lake){ nightShade(); nightFlick(); nightHer(cx, cy); } };   // night, coming
  F1.guide = () => F1_S.three ? l3Guide() : guide();
  F1.musicNow = () => { const S = F1_S; return !S.three ? now() : S.lake ? nightCue() : S.epic && S.epic < EP.BACK ? S.epic > EP.HUSH - 30 ? 'still' : 'walk' : S.epic || S.boots ? S.flew ? 'view' : 'lure' : S.taps ? 'walk' : 'water'; };
  F1.pose = () => { const S = F1_S; if(!S.three) return pose(); if(S.epic) return S.epic < EP.STAND ? S.epic > 14 ? 'sit' : 'b_idle' : 'b_idle'; if(S.lake) return nightPose(); const p = pose(); if(p) return p; return P.vx === 0 && P.grnd && !P.crouch && (S.sulk > 0 || S.moon.mode === 'prod' && !S.first) ? 'b_idle' : null; };
  play.drawHUD = function(){ const S = F1_S, t = S.three; if(!t) return hud.apply(this, arguments);
    if(S.epic){ const h = Math.round(9 * Math.min(TK.ease(S.epic / 60), 1 - TK.ease((S.epic - EP.END + 50) / 50))); ctx.fillStyle = '#000'; ctx.fillRect(0, 0, VW, h); ctx.fillRect(0, VH - h, VW, h); if(S.seenBoots && S.epic < EP.IN && h > 7) pxc(TOUCH ? 'JUMP TO SKIP' : 'SPACE TO SKIP', VH - 7, FRM.help); }
    const a = 1 - TK.ease((t - L3.BLACK) / (L3.UP - L3.BLACK)); if(a > 0){ ctx.globalAlpha = a; ctx.fillStyle = '#000'; ctx.fillRect(0, 0, VW, VH); ctx.globalAlpha = 1; }
    nightHUD(); nightTagDraw();
    if(t > L3.CARD && t < L3.CARD + 200) l2Card(t - L3.CARD); };
  play.hidePauseBtn = () => F1_S.three ? F1_S.epic > 0 || F1_S.lake > NT.SIT || F1_S.three < L3.UP : noPause(); }

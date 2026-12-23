// ═══ Level 3: Boots, the rough version (LEVEL_03.md) ═══
// Wanting something badly, and being given it by someone you can't see. Dusk, the same day, on the same ground carried on (level-03-land.js), so it's level 1's
// world again, F1, with S.three counting: 0 in the other levels; in this one, frames since it began.
//   1 dusk       the two of them, walking on
//   2 one jaw    Moon leans out and prods it. It snaps. Barnes holds a hand up: stop
//   3 short row  Scott: "it's a gauntlet that Moon's prodding kicks off." Every jaw opens wide and holds (the tell); then they snap shut, one after another,
//                away ahead of him. A shut jaw is a gate. He can just beat this one on foot
//   4 long row   and not this. "It's a try fail cycle until the boots provide the answer." Too slow is shut out, never hit: "the last jaws close in his face"
//   5 the boots  "epic, as though something universally important has happened": huge, and silent, and the sky answers. l3Epic
//   6 the run    the same row, from the same place. The boots have no button: the longer he runs, the faster he goes, gold at his heels; stopping loses it
//   7 together   Barnes leans, so that Moon can reach. Longer rows, slopes, ditches to clear at a run
//   8 the lake   he skids to a stop at black water. The boots go dark. Something moves, a long way out
// The planet does nothing by itself here: it's always Moon.
//   S.boots  he has them    S.epic  frames of 5    S.fails  times the long row has shut him out    S.flew  he's been at full tilt in them    S.lake  frames of 8
const L3 = {X: 13090, WALL: 12990, BLACK: 40, UP: 200, CARD: 130, FREE: 230, TRIES: 3, FAST: 1.1, wall: {x: 12980, y: -999, w: 10, h: 900, t: 'g'}};
F1.colliders.push(L3.wall);
const l3On = () => CUR && CUR.L === F1 && CUR.num === 3;
const l3Clamp = v => Math.max(0, Math.min(1, v));

// ── the jaws ── (o: how open, 0 shut to 1 wide. shut: he can't pass)
const L3_ROWS = F3_ROWS.map(r => ({...r, s: 'calm', t: 0, won: false, armed: true, wait: 0, jaws: Array.from({length: r.n}, (_, i) => i).filter(i => !(r.skip || []).includes(i)).map(i => {
  const x = r.x + i * r.gap; return {x, i, g: f1y(x), at: r.lead + i * r.gap / r.v, o: 0.6, shut: false, hot: false, q: 0, c: {x: x - 11, y: -999, w: 22, h: 150, t: 'g'}}; })}));
for(const r of L3_ROWS) for(const j of r.jaws) F1.colliders.push(j.c);
const l3Row = id => L3_ROWS.find(r => r.id === id), l3End = r => r.jaws[r.jaws.length - 1];
const L3_NOTES = [62, 64, 66, 69, 71, 74, 76, 78, 81, 83, 86, 88, 90, 93, 95];
function l3Snap(j){ const d = j.x - l1Mid(), near = l3Clamp(1 - Math.abs(d) / 520); j.q = 10; F1_S.snaps++; MUSIC.tap('perc', 0.25 + 0.6 * near, DR.rim); MUSIC.tap('glint', 0.12 + 0.4 * near, L3_NOTES[Math.min(j.i, 14)]);     // (each a note higher than the last)
  if(near > 0.3) burst(j.x, j.g - 20, PL_TIPS[1], 4); }
// Moon prods the first of them. (wait: the first time Barnes leans over for him, the jaws give them that much longer)
function l3Prod(r){ const S = F1_S; r.s = 'prod'; r.t = 0; r.armed = false; r.wait = 0; S.row = r; F1K.moon('prod'); if(r.id === 'one' || r.id === 'lean' && !S.leant){ S.hold = r.id === 'one' ? 190 : 48; S.leant = r.id === 'lean'; r.wait = S.leant ? 56 : 0; } }
function l3Rows(){ const S = F1_S, m = l1Mid();
  for(const r of L3_ROWS){ const last = l3End(r), first = r.x;
    if(r.s === 'calm'){ if(!r.armed && m < first - 62) r.armed = true;
      if(!r.won && r.armed && !S.epic && S.three > L3.FREE && S.moon.mode !== 'prod' && P.vx >= 0 && m > first - 48 - Math.max(0, P.vx - 1.7) * 12 && m < first + 20) l3Prod(r); }
    else { r.t++;
      if(r.t === 14) SND.sfx('tell');
      if(r.s === 'prod' && m > last.x + 14 && !r.won){ r.won = true; S.won++; if(r.id !== 'one') SND.sfx('moonYes'); }
      if(r.s === 'prod' && r.t > last.at + r.wait + 24 && !(Math.abs(m - last.x) < 19 && !last.shut)){ r.s = 'shut'; r.t = 0; r.lost = !r.won && r.id !== 'one';
        if(r.lost && m > first + 20){ if(r.id === 'long' && !S.boots) S.fails++; S.sulk = S.boots ? 0 : 90; S.stop = r.id === 'long' && S.fails === 2 ? 70 : 0; } }
      if(r.s === 'shut'){ if(r.id === 'one'){ if(r.t > 60){ r.won = true; r.s = 'calm'; } } else if(r.won ? r.t > 150 : m < first - 62){ r.s = 'calm'; r.lost = false; } } }
    for(const j of r.jaws){ const over = Math.abs(m - j.x) < 18; let want, k = 0.07; j.hot = false;
      if(S.epic && S.epic < EP.SINK){ want = 0.55; k = 0.05; if(S.epic > EP.HUSH + 30) k = 0; }                                             // (all of them, stopped in mid-breath)
      else if(r.s === 'prod'){ if(r.t < 14){ want = 0.6; } else if(r.t < j.at + r.wait || over && !j.shut){ want = 1.15; k = 0.2; j.hot = true; } else { want = 0; k = 0.36; j.hot = true; if(!j.done){ j.done = true; l3Snap(j); } } }
      else if(r.s === 'shut'){ const behind = j.x < m - 12 && r.t > 40 || over && !j.shut; want = r.lost && behind ? 0.6 : 0; k = 0.05; }          // shut out: the ones behind him open again, and he can go back. The ones in front won't, while he's there
      else { want = 0.62 + 0.16 * Math.sin((frame + j.i * 23) / 38); k = 0.05; j.done = false; }
      j.o += (want - j.o) * k; if(j.q > 0) j.q--;
      if(want === 0 && j.o < 0.45 && !over) j.shut = true; if(want > 0 && j.o > 0.3) j.shut = false; j.c.y = j.shut ? j.g - 148 : -999; } } }

const l3Leaf = hot => hot ? ['#2f6a58', '#62b08a', '#b8eeb6'] : (faLight().life || {leaf: PL_LEAF[0]}).leaf;
// one of them: a hooded jaw hung from a thorned stalk, and its other half in the turf below; he goes between
const JW = {W: 68, H: 108, X: 27, G: 102};
const l3JawArt = (n, hot) => faGet('jaw' + n + (hot ? 'h' : ''), () => { const T = new Pix(JW.W, JW.H), o = n / 20, C = l3Leaf(hot), D = ['#0c1626', ...C], cx = JW.X, G = JW.G, H = 35 - 7 * Math.min(1, o), yb = Math.round(G - 20 - 28 * o), yr = Math.round(G - 2 - 20 * Math.max(0, 1 - o)), tip = faLight().life ? faLight().life.tips : PL_TIPS;
  const p0 = [cx + 20, G + 3], p1 = [cx + 30, G - 98], p2 = [cx + 2, yb - H + 2];
  for(let i = 0; i <= 90; i++){ const t = i / 90, x = (1 - t) * (1 - t) * p0[0] + 2 * t * (1 - t) * p1[0] + t * t * p2[0], y = (1 - t) * (1 - t) * p0[1] + 2 * t * (1 - t) * p1[1] + t * t * p2[1], w = t < 0.5 ? 2 : 1;
    for(let q = -w; q <= w; q++) for(let s = 0; s < 2; s++) T.set(x + q, y + s, q === w ? C[2] : q === -w ? D[0] : C[1]); if(i % 14 === 7){ T.set(x + w + 1, y - 1, C[2]); T.set(x + w + 2, y - 2, tip[0]); } }
  for(const [d, up] of [[-9, 7], [8, 6], [13, 3]]) for(let i = 0; i <= Math.abs(d); i++){ const u = i / Math.abs(d); T.set(cx + 20 + d * u, G - up * Math.sin(u * 2.4), C[1]); T.set(cx + 20 + d * u, G + 1 - up * Math.sin(u * 2.4), C[0]); }
  const lobe = (y, w, v, dark) => { for(let x = -Math.round(w); x <= Math.round(w); x++){ const u = x / Math.max(1, w), rib = Math.abs(((u * 2.6 + 9.5) % 1) - 0.5) > 0.4; T.set(cx + x, y, ramp(D, 0.5 + u * 0.22 + v * 0.3 - (rib ? 0.2 : 0) - dark, x, y)); } };
  for(let y = Math.round(yb - H); y <= yb; y++){ const v = (yb - y) / H; lobe(y, 16 * Math.sqrt(Math.max(0, 1 - v * v)), v, Math.abs(y - yb) < 2 ? 0.1 : 0); }
  for(let y = yr; y <= G + 3; y++){ const v = (y - yr) / Math.max(1, G + 3 - yr); lobe(y, 17 * (1 - 0.3 * v * v), -v * 0.6, 0.08); }
  for(let x = -15; x <= 15; x++){ T.set(cx + x, yb + 1, '#6a2c48'); T.set(cx + x, yr - 1, '#6a2c48'); }                                              // the inside of the lip
  for(let i = -6; i <= 6; i++){ const L = Math.round(9 * (1 - Math.abs(i) / 11)); for(let k = 0; k < L; k++){ const out = Math.sign(i) * k * 0.28 * o; T.set(cx + i * 2.4 + out, yb + 1 + k, tip[k > L - 3 ? 0 : 1]);
      if(k < (o > 0.5 ? L - 4 : L)) T.set(cx + i * 2.4 + 1.2 + out, yr - 1 - k, tip[k > L - 3 ? 0 : 1]); } }
  return T.done(); });
function l3Jaw(j, part){ const a = l3JawArt(Math.max(0, Math.min(23, Math.round(j.o * 20))), j.hot), y = j.g - JW.G, x = j.x - JW.X + (j.q ? j.q % 4 < 2 ? 1 : -1 : 0); if(part) ctx.drawImage(a, 0, JW.G - 2, JW.W, 6, x, y + JW.G - 2, JW.W, 6); else ctx.drawImage(a, x, y); }

// ── Moon ──
Object.assign(F1_C.moonDoes, {
  prod(M, px0, py0){ const S = F1_S, r = S.row, t = M.t, k = t < 12 ? TK.ease(t / 12) : 1 - TK.ease((t - 14) / 14), tx = Math.min(r.x - 13, px0 + 44), slow = S.hold && r.id === 'one';          // out, a prod, and back
    const y0 = py0 + Math.max(-6, Math.min(16, r.jaws[0].g - 18 - py0)) * k, e = TK.ease(t / 10);      // (from wherever he was: he can't leave one alone)
    M.x = M.fx + (px0 + (tx - px0) * k - M.fx) * e; M.y = M.fy + (y0 - M.fy) * e; if(t === 12) SND.sfx('budPeek'); if(t > (slow ? 60 : 28)){ M.bud = {}; F1K.moon('joy'); } return 4; },
  quiet(M, px0, py0){ M.x += (px0 - 1 - M.x) * 0.1; M.y += (py0 + 4 - M.y) * 0.1; return 0; },
  // he's not looking at the boots
  gaze(M, px0, py0){ M.x += (px0 + 3 - M.x) * 0.06; M.y += (py0 - 5 - M.y) * 0.06; return 4; },
});

// ── the boots ── no button. Scott: "He runs, and the longer he runs, the faster he goes, with gold at his heels... stopping feels like a loss."
function l3Boots(){ const S = F1_S, up = S.boots && !S.lake ? TK.ease((P.runT - 30) / 150) : 0, moving = Math.abs(P.vx) > 0.4;
  F1.pace.run = RUN_MAX + L3.FAST * up; S.tilt += ((moving ? up : 0) - S.tilt) * (moving ? 0.1 : 0.05); if(S.tilt > 0.8) S.flew = true;
  const dark = S.lake > 90; S.lit += ((S.boots && !dark ? 1 : 0) - S.lit) * (dark ? 0.025 : 0.05);
  S.heel.unshift([l1Mid() - P.dir * 3, P.y + P.h - 1]); if(S.heel.length > 22) S.heel.pop();
  if(S.boots && P.grnd && S.tilt > 0.25 && frame % (S.tilt > 0.7 ? 2 : 4) === 0) S.motes.push({x: l1Mid() - P.dir * 5, y: P.y + P.h - 2, vx: -P.dir * Math.random() * 0.8, vy: -0.2 - Math.random() * 0.8, t: 0, n: 20 + Math.random() * 24});
  for(const p of S.motes){ p.t++; p.x += p.vx; p.y += p.vy; p.vy *= 0.96; } S.motes = S.motes.filter(p => p.t < p.n);
  S.lead += (P.dir * 74 * S.tilt - S.lead) * 0.035; }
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
function l3Epic(){ const S = F1_S, r = l3Row('long');
  if(!S.epic){ if(S.boots || !P.grnd || S.moon.mode !== 'pack') return; const spent = S.fails >= L3.TRIES && r.s === 'shut' && r.lost && r.t > 70, given = S.fails > 0 && S.idle > 1200;     // (or he's given up)
    if(!spent && !given) return; S.epic = 1; S.bx = l1Mid(); S.seenBoots = !!SAVE.get('sawBoots', 0); S.roots = l3Roots(S.bx); F1K.moon('quiet'); }
  const t = ++S.epic; l2Hold(); P.dir = 1; P.runT = 0; S.sulk = S.stop = 0; if(TOUCH && K.Space) l3Skip();
  if(t > EP.HUSH && t < EP.SINK) for(const f of F1_C.flowers) if(Math.abs(f.x - S.bx) < 260) f.turn += ((f.x < S.bx + 14 ? 6 : -6) - f.turn) * 0.16;
  if(t === EP.POINT) SND.sfx('pingFar');
  if(t === EP.LIGHT){ S.boots = true; S.lit = 1; SAVE.set('sawBoots', 1); }
  S.stars = Math.max(S.stars, TK.ease((t - EP.STARS) / 230)); if(t === EP.SINK) F1K.moon('gaze');
  if(t >= EP.END){ S.epic = 0; r.s = 'shut'; r.lost = true; r.t = 0; for(const j of r.jaws) j.done = false; M3back(); } }
const M3back = () => { F1_S.moon.bud = {}; F1K.moon('joy'); };
function l3Skip(){ const S = F1_S; if(S.epic > 20 && S.seenBoots && S.epic < EP.IN){ S.epic = EP.IN; S.boots = true; S.lit = 1; S.stars = 1; } }
const l3Zoom = t => 1 - (1 - Math.pow(EP.Z, TK.ease((t - EP.BACK) / (EP.OUT - EP.BACK)))) * (t < EP.IN ? 1 : 0) - (t < EP.IN ? 0 : 1 - Math.pow(EP.Z, 1 - TK.ease((t - EP.IN) / (EP.HOME - EP.IN))));
// her roots: one long one, from the far right to his feet, forking all the way; and away from him to the left, once it has reached him
function l3Roots(bx){ const R = [], y0 = x => f1y(Math.max(0, Math.min(F1.w - 1, x))), deep = x => { const d = Math.abs(x - bx), k = TK.ease(d / 130); return y0(x) + 3 + k * (62 + 24 * Math.sin(x / 83) + 12 * Math.sin(x / 31)); };
  for(const s of [1, -1]){ const main = []; for(let d = 0; d <= 1040; d += 8) main.push([bx + s * d, deep(bx + s * d)]); R.push({s, d0: 0, main: true, pts: main});
    for(let i = 0; i < 38; i++){ const d = 20 + i * 27 + hash2(i, 71 + s) * 20, n = 8 + hash2(i, 72 + s) * 20 | 0, up = hash2(i, 73 + s) < 0.4 ? -1 : 1, pts = []; let x = bx + s * d, y = deep(x), a = up * (0.35 + hash2(i, 74 + s) * 0.7);
      for(let q = 0; q <= n; q++){ if(y < y0(x) + 7) break; pts.push([x, y]); a += (hash2(i * 31 + q, 75 + s) - 0.5) * 0.55 - (up > 0 ? 0.01 : -0.02); x += -Math.cos(a) * 9 * (hash2(i, 76) < 0.8 ? 1 : -1); y += Math.sin(a) * 9; } R.push({s, d0: d, pts}); } }
  return R; }
// the whole of it, seen from a long way back (drawn over the ordinary view, which it grows out of and settles back into)
function l3Wide(cx, cy){ const S = F1_S, t = S.epic, z = l3Zoom(t); if(!S.epic || t < EP.BACK || t > EP.HOME + 24) return; const a = Math.min(l3Clamp((t - EP.BACK) / 30), 1 - l3Clamp((t - EP.HOME + 14) / 34)); if(a <= 0) return;
  const k = (1 - z) / (1 - EP.Z), L = faLight(), bx = S.bx, by = P.y + P.h, sx0 = bx - cx, sy0 = by - cy, X0 = sx0 + (VW * 0.5 - sx0) * k, Y0 = sy0 + (VH * 0.8 - sy0) * k, sky = cy + (120 - cy) * k, X = x => X0 + (x - bx) * z, Y = y => Y0 + (y - by) * z;
  ctx.save(); ctx.globalAlpha = 1; if(a < 1){ ctx.globalAlpha = a; }
  const C = a < 1 ? l3Sheet() : ctx, main = ctx; if(a < 1){ C.setTransform(SCALE, 0, 0, SCALE, 0, 0); C.globalAlpha = 1; C.globalCompositeOperation = 'source-over'; ctx = C; }
  try {
    faBackground(cx, sky);
    const front = t < EP.STARS || t > EP.STARS + 230 ? 0 : (t - EP.STARS) / 230; if(front){ const y = 128 - front * 150, g = ctx.createLinearGradient(0, y - 34, 0, y + 46); g.addColorStop(0, 'rgba(255,248,236,0)'); g.addColorStop(0.4, `rgba(255,240,206,${0.26 * (1 - front)})`); g.addColorStop(1, 'rgba(255,248,236,0)'); ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = g; ctx.fillRect(0, 0, VW, VH); ctx.restore(); }     // (the sky's answer, going up)
    // the point of gold, on the farthest hills
    const hx = 268, hy = l3Line(hx, cx, sky), p = TK.ease((t - EP.POINT) / 70) * (1 - TK.ease((t - EP.LIGHT) / 120)); if(p > 0){ glow(hx, hy, {size: 4 + 10 * p, colour: COL.gold[0], intensity: 0.8 * p, pulse: 0.12}); glow(hx, hy, {size: 2.4, colour: COL.white[0], intensity: p, pulse: 0}); }
    // the land
    const land = new Path2D(), top = new Path2D(); land.moveTo(-1, VH + 2); for(let sx = -1; sx <= VW + 1; sx += 0.5){ const y = Y(f1y(bx + (sx - X0) / z)); land.lineTo(sx, y); sx < 0 ? top.moveTo(sx, y) : top.lineTo(sx, y); } land.lineTo(VW + 2, VH + 2);
    const g = ctx.createLinearGradient(0, Y0 - 6, 0, Y0 + 44); g.addColorStop(0, L.turf[3]); g.addColorStop(0.16, L.earth[1]); g.addColorStop(1, L.earth[0]); ctx.fillStyle = g; ctx.fill(land); ctx.strokeStyle = L.turf[1]; ctx.lineWidth = 0.5 + 1.6 * z; ctx.stroke(top);
    // the light, coming
    const run = l3Clamp((t - EP.COME) / (EP.REACH - EP.COME)), at = 1040 * (1 - run * run * (1.6 - 0.6 * run)), left = t > EP.LIGHT ? (t - EP.LIGHT) * 7 : 0, fade = 1 - TK.ease((t - EP.SINK + 60) / 90);
    if(run > 0 && fade > 0){ const path = new Path2D(); for(const R of S.roots){ const n = R.s > 0 ? (R.main ? 0 : (R.d0 - at) / 9) : (R.main ? left / 8 : (left - R.d0) / 9);
        if(R.main && R.s > 0) R.pts.forEach(([x, y], i) => { if(i * 8 < at) return; i * 8 < at + 8 ? path.moveTo(X(x), Y(y)) : path.lineTo(X(x), Y(y)); });
        else R.pts.forEach(([x, y], i) => { if(i > n) return; i ? path.lineTo(X(x), Y(y)) : path.moveTo(X(x), Y(y)); }); }
      ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.lineCap = ctx.lineJoin = 'round'; for(const [w, al, c] of [[4, 0.13, COL.gold[0]], [1.5, 0.3, COL.gold[0]], [0.55, 0.85, COL.gold[1]]]){ ctx.globalAlpha = al * fade; ctx.lineWidth = w; ctx.strokeStyle = c; ctx.stroke(path); } ctx.restore();
      if(run < 1){ const q = S.roots[0].pts[Math.min(130, Math.round(at / 8))]; glow(X(q[0]), Y(q[1]), {size: 16, colour: COL.gold[1], intensity: 0.8, pulse: 0}); glow(X(q[0]), Y(q[1]), {size: 5, colour: COL.white[0], intensity: 1, pulse: 0}); } }
    // what's standing on it
    ctx.save(); ctx.translate(X0, Y0); ctx.scale(z, z); ctx.translate(-bx, -by); ctx.imageSmoothingEnabled = z < 0.95; const w = VW / z / 2 + 60; for(const r of L3_ROWS) for(const j of r.jaws) if(Math.abs(j.x - bx) < w) l3Jaw(j);
    ctx.imageSmoothingEnabled = false; drawPlayer(); const M = S.moon, s = litSprite(MOON_SPR[0], F1_C.moonLit(M)); ctx.drawImage(s, M.x - s.width / 2, M.y - s.height); ctx.restore();
    // he's lit
    if(t >= EP.LIGHT){ const u = t - EP.LIGHT, flash = Math.exp(-u / 60); ctx.save(); ctx.translate(X0, Y0); glow(0, -1, {size: 12 + 90 * flash + 14 * z, colour: COL.gold[1], intensity: 0.45 + 0.4 * flash, pulse: 0}); glow(0, -1, {size: 5 + 22 * flash, colour: COL.white[0], intensity: 0.35 + 0.65 * flash, pulse: 0}); ctx.restore();
      if(u < 200) for(const s of [-1, 1]){ const x = X0 + s * u * 1.5; if(x > -30 && x < VW + 30) glow(x, Y(f1y(bx + s * u * 1.5 / z)), {size: 26, colour: COL.gold[1], intensity: 0.5 * (1 - u / 200), pulse: 0}); } }        // (and it goes out across the land, both ways)
  } finally { ctx = main; }
  if(a < 1){ ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.drawImage(C.canvas, 0, 0); } ctx.restore(); }
let l3SheetC = null; const l3Sheet = () => (l3SheetC = l3SheetC || Object.assign(document.createElement('canvas'), {width: VW * SCALE, height: VH * SCALE}).getContext('2d'));

// ── the stars ── all of them, from the horizon up; and they stay (behind the clouds and the hills: field-art.js draws them)
const l3Line = (x, cx, cy) => { const L = faLight(), lift = (cy - 400) * 0.1; return Math.min(...L.layers.slice(0, 3).map(D => D.y - FA.TOP - lift * (0.6 + D.k * 3) + faTop(D, (((x + cx * D.k) % FA.W) + FA.W) % FA.W))); };
F1.sky = () => { const k = F1_S.stars; if(!F1_S.three || k <= 0) return; const cool = '#e4e8ff', warm = '#fff8ec';
  const way = faGet('way', () => { const c = document.createElement('canvas'); c.width = VW * SCALE; c.height = 150 * SCALE; const g = c.getContext('2d'); g.scale(SCALE, SCALE); for(let i = 0; i < 220; i++){ const u = 0.22 + 0.78 * hash2(i, 81), x = u * VW * 1.1 - 10, y = 128 - u * 128 + (hash2(i, 82) - 0.5) * 34, r = 9 + hash2(i, 83) * 17, q = g.createRadialGradient(x, y, 0, x, y, r); q.addColorStop(0, `rgba(186,184,232,${0.05 * Math.min(1, (u - 0.2) * 3)})`); q.addColorStop(1, 'rgba(186,184,232,0)'); g.fillStyle = q; g.fillRect(x - r, y - r, r * 2, r * 2); } return c; });
  ctx.save(); ctx.globalAlpha = l3Clamp(k * 1.6 - 0.6); ctx.drawImage(way, 0, 0, VW, 150);
  for(let i = 0; i < 260; i++){ const band = i % 3 === 0, u = hash2(i, 84), x = u * VW, y = band ? 128 - u * 116 + (hash2(i, 85) - 0.5) * 40 : hash2(i, 86) * 134, on = l3Clamp((k * 165 - (134 - y)) / 16); if(on <= 0 || y < 0) continue;
    const big = hash2(i, 87) < 0.1, X = Math.round(x * 3) / 3, Y = Math.round(y * 3) / 3; ctx.globalAlpha = on * (big ? 0.95 : 0.35 + 0.5 * hash2(i, 88)) * (0.75 + 0.25 * Math.sin(frame / (22 + i % 30) + i)); ctx.fillStyle = hash2(i, 89) < 0.25 ? warm : cool; const s = big ? 1.4 : 0.9; ctx.fillRect(X, Y, s, s);
    if(big || on < 1){ ctx.globalAlpha *= on < 1 ? 0.8 : 0.35; const r = on < 1 ? 3 : 2; ctx.fillRect(X - r, Y + s / 3, r * 2 + s, s / 3); ctx.fillRect(X + s / 3, Y - r, s / 3, r * 2 + s); } } ctx.restore(); };

// ── the lake ──
function l3Lake(){ const S = F1_S, m = l1Mid(); if(!S.lake){ if(m < LK.SHORE - 150 || !P.grnd) return; S.lake = 1; S.skid = Math.max(1, P.vx); } const t = ++S.lake; l2Hold(); P.dir = 1;
  if(S.skid > 0.12){ S.skid *= 0.962; P.push = 2; P.pushV = S.skid; if(t % 2) FL.dust.push({x: m + 5, y: P.y + P.h - 1, vx: 0.8 * S.skid * Math.random(), vy: -0.35 * Math.random() - 0.1, t: 0, life: 24, w: 2, g: false}); }
  if(t === 130) F1K.moon('gaze'); if(t === 330) SND.sfx('call'); if(t > 470){ gameover = win = true; overAt = frame; P.vx = 0; } }
function l3Water(){ if(camX + VW < LK.SHORE) return; const S = F1_S, x0 = Math.max(LK.SHORE, Math.floor(camX)), x1 = Math.ceil(camX + VW) + 1; let a = x0; while(a < x1 && f1y(a) <= LK.Y) a++;
  for(let x = a; x < x1; x++){ const d = f1y(x) - LK.Y, k = l3Clamp(d / 40); ctx.fillStyle = '#04050e'; ctx.globalAlpha = 0.97 * Math.sqrt(k); ctx.fillRect(x, LK.Y, 1, F1.h - LK.Y); }
  ctx.globalAlpha = 1; const g = ctx.createLinearGradient(0, LK.Y, 0, LK.Y + 16); g.addColorStop(0, 'rgba(70,78,140,0.4)'); g.addColorStop(1, 'rgba(20,24,58,0)'); ctx.fillStyle = g; ctx.fillRect(a, LK.Y, x1 - a, 16); ctx.fillStyle = '#6a72a2'; ctx.fillRect(a, LK.Y, x1 - a, 1);
  for(let i = 0; i < 70; i++){ const x = LK.SHORE + 40 + hash2(i, 91) * (F3_W - LK.SHORE), y = LK.Y + 3 + hash2(i, 92) * 54, w = 1 + hash2(i, 93) * 5 * (0.6 + 0.4 * Math.sin(frame / 30 + i)); if(x < a + 6 || x > x1 || y > f1y(x) - 1 && f1y(x) < LK.Y + 40) continue; ctx.globalAlpha = (0.15 + 0.4 * hash2(i, 94)) * (0.7 + 0.3 * Math.sin(frame / 24 + i * 2)); ctx.fillStyle = '#c4cced'; ctx.fillRect(Math.round(x - w / 2), Math.round(y), Math.round(w), 1); } ctx.globalAlpha = 1;
  const u = S.lake - 320; if(u > 0) for(let i = 0; i < 4; i++){ const q = u - i * 26; if(q < 0 || q > 150) continue; const r = q * 0.62, cx = LK.SHORE + 190; ctx.globalAlpha = 0.7 * (1 - q / 150); ctx.fillStyle = '#aab4dc'; for(const s of [-1, 1]) ctx.fillRect(Math.round(cx + s * r) - 3, LK.Y - (q < 60 ? 1 : 0), 7, 1); } ctx.globalAlpha = 1; }

// the arrow, for a player who's stood still: back the way he came, if he's been shut out
function l3Guide(){ const S = F1_S, m = l1Mid(); if(S.epic || S.lake || S.three < L3.FREE) return null; const lost = L3_ROWS.find(r => r.s === 'shut' && r.lost); if(S.idle < (lost ? 200 : 480)) return null; const x = m + (lost ? -80 : 90); return {x, y: f1y(x) - 30}; }

{ const play = F1.play, start = play.start, tick = play.tick, key = play.key, camx = play.camX, hud = play.drawHUD, world = play.drawWorld, front = play.drawWorldFront, fg = play.drawFG, guide = F1.guide, pose = F1.pose, now = F1.musicNow, noPause = play.hidePauseBtn;
  play.start = function(){ start.call(this); const S = F1_S, on = l3On(); S.three = on ? 1 : 0; L3.wall.y = on ? 0 : -999;
    Object.assign(S, {boots: false, epic: 0, fails: 0, won: 0, flew: false, lake: 0, hold: 0, leant: false, sulk: 0, stop: 0, tilt: 0, lit: 0, stars: 0, lead: 0, heel: [], motes: [], snaps: 0, row: null, roots: []});
    for(const r of L3_ROWS){ Object.assign(r, {s: 'calm', t: 0, won: false, lost: false, armed: true}); for(const j of r.jaws) Object.assign(j, {o: 0.6, shut: false, hot: false, q: 0, done: false}), j.c.y = -999; } if(!on) return;
    Object.assign(S, {take: 1, show: 4, settled: 0.5, look: -1, walked: true, jumped: true, crawled: true, found: true, free2: true});
    Object.assign(F1E.R, {on: false, gone: 1, free: true, x: 8180}); F1E.E.clock = 1e6; for(const s of F1_STIRS) s.t = 99; for(const m of F1_HEAPS) m.k = 1; for(const c of F1_C.crumbs) c.got = c.x < L3.X; };
  play.tick = function(){ const S = F1_S; if(!S.three) return tick.call(this); S.three++; tick.call(this);
    if(S.three < L3.FREE) l2Hold(); if(S.hold > 0){ S.hold--; l2Hold(); } if(S.sulk > 0) S.sulk--; if(S.stop > 0) S.stop--;
    const one = l3Row('one'); S.arm = S.stop || one.s !== 'calm' && S.hold > 0 && S.hold < 96 ? Math.min(1, S.arm + 0.08) : Math.max(0, S.arm - 0.06);
    l3Rows(); l3Epic(); l3Boots(); l3Lake(); };
  play.key = function(e){ if(F1_S.epic && !e.repeat && (e.code === 'Space' || e.code === 'Enter')) return l3Skip(); key.call(this, e); };
  play.camX = function(){ const S = F1_S; if(!S.three) return camx.call(this); return l1Mid() - VW / 2 + S.lead + (S.lake ? 96 * TK.ease((S.lake - 40) / 160) : 0); };
  play.drawWorld = function(){ world.call(this); if(F1_S.three) l3Water(); for(const r of L3_ROWS) for(const j of r.jaws) if(j.x > camX - 50 && j.x < camX + VW + 40) l3Jaw(j); };
  play.drawWorldFront = function(){ if(F1_S.three){ l3BootsDraw(); for(const r of L3_ROWS) for(const j of r.jaws) if(j.x > camX - 50 && j.x < camX + VW + 40) l3Jaw(j, true); } front.call(this); };
  play.drawFG = function(cx, cy){ fg.call(this, cx, cy); const k = F1_S.three ? 0.55 * TK.ease((l1Mid() - 17600) / 2900) : 0; if(k > 0){ ctx.save(); ctx.globalCompositeOperation = 'multiply'; ctx.globalAlpha = k; ctx.fillStyle = '#5a5e9c'; ctx.fillRect(0, 0, VW, VH); ctx.restore(); } };   // night, coming
  F1.guide = () => F1_S.three ? l3Guide() : guide();
  F1.musicNow = () => { const S = F1_S; return !S.three ? now() : S.lake ? 'under' : S.epic && S.epic < EP.LIGHT ? S.epic > EP.HUSH - 30 ? 'still' : 'walk' : S.boots ? S.flew ? 'view' : 'given' : S.won || S.row ? 'walk' : 'water'; };
  F1.pose = () => { const S = F1_S; if(!S.three) return pose(); if(S.epic) return S.epic < EP.STAND ? S.epic > 14 ? 'sit' : 'b_idle' : 'b_idle'; if(S.lake) return P.vx > 0.3 ? 'reach0' : 'idle'; const p = pose(); if(p) return p; return P.vx === 0 && P.grnd && !P.crouch && (S.sulk > 0 || S.leant && S.hold > 0) ? 'b_idle' : null; };
  play.drawHUD = function(){ const S = F1_S, t = S.three; if(!t) return hud.apply(this, arguments);
    if(S.epic){ l3Wide(camX, camY); const h = Math.round(9 * Math.min(TK.ease(S.epic / 60), 1 - TK.ease((S.epic - EP.END + 50) / 50))); ctx.fillStyle = '#000'; ctx.fillRect(0, 0, VW, h); ctx.fillRect(0, VH - h, VW, h); if(S.seenBoots && S.epic < EP.IN && h > 7) pxc(TOUCH ? 'JUMP TO SKIP' : 'SPACE TO SKIP', VH - 7, FRM.help); }
    const a = 1 - TK.ease((t - L3.BLACK) / (L3.UP - L3.BLACK)); if(a > 0){ ctx.globalAlpha = a; ctx.fillStyle = '#000'; ctx.fillRect(0, 0, VW, VH); ctx.globalAlpha = 1; }
    if(t > L3.CARD && t < L3.CARD + 200) l2Card(t - L3.CARD); };
  play.hidePauseBtn = () => F1_S.three ? F1_S.epic > 0 || F1_S.three < L3.UP : noPause(); }

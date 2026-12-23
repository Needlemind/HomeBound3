// ═══ Level 3: its art ═══ (Scott, 2026-12-23: "we're on to an art pass for Level 3 before we start Level 4")
//   THE ROOTS     a knot of thick, twisting roots, each its own, heaved up on one side and down into the turf on the other. No pale tips: they read as teeth
//   THE SNAPPERS  no two alike beside each other: narrow, plump or tall, and leaning either way
//   THE PIT       a hole, with a back to it, not a gap with the sky in it: the biggest moment in the game happens at the bottom
//   THE BOULDERS  sunk in the turf, with grass grown up round them
//   THE WAY DOWN  he's coming to water, and it shows: reeds, more of them and taller; and the lake itself, far off, a pale line between the hills
const l3Down = x => l3Clamp((x - F3.marks.drops) / (F3.marks.last + 1600 - F3.marks.drops));           // how near the water is: 0 at the three drops, 1 on the last hill

// a round, tapering thing drawn along a path: at(t) its middle, r(t) half its thickness; lit from above, its bark running the way it runs
function l3Limb(T, at, r, pal, seed, keep, n = 260){ let [ax, ay] = at(0); for(let i = 1; i <= n; i++){ const t = i / n, [x, y] = at(t), dx = x - ax, dy = y - ay, d = Math.hypot(dx, dy); if(d < 0.12) continue; const nx = -dy / d, ny = dx / d, R = r(t), x1 = ax, y1 = ay; ax = x; ay = y;
    for(let j = Math.ceil(d); j > 0; j--) for(let q = -R; q <= R; q += 0.5){ const u0 = j / Math.ceil(d), X = Math.round(x1 + (x - x1) * u0 + nx * q), Y = Math.round(y1 + (y - y1) * u0 + ny * q); if(keep && !keep(X, Y)) continue; const u = q / R, up = -ny * u, bark = Math.sin(u * 5.2 + Math.sin(t * 7 + seed) * 1.6 + seed) > 0.72;
      T.set(X, Y, Math.abs(u) > 0.88 ? pal[0] : ramp(pal.slice(1), 0.46 + up * 0.42 + nx * u * 0.1 - (bark ? 0.24 : 0), X, Y)); } } }

// ── the roots ──
const L3_BARK = ['#120c16', '#281e2c', '#443444', '#66505a', '#8a7070'];
rnArchArt = w => faGet('roots' + w, () => { const M = 34, W = w + 2 * M, B = 14, under = B + RN.TALL, floor = under + RN.GAP, H = floor + 9, T = new Pix(W, H), L = faLight(), cx = W / 2, h = k => hash2(w * 3 + k, 811), keep = (X, Y) => Y < floor + 4 + (hash2(X >> 1, w) * 3 | 0) && !(Y >= under && Math.abs(X - cx) < w / 2 - 1);
  // over and down: out (how far its feet are from the gap), top (how high it goes), lean (which way its crown's pushed), a thicker foot on one side
  const root = (out, top, lean, r0, r1, k) => { const half = w / 2 + out, e = 2 / (3.3 - out * 0.05), side = h(k) < 0.5 ? -1 : 1; l3Limb(T, t => { const a = t * Math.PI, c = Math.cos(a), s = Math.sin(a), H1 = floor + 5 - top; return [cx - side * Math.sign(c) * half * Math.pow(Math.abs(c), e) + lean * s * s + Math.sin(a * 3 + k) * 2.6 * s, floor + 5 - H1 * Math.pow(s, e) + Math.sin(a * 4 + k * 2) * 2.4 * s]; }, t => (r0 + (r1 - r0) * t) * (1 + 0.5 * Math.pow(Math.abs(t * 2 - 1), 6)), L3_BARK, k, keep, 330 + w * 2); };
  for(let y = B + 16; y < under; y++){ const m = w / 2 + 4 - Math.max(0, B + 30 - y) * 0.9; for(let x = -m; x < m; x++) T.set(cx + x, y, hash2(x >> 2, y >> 2) < 0.2 ? L3_BARK[1] : L3_BARK[0]); }                                                               // the dark in the middle of it
  root(23, B + 13, 5, 4, 3, 1); root(5, under - 27, -7, 5, 3.6, 2); root(16, B + 20, -8, 6.5, 4.5, 3); root(3, under - 15, 5, 4.2, 5.4, 4); root(12, B + 8, 6, 7.5, 5.2, 5); root(5, under - 5, 0, 5.2, 4.4, 6);
  // two that wind across the rest, from a foot up over the crown
  for(const [e, k] of [[-1, 7], [1, 8]]) l3Limb(T, t => [cx + e * (w / 2 + 20 - t * (w * 0.75 + 24)), floor + 4 - Math.sin(Math.min(1, t * 1.25) * Math.PI / 2) * (RN.TALL + 9 + k) + Math.max(0, t - 0.7) * 34 + Math.sin(t * 8 + k) * 2], t => 4.2 - t * 2.4, L3_BARK, k, keep);
  // thin ones, hanging where his head would be: brown, and limp
  for(let x = -w / 2 + 5; x < w / 2 - 3; x += 6 + h(x + 90) * 7) for(let i = 0, n = 3 + h(x + 50) * 6; i < n; i++) T.set(cx + x + Math.sin(i * 0.7 + x) * 0.9, under + i, L3_BARK[i > n - 2 ? 4 : 3]);
  // moss, wherever something faces the sky; and grass on the crown
  for(let x = 2; x < W - 2; x++){ let y = 0; while(y < H && !T.get(x, y)) y++; if(y > under - 6) continue; const m = noise2ish(x, w), deep = 1 + m * 7 * (1 - (y - B) / RN.TALL); for(let d = 0; d < deep; d++) T.set(x, y + d, L.turf[d < 1 ? 1 : d < deep * 0.5 ? 2 : d < deep - 1 ? 3 : 4]); if(m > 0.45 && hash2(x, w + 1) < 0.4) for(let d = 1; d < 2 + hash2(x, 6) * 4; d++) T.set(x, y - d, L.turf[2]); }
  for(const e of [-1, 1]) for(let i = -3; i < 26; i++){ const x = Math.round(cx + e * (w / 2 + 1 + i)), n = hash2(x, w + 5) < 0.55 ? 2 + hash2(x, w + 6) * 5 : 0; if(e * (x - cx) < w / 2 + 1) continue; for(let d = 0; d < n; d++) T.set(x + (d > 3 ? e : 0), floor - d, L.turf[d > n * 0.6 ? 1 : 3]); }                       // and at its feet
  return T.done(); });
const noise2ish = (x, s) => { const f = v => { const i = Math.floor(v), u = v - i, k = u * u * (3 - 2 * u); return hash2(i, s + 60) * (1 - k) + hash2(i + 1, s + 60) * k; }; return f(x / 9) * 0.7 + f(x / 4 + 40) * 0.3; };
rnArch = a => { ctx.drawImage(rnArchArt(a.w), a.x - 34, a.g - RN.GAP - RN.TALL - 14); };
// he goes through it, not across the front of it (Scott): its right leg is drawn again over him. Stood still behind it, he shows through; and if he's come over the top, he comes down in front
const L3_LEG = {a: 1};
function rnLeg(a, y = a.g - RN.GAP - RN.TALL - 14, h = RN.TALL + RN.GAP + 23){ const cut = 34 + a.w, over = P.x + P.w > a.x + a.w - 6 && P.x < a.x + a.w + 30, art = rnArchArt(a.w); if(P.x + P.w < a.x - 34 || P.x > a.x + a.w + 34) a.top = false; else if(P.y + P.h < y + 24) a.top = true; if(a.top) return; if(over) L3_LEG.a += ((Math.abs(P.vx) < 0.2 ? 0.4 : 1) - L3_LEG.a) * 0.12;
  ctx.globalAlpha = over ? L3_LEG.a : 1; ctx.drawImage(art, cut, 0, art.width - cut, art.height, a.x + a.w, y, art.width - cut, h); ctx.globalAlpha = 1; }

// ── the boulders ── the turf comes up over their feet
const L3_FOOT = F3.stones.map(([x, w]) => ({x: x - w / 2 - 9, w: w + 18, bx: x - w / 2, bw: w}));
function l3Foot(b, only){ const y0 = f1y(b.bx + b.bw / 2) - 22, art = faGet('foot' + b.x, () => { const T = new Pix(b.w, 44), L = faLight();
    for(let i = 0; i < b.w; i++){ const x = Math.round(b.x + i), g = f1y(x) - y0, l = x - b.bx, e = Math.min(Math.abs(l), Math.abs(l - b.bw + 1)), inside = l >= 0 && l < b.bw, up = inside ? Math.max(0, 3.4 - e * 0.45) + hash2(x >> 1, 71) * 1.6 : 0, E = faTurfEnds(x);
      if(inside) for(let d = -up; d < E[2]; d++) T.set(i, g + d, L.turf[d < 1 - up ? 1 : d < E[0] ? 2 : d < E[1] ? 2 : 3]);
      const n = e < 6 ? 5 + hash2(x, 72) * 9 - e * 0.7 : hash2(x, 73) < 0.4 ? 2 + hash2(x, 74) * 4 : 0, lean = (l < b.bw / 2 ? -1 : 1) * (hash2(x, 75) < 0.75 ? 1 : -1); for(let q = 0; q < n; q++) T.set(i + (q > 3 ? lean * (q > 7 ? 2 : 1) : 0), g - up - q, L.turf[q > n * 0.7 ? 1 : q > n * 0.35 ? 2 : 3]); }
    return T.done(); }); if(!only) ctx.drawImage(art, b.x, y0); }

// ── the pit ── its back wall, painted with the ground (field-art.js: F1.backs)
F1.backs = (T, x0, y0, x1, y1) => { const p = F3.pit, L = faLight(), a = p.x - 18, b = p.x + p.w + 12; if(x1 < a || x0 > b || y1 < p.y || y0 > p.y + p.d + 8) return;
  for(let x = Math.max(a, x0); x < Math.min(b, x1); x++){ const lip = p.y + 5 + Math.round(noise2ish(x, 3) * 3), E = faTurfEnds(x + 500), mid = 1 - Math.abs(x - p.x - p.w / 2) / (p.w / 2 + 14);
    for(let y = Math.max(lip, y0); y < Math.min(p.y + p.d + 6, y1); y++){ const d = y - lip, deep = d / p.d; if(d < E[2]){ T.set(x, y, L.turf[d < 1 ? 2 : d < E[1] ? 3 : 4]); continue; }
      const cx = Math.floor(x / 19), cy = Math.floor(y / 15), px = cx * 19 + 6 + hash2(cx, cy + 300) * 7, py = cy * 15 + 5 + hash2(cy, cx + 301) * 5, r = hash2(cx, cy + 302) < 0.3 ? 2 + hash2(cx, cy + 303) * 2.4 : 0, q = r ? Math.hypot((x - px) / 1.7, y - py) / r : 9, bed = Math.sin((y + noise2ish(x, 8) * 14) / 5.5) > 0.86;
      if(q < 1){ T.set(x, y, ramp(L.stone, 0.42 - (y - py) / r * 0.16 - deep * 0.22, x, y)); continue; }
      T.set(x, y, ramp(L.earth, 0.5 - deep * 0.36 + mid * 0.1 - (bed ? 0.1 : 0) - (d < E[2] + 4 ? 0.2 : 0) + (noise2ish(x * 1.7 + y * 0.6, 12) - 0.5) * 0.16, x, y)); } }
  for(let k = 0; k < 11; k++){ const X = p.x + 2 + k * 8 + hash2(k, 310) * 5, n = 12 + hash2(k, 311) * 46; for(let i = 0; i < n; i++) T.set(X + Math.sin(i * 0.13 + k * 2) * (1 + i * 0.05), p.y + 12 + i, ramp(L.earth, 0.95 - i / n * 0.35, 0, 0)); } };                // roots, hanging down it

// ── the snappers ── the three kinds, and the Stop Point: how wide, how tall its hood
const L3_KIND = [[1, 1], [0.82, 1.2], [1.16, 0.88], [1.14, 1.12]];
l3Jaw = (j, part) => { const J = JW, k = j.stop ? 3 : [0, 1, 2, 0, 2, 1][j.i % 6], a = l3JawArt(Math.max(0, Math.min(23, Math.round(j.o * 20))), j.hot, k), flip = hash2(j.i, 41) < 0.45, y = j.g - J.G, x = j.x - J.X + (j.q ? j.q % 4 < 2 ? 1 : -1 : 0);
  ctx.save(); if(flip){ ctx.translate(2 * j.x + 1, 0); ctx.scale(-1, 1); } if(part) ctx.drawImage(a, 0, J.G - 2, J.W, 6, x, y + J.G - 2, J.W, 6); else ctx.drawImage(a, x, y); ctx.restore(); };

// ── the reeds ── tall, thin, dark: the lake's own. Harmless (LEVELS.md, level 5), so never brighter than the turf
const L3_REEDS = (() => { const out = []; for(let x = F3.marks.drops, i = 0; x < LK.SHORE - 470; i++){ const d = l3Down(x); x += (150 - 118 * d) * (0.5 + hash2(i, 900)); const X = Math.round(x), near = (q, r) => Math.abs(q - X) < r;
    if(F3.ditches.some(([a, b]) => X > a - 10 && X < b + 10) || F3.arches.some(a => X > a.x - 26 && X < a.x + a.w + 26) || F3.leaves.some(l => near(l.x, 30)) || F3.stones.some(s => near(s[0], 24)) || Math.abs(f1y(X + 8) - f1y(X - 8)) > 12) continue; out.push({x: X, g: f1y(X), k: hash2(i, 901) * 4 | 0, s: d < 0.3 ? 0 : d < 0.65 ? 1 : 2, p: hash2(i, 902) * 6}); } return out; })();
const l3ReedArt = (k, s, f) => faGet('reed' + k + s + f, () => { const W = 44, H = 74, T = new Pix(W, H), L = faLight(), n = 5 + s * 2, C = [L.turf[4], L.turf[3], L.turf[2]];
  for(let i = 0; i < n; i++){ const h = (24 + s * 11) * (0.6 + 0.55 * hash2(i, k * 7 + 920)), x0 = W / 2 + (i - n / 2) * 2.6, bend = (hash2(i, k * 7 + 921) - 0.5) * 9 + (f - 1) * 2.2, c = C[hash2(i, k + 922) * 3 | 0], head = hash2(i, k * 7 + 923) < 0.42;
    for(let q = 0; q <= h; q++){ const u = q / h, X = x0 + bend * u * u, Y = H - 3 - q; T.set(X, Y, c); if(u < 0.5 && !head) T.set(X + 1, Y, L.turf[4]); }
    if(head){ const X = x0 + bend * 0.8, Y = H - 3 - h; for(let q = 0; q < 7 + s; q++) for(let w = 0; w < 3; w++) T.set(X + w - 1, Y + 1 + q, w === 2 ? L3_BARK[1] : w ? L3_BARK[3] : L3_BARK[2]); T.set(X, Y, L3_BARK[2]); T.set(X, Y - 1, L3_BARK[2]); T.set(X, Y - 2, L3_BARK[2]); } }
  return T.done(); });
function l3Reeds(){ for(const r of L3_REEDS) if(r.x > camX - 30 && r.x < camX + VW + 30) ctx.drawImage(l3ReedArt(r.k, r.s, Math.round(1 + Math.sin(frame / 34 + r.p + r.x * 0.02))), r.x - 22, r.g - 70); }

// ── the lake, far off ── behind the nearer hills
F1.hills = (i, cx, y) => { if(!F1_S.three || i !== 2 || FA.i !== 2) return; const k = l3Down(l1Mid()) * (1 - nightDark() * 0.35) * l3Clamp(1 - F1_S.lake / 150); if(k <= 0.02) return;
  const Y = Math.round(y) - 6 - Math.round(4 * k), h = 5 + 13 * k, w = VW * (0.3 + 0.75 * k), x = VW * 0.66 - w * 0.5, C = hex(faLight().sky.at(-1)), D = hex(faLight().sky.at(-2)); ctx.save();
  // its shape: long, thin at both ends, its near bank lost behind the trees
  ctx.beginPath(); ctx.moveTo(x, Y); ctx.lineTo(x + w, Y); for(let q = 24; q >= 0; q--) ctx.lineTo(x + w * q / 24, Y + h * Math.pow(Math.sin(q / 24 * Math.PI), 0.55)); ctx.closePath();
  const g = ctx.createLinearGradient(0, Y, 0, Y + h); g.addColorStop(0, `rgba(${C},0.95)`); g.addColorStop(0.35, `rgba(${D},0.85)`); g.addColorStop(1, `rgba(${D},0.35)`); ctx.globalAlpha = Math.min(1, k * 1.4); ctx.fillStyle = g; ctx.fill();
  for(let j = 0; j < 16; j++){ const u = 0.12 + 0.76 * hash2(j, 930), a = Math.max(0, Math.sin(frame / 40 + j * 2.1)); ctx.globalAlpha = k * a * 0.8; ctx.fillStyle = '#f4dcd8'; ctx.fillRect(Math.round(x + u * w), Y + 1 + Math.round(hash2(j, 932) * h * 0.6), 3 + hash2(j, 931) * 8, 1); } ctx.restore(); };

// all of it painted a piece a frame from the moment the level starts, so nothing's painted in the middle of the run
const L3_WARM = [...[...new Set(F3.arches.map(a => a.w))].map(w => () => rnArchArt(w)), ...L3_FOOT.map(b => () => l3Foot(b, true)), ...[0, 1, 2, 3].flatMap(k => [false, true].flatMap(hot => Array.from({length: 24}, (_, n) => () => l3JawArt(n, hot, k)))), ...[0, 1, 2, 3].flatMap(k => [0, 1, 2].flatMap(s => [0, 1, 2].map(f => () => l3ReedArt(k, s, f))))];
let l3Warm = 0;
const l3RunDraw = runDraw; runDraw = () => { if(FA.i === 2 && l3Warm < L3_WARM.length) L3_WARM[l3Warm++](); l3Reeds(); l3RunDraw(); };
{ const front = F1.play.drawWorldFront; F1.play.drawWorldFront = function(){ if(F1_S.three) for(const b of L3_FOOT) if(b.x > camX - 80 && b.x < camX + VW + 20) l3Foot(b); front.call(this); if(F1_S.three) for(const a of RN_ARCH) if(rnSee(a.x)) rnLeg(a); }; }

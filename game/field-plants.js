// ═══ The Field's plants and stones, painted (LEVEL_01.md: The art pass) ═══
// Scott, 2026-12-22: "let's get to the plant life and the rocks (those rocks really need to stick to the ground...)".
// How they behave is still field-kit.js, field-seek.js, field-echo.js and study-grass.js; this is only how level 1 has them look. Each of
// those asks LEVEL.art for a painter first, and falls back on its own rough drawing (the Playground's studies, which have no art).
// Everything's drawn from the hour's own colours (field-art.js, F1_LIGHTS): leaves from `turf`, and three more:
//   wood [dark, mid, light, sunlit]: creepers, roots, thorns     pale [shade, petal, lit]: eye-plants' petals     head [shade, petal, lit]: Turners

Object.assign(F1_LIGHTS[0], {wood: ['#231710', '#4c3222', '#7a5434', '#b98f5c'], pale: ['#a9b88e', '#e6ecc6', '#fffef2'], head: ['#a8964a', '#ecdc7c', '#fcf6bc']});
Object.assign(F1_LIGHTS[1], {wood: ['#231420', '#50302e', '#86503a', '#eba868'], pale: ['#a8746a', '#ecc498', '#ffeac6'], head: ['#96584a', '#eeb878', '#ffe0a8']});
Object.assign(F1_LIGHTS[2], {wood: ['#0b0d1c', '#1f2138', '#3a3e5a', '#747c9c'], pale: ['#56668a', '#94a4bc', '#ccd6e4'], head: ['#565e80', '#a4a68e', '#d6d6b8']});

const FP = {}; F1.art = FP;
const fpDot = (c, x, y, w = 1, h = 1) => { ctx.fillStyle = c; ctx.fillRect(Math.round(x), Math.round(y), w, h); };

// a woody length, thick to thin, along at(u): dark underneath, ringed, lit down the sun's side, thorned
function fpTwig(at, w0, w1, seed, {thorn = 0.5, tip = 1, grow = 0} = {}){ const W = faLight().wood, S = faLight().side; let len = 0, [px, py] = at(0); for(let i = 1; i <= 8; i++){ const [x, y] = at(i / 8 * tip); len += Math.hypot(x - px, y - py); px = x; py = y; }
  const n = Math.max(4, Math.ceil(len * 1.15)), P0 = []; for(let i = 0; i <= n; i++){ const u = i / n; P0.push([...at(u * tip), (w0 + (w1 - w0) * u) * (grow ? Math.min(1, 0.3 + u * grow) : 1)]); }
  for(const [x, y, w] of P0) fpDot(W[0], x - w / 2 - 0.5, y - w / 2 - 0.5, Math.round(w) + 1, Math.round(w) + 1);
  P0.forEach(([x, y, w], i) => { const ring = i % 9 === 4; fpDot(W[ring ? 0 : 1], x - w / 2, y - w / 2, Math.max(1, Math.round(w)), Math.max(1, Math.round(w))); if(!ring && w > 1.4) fpDot(W[3], S > 0 ? x + w / 2 - 1 : x - w / 2, y - w / 2);
    if(i % 9 === 7 && i < n - 3 && hash2(i, seed) < thorn){ const s = hash2(i, seed + 1) < 0.5 ? -1 : 1; fpDot(W[1], x + s * (w / 2 + 0.6) - (s < 0 ? 1 : 0), y - 1); fpDot(W[2], x + s * (w / 2 + 1.6) - (s < 0 ? 1 : 0), y - 2); } });
  return P0[n]; }
// a long leaf, from (x, y), out to dx and arching over: a spine and a lit edge
function fpLeaf(x, y, dx, up, c0, c1){ const n = Math.max(Math.abs(dx), up) + 2; for(let i = 0; i <= n; i++){ const u = i / n, X = x + dx * u, Y = y - up * Math.sin(u * 2.3) * 1.1, w = Math.sin(Math.min(1, u * 1.25 + 0.15) * Math.PI) * 1.9; if(w > 0.6) fpDot(c0, X, Y + 1, 1, Math.ceil(w)); fpDot(c1, X, Y); } }

// ── the eye-plant ── a flower that looks: sepals for lids, a ring of pale petals, a dark seed that turns. "Undeniably plant-based."
function fpEye(look, blink){ return faGet('eye' + look + blink, () => { const L = faLight(), T = new Pix(25, 23), cx = 12, cy = 12, S = L.side, G = L.turf;
  for(const [a, n] of [[-1.57, 11], [-0.8, 12], [-2.34, 12], [-0.05, 11.5], [3.19, 11.5], [0.75, 10], [2.39, 10]]) for(let i = 3; i < n; i += 0.5){ const c = a + (Math.cos(a) >= 0 ? -1 : 1) * Math.pow(i / 10, 3) * 0.9, w = i > n - 1.5 ? 0 : i > n - 3 ? 1 : 2, X = cx + Math.cos(c) * i, Y = cy + Math.sin(c) * i;   // the sepals, their tips curling
    for(let q = -w; q <= w; q += 0.5) T.set(X - Math.sin(c) * q, Y + Math.cos(c) * q, G[q * S > 0.6 || i > n - 1.6 ? 1 : i > n - 3 ? 2 : 3]); }
  for(let y = -7; y <= 7; y++) for(let x = -7; x <= 7; x++){ const d = Math.hypot(x, y * 1.04); if(d > 6.5) continue; T.set(cx + x, cy + y, d > 5.7 ? G[4] : ramp([G[4], G[3], G[2], G[1]], 0.5 + x * S * 0.055 - y * 0.075, x, y));
    const e = Math.hypot(x / 5, (y - 0.3) / (blink ? 0.7 : 3.9)); if(e > 1) continue; if(blink){ T.set(cx + x, cy + y, G[4]); continue; }
    const petal = (Math.atan2(y, x) / Math.PI * 6 + 12) % 1; T.set(cx + x, cy + y, L.pale[y < -2 ? 0 : petal < 0.22 && e > 0.45 ? 0 : x * S + -y > 1 ? 2 : 1]); }
  if(!blink){ const X = cx + Math.round(look * 1.8), Y = cy; for(let y = -2; y <= 2; y++) for(let x = -2; x <= 2; x++){ const d = x * x + y * y; if(d < 6) T.set(X + x, Y + y, d > 3 ? L.wood[2] : L.wood[0]); } T.set(X + (S > 0 ? 1 : -1), Y - 1, L.pale[2]); }
  else for(const x of [-4, -2, 0, 2, 4]) T.set(cx + x, cy + 2, G[1]);                                       // shut: lashes, which are only stamens
  return T.done(); }); }
FP.bud = (b, quiver) => { const L = faLight(), G = L.turf, u = b.up ?? 1; if(u < 0.05) return; const x = Math.round(b.x), rise = Math.round((b.rise || 0) * u), y = b.g - 1 - rise + Math.round((1 - u) * 9), o = b.open, S = L.side;
  ctx.save(); ctx.beginPath(); ctx.rect(x - 18, b.g - 44, 36, 45); ctx.clip();
  for(const [d, n, c] of [[-9, 4, 4], [9, 4, 4], [-6, 7, 3], [6, 7, 3], [-11, 2, 3], [11, 2, 3]]) fpLeaf(x, b.g - 1, d, n * (b.bare ? 0.6 : 1), G[c], G[d * S > 0 ? c - 2 : c - 1]);                             // broad leaves round its foot
  fpDot(L.wood[0], x - 6, b.g - 1, 13, 2); fpDot(L.wood[1], x - 5, b.g - 2, 11, 2); fpDot(L.wood[2], x - 3, b.g - 3, 7, 1); fpDot(L.wood[3], S > 0 ? x + 1 : x - 3, b.g - 3, 3, 1);                                                    // the root-knot it sits on
  if(rise > 3){ const sway = Math.sin(frame / 34 + b.x) * 0.9, e = y - 5, top = e + 5, n = b.g - 3 - top; for(let i = 0; i <= n; i++){ const k = i / Math.max(1, n), X = x + Math.sin(k * 3.1) * 1.6 + sway * (1 - k); fpDot(G[4], X - 1, top + i, 3, 1); fpDot(G[2], X, top + i); fpDot(G[1], X + (S > 0 ? 1 : -1), top + i); }
    if(rise > 9){ fpLeaf(x, b.g - 8, 6, 3, G[3], G[1]); fpLeaf(x, b.g - 6, -6, 3, G[3], G[2]); }
    ctx.drawImage(fpEye(Math.max(-1, Math.min(1, Math.round((b.look || 0) * 1.5))), b.blink ? 1 : 0), Math.round(x + sway) - 12, e - 12); }
  else if(!b.bare){ const w = 3.5 + o * 5 - b.shy, h = 8 - o * 4.5 + b.shy;                                    // a closed bud, or, once it's pressed, a flower lying open
    for(const i of [-1, 1]) for(let q = 0; q <= 10; q++){ const k = q / 10, X = x + i * w * Math.sin(k * 1.7) + quiver * k, Y = y - 2 - h * k, t = Math.round(3 * Math.sin(Math.PI * Math.min(1, k + 0.12))) + 1; fpDot(o > 0.5 ? L.pale[i * S > 0 ? 1 : 0] : G[i * S > 0 ? 2 : 3], i > 0 ? X - t + 1 : X, Y, t, 1); fpDot(o > 0.5 ? L.pale[2] : G[1], X, Y); }
    fpDot(o > 0.5 ? COL.cold[2] : G[2], x - 2, y - 5 + o, 5, 3); fpDot(COL.cold[1], x, y - 6 + o * 2); }
  if(b.bare){ const up = frame % 40 < 20 ? 1 : 0; fpDot(G[4], x - 5, b.g - 4, 11, 2); fpDot(COL.cold[1], x - 4, b.g - 6 - up, 9, 3 + up); fpDot(COL.cold[2], x - 3, b.g - 7 - up, 7, 3); fpDot('#ffffff', x - 2, b.g - 7 - up, 5, 1); }   // the button, uncovered: pale, and a little proud
  ctx.restore(); };

// ── brown creepers, and the great legs of them that take the ship ──
FP.stick = (x0, g, bx, by, tx, ty) => { fpTwig(u => [(1 - u) * (1 - u) * x0 + 2 * u * (1 - u) * bx + u * u * tx, (1 - u) * (1 - u) * g + 2 * u * (1 - u) * by + u * u * ty], 3.6, 1.6, x0);
  const W = faLight().wood; for(const d of [-3, 3]){ fpDot(W[1], x0 + d - 1, g - 1, 3, 2); fpDot(W[2], x0 + d, g - 2); } fpDot(W[2], tx - 1, ty - 1, 3, 2); fpDot(W[3], tx, ty - 2); };                          // its roots, and the knuckle at its end
FP.leg = (at, p, w) => { const [x, y] = fpTwig(at, w * 1.35, w * 0.6, 7, {tip: p, thorn: 0.8}); return [x, y]; };
FP.vine = v => { const h = 24 * v.k, tw = hash2(frame >> 5, v.x) < 0.2 ? Math.sin(frame * 1.3) : 0; fpTwig(t => [v.x + Math.sin(t * 3.4 + v.x) * 4 * t + tw * t, v.g + 1 - h * t], 3, 1, v.x); };
// ── a door's roots: plaited, gripping the ground, drawing back up ──
FP.gate = g => { if(g.k >= 1) return; const h = g.h * (1 - g.k) + 4, W = faLight().wood; for(const r of [0, 1, 2, 3]) fpTwig(u => [g.x + 4 + Math.sin(u * (3.4 + r * 0.8) + r * 1.9 + g.x) * (5.6 + u * 1.4) + (r - 1.5) * 1.5 * u, g.y - 4 + [5, 0, 3, 7][r] * (1 - u) + h * u], 3 - (r & 1) * 0.6, 1.6 + (r & 1) * 0.5, g.x + r, {thorn: 0.5, grow: 6});
  if(g.k < 0.05) for(let i = -3; i <= 3; i++){ const X = g.x + 4 + i * 3, n = 3 - Math.abs(i) * 0.7; for(let q = 0; q < n; q++) fpDot(W[i * faLight().side > 0 ? 2 : 1], X + Math.sign(i) * q * 0.6, g.y + g.h - q, 2, 1); } };

// ── Turners ── round faces of petals on thin stems, turned to whoever they're watching
const fpFace = way => faGet('turner' + way, () => { const L = faLight(), T = new Pix(13, 13), S = L.side; for(let k = 0; k < 11; k++){ const a = k / 11 * 6.283; for(let i = 1.5; i < 5; i += 0.4){ const X = 6 + way * 0.5 + Math.cos(a) * i * (1 - Math.abs(way) * 0.13), Y = 6 + Math.sin(a) * i; T.set(X, Y, L.head[i > 4.4 && k % 2 ? 0 : Math.cos(a) * S - Math.sin(a) > 0.2 ? 2 : 1]); } }
  for(let y = -2; y <= 2; y++) for(let x = -2; x <= 2; x++) if(x * x + y * y < 5) T.set(6 + way * 1.4 + x, 6 + y, L.wood[x * S - y > 1 ? 2 : x * x + y * y > 3 ? 1 : 0]); return T.done(); });
FP.flower = f => { const L = faLight(), G = L.turf, g = f.g, h = 15 + (hash2(f.x, 2) * 8 | 0), top = g - h, sway = Math.sin(frame / 46 + f.x) * 0.7, S = L.side;
  for(let y = 0; y < h; y++){ const k = 1 - y / h, X = f.x + (f.turn + sway) * k * k; fpDot(G[3], X, top + y); if(y % 3) fpDot(G[2], X + (S > 0 ? 0 : -1), top + y); }
  fpLeaf(f.x, g - 3, 6, 3, G[3], G[1]); fpLeaf(f.x, g - 5, -5, 3, G[4], G[2]);
  ctx.drawImage(fpFace(Math.max(-1, Math.min(1, Math.round(f.turn / 2.2)))), Math.round(f.x + f.turn + sway) - 6, top - 7); };

// ── Snappers ── two toothed leaves on a stalk, breathing
FP.snapper = j => { const L = faLight(), G = L.turf, S = L.side, hy = j.g - 18, a = 0.32 + 0.22 * Math.sin((frame + j.s) / 38), f = l1Mid() >= j.x ? 1 : -1, bend = i => Math.sin(i / 18 * 3) * -2.2 * f;
  for(const [d, n] of [[-9, 5], [9, 5], [-6, 8], [6, 8]]) fpLeaf(j.x, j.g, d, n, G[4], G[d * S > 0 ? 2 : 3]);
  for(let i = 0; i <= 18; i++){ fpDot(G[4], j.x + bend(i) - 1, j.g - i, 3, 1); fpDot(G[2], j.x + bend(i), j.g - i); }
  for(const s of [1, -1]) for(let k = 0; k <= 15; k++){ const b = Math.sin(Math.min(1, k / 15 * 0.86 + 0.14) * Math.PI) * 4.6, c = s * a * 1.15, X = j.x + bend(18) + f * Math.cos(c) * k, Y = hy - Math.sin(c) * k;       // each jaw a fat leaf: plum within, green without
    for(let q = 0; q <= b; q++) fpDot(q === 0 ? FP.plum[FA.i][1] : q < 2 ? FP.plum[FA.i][0] : s > 0 && q > b - 1 ? G[1] : q > b - 1 ? G[4] : G[s > 0 ? 2 : 3], X, Y - s * q);
    if(k > 3 && k < 15 && k % 3 === 0){ fpDot(L.pale[1], X, Y + s); fpDot(L.pale[2], X, Y + s * 2); } } };
FP.plum = [['#7c2c4c', '#a84468'], ['#64243e', '#a04452'], ['#2c1a3c', '#4a2c56']];

// ── the tall grass ── each blade bent along its length, lit at the tip; a few in seed
FP.blades = (m, front) => { const G = faLight().turf, H = faLight().head; for(const b of m.blades){ if(b.front !== front || b.x < camX - 20 || b.x > camX + VW + 20) continue; const g = grAt(m, b.x), h = b.h + 3, tall = hash2(b.x, 17), n = Math.round(h * (tall > 0.86 ? 1.3 : 1)), dark = front ? 0 : 1;
    for(let i = 0; i <= n; i += 2){ const u = i / n, X = b.x + b.lean * u * u * 1.1 + (hash2(b.x, 19) - 0.5) * 4 * u * u, Y = g - i + Math.abs(b.lean) * 0.5 * u * u, c = b.hit ? COL.blue[0] : G[Math.min(4, (u > 0.72 ? 1 : u > 0.38 ? 2 : 3) + dark)]; fpDot(c, X, Y - 1, u < 0.3 && front ? 2 : 1, 2); }
    if(tall > 0.86 && !b.hit){ const X = b.x + b.lean * 1.1 + (hash2(b.x, 19) - 0.5) * 4, Y = g - n + Math.abs(b.lean) * 0.5; fpDot(G[1], X, Y - 3, 1, 4); fpDot(H[1 + dark - dark], X + 1, Y - 3, 1, 3); } } };

// ── the rocks that turn to watch him ── sunk in the turf, whatever the slope, with grass grown up round them
FP.rock = r => { const L = faLight(), G = L.turf, w = r.small ? 22 : 32, h = r.small ? 17 : 25, x0 = r.x - (w >> 1), gy = x => { const g = f1y(x); return Math.abs(g - r.g) < 12 ? g : r.g; }, low = Math.max(gy(x0 + 3), gy(x0 + w - 4)), y0 = low + 3 - h;
  ctx.drawImage(faGet('rock' + w + '/' + (r.x % 3), () => fpStone(w, h, r.x % 3)), x0, y0);
  const cx = r.x + (r.turn || 0) * w * 0.27, n = Math.round(h * 0.5); for(let i = 0; i < n; i++){ const X = Math.round(cx + Math.sin(i / n * 3.1) * (r.turn || 0) * 2), wide = i > 1 && i < n - 2 ? 2 : 1; fpDot(L.stone[3], X + wide, y0 + 5 + i); fpDot(ramp([L.stone[0], '#000000'], 0.5), X, y0 + 5 + i, wide, 1); }   // its cleft, sliding round to keep him in sight
  for(let x = x0 - 3; x < x0 + w + 3; x++){ const g = gy(x), e = Math.min(x - x0 + 3, x0 + w + 2 - x), up = (hash2(x, 41) * 3 | 0) + (e < 8 ? hash2(x, 42) * 6 | 0 : 0); fpDot(G[0], x, g); fpDot(G[1], x, g + 1, 1, 2); fpDot(G[2], x, g + 3, 1, Math.max(1, low + 4 - g));
    if(hash2(x, 43) < (e < 8 ? 0.7 : 0.3)) for(let i = 1; i <= up; i++) fpDot(G[i > up - 1 ? 1 : i > up / 2 ? 2 : 3], x + (i > 3 ? (hash2(x, 44) < 0.5 ? -1 : 1) : 0), g - i); } };
function fpStone(w, h, seed){ const L = faLight(), T = new Pix(w, h), S = L.side, top = x => { const u = (x + 0.5 - w / 2) / (w / 2), a = Math.pow(Math.abs(u), 2.6); return Math.round((1 - Math.sqrt(Math.max(0, 1 - a))) * h * 0.92 + (faFacet(x * 1.6 + seed * 50, 3)[0] - 0.5) * 3.4 * (1 - a) + (seed - 1) * u * 2.2); };
  const Y = Array.from({length: w}, (_, x) => Math.max(0, top(x) - top(w >> 1)));
  for(let x = 0; x < w; x++) for(let y = Y[x]; y < h; y++){ const d = y - Y[x], u = (x - w / 2) / (w / 2), moss = 2 + faFringe(x + seed * 9, 5, 5, 60 + seed); if(d < moss && Math.abs(u) < 0.78){ T.set(x, y, L.turf[d < 1 ? 0 : d < moss * 0.45 ? 1 : d < moss * 0.8 ? 2 : 4]); continue; }
    const [id, edge, ox, oy] = faFacet(x * 1.25 + seed * 70, y * 1.1 + seed * 30), crack = edge < 0.9; T.set(x, y, d < 1 && Math.abs(u) > 0.78 ? L.stone[u * S > 0 ? 3 : 1] : ramp(L.stone, 0.56 + u * S * 0.24 - y / h * 0.3 + (id - 0.5) * 0.3 + (ox * S - oy) * 0.12 - (crack ? 0.28 : 0), x, y)); }
  return T.done(); }

// ── Barnes's arm, as he pokes: [its edge, sleeve, glove, glove lit], in the hour's light ──
FP.arm = () => [['#262c3c', '#a8b2c4', '#a0662a', '#cd8a3c'], ['#2c2032', '#c49a94', '#9a5628', '#e09a50'], ['#141a34', '#6474a0', '#5a4650', '#8a7070']][FA.i];
// ── light on the turned earth ──
FP.soil = () => faLight().earth;

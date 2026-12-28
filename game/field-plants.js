// ═══ The Field's plants and boulders, in the light of the hour (LEVEL_01.md: The art pass) ═══
// Scott, 2026-12-22: the plants keep the simple shapes they had ("I also preferred the previous version of all plant life"); only their colours
// change with the hour. "The one concession I will make is that I liked the newer eyeball plant visual."
// So the old drawing code runs as it is, in every level and study, and level 1 lends it other colours while it draws (faInLight).
// The eye-plant is painted here, from the hour's turf and:  wood [dark, mid, light, sunlit]   pale [shade, petal, lit]

Object.assign(F1_LIGHTS[0], {wood: ['#231710', '#4c3222', '#7a5434', '#b98f5c'], pale: ['#a9b88e', '#e6ecc6', '#fffef2']});
Object.assign(F1_LIGHTS[1], {wood: ['#231420', '#50302e', '#86503a', '#eba868'], pale: ['#a8746a', '#ecc498', '#ffeac6'],
  life: {leaf: ['#2c3a30', '#54683a', '#a0984a'], wood: ['#2a1620', '#54302c', '#70423a'], head: '#f0b878', tips: ['#ffe2b0', '#f6d2ac'], arm: ['#2c2032', '#c49a94', '#9a5628', '#e09a50']}});
Object.assign(F1_LIGHTS[2], {wood: ['#0b0d1c', '#1f2138', '#3a3e5a', '#747c9c'], pale: ['#56668a', '#94a4bc', '#ccd6e4'],
  life: {leaf: ['#14303e', '#28505a', '#4c7a80'], wood: ['#12142a', '#30344e', '#40455f'], head: '#a4a68e', tips: ['#ccceb4', '#aab4c6'], arm: ['#141a34', '#6474a0', '#5a4650', '#8a7070']}});   // (the morning has none: they're as they were)

const FP = {}; F1.art = FP;
// draw(), with the plants' shared colours swapped for the hour's, and put back after
function faInLight(draw){ const C = faLight().life; if(!C) return draw();
  const lent = [[PL_LEAF[0], C.leaf], [COL.wood, C.wood], [PL_HEAD, [C.head]], [PL_TIPS, C.tips], [PL_ARM, C.arm]], own = lent.map(([a]) => a.slice());
  for(const [a, c] of lent) c.forEach((v, i) => { a[i] = v; });
  try { draw(); } finally { lent.forEach(([a], k) => own[k].forEach((v, i) => { a[i] = v; })); } }
{ const play = F1.play; for(const k of ['drawWorld', 'drawWorldFront']){ const was = play[k]; play[k] = function(){ faInLight(() => was.call(this)); }; } }

const fpDot = (c, x, y, w = 1, h = 1) => { ctx.fillStyle = c; ctx.fillRect(Math.round(x), Math.round(y), w, h); };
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
  if(F6.hasBud && F6.hasBud(b)) l6Knob(x); else fpDot(L.wood[0], x - 6, b.g - 1, 13, 2); if(!(F6.hasBud && F6.hasBud(b))){ fpDot(L.wood[1], x - 5, b.g - 2, 11, 2); fpDot(L.wood[2], x - 3, b.g - 3, 7, 1); fpDot(L.wood[3], S > 0 ? x + 1 : x - 3, b.g - 3, 3, 1); }                                                    // the root-knot it sits on
  if(rise > 3){ const sway = Math.sin(frame / 34 + b.x) * 0.9, e = y - 5, top = e + 5, n = b.g - 3 - top; for(let i = 0; i <= n; i++){ const k = i / Math.max(1, n), X = x + Math.sin(k * 3.1) * 1.6 + sway * (1 - k); fpDot(G[4], X - 1, top + i, 3, 1); fpDot(G[2], X, top + i); fpDot(G[1], X + (S > 0 ? 1 : -1), top + i); }
    if(rise > 9){ fpLeaf(x, b.g - 8, 6, 3, G[3], G[1]); fpLeaf(x, b.g - 6, -6, 3, G[3], G[2]); }
    ctx.drawImage(fpEye(Math.max(-1, Math.min(1, Math.round((b.look || 0) * 1.5))), b.blink ? 1 : 0), Math.round(x + sway) - 12, e - 12); }
  else if(!b.bare){ const w = 3.5 + o * 5 - b.shy, h = 8 - o * 4.5 + b.shy;                                    // a closed bud, or, once it's pressed, a flower lying open
    for(const i of [-1, 1]) for(let q = 0; q <= 10; q++){ const k = q / 10, X = x + i * w * Math.sin(k * 1.7) + quiver * k, Y = y - 2 - h * k, t = Math.round(3 * Math.sin(Math.PI * Math.min(1, k + 0.12))) + 1; fpDot(o > 0.5 ? L.pale[i * S > 0 ? 1 : 0] : G[i * S > 0 ? 2 : 3], i > 0 ? X - t + 1 : X, Y, t, 1); fpDot(o > 0.5 ? L.pale[2] : G[1], X, Y); }
    fpDot(o > 0.5 ? COL.cold[2] : G[2], x - 2, y - 5 + o, 5, 3); fpDot(COL.cold[1], x, y - 6 + o * 2); }
  if(b.bare){ const up = frame % 40 < 20 ? 1 : 0; fpDot(G[4], x - 5, b.g - 4, 11, 2); fpDot(COL.cold[1], x - 4, b.g - 6 - up, 9, 3 + up); fpDot(COL.cold[2], x - 3, b.g - 7 - up, 7, 3); fpDot('#ffffff', x - 2, b.g - 7 - up, 5, 1); }   // the button, uncovered: pale, and a little proud
  ctx.restore(); };

// ── the boulders ── the same stones, let down into the turf and lying with the slope, tufts grown up over their straight edges
F1_C.rockOn = r => l6In(r.x, () => fpRockOn(r));                         // (level 6's are in their own ground's light)
const fpRockOn = r => { const w = r.small ? 18 : 27, h = r.small ? 13 : 19, SINK = 3, m = 7, gy = x => { const g = f1y(x); return Math.abs(g - r.g) < 14 ? g : r.g; }, x0 = r.x - (w >> 1), base = gy(r.x);
  ctx.drawImage(faGet('seat' + r.x, () => { const G = faLight().turf, art = F1_C.rockArt(r), T = new Pix(w + m * 2, h + 28), Y = h + 13 - base;                      // (the picture's own top is Y above the world's)
    const c = document.createElement('canvas'); c.width = w + m * 2; c.height = h + 28; const g = c.getContext('2d');
    for(let i = 0; i < w; i++) g.drawImage(art, i, 0, 1, h - SINK, m + i, gy(x0 + i) + Y - h + SINK, 1, h - SINK);
    for(let i = 1 - m + 2; i < w + m - 3; i++){ const x = x0 + i, e = Math.min(Math.abs(i), Math.abs(i - w + 1)), n = e < 5 ? (r.small ? 2 : 3) + hash2(x, 51) * (r.small ? 2.6 : 6) - e * 0.4 : hash2(x, 52) < 0.45 ? 1 + hash2(x, 53) * 2.4 : 0, lean = (i < w / 2 ? -1 : 1) * (hash2(x, 54) < 0.7 ? 1 : -1), top = gy(x) + Y;
      T.set(m + i, top - 1, G[2]); for(let q = 0; q < n; q++) T.set(m + i + (q > 2 ? lean * (q > 4 ? 2 : 1) : 0), top - 1 - q, G[q > n * 0.66 ? 1 : q > n * 0.33 ? 2 : 3]); }
    g.drawImage(T.done(), 0, 0); return c; }), x0 - m, base - h - 13);
  return base; };

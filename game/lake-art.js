// ═══ The Lakes' look, and how he gets there ═══
// Scott, 2026-12-24: "The background doesn't read as 'new area'... give Lakes a more unique look." Then, of a first go where the night simply dawned on it: "it's as though
// Barnes changes location even though he hasn't moved. It's unrealistic... we're going to have to transition to it throughout the background in Level 3, so that when
// Barnes arrives at the lake the background is already in place."
// The Field is round hills, round trees, warm green. The Lakes are the opposite of it: a drowned valley. Stacks of slate stand straight up out of water so still that
// they stand in it twice. (Visual Dictionary, Areas: "Still water and reflections; something under the surface. A threat, half seen.") Weeping trees, reeds, and mist
// lying on the water. Some of the stacks have shoulders, and a head. They're only stone. But the next place is the moving mountains.
// THE WAY THERE  nothing fades. Each range of the Field's hills has an end, a headland running down into the water, and past it the stacks begin (LA_JOIN: where). He
// runs past them, the farthest first, each at the speed its distance gives it. So the lake's there, whole, before he is
// THE LIGHT  it's a fourth light beside the Field's three (field-art.js), and the same place is painted in the dusk's colours too: the night only changes the light
const LA_DAY = [
  [['#8f9cc4', '#a3acce', '#c6c6dc']],
  [['#6f7fa6', '#8a97b8', '#aab2cb', '#c9cadb'], ['#6d8fa0', '#86a8ac', '#a5c0b8']],
  [['#465680', '#5f7096', '#8390ae', '#b3b6cc'], ['#3f6d7c', '#5a8f8e', '#8dbba4']],
  [['#29375a', '#405072', '#667590', '#a9adc0'], ['#1f4c58', '#35756e', '#73ab8c']],
  [['#152c3c', '#1f4a50', '#35706a', '#74a88c']]];
const LA_DUSK = [
  [F1_LIGHTS[2].layers[0].pal],
  [['#2c3264', '#3a3f70', '#4e4e7e', '#7a688e'], ['#2a4064', '#385072', '#4c667e']],
  [['#1a2250', '#262f5e', '#3c4270', '#6e6288'], ['#163650', '#22485e', '#3a626c']],
  [['#0e153a', '#1a2248', '#2e355c', '#5e5a80'], ['#0c283c', '#163a4a', '#2c5458']],
  [['#0c1830', '#14263c', '#20404a', '#365a5a']]];
// far to near. y: its waterline; n: how many stacks; w, h: how wide and tall; up, down: how much of its picture is above the water, and below it (no more than it needs:
// it's all drawn every frame). The mountains are the Field's own: they're too far off to have changed
const laRange = C => [
  {k: 0.018, y: 84, up: 92, down: 34, amp: 40, seed: 9, crag: true, giant: true, mist: 0.6, blur: 1.8, haze: C === LA_DAY ? 0.5 : 0.66},
  {k: 0.045, y: 86, up: 44, down: 36, seed: 3, n: 26, w: 13, h: 30, blur: 1.55, haze: C === LA_DAY ? 0.3 : 0.16},
  {k: 0.1, y: 91, up: 70, down: 52, seed: 5, n: 12, w: 24, h: 52, blur: 1.3, haze: C === LA_DAY ? 0.18 : 0.08},
  {k: 0.19, y: 100, up: 100, down: 66, seed: 8, n: 5, w: 40, h: 78, blur: 1, haze: 0.06},
  {k: 0.34, y: 113, up: 74, down: 52, seed: 4, willows: true, blur: 0.7, haze: 0}].map((D, i) => ({...D, pal: C[i][0], leaf: C[i][1]}));
const LAKE = 3;                                             // which light it is
F1_LIGHTS.push({name: 'LAKE', lake: true, air: '#c3cbe2', bank: 0.8, side: 1, sun: [212, 50, 13], sunCol: '#ffeef0', sky: ['#5b78ad', '#8ea5cc', '#bcc0dd', '#e3cfdc', '#f7ded9'], cloud: ['#a9aecb', '#d9d0de', '#fff4f2'], clouds: 6, cloudY: 20, mist: '#eee6ee',
  layers: laRange(LA_DAY),
  water: ['#f3dcdc', '#c3c8dc', '#8aa9bd', '#4d8291', '#2f6474'],
  turf: ['#dcf0c8', '#86c79c', '#43977c', '#266a60', '#164644'], earth: ['#181a24', '#29303c', '#3e4954', '#5c6a72'], stone: ['#1a2028', '#343e4a', '#525e6a', '#7e8c98', '#d0e0f0'], rays: 0.07, rayCol: '255,238,244', motes: '#ffffff',
  lit: {amb: [0.95, 0.97, 1.04], key: '#fff0f0', edge: 0.62, dim: 0.3, low: 0.45, shadow: {len: 9, a: 0.4, col: '#122c38'}}, moon: {amb: [1, 0.98, 1.02], key: '#ffc4c4', edge: 0.55, dim: 0.22}, ship: {dim: 0.2, edge: 0.4, sky: ['#b4c4ec', 0.3, 20]},
  wood: ['#16161f', '#33343f', '#5a5a62', '#9a9896'], pale: ['#9ab4b0', '#dce8dc', '#ffffff']});

Object.assign(F1_LIGHTS[2], {lakes: laRange(LA_DUSK), water: ['#d08e9c', '#a0749a', '#5e5286', '#303462', '#1a2046']}); F1_LIGHTS[LAKE].lakes = F1_LIGHTS[LAKE].layers;
// where each range of the Field ends: by the time the view's left edge is here (B), it's behind him. len: how long its headland is; y: how low it meets the water
const LA_JOIN = [null, {B: LK.SHORE - 2700, len: 190, y: 90}, {B: LK.SHORE - 2200, len: 260, y: 96}, {B: LK.SHORE - 1600, len: 330, y: 98}, {B: LK.SHORE - 900, len: 420, y: 98}].map((J, i) => J && {...J, at: Math.round(J.B * F1_LIGHTS[LAKE].layers[i].k)});
// the open water starts behind the last high crest of the farthest range, so its edge is never seen
const LA_WET = (() => { const F = F1_LIGHTS[2].layers[1], J = LA_JOIN[1]; let best = 0, low = 1e9; for(let q = J.at - J.len - 260; q < J.at - J.len; q++){ const h = faTop(F, ((q % FA.W) + FA.W) % FA.W); if(h < low){ low = h; best = q; } } return best; })();

// one stack: a wall of slate, straight up, worn in at the water, its top grown over. giant: it has shoulders. Slate splits where it likes: its beds are thick and thin,
// lean, run part of the way across and stop (Scott, of the first ones: "a little too regular and not natural")
function laStack(T, x0, w, h, L, D, id){ const G = D.up, giant = hash2(id, 7) < 0.24 && D.w > 20, lean = (hash2(id, 1) - 0.5) * 0.14, wob = hash2(id, 2) * 9, side = L.side, dip = (hash2(id, 3) - 0.5) * 0.5;
  const half = v => { let q = 1 + 0.1 * Math.sin(v * 7 + wob) + 0.07 * Math.sin(v * 17 + wob * 2); q *= v < 0.07 ? 0.86 + v * 2 : 1; q *= 1 - 0.2 * v;
    if(giant) q *= v > 0.8 ? 0.44 * Math.sqrt(Math.max(0, 1 - Math.pow((v - 0.89) / 0.115, 4))) + 0.02 : v > 0.64 ? 1.04 - Math.pow((v - 0.64) / 0.16, 2) * 0.62 : 1; else q *= Math.pow(Math.max(0, 1 - Math.pow(v, 7)), 0.6); return q * w / 2; };
  const beds = [], joints = []; for(let y = 2 + hash2(id, 50) * 9, n = 0; y < h; n++){ const r = hash2(id, 60 + n), mid = hash2(id, 90 + n) * 2 - 1, run = 0.25 + hash2(id, 120 + n) * 0.9; beds.push({y, a: mid - run, b: mid + run, dark: 0.05 + 0.15 * hash2(id, 150 + n), tone: (hash2(id, 180 + n) - 0.5) * 0.16, dip: dip + (hash2(id, 210 + n) - 0.5) * 0.24, green: hash2(id, 240 + n) < 0.34}); y += 3 + r * r * h * 0.34; }
  for(let u = -0.9 + hash2(id, 300) * 0.3, n = 0; u < 0.95; n++){ joints.push([u, 0.06 + 0.13 * hash2(id, 310 + n), hash2(id, 330 + n), 0.3 + 0.7 * hash2(id, 350 + n)]); u += 0.14 + 0.5 * hash2(id, 370 + n); }
  for(let j = 0; j < h; j++){ const v = j / h, hw = half(v), mx = x0 + lean * j; if(hw < 0.5) continue; const y = G - 1 - j;
    for(let x = Math.ceil(mx - hw); x <= mx + hw; x++){ const u = (x - mx) / hw; let t = 0.4 + u * side * 0.36 + v * 0.12 + Math.sin(x * 0.55 + wob * 5 + Math.sin(j * 0.1) * 1.4) * 0.06, moss = false, tone = 0;
      for(const [ju, dark, from, len] of joints){ const d = Math.abs(u - ju - 0.05 * Math.sin(j * 0.16 + ju * 20)) * hw; if(d < 0.7 && v > from - 0.3 && v < from + len) t -= dark; }                    // the cracks down it
      const wave = 1.3 * Math.sin(x * 0.31 + wob) + 0.8 * Math.sin(x * 0.83 + wob * 3);
      for(const b of beds){ const d = j - b.y - (x - mx) * b.dip - wave; if(d >= 0) tone = b.tone; if(u < b.a || u > b.b) continue; const gap = hash2(x >> 1, id + (b.y | 0)) < 0.22; if(d >= 0 && d < 1 && !gap) t -= b.dark; else if(d < 0 && d >= -1 && !gap) t += b.dark * 0.45; if(b.green && j > 6 && d < 0.8 && d > -faFringe(x, 4, 6, id + 3) - 0.4 && Math.abs(u - (b.a + b.b) / 2) < 0.42) moss = true; }       // its beds, and what's rooted on the ledges
      const down = faFringe(x, 5, giant ? 0.09 : 0.2, id); if(giant ? v > 0.6 - down && v < 0.72 || v > 0.94 : v > 0.86 - down) moss = true;                                                      // on its head, and down off its shoulders
      T.wset(x, y, moss ? ramp(D.leaf, 0.42 + u * side * 0.34 + (hash2(x >> 1, y >> 1) - 0.5) * 0.4 + (v > 0.95 ? 0.2 : 0), x, y) : ramp(D.pal, t + tone, x, y)); } }
  if(!giant) for(let i = 0, n = Math.max(2, w / 6 | 0); i < n; i++){ const u = (i + 0.5) / n * 2 - 1, r = Math.max(1.5, w * 0.12) * (0.8 + 0.6 * hash2(id, 40 + i)), hh = h * (0.99 - 0.1 * u * u); faLobes(T, [[x0 + lean * h + u * w * 0.34, G - hh, r]], D.leaf, side, {n: 5}); } }

// it again, upside down: paler, thinning out as it comes towards us, and broken a little across
function laMirror(T, D){ const cv = T.cv, g = T.g; for(let j = 0; j < D.down; j++){ const from = D.up - 1 - Math.round(j * 1.12); if(from < 0) break; const dx = Math.round(Math.sin(j * 1.9 + D.seed) * Math.min(2, j / 14) + Math.sin(j * 0.7) * Math.min(1.5, j / 22)); g.globalAlpha = 0.62 * Math.pow(1 - j / D.down, 1.2); for(const o of D.willows ? [0] : [-T.w, 0, T.w]) g.drawImage(cv, 0, from, T.w, 1, dx + o, D.up + j, T.w, 1); }
  g.globalAlpha = 1; return cv; }
function laLayer(L, D){ const T = new Pix(FA.W, D.up + D.down), G = D.up;                                                                                       // (nothing stands across the join, where it comes round again)
  if(D.giant) for(let x = 0; x < FA.W; x++){ const slope = (faTop(D, (x + 6) % FA.W) - faTop(D, (x + FA.W - 6) % FA.W)) / 12, top = G - 10 - FA.TOP + faTop(D, x); for(let y = Math.round(top); y < G; y++){ const d = y - top; T.set(x, y, ramp(D.pal, d < 1.2 ? 0.98 : 0.7 - d / 90 + slope * L.side * 0.5 + Math.sin((x + d * 0.7) * 0.13 + D.seed) * 0.14 + Math.sin((x - d * 0.5) * 0.31) * 0.06, x, y)); } }
  const m = D.n && D.w * 1.5; for(let i = 0; i < (D.n || 0); i++){ const id = i * 13 + D.seed * 100, x = m + (i + 0.15 + hash2(id, 5) * 0.7) / D.n * (FA.W - 2 * m), k = 0.55 + hash2(id, 6) * 0.6; if(hash2(id, 8) < 0.5) laStack(T, x + D.w * (hash2(id, 9) < 0.5 ? -0.62 : 0.62), D.w * 0.62 * k, D.h * k * (0.35 + 0.3 * hash2(id, 10)), L, D, id + 1); laStack(T, x, D.w * (0.7 + 0.5 * hash2(id, 11)), D.h * k, L, D, id); }
  T.done(); const g = T.g, M = hex(L.mist), q = g.createLinearGradient(0, D.giant ? G - 20 : G - 36, 0, D.giant ? G + 40 : G); q.addColorStop(0, `rgba(${M},0)`); q.addColorStop(1, `rgba(${M},${D.mist || (L.lake ? [0, 0.75, 0.62, 0.42] : [0, 0.55, 0.42, 0.28])[L.lakes.indexOf(D)]})`); g.globalCompositeOperation = 'source-atop'; g.fillStyle = q; g.fillRect(0, 0, FA.W, G); g.globalCompositeOperation = 'source-over';
  return laMirror(T, D); }

// ── the weeping trees ── three of them, each on its own bit of ground, and the air moving in them: eight pictures round, every strand a little behind the one beside it
const LA_SWAY = 8, LA_TREES = [0.78, 1, 1.18], LA_STAND = [[70, 1], [262, 2], [455, 0], [640, 1], [838, 2]];                                                       // (where they stand along the shore, and which)
const laWillow = (n, f) => faGet('willow' + n + f, () => { const L = faLight(), D = L.lakes[4], s = LA_TREES[n], id = n * 17 + 3, W = Math.ceil(76 * s), T = new Pix(W, D.up + D.down), x0 = W >> 1, g = D.up, h = Math.round(34 * s), P4 = D.pal, bend = (hash2(id, 1) - 0.5) * 14, sw = (i, u) => (1.5 * Math.sin(f / LA_SWAY * 6.283 - i * 0.16 + n * 2) + 0.7 * Math.sin(f / LA_SWAY * 6.283 * 2 + i * 0.5)) * u * u;
  for(let x = Math.ceil(-30 * s); x <= 30 * s; x++){ const t = 3.2 * s * Math.sqrt(1 - Math.pow(x / (30 * s), 2)) + hash2(x, id) * 1.2; for(let j = 0; j < t; j++) T.set(x0 + x, g - 1 - j, P4[j > t - 1.5 ? 2 : 0]); }
  for(let j = 0; j < h; j++){ const v = j / h, w = (3.4 - 2 * v) * s, mx = x0 + bend * v * v; for(let x = -w / 2; x <= w / 2; x++) T.set(mx + x, g - 2 - j, P4[x > w * 0.1 ? 1 : 0]); }
  { const R = 21 * s, lobes = [-0.75, 0.75, -0.4, 0.4, 0].map((u, i) => [x0 + bend + u * R, g - h * (0.78 + 0.3 * (1 - u * u)), (6 + 5 * (1 - u * u)) * s]); faLobes(T, lobes, P4, L.side, {n: 9, mid: 0.4}); }
  const tx = x0 + bend, m = Math.round(46 * s); for(let i = 0; i < m; i++){ const u = (i + 0.5) / m * 2 - 1, x = tx + u * 27 * s + (hash2(id, i) - 0.5) * 3, dome = Math.pow(1 - u * u, 0.6), top = g - h * 0.62 - h * 0.62 * dome + (hash2(id, 30 + i) - 0.5) * 5 * s, len = h * (0.3 + 0.55 * dome) * (0.7 + 0.45 * hash2(id, 60 + i));
    for(let j = 0; j < len; j++){ const X = x + Math.sin(j * 0.09 + i) * 1.3 + u * j * 0.08 + sw(i, j / len); T.set(X, top + j, ramp(P4, 0.72 - j / len * 0.5 + u * L.side * 0.2 + (hash2(id, 90 + i) - 0.5) * 0.3, 0, 0)); if(j < len * 0.6) T.set(X + 1, top + j, ramp(P4, 0.55 - j / len * 0.4 + u * L.side * 0.2, 0, 0)); } }
  for(let i = 0; i < 26 * s; i++){ const x = x0 + (hash2(id, 200 + i) - 0.5) * 52 * s, l = (8 + hash2(id, 240 + i) * 13) * s, a = (hash2(id, 280 + i) - 0.5) * 4; for(let j = 0; j < l; j++) T.set(x + a * (j / l) * (j / l) + 0.5 * sw(i, j / l), g - 1 - j, P4[j > l * 0.7 ? 2 : 1]); }
  T.done(); return laMirror(T, D); });
function laWillows(L, D, y, X){ const o = laLook(L, D), at = v => Math.round(v * SCALE) / SCALE; for(let t = X; t < VW + 60; t += FA.W) for(const [x, n] of LA_STAND){ const f = Math.floor(frame / 30 + x * 0.013) % LA_SWAY, half = Math.ceil(76 * LA_TREES[n]) >> 1; if(t + x + half < -4 || t + x - half > VW + 4) continue; depthDraw(laWillow(n, f), at(t + x - half), at(y - D.up), o); } }

// ── drawing it ──
// DRAWN BACK  when the view draws back here, all of this draws back with it, as far as his plane does (Scott: "The background should zoom out equal to the level itself... the willows appear to grow into
// giants"). It shrinks about the middle of the screen, so the horizon stays about where it was; and each range still drifts by its own distance. There's more of it to see, so it goes on round. LA_OFF:
// where the ordinary screen's corner is, in the wider one (0, 0: they're the same)
const LA_OFF = {x: 0, y: 0, wide: false};
function laWide(cx, cy, draw){ const w = viewWhere(); if(!w) return draw(cx, cy); const {z} = w, W = VW, H = VH, x = W / z / 2 - W / 2, y = H / z / 2 - H / 2, was = ctx.imageSmoothingEnabled;
  Object.assign(LA_OFF, {x, y, wide: true}); ctx.save(); ctx.scale(z, z); ctx.imageSmoothingEnabled = true; VW = Math.ceil(W / z) + 1; VH = Math.ceil(H / z) + 1;
  try { draw(w.cx + x, w.cy + y); } finally { VW = W; VH = H; ctx.restore(); ctx.imageSmoothingEnabled = was; Object.assign(LA_OFF, {x: 0, y: 0, wide: false}); } }
const laLook = (L, D, wrap) => ({...(wrap ? {wrapX: true} : {}), full: true, blur: D.blur, haze: D.haze ? {a: D.haze, col: L.air} : null});
const laPic = (L, i) => faGet('k' + i, () => laLayer(L, L.lakes[i])), laEnd = (L, i) => faGet('e' + i, () => faLayer(L, L.layers[i], LA_JOIN[i]));
// everything it needs, a piece at a time, so it's painted before it's seen (L: the light it's in now)
const laJobs = L => [...[0, 1, 2, 3].map(i => () => depthBaked(laPic(L, i), 1, laLook(L, L.lakes[i], true))), ...LA_TREES.flatMap((_, n) => Array.from({length: LA_SWAY}, (_, f) => () => depthBaked(laWillow(n, f), 1, laLook(L, L.lakes[4])))),
  ...(L.lake ? [() => depthBaked(faGet('clouds', () => faClouds(L)), 1, laLook(L, {blur: 1.1, haze: 0.12}, true)), () => faGet('bank', () => faBank(L))] : [1, 2, 3, 4].map(i => () => depthBaked(laEnd(L, i), 1, laLook(L, L.layers[i], true))))];
L3_WARM.push(...laJobs(F1_LIGHTS[2]));

// the water, from the horizon to us: the sky's own colours, the other way up
function laWater(L, hz){ const w = ctx.createLinearGradient(0, hz, 0, hz + 70); L.water.forEach((c, i) => w.addColorStop(i / (L.water.length - 1), c)); ctx.fillStyle = w; ctx.fillRect(0, hz, VW, VH - hz); }
// what doesn't move, sky and sun and water, painted once and kept till he climbs, or the sun does
const LA_SKY = {cv: null, key: ''};
function laSky(L, lift, hz){ const r = L.sun[2], sx = L.sun[0] + LA_OFF.x, Y = Math.round((L.sun[1] + LA_OFF.y - lift * 0.5) * SCALE) / SCALE, paint = () => { const sky = ctx.createLinearGradient(0, LA_OFF.y * 0.25, 0, Math.max(40, hz)); L.sky.forEach((c, i) => sky.addColorStop(i / (L.sky.length - 1), c)); ctx.fillStyle = sky; ctx.fillRect(0, 0, VW, VH); faGlow(sx, Y, r * 8, L.sunCol, [[0, 0.85], [0.15, 0.42], [1, 0]]); ctx.fillStyle = '#fffafa'; ctx.beginPath(); ctx.arc(sx, Y, r, 0, 7); ctx.fill(); laWater(L, hz); if(Y < hz) faGlow(sx, hz + 4, r * 5, L.sunCol, [[0, 0.5], [1, 0]]); }; if(LA_OFF.wide) return paint(); const key = [hz, Y, VW, VH].join(); let cv = LA_SKY.cv; if(!cv) cv = LA_SKY.cv = document.createElement('canvas');
  if(LA_SKY.key !== key){ LA_SKY.key = key; if(cv.width !== VW * SCALE || cv.height !== VH * SCALE){ cv.width = VW * SCALE; cv.height = VH * SCALE; } const main = ctx; ctx = cv.getContext('2d'); ctx.setTransform(SCALE, 0, 0, SCALE, 0, 0);
    try { paint(); } finally { ctx = main; } }
  ctx.drawImage(cv, 0, 0, VW, VH); }
const laAt = (D, lift) => D.y + LA_OFF.y - lift * (0.6 + D.k * 3), laHorizon = (L, lift) => Math.round(laAt(L.lakes[0], lift) * SCALE) / SCALE;
function laBackground(cx, cy){ const L = faLight(), lift = (cy - 400) * 0.1; laSky(L, lift, laHorizon(L, lift)); if(F1.sky) F1.sky(cx, cy);
  depthLayer(1, () => { faWrap(faGet('clouds', () => faClouds(L)), cx * 0.012 + frame * 0.02 - LA_OFF.x, LA_OFF.y - lift * 0.4, 1.1, 0.12); laRanges(L, cx, lift); }, {baked: true}); }
// is any of it in sight, at dusk?
const laNear = cx => FA.i === 2 && F1_S.three > 0 && LA_WET - cx * 0.045 < VW;
function laRanges(L, cx, lift){ const wet = L.lake ? 0 : LA_WET - cx * 0.045;
  if(wet > 0){ const F = L.layers[0]; faWrap(faGet('l0', () => faLayer(L, F)), cx * F.k, F.y - FA.TOP - lift * (0.6 + F.k * 3), F.blur, F.haze); }                                              // (the mountains, over the land that's left)
  if(!L.lake || wet > 0){ ctx.save(); ctx.beginPath(); ctx.rect(Math.max(0, wet), 0, VW, VH); ctx.clip(); laWater(L, laHorizon(L, lift)); laOne(L, L.lakes[0], 0, cx, lift); ctx.restore(); } else laOne(L, L.lakes[0], 0, cx, lift);
  for(let i = 1; i < 5; i++) laOne(L, L.lakes[i], i, cx, lift); }
function laOne(L, D, i, cx, lift){
  const y = laAt(D, lift), J = LA_JOIN[i], X = J ? J.at - cx * D.k : -1, all = L.lake || X <= 0, from = all ? 0 : X, o = laLook(L, D, true), at = v => Math.round(v * SCALE) / SCALE, x0 = (J ? X : -cx * D.k) + LA_OFF.x, first = all ? -(((-x0 % FA.W) + FA.W) % FA.W) : X;      // (first: where the first of its pictures goes)
    if(from < VW){ if(D.willows) laWillows(L, D, y, first); else { const cv = laPic(L, i); for(let q = first; q < VW; q += FA.W) depthDraw(cv, at(q), at(y - D.up), o); } laShine(L, x0, y, i, from); }
    if(!all){ const F = L.layers[i], fy = at(F.y - FA.TOP - lift * (0.6 + F.k * 3)), fo = laLook(L, F, true); depthDraw(laEnd(L, i), at(X - FA.W), fy, fo); const cv = faGet('l' + i, () => faLayer(L, F)); for(let q = X - FA.W; q > 0; q -= FA.W){ const s = (((J.at % FA.W) + FA.W) % FA.W); laPart(cv, q, s, fy, fo, at); } }      // the end of the Field's hills, and the rest of them behind it
    if(i > 0 && i < 4){ const F = L.layers[i], w = L.lake ? 1 : l3Clamp((VW - from) / VW), day = L.lake ? 0.9 - i * 0.14 : 1; ctx.globalAlpha = L.bank * day; faWrap(faGet('bank', () => faBank(L)), cx * (D.k + 0.03) + frame * (0.03 + i * 0.02) + i * 300 - LA_OFF.x, (L.lake ? y : F1_LIGHTS[2].layers[i].y - lift * (0.6 + D.k * 3)) - 26 + i * 5 + (y - 36 + i * 2 - (L.lake ? y : F1_LIGHTS[2].layers[i].y - lift * (0.6 + D.k * 3)) + 26 - i * 5) * w); ctx.globalAlpha = 1; } }
// the Field's picture comes round every FA.W from the start of the world; its end needn't fall on a join, so the piece before the end is two parts of it
function laPart(cv, right, s, y, o, at){ ctx.save(); ctx.beginPath(); ctx.rect(at(right) - FA.W, 0, FA.W, VH); ctx.clip(); depthDraw(cv, at(right - s), y, o); depthDraw(cv, at(right - s - FA.W), y, o); ctx.restore(); }
// light on it: long thin lines, lying still, coming and going; closer together under the sun
function laShine(L, x0, y, i, from){ const n = 5 + i * 2, W = VIEW_W + 80, sx = L.sun ? L.sun[0] + LA_OFF.x : -99; ctx.fillStyle = L.lake ? '#ffffff' : '#c8a0bc'; for(let j = 0; j < n; j++){ const s = i * 40 + j, a = 0.5 + 0.5 * Math.sin(frame / 50 + s * 2.4), x = (((hash2(s, 1) * W + x0) % W) + W) % W - 40; if(a < 0.12) continue; ctx.globalAlpha = 0.36 * a; for(let q = x; q < VW; q += W) if(q >= from + 4) ctx.fillRect(q, y + 2 + hash2(s, 2) * (7 + i * 5), (5 + i * 5) * (0.5 + hash2(s, 3)), i > 2 ? 0.67 : 0.34); }
  if(L.sun){ ctx.fillStyle = '#fff6f4'; for(let j = 0; j < 7; j++){ const s = i * 50 + j + 400, d = 1 + j * (1.1 + i * 0.35), w = (4 + j * 1.2 + i) * (0.6 + 0.5 * Math.sin(frame / 17 + s * 1.7)); if(w <= 0) continue; ctx.globalAlpha = 0.55 * (1 - i * 0.13) * (1 - j / 9); ctx.fillRect(sx - w + Math.sin(frame / 23 + s) * 2, y + d, w * 2, 0.67); } } ctx.globalAlpha = 1; }

// ── the banks ── the lake's own reeds (level-03-art.js), along every edge of the water. Harmless, so never brighter than the turf
const LA_REEDS = LKS.waters.flatMap(({a, b}, i) => [[a, -1], [b, 1]].flatMap(([e, s]) => Array.from({length: 3}, (_, k) => { const x = Math.round(e - s * 26 + s * (k * 27 + hash2(i * 9 + k, s + 60) * 12)); return {x, g: f1y(x) + 1, k: (i + k) % 4, s: [1, 2, 0][k], p: hash2(x, 5) * 6}; }))).filter(r => r.x > LK.SHORE + 110 && Math.abs(r.g - LK.Y) < 22 && !F1_C.buds.some(b => Math.abs(b.x - r.x) < 60));
function laReeds(){ for(const r of LA_REEDS) if(r.x > camX - 30 && r.x < camX + VW + 30) ctx.drawImage(l3ReedArt(r.k, r.s, Math.round(1 + Math.sin(frame / 34 + r.p + r.x * 0.02))), r.x - 22, r.g - 70); }
{ const run = runDraw; runDraw = () => { if(F1_S.three && (NT.day || NT.drawing)) laReeds(); run(); }; }          // (there already, as the morning comes up)

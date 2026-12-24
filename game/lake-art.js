// ═══ The Lakes' look (Scott, 2026-12-24: "The background doesn't read as 'new area'... give Lakes a more unique look") ═══
// The Field is round hills, round trees, warm green. The Lakes are the opposite of it: a drowned valley. Stacks of slate stand straight up out of water so still that
// they stand in it twice. (Visual Dictionary, Areas: "Still water and reflections; something under the surface. A threat, half seen.") Weeping trees, reeds, and mist
// lying on the water. The light's cool: pearl, lilac and rose, slate and jade.
// It's a fourth light beside the Field's three (field-art.js), so everything that's painted in the light of the day is painted in this. The night by the lake
// (level-03-night.js) comes up into it: at dusk he couldn't see what was over there. So there's no cut, and no join
// Some of the stacks have shoulders, and a head. They're only stone. But the next place is the moving mountains
const LAKE = 3;                                             // which light it is
F1_LIGHTS.push({name: 'LAKE', lake: true, air: '#c3cbe2', bank: 0.8, side: 1, sun: [212, 50, 13], sunCol: '#ffeef0', sky: ['#5b78ad', '#8ea5cc', '#bcc0dd', '#e3cfdc', '#f7ded9'], cloud: ['#a9aecb', '#d9d0de', '#fff4f2'], clouds: 6, cloudY: 20, mist: '#eee6ee',
  // y: its waterline. n: how many; w, h: how wide and tall. far to near
  layers: [
    {k: 0.018, y: 84, amp: 34, seed: 9, crag: true, giant: true, pal: ['#8f9cc4', '#a3acce', '#c6c6dc'], mist: 0.75, blur: 1.8, haze: 0.5},
    {k: 0.045, y: 86, amp: 20, seed: 3, n: 26, w: 13, h: 30, pal: ['#6f7fa6', '#8a97b8', '#aab2cb', '#c9cadb'], leaf: ['#6d8fa0', '#86a8ac', '#a5c0b8'], blur: 1.55, haze: 0.3},
    {k: 0.1, y: 91, amp: 20, seed: 5, n: 12, w: 24, h: 52, pal: ['#465680', '#5f7096', '#8390ae', '#b3b6cc'], leaf: ['#3f6d7c', '#5a8f8e', '#8dbba4'], blur: 1.3, haze: 0.18},
    {k: 0.19, y: 100, amp: 20, seed: 8, n: 5, w: 40, h: 78, pal: ['#29375a', '#405072', '#667590', '#a9adc0'], leaf: ['#1f4c58', '#35756e', '#73ab8c'], blur: 1, haze: 0.06},
    {k: 0.34, y: 113, amp: 20, seed: 4, willows: 5, pal: ['#152c3c', '#1f4a50', '#35706a', '#74a88c'], blur: 0.7, haze: 0}],
  water: ['#f3dcdc', '#c3c8dc', '#8aa9bd', '#4d8291', '#2f6474'],
  turf: ['#dcf0c8', '#86c79c', '#43977c', '#266a60', '#164644'], earth: ['#181a24', '#29303c', '#3e4954', '#5c6a72'], stone: ['#1a2028', '#343e4a', '#525e6a', '#7e8c98', '#d0e0f0'], rays: 0.07, rayCol: '255,238,244', tint: ['#c4ccff', 0.07], motes: '#ffffff',
  lit: {amb: [0.95, 0.97, 1.04], key: '#fff0f0', edge: 0.62, dim: 0.3, low: 0.45, shadow: {len: 9, a: 0.4, col: '#122c38'}}, moon: {amb: [1, 0.98, 1.02], key: '#ffc4c4', edge: 0.55, dim: 0.22}, ship: {dim: 0.2, edge: 0.4, sky: ['#b4c4ec', 0.3, 20]},
  wood: ['#16161f', '#33343f', '#5a5a62', '#9a9896'], pale: ['#9ab4b0', '#dce8dc', '#ffffff']});

const LA_UP = 96, LA_H = 176;                               // how much of a layer's picture is above its waterline; its whole height
// one stack: a wall of slate, straight up, worn in at the water, its top grown over. giant: it has shoulders
function laStack(T, x0, w, h, L, D, id){ const giant = hash2(id, 7) < 0.24 && D.w > 20, lean = (hash2(id, 1) - 0.5) * 0.14, wob = hash2(id, 2) * 9, side = L.side;
  const half = v => { let q = 1 + 0.1 * Math.sin(v * 7 + wob) + 0.07 * Math.sin(v * 17 + wob * 2); q *= v < 0.07 ? 0.86 + v * 2 : 1; q *= 1 - 0.2 * v;
    if(giant) q *= v > 0.8 ? 0.44 * Math.sqrt(Math.max(0, 1 - Math.pow((v - 0.89) / 0.115, 4))) + 0.02 : v > 0.64 ? 1.04 - Math.pow((v - 0.64) / 0.16, 2) * 0.62 : 1; else q *= Math.pow(Math.max(0, 1 - Math.pow(v, 7)), 0.6); return q * w / 2; };
  for(let j = 0; j < h; j++){ const v = j / h, hw = half(v), mx = x0 + lean * j; if(hw < 0.5) continue; const y = LA_UP - 1 - j;
    for(let x = Math.ceil(mx - hw); x <= mx + hw; x++){ const u = (x - mx) / hw, flute = Math.sin(x * 0.9 + wob * 5 + Math.sin(j * 0.12) * 1.2) * 0.1 + Math.sin(x * 0.37 + wob) * 0.1, bed = (j + Math.round(x * 0.15 + 3 * hash2(id, 3))) % (9 + (hash2(id, 4) * 5 | 0));
      T.wset(x, y, ramp(D.pal, 0.4 + u * side * 0.36 + flute - (bed === 0 ? 0.16 : bed === 1 ? 0.06 : 0) + v * 0.12, x, y)); }
    // green: on its head, down off its shoulders, and wherever there's a ledge
    const over = giant ? v > 0.6 && v < 0.72 || v > 0.94 : v > 0.86; for(let x = Math.ceil(mx - hw); x <= mx + hw; x++){ const down = faFringe(x, 5, giant ? 0.09 : 0.2, id), ledge = hash2(id * 5 + (j / 11 | 0), 9) < 0.45 && Math.abs((x - mx) / hw - (hash2(id, 20 + (j / 11 | 0)) - 0.5)) < 0.42 && j % 11 < 1 + faFringe(x, 4, 6, id + 3);
      if(over || !giant && v > 0.86 - down || giant && v > 0.6 - down && v < 0.72 || ledge && j > 6) T.wset(x, y, ramp(D.leaf, 0.42 + (x - mx) / hw * side * 0.34 + (hash2(x >> 1, y >> 1) - 0.5) * 0.4 + (v > 0.95 ? 0.2 : 0), x, y)); } }
  if(!giant) for(let i = 0, n = Math.max(2, w / 6 | 0); i < n; i++){ const u = (i + 0.5) / n * 2 - 1, r = Math.max(1.5, w * 0.12) * (0.8 + 0.6 * hash2(id, 40 + i)), hh = h * (0.99 - 0.1 * u * u); faLobes(T, [[x0 + lean * h + u * w * 0.34, LA_UP - hh, r]], D.leaf, side, {n: 5}); } }
// a weeping tree on its own bit of ground, and the reeds round it
function laWillow(T, x0, s, L, D, id){ const g = LA_UP, h = Math.round(34 * s), P4 = D.pal, bend = (hash2(id, 1) - 0.5) * 14;
  for(let x = -30 * s; x <= 30 * s; x++){ const t = 3.2 * s * Math.sqrt(1 - Math.pow(x / (30 * s), 2)) + hash2(x | 0, id) * 1.2; for(let j = 0; j < t; j++) T.wset(x0 + x, g - 1 - j, P4[j > t - 1.5 ? 2 : 0]); }
  for(let j = 0; j < h; j++){ const v = j / h, w = (3.4 - 2 * v) * s, mx = x0 + bend * v * v; for(let x = -w / 2; x <= w / 2; x++) T.wset(mx + x, g - 2 - j, P4[x > w * 0.1 ? 1 : 0]); }
  { const R = 21 * s, lobes = [-0.75, 0.75, -0.4, 0.4, 0].map((u, i) => [x0 + bend + u * R, g - h * (0.78 + 0.3 * (1 - u * u)), (6 + 5 * (1 - u * u)) * s]); faLobes(T, lobes, P4, L.side, {n: 9, mid: 0.4}); }
  const tx = x0 + bend, n = Math.round(46 * s); for(let i = 0; i < n; i++){ const u = (i + 0.5) / n * 2 - 1, R = 27 * s, x = tx + u * R + (hash2(id, i) - 0.5) * 3, dome = Math.pow(1 - u * u, 0.6), top = g - h * 0.62 - h * 0.62 * dome + (hash2(id, 30 + i) - 0.5) * 5 * s, len = h * (0.3 + 0.55 * dome) * (0.7 + 0.45 * hash2(id, 60 + i));
    for(let j = 0; j < len; j++){ const X = x + Math.sin(j * 0.09 + i) * 1.3 + u * j * 0.08; T.wset(X, top + j, ramp(P4, 0.72 - j / len * 0.5 + u * L.side * 0.2 + (hash2(id, 90 + i) - 0.5) * 0.3, 0, 0)); if(j < len * 0.6) T.wset(X + 1, top + j, ramp(P4, 0.55 - j / len * 0.4 + u * L.side * 0.2, 0, 0)); } }
  for(let i = 0; i < 26 * s; i++){ const x = x0 + (hash2(id, 200 + i) - 0.5) * 52 * s, l = (8 + hash2(id, 240 + i) * 13) * s, a = (hash2(id, 280 + i) - 0.5) * 4; for(let j = 0; j < l; j++) T.wset(x + a * (j / l) * (j / l), g - 1 - j, P4[j > l * 0.7 ? 2 : 1]); } }
// a layer: what stands in the water, and it again, upside down: paler, thinning out as it comes towards us, and broken a little across
function laLayer(L, D){ const T = new Pix(FA.W, LA_H);
  if(D.giant){ const y0 = D.y; for(let x = 0; x < FA.W; x++){ const top = Math.round(LA_UP - Math.max(2, FA.TOP - faTop(D, x) + 14)), sl = (faTop(D, (x + 6) % FA.W) - faTop(D, (x + FA.W - 6) % FA.W)) / 12; for(let y = top; y < LA_UP; y++) T.set(x, y, ramp(D.pal, 0.75 - (y - top) / 80 + sl * L.side * 0.5, x, y)); } }
  if(D.n) for(let i = 0; i < D.n; i++){ const id = i * 13 + D.seed * 100, x = (i + 0.15 + hash2(id, 5) * 0.7) / D.n * FA.W, m = 0.55 + hash2(id, 6) * 0.6, twin = hash2(id, 8) < 0.5; if(twin) laStack(T, x + D.w * (hash2(id, 9) < 0.5 ? -0.62 : 0.62), D.w * 0.62 * m, D.h * m * (0.35 + 0.3 * hash2(id, 10)), L, D, id + 1); laStack(T, x, D.w * (0.7 + 0.5 * hash2(id, 11)), D.h * m, L, D, id); }
  if(D.willows) for(let i = 0; i < D.willows; i++){ const id = i * 17 + 3; laWillow(T, (i + 0.2 + 0.6 * hash2(id, 5)) / D.willows * FA.W, 0.75 + 0.5 * hash2(id, 6), L, D, id); }
  const cv = T.done(), g = T.g; if(D.mist){ const M = hex(L.mist), q = g.createLinearGradient(0, LA_UP - 36, 0, LA_UP); q.addColorStop(0, `rgba(${M},0)`); q.addColorStop(1, `rgba(${M},${D.mist})`); g.globalCompositeOperation = 'source-atop'; g.fillStyle = q; g.fillRect(0, 0, FA.W, LA_UP); g.globalCompositeOperation = 'source-over'; }
  for(let j = 0; j < LA_H - LA_UP; j++){ const from = LA_UP - 1 - Math.round(j * 1.12); if(from < 0) break; const a = 0.62 * Math.pow(1 - j / (LA_H - LA_UP), 1.3), dx = Math.round(Math.sin(j * 1.9 + D.seed) * Math.min(2, j / 14) + Math.sin(j * 0.7) * Math.min(1.5, j / 22)); g.globalAlpha = a; for(const o of [-FA.W, 0, FA.W]) g.drawImage(cv, 0, from, FA.W, 1, dx + o, LA_UP + j, FA.W, 1); }
  g.globalAlpha = 1; return cv; }
const laJobs = L => [['clouds', () => faClouds(L), 1.1, 0.12], ...L.layers.map((D, i) => ['l' + i, () => laLayer(L, D), D.blur, D.haze]), ['bank', () => faBank(L), 0, 0]];

function laBackground(cx, cy){ const L = faLight(), lift = (cy - 400) * 0.1, at = D => D.y - lift * (0.6 + D.k * 3), hz = Math.round(at(L.layers[0]) * SCALE) / SCALE;
  const sky = ctx.createLinearGradient(0, 0, 0, Math.max(40, hz)); L.sky.forEach((c, i) => sky.addColorStop(i / (L.sky.length - 1), c)); ctx.fillStyle = sky; ctx.fillRect(0, 0, VW, VH); if(F1.sky) F1.sky(cx, cy);
  const [sx, sy, r] = L.sun, Y = sy - lift * 0.5; faGlow(sx, Y, r * 8, L.sunCol, [[0, 0.85], [0.15, 0.42], [1, 0]]); ctx.fillStyle = '#fffafa'; ctx.beginPath(); ctx.arc(sx, Y, r, 0, 7); ctx.fill();
  depthLayer(1, () => { faWrap(faGet('clouds', () => faClouds(L)), cx * 0.012 + frame * 0.02, -lift * 0.4, 1.1, 0.12); }, {baked: true});
  // the water: the sky's own colours, the other way up
  const w = ctx.createLinearGradient(0, hz, 0, hz + 70); L.water.forEach((c, i) => w.addColorStop(i / (L.water.length - 1), c)); ctx.fillStyle = w; ctx.fillRect(0, hz, VW, VH - hz);
  if(Y < hz) faGlow(sx, hz + 4, r * 5, L.sunCol, [[0, 0.5], [1, 0]]);
  L.layers.forEach((D, i) => { const y = at(D); depthLayer(1, () => faWrap(faGet('l' + i, () => laLayer(L, D)), cx * D.k, y - LA_UP, D.blur, D.haze), {baked: true});
    laShine(cx * D.k, y, i, sx);
    if(i < 4){ ctx.globalAlpha = L.bank * (0.9 - i * 0.14); depthLayer(1, () => faWrap(faGet('bank', () => faBank(L)), cx * (D.k + 0.01) + frame * (0.02 + i * 0.015) + i * 300, y - 36 + i * 2), {baked: true}); ctx.globalAlpha = 1; } }); }
// light on it: long thin lines, lying still, coming and going; closer together under the sun
function laShine(cx, y, i, sx){ const n = 10 + i * 3; for(let j = 0; j < n; j++){ const s = i * 40 + j, W = VW + 80, x = (((hash2(s, 1) * W - cx) % W) + W) % W - 40, d = 2 + hash2(s, 2) * (7 + i * 5), w = (5 + i * 5) * (0.5 + hash2(s, 3)), a = 0.5 + 0.5 * Math.sin(frame / 50 + s * 2.4); ctx.globalAlpha = 0.34 * a; ctx.fillStyle = '#ffffff'; ctx.fillRect(x, y + d, w, i > 2 ? 0.67 : 0.34); }
  for(let j = 0; j < 7; j++){ const s = i * 50 + j + 400, d = 1 + j * (1.1 + i * 0.35), w = (4 + j * 1.2 + i) * (0.6 + 0.5 * Math.sin(frame / 17 + s * 1.7)); if(w <= 0) continue; ctx.globalAlpha = 0.55 * (1 - i * 0.13) * (1 - j / 9); ctx.fillStyle = '#fff6f4'; ctx.fillRect(sx - w + Math.sin(frame / 23 + s) * 2, y + d, w * 2, 0.67); } ctx.globalAlpha = 1; }

// ── the banks ── the lake's own reeds (level-03-art.js), along every edge of the water. Harmless, so never brighter than the turf
const LA_REEDS = F4.waters.flatMap(({a, b}, i) => [[a, -1], [b, 1]].flatMap(([e, s]) => Array.from({length: 3}, (_, k) => { const x = Math.round(e - s * 26 + s * (k * 27 + hash2(i * 9 + k, s + 60) * 12)); return {x, g: f1y(x) + 1, k: (i + k) % 4, s: [1, 2, 0][k], p: hash2(x, 5) * 6}; }))).filter(r => r.x > LK.SHORE + 110 && Math.abs(r.g - LK.Y) < 22 && !F1_C.buds.some(b => Math.abs(b.x - r.x) < 60));
function laReeds(){ for(const r of LA_REEDS) if(r.x > camX - 30 && r.x < camX + VW + 30) ctx.drawImage(l3ReedArt(r.k, r.s, Math.round(1 + Math.sin(frame / 34 + r.p + r.x * 0.02))), r.x - 22, r.g - 70); }
{ const run = runDraw; runDraw = () => { if(F1_S.three && (NT.day || NT.drawing)) laReeds(); run(); }; }          // (there already, as the morning comes up)

// ═══ The Field's art (LEVEL_01.md: The art pass) ═══
// Scott, 2026-12-22: "Morning mist, and yes, make the three levels one day. Also, remove the excessive dithering... let's not be afraid to
// look sharp and beautiful. Can we push for a honey-light sunset?"
// So the Field's three levels are one day: level 1 morning, level 2 sunset, level 3 dusk ("I don't like Noon... it's too harsh"). All
// three are painted here over level 1's land, so the day can be judged as one thing: L (or a tap on the label) goes through it. The label
// goes when levels 2 and 3 exist to be seen in.
// How it's painted: clean bands of colour, never dithered (as HB2's Shallows), and detail from drawn shapes (blades, facets, leaves), not
// from speckle. "Pixels for what you touch, light for what's alive": the land is crisp, the sky, mist and sunlight soft.
// Gold is Immortal's alone. The sunset's honey keeps to the apricot side (hue 20 to 36; her gold is 40 and up), and her light only comes
// in level 3, once the sun has gone.
//   sun [x, y, size] on screen, or none; side: which way the light comes from (1 right, -1 left)
//   layers, far to near: {k (how fast it moves), y, amp, seed, pal, trees (how many), mist (how thickly it lies at its foot),
//   blur (game pixels, out of focus), haze (how much air lies over it, `air` its colour: far things go the colour of the sky)}
// The world behind is out of focus and hazed, more with every mile (Scott: "the level is sharp, but there's depth blur back there... I
// think that will give the feeling that the world is vast"). Baked once by the engine's depth (engine/depth.js), so it costs nothing in play.

const faHills = (a, b, c, d, m) => [
  {k: 0.018, y: 74, amp: 40, seed: 9, crag: true, giant: true, pal: a, mist: 0.6, blur: 1.8, haze: 0.66},
  {k: 0.045, y: 82, amp: 27, seed: 3, crag: true, pal: a, mist: 0.7, blur: 1.55, haze: 0.36},
  {k: 0.1, y: 96, amp: 15, seed: 1, trees: 80, small: 0.3, pal: b, mist: m[0], blur: 1.3, haze: 0.24},
  {k: 0.19, y: 109, amp: 16, seed: 5, trees: 42, small: 0.58, pal: c, mist: m[1], blur: 1, haze: 0.1},
  {k: 0.34, y: 128, amp: 15, seed: 8, trees: 16, small: 1.2, pal: d, mist: m[2], blur: 0.7, haze: 0}];
const F1_LIGHTS = [
  {name: 'MORNING', air: '#a9cbe0', bank: 0.85, side: 1, sun: [236, 66, 15], sunCol: '#fff6e4', sky: ['#4f86c0', '#7fb0d6', '#b4d3de', '#e4e6da', '#f8ead4'], cloud: ['#a9bfd2', '#d5dee2', '#fffaf0'], clouds: 7, cloudY: 30, mist: '#f0ecde',
   layers: faHills(['#8eadc6', '#a0bbcc', '#c0d0d4'], ['#7ba4a2', '#94b8a6', '#bcd2b2'], ['#477c66', '#659c70', '#94bc7c', '#c6da98'], ['#255a40', '#3c7c48', '#62a052', '#a6cc66'], [0.7, 0.55, 0.36]),
   turf: ['#e2f096', '#9ccf56', '#5cab45', '#33803a', '#1c5230'], earth: ['#2e1c16', '#4a2f20', '#6a472d', '#8a6340'], stone: ['#26332f', '#475850', '#71826f', '#a2b094', '#dde2be'], rays: 0.1, tint: ['#ffe6c4', 0.1], motes: '#fff8e8',
   lit: {amb: [1.0, 1.0, 0.98], key: '#fff4dc', edge: 0.62, dim: 0.3, low: 0.45, shadow: {len: 9, a: 0.4, col: '#163a30'}}, moon: {amb: [1, 1, 1], key: '#ffc4b4', edge: 0.55, dim: 0.22}, ship: {dim: 0.2, edge: 0.4, sky: ['#a8d0ec', 0.3, 20]}},
  {name: 'SUNSET', air: '#d98f94', bank: 0.6, side: 1, sun: [222, 70, 19], sunCol: '#ffe2bc', low: true, sky: ['#4c4a88', '#80629a', '#c47a90', '#ee9a78', '#f9b67c', '#fdd3a0'], cloud: ['#7c5c8c', '#c87a86', '#f6a478', '#ffd2a0'], under: true, clouds: 11, cloudY: 34, mist: '#f8b888',
   layers: faHills(['#a87496', '#bc8094', '#dc9a8c'], ['#8a6480', '#a8787c', '#dc9c76'], ['#553f5e', '#775660', '#8f7a5c', '#f0ac68'], ['#2a2e44', '#38484a', '#5a7048', '#eaa85c'], [0.55, 0.42, 0.26]),
   turf: ['#ffd094', '#c8b05a', '#5f8a44', '#3a6246', '#22383f'], earth: ['#22171f', '#38242a', '#553636', '#7a5044'], stone: ['#2c2638', '#4e4252', '#7e6664', '#b88a70', '#ffc890'], rays: 0.13, rayCol: '255,196,140', tint: ['#ff9c50', 0.16], motes: '#ffdcb0',
   lit: {amb: [0.78, 0.6, 0.7], key: '#ffd4a0', edge: 0.95, dim: 0.42, low: 0.95, shadow: {len: 30, a: 0.5, col: '#241a34'}}, moon: {amb: [0.88, 0.72, 0.85], key: '#ffa898', edge: 0.8, dim: 0.35}, ship: {amb: [0.96, 0.86, 0.88], dim: 0.35, edge: 0.75, sky: ['#f4b498', 0.34, 16]}},
  {name: 'DUSK', air: '#363670', bank: 0.5, side: 1, sun: null, sky: ['#141a3e', '#262c5c', '#48427c', '#7e5a8c', '#b87a8c'], cloud: ['#2a2c58', '#4a4274', '#80608c'], clouds: 11, cloudY: 34, mist: '#54508a', stars: true,
   layers: faHills(['#4c4678', '#584f80', '#6e5e8c'], ['#363a66', '#424870', '#545c7e'], ['#222c50', '#2c3c5a', '#3a5062', '#4c6670'], ['#121c38', '#1a2a44', '#26404e', '#385a5c'], [0.5, 0.4, 0.28]),
   turf: ['#7c9c9a', '#4a7470', '#2e5658', '#1e3c48', '#142838'], earth: ['#100e1e', '#1c182a', '#2a2436', '#3c3244'], stone: ['#141a30', '#28304a', '#404a62', '#5e6a7e', '#8e9aa6'], rays: 0, tint: ['#3c4a98', 0.12], motes: null,
   lit: {amb: [0.5, 0.5, 0.68], key: '#b4bce0', edge: 0.5, dim: 0.35, low: 0.3, gold: 0.85, shadow: {len: 3, a: 0.4, col: '#080a1c'}}, moon: {amb: [0.8, 0.66, 0.8], key: '#e08ca4', edge: 0.45, dim: 0.3}, ship: {amb: [0.58, 0.6, 0.72], dim: 0.35, edge: 0.4, sky: ['#8886b8', 0.3, 18]}},
];
const FA = {i: 0, cache: new Map(), lit: new Map(), W: 960, H: 230, TOP: 74};
let MT_NOW = null;                                                          // (level 6: the lake's light, going over to the mountains': game/mountain-art.js)
const faLight = () => MT_NOW || F1_LIGHTS[FA.i];
const FA_N = noise2(71, 64);                                               // periodic along x: over W, at W/64 a step
const faSin = (x, f, s) => Math.sin(x / FA.W * Math.PI * 2 * f + s);

// heads of leaf or cloud: round lobes, back to front, each lit from the light's side, with a scalloped edge
function faLobes(T, lobes, pal, side, {base = 1e9, up = 0.42, across = 0.3, mid = 0.46, scallop = 0.12, n = 7} = {}){
  for(const [lx, ly, r, k = 0] of lobes) for(let y = Math.floor(ly - r); y <= Math.min(base, ly + r); y++) for(let x = Math.floor(lx - r); x <= lx + r; x++){
    const dx = (x - lx) / r, dy = (y - ly) / r, d = Math.hypot(dx, dy), w = Math.abs(Math.sin(Math.atan2(dy, dx) * n / 2 + lx)); if(d > 1 - scallop * (1 - w)) continue;
    T.wset(x, y, ramp(pal, mid + k + (dx * side * across - dy * up) * (0.55 + d * 0.6) - (d > 0.72 && dy > 0.2 ? 0.14 : 0), x, y)); }
}
function faTree(T, x, g, s, pal, side, seed){
  const h = Math.round((11 + hash2(seed, 1) * 8) * s), n = 5 + (hash2(seed, 2) * 3 | 0), wide = 0.85 + hash2(seed, 3) * 0.45, lobes = [], tw = Math.max(1, Math.round(2.2 * s));
  for(let y = 0; y < h; y++) for(let w = 0; w < tw + (y < 2 ? 1 : 0); w++) T.wset(x + w - (tw >> 1), g - y, w === tw - 1 && side > 0 || w === 0 && side < 0 ? pal[1] : pal[0]);
  for(let i = 0; i < n; i++){ const u = (i + 0.5) / n * 2 - 1; lobes.push([x + u * 8.5 * wide * s, g - h - (1 - u * u) * 6 * s - hash2(seed, 20 + i) * 3 * s, (4.2 + (1 - u * u) * 2.4 + hash2(seed, 30 + i) * 1.4) * s, u * side * 0.1]); }
  lobes.sort((a, b) => a[1] - b[1]); lobes.push([x + side * 2 * s, g - h - 1.5 * s, 5 * s, 0.02]); faLobes(T, lobes, pal, side);
}
// the line of a range's top, at x along it
const faTop = (D, x) => { let h = 0.5 * faSin(x, D.crag ? 3 : 2, D.seed) + 0.3 * faSin(x, D.crag ? 7 : 5, D.seed * 2) + 0.14 * faSin(x, 13, D.seed * 3);
    if(D.giant) { const pk = (f, s) => 1 - Math.abs(faSin(x, f, s)); h = 0.95 * Math.pow(pk(1.5, D.seed), 1.9) + 0.6 * Math.pow(pk(3.5, 2), 1.7) + 0.24 * pk(9, 4) + 0.1 * pk(21, 1) + 0.04 * pk(47, 3) - 0.3; } else if(D.crag) h += (Math.abs(faSin(x, 11, D.seed)) + 0.5 * Math.abs(faSin(x, 23, D.seed * 1.7))) * 0.38 - 0.3; return FA.TOP - D.amp * h; };
function faLayer(L, D, end){                                                    // one range of hills, as wide as it takes to come round again (and no deeper than the next one hides)
  // (end: the last of the range, where it runs down into the lake: game/lake-art.js. {at: where its picture stops, along the range; len: how long the headland is; y: how low it meets the water})
  const T = new Pix(FA.W, D.k > 0.3 ? FA.H : 142), top = new Float32Array(FA.W), off = end ? (((end.at % FA.W) + FA.W) % FA.W) : 0, tip = FA.W - 40, to = x => end ? Math.max(0, Math.min(1, (x - FA.W + end.len) / (end.len - 40))) : 0, line = x => { const e = to(x), h = faTop(D, (x + off + FA.W) % FA.W); return x > tip ? h : h + (end ? (end.y - h) * Math.pow(e, 1.7) : 0); }, foot = x => { const e = to(x); return !e ? T.h : end.y + 0.6 + (T.h - end.y) * Math.pow(1 - e, 2) * (1 + 0.12 * Math.sin(x * 0.07) * e) + Math.sin(x * 0.21) * (1 - e); };
  for(let x = 0; x < FA.W; x++) top[x] = line(x);
  if(D.trees) for(let i = 0; i < D.trees; i++){ const x = (Math.round((i + hash2(i, D.seed) * 0.9) / D.trees * FA.W) + FA.W - off) % FA.W, n = hash2(i, D.seed + 1) < 0.4 ? 3 : 1;
    for(let j = 0; j < n; j++){ const X = (x + j * Math.round(11 * D.small)) % FA.W; if(end && to(X) > 0.72 && X < FA.W - 24) continue; faTree(T, X, Math.round(top[X]) + 2, D.small * (0.8 + hash2(i, j) * 0.4), D.pal, L.side, i * 7 + j + D.seed * 100); } }
  for(let x = 0; x < FA.W; x++){ const slope = end ? (line(Math.min(tip, x + 6)) - line(x - 6)) / 12 : (top[(x + 6) % FA.W] - top[(x + FA.W - 6) % FA.W]) / 12, X = (x + off) % FA.W, low = Math.min(T.h, foot(x));
    if(end && x > tip){ for(let y = 0; y < T.h; y++) T.d[y * T.w + x] = 0; continue; }
    for(let y = Math.round(top[x]); y < low; y++){ const d = y - top[x], fold = D.crag ? Math.sin((X + d * 0.7) * 0.13 + D.seed) * 0.14 + Math.sin((X - d * 0.5) * 0.31) * 0.06 : FA_N(X * 64 / FA.W * 2, y * 0.09 + D.seed) * 0.34 - 0.17;
      T.set(x, y, ramp(D.pal, d < 1.2 ? 0.98 : 0.7 - d / (D.crag ? 90 : 60) + slope * L.side * 0.5 + fold, x, y)); }
    if(low < T.h){ const f = Math.round(low); for(let j = 0; j < 30 && f + j < T.h; j++){ const q = T.d[Math.max(0, f - 1 - Math.round(j * 1.2)) * T.w + x]; if(!(q >>> 24)) break; T.d[(f + j) * T.w + x] = (q & 0xffffff) | (Math.round(150 * Math.pow(1 - j / 30, 1.2)) << 24); } } }                    // (and stands in the water, upside down)
  T.done();
  if(D.mist){ const g = T.g, M = hex(L.mist), gr = g.createLinearGradient(0, FA.TOP - 10, 0, FA.TOP + 50); gr.addColorStop(0, `rgba(${M},0)`); gr.addColorStop(1, `rgba(${M},${D.mist})`);   // mist, lying in the valley: soft
    g.globalCompositeOperation = 'source-atop'; g.fillStyle = gr; g.fillRect(0, 0, FA.W, T.h); g.globalCompositeOperation = 'source-over'; }
  return T.cv;
}
function faClouds(L){ const T = new Pix(FA.W, 130);
  for(let i = 0; i < L.clouds; i++){ const cx = (i + hash2(i, 5) * 0.8) / L.clouds * FA.W, s = (L.big ? 1.5 : 0.85) * (0.6 + hash2(i, 6) * 0.8), base = Math.round(L.cloudY + hash2(i, 7) * 26 + (L.big ? 14 : 0)), n = 7 + (hash2(i, 8) * 4 | 0), lobes = [];
    for(let j = 0; j < n; j++){ const u = (j + 0.5) / n * 2 - 1; lobes.push([cx + u * (L.under ? 48 : 36) * s, base - (1 - u * u) * (L.under ? 4 : 9) * s * (0.4 + 0.6 * hash2(i, 40 + j)), (4 + (1 - u * u) * (L.under ? 5 : 10) * (0.6 + hash2(i, 50 + j) * 0.6)) * s]); }
    lobes.sort((a, b) => a[1] - a[2] - b[1] + b[2]); faLobes(T, lobes, L.cloud, L.side, {base, up: L.under ? -0.5 : 0.5, across: 0.18, mid: L.under ? 0.4 : 0.62, scallop: 0.05, n: 5}); }   // (at sunset the light's from under them)
  return T.done(); }
function faGet(what, make){ const k = FA.i + what; if(!FA.cache.has(k)) FA.cache.set(k, make()); return FA.cache.get(k); }
// a strip that comes round again, moved a third of a game pixel at a time (one of the screen's), out of focus and hazed for its distance
function faWrap(cv, x, y, blur = 0, haze = 0){ const w = cv.width, o = {wrapX: true, full: true, blur, haze: haze ? {a: haze, col: faLight().air} : null}, at = v => Math.round(v * SCALE) / SCALE;
  const [l, , r] = viewBox(); for(let X = Math.floor((l + x) / w) * w - x; X < r; X += w) depthDraw(cv, at(X), at(y), o); }
// banks of mist, drifting between the hills: soft
function faBank(L){ const cv = depthCanvas(FA.W, 60), g = cv.getContext('2d'), C = hex(L.mist); for(let i = 0; i < 15; i++){ const x = (i + hash2(i, 91) * 0.8) / 15 * FA.W, y = 24 + hash2(i, 92) * 16, rx = 46 + hash2(i, 93) * 70, ry = 6 + hash2(i, 94) * 11, a = 0.3 + hash2(i, 95) * 0.4;
    for(const o of [-FA.W, 0, FA.W]){ g.save(); g.translate(x + o, y); g.scale(rx, ry); const q = g.createRadialGradient(0, 0, 0, 0, 0, 1); q.addColorStop(0, `rgba(${C},${a})`); q.addColorStop(0.5, `rgba(${C},${a * 0.45})`); q.addColorStop(1, `rgba(${C},0)`); g.fillStyle = q; g.fillRect(-1, -1, 2, 2); g.restore(); } } return cv; }
function faGlow(x, y, r, col, stops){ const g = ctx.createRadialGradient(x, y, 0, x, y, r), C = hex(col); for(const [at, a] of stops) g.addColorStop(at, `rgba(${C},${a})`); ctx.fillStyle = g; const [l, t, R, b] = viewBox(), X = Math.max(l, x - r), Y = Math.max(t, y - r); if(x + r > X && y + r > Y && X < R && Y < b) ctx.fillRect(X, Y, Math.min(R, x + r) - X, Math.min(b, y + r) - Y); }

// the nearest hills' ground, on down from where their picture stops: the view only sees that low when it's drawn back (as far along as `to`)
function faFloor(L, D, y, to){ const [l, , r, b] = viewBox(), Y = y + FA.H, R = Math.min(r, to ?? r); if(!viewBack || Y >= b || R <= l) return; const air = hex(L.air), mix = hex(D.pal[0]).map((v, i) => Math.round(v * (1 - D.haze) + air[i] * D.haze)).join(), g = ctx.createLinearGradient(0, Y - 56, 0, Y - 8);
  g.addColorStop(0, `rgba(${mix},0)`); g.addColorStop(1, `rgb(${mix})`); ctx.fillStyle = g; ctx.fillRect(l, Y - 56, R - l, b - Y + 56); }
function faBackground(cx, cy){ if(faLight().lake) return laBackground(cx, cy); const L = faLight(), lift = (cy - 400) * 0.1, [l, t, r, b] = viewBox(), sky = ctx.createLinearGradient(0, t * 0.25, 0, 140); L.sky.forEach((c, i) => sky.addColorStop(i / (L.sky.length - 1), c)); ctx.fillStyle = sky; ctx.fillRect(l, t, r - l, b - t);
  if(L.stars && !(F1_S.turn > 0.1)) viewFar(() => { for(let i = 0; i < 46; i++){ ctx.globalAlpha = (1 - Math.min(1, (F1_S.turn || 0) * 10)) * (0.35 + 0.5 * hash2(i, 3)) * (0.75 + 0.25 * Math.sin(frame / 40 + i)); ctx.fillStyle = '#e4e8ff'; ctx.fillRect(hash2(i, 1) * VW | 0, hash2(i, 2) * 74 | 0, 1, 1); } }); ctx.globalAlpha = 1; if(F1.sky) F1.sky(cx, cy);                 // (and whatever else a level has up there: level 3's stars)
  if(L.sun){ const [x, y, r] = L.sun, Y = y - lift * 0.5; faGlow(x, Y, r * (L.low ? 10 : 7), L.sunCol, L.low ? [[0, 0.9], [0.12, 0.5], [0.4, 0.2], [1, 0]] : [[0, 0.8], [0.15, 0.42], [1, 0]]); ctx.fillStyle = L.low ? '#fff0d8' : '#fffaf0'; ctx.beginPath(); ctx.arc(x, Y, r, 0, 7); ctx.fill(); }
  depthLayer(1, () => {
  faWrap(faGet('clouds', () => faClouds(L)), cx * 0.012 + frame * 0.02, -lift * 0.4, 1.1, 0.12);
  if(typeof laNear === 'function' && laNear(cx)) laRanges(L, cx, lift); else L.layers.forEach((D, i) => { faWrap(faGet('l' + i, () => faLayer(L, D)), cx * D.k, D.y - FA.TOP - lift * (0.6 + D.k * 3), D.blur, D.haze);
    if(i > 0 && i < 4){ ctx.globalAlpha = L.bank; faWrap(faGet('bank', () => faBank(L)), cx * (D.k + 0.03) + frame * (0.03 + i * 0.02) + i * 300, D.y - 26 + i * 5 - lift * (0.6 + D.k * 3)); ctx.globalAlpha = 1; }
    if(L.sun && (i === 1 || i === 3)){ const [sx, sy, r] = L.sun; ctx.save(); ctx.globalCompositeOperation = 'screen'; faGlow(sx, sy + 8, r * 6, L.sunCol, [[0, i === 1 ? 0.5 : L.low ? 0.36 : 0.28], [1, 0]]); ctx.restore(); } }); if(!(typeof laNear === 'function' && laNear(cx))){ const D = L.layers[4]; faFloor(L, D, D.y - FA.TOP - lift * (0.6 + D.k * 3)); } }, {baked: true});                 // the sun, bleeding over the hills' edges
}

// ── the land ──
// blades hanging over an edge: how far down they reach at x
function faFringe(x, step, len, seed){ let m = 0; const c = Math.floor(x / step); for(let i = c - 1; i <= c + 1; i++){ const at = (i + hash2(i, seed)) * step, L = len * (0.45 + 0.55 * hash2(i, seed + 1)); m = Math.max(m, L * (1 - Math.abs(x + 0.5 - at) / (step * 0.8))); } return m; }
const faTurfEnds = x => { const a = 1 + faFringe(x, 4, 4, 11), b = Math.max(a + 1, 4 + faFringe(x, 6, 6, 21)), c = Math.max(b + 1, 7 + faFringe(x, 7, 9, 31)); return [a, b, c, c + 1.6]; };
// stone's flat faces: which face a place is on, and how near its edge
function faFacet(x, y){ const X = x / 15, Y = y / 10, i0 = Math.floor(X), j0 = Math.floor(Y); let d1 = 9, d2 = 9, id = 0, ox = 0, oy = 0;
  for(let j = j0 - 1; j <= j0 + 1; j++) for(let i = i0 - 1; i <= i0 + 1; i++){ const dx = X - i - hash2(i, j + 500), dy = Y - j - hash2(i + 700, j), d = Math.abs(dx) * 0.6 + Math.hypot(dx, dy) * 0.6; if(d < d1){ d2 = d1; d1 = d; id = hash2(i * 3 + 1, j * 7 + 2); ox = dx; oy = dy; } else if(d < d2) d2 = d; }
  return [id, (d2 - d1) * 10, ox, oy]; }

function faPaint(T, x0, y0, x1, y1){
  const L = F1.ground ? F1.ground(x0) : faLight(), N = (x, y) => PG_NOISE(x * 0.05, y * 0.05), S = L.side; if(y1 <= 200) return;
  const ends = []; for(let x = x0; x < x1; x++) ends.push(faTurfEnds(x));
  const turf = (x, d, lit = 0) => { const e = ends[x - x0]; T.set(x, turf.y, L.turf[d < 1 ? (lit > -0.2 ? 0 : 1) : d < e[0] - (lit < -0.1 ? 2 : 0) ? 1 : d < e[1] ? 2 : d < e[2] ? 3 : 4]); };
  const carved = F1.rockBit && FA.i === LAKE && x1 > F6.marks.start;                  // (level 6's rock's the Ridge's: level-06-stone.js)
  const rock = (x, y, nx, ny, foot) => { if(carved && x > F6.marks.start){ T.set(x, y, F1.rockBit(x, y, 0.52 + nx * S * 0.16 - ny * 0.13 - foot)); return; } const [id, edge, ox, oy] = faFacet(x, y), crack = edge < 0.9 && id < 0.75; T.set(x, y, ramp(L.stone, 0.5 + nx * S * 0.24 - ny * 0.3 + (id - 0.5) * 0.3 + (ox * S - oy) * 0.12 - foot - (crack ? 0.3 : 0) + (!crack && edge < 2.2 && oy < 0 ? 0.12 : 0), x, y)); };
  for(const [ax, ay, bx, by, m] of F1_CAVES) for(let y = Math.max(ay, y0); y < Math.min(by, y1); y++) for(let x = Math.max(ax, x0); x < Math.min(bx, x1); x++){
    const q = (y - ay) / (by - ay), into = Math.abs(m) * 4 * q * (1 - q); if(m > 0 ? x < ax + 14 - into : x > bx - 12 + into) continue;
    T.set(x, y, ramp([L.earth[0], L.earth[1]], 0.1 + N(x, y) * 0.4 + Math.max(0, 1 - (m > 0 ? x - ax : bx - x) / 40) * 0.5, x, y)); }
  if(F1.backs) F1.backs(T, x0, y0, x1, y1, L);                                  // (and the backs of holes: level 3's pit)
  // undergrowth behind him (the grass out in the open is drawn live: field-life.js): grass in tufts, ferns, daisies (white: the only yellow heads are the Turners')
  for(let x = x0 - 14; x < x1 + 14; x++){ if(x < 2 || x > F1.w - 2) continue; const g = F1_Y[x]; if(F1.buried && F1.buried(x, 1)) continue; if(g < y0 - 4 || g - 28 > y1 || Math.abs(F1_Y[Math.min(F1.w - 1, x + 3)] - g) > 6 || x > F1_CLIFF - 80 && x < F1_CLIFF + 4) continue;
    const thick = N(x * 0.7, 9);
    if(thick > 0.52 && hash2(x, 64) < 0.07) for(let k = -3; k <= 3; k++){ const n = 8 + hash2(x, 70 + k) * 6, a = k * 0.42; for(let i = 1; i < n; i++){ const X = x + Math.sin(a) * i * 1.1, Y = g - Math.cos(a) * i + i * i * 0.035 * Math.abs(k), w = Math.sin(i / n * Math.PI) * 1.8; for(let q = 0; q <= w; q++){ T.set(X, Y + q, L.turf[k * S >= 0 ? 3 : 4]); } T.set(X, Y, L.turf[k * S > 0 ? 1 : k * S === 0 ? 2 : 3]); } }   // a fern
    if(F1.buried && F1.buried(x)) continue; if(!FL_LIVE[x] && hash2(x, 61) < 0.2 + thick * 0.45){ const h = 2 + hash2(x, 62) * (3 + thick * 8), l = (hash2(x, 63) - 0.5) * h * 0.8, c = l * S > 0 ? 1 : 2; for(let i = 0; i <= h; i++) T.set(x + l * (i / h) * (i / h), g - i, L.turf[i > h * 0.55 ? c : i > h * 0.25 ? 3 : 4]); }
    if(hash2(x, 65) < 0.02){ const h = 4 + hash2(x, 66) * 5 | 0; for(let i = 0; i < h; i++) T.set(x, g - i, L.turf[2]); const w = ramp(['#8890a8', '#ffffff'], L.stars ? 0.2 : 0.99); T.set(x - 1, g - h, w); T.set(x + 1, g - h, w); T.set(x, g - h - 1, w); T.set(x, g - h + 1, w); T.set(x, g - h, L.turf[1]); } }
  for(let x = x0; x < x1; x++){ const g = F1_Y[x], lit = (F1_Y[Math.min(F1.w - 1, x + 4)] - F1_Y[Math.max(0, x - 4)]) / 8 * S * (Math.abs(x - F1_CLIFF) < 6 ? 0 : 1), depth = ends[x - x0][3];
    for(let y = Math.max(g, y0); y < y1; y++){ const d = y - g; if(d < depth){ turf.y = y; turf(x, d, lit); continue; }
      const deep = x >= F1_CLIFF && x < F1_CLIFF + 170 && y > 500 ? Math.min(d, Math.max(0, y - 640) + x - F1_CLIFF) : x >= F7.X0 ? F7.deep(x, y, d) : d;                                            // (how far in from the open air: the cliff's face counts)
      const cx = Math.floor(x / 26), cy = Math.floor(y / 19), px = cx * 26 + 9 + hash2(cx, cy) * 8, py = cy * 19 + 6 + hash2(cy, cx + 99) * 7, long = 1.5 + hash2(cx, cy + 17) * 0.7, r = hash2(cx + 5, cy) < 0.36 ? Math.min(2 + hash2(cx, cy + 7) * 3.4, Math.min(px - cx * 26, cx * 26 + 25 - px) / long / 1.26, Math.min(py - cy * 19, cy * 19 + 18 - py) / 1.8) : 0, lean = (hash2(cx, cy + 31) - 0.5) * 0.9, dx = (x - px) / (r * long || 1), dy = (y - py + (x - px) * lean * 0.5) / (r || 1), q = Math.max(Math.abs(dx) * 0.5 + Math.abs(dy) * 0.95, Math.hypot(dx, dy) * 0.95);   // stones in it
      const sunk = Math.min(0.5, deep / 240);
      if(r && py - r > F1_Y[Math.max(0, Math.min(F1.w - 1, Math.round(px)))] + 23 && q < 1.18){ if(q < 1) T.set(x, y, ramp(L.stone, (dy < -0.35 ? 0.8 : dy + dx * -S * 0.5 < 0.25 ? 0.58 : 0.36) - sunk, x, y)); else T.set(x, y, ramp(L.earth, 0.3 - sunk * 0.6, x, y)); continue; }
      const rx = Math.floor(x / 11), hang = hash2(rx, 81) < 0.4 ? 5 + hash2(rx, 82) * 20 : 0, k = d - depth; if(k < hang && x === rx * 11 + 5 + Math.round(Math.sin(k * 0.3 + rx) * 2)){ T.set(x, y, ramp(L.earth, 0.95 - k / hang * 0.25, x, y)); continue; }   // and roots hanging into it
      const lie = y + (N(x * 0.5, 30) - 0.5) * 46, bed = ((lie / 23) % 1 + 1) % 1;                                                                                    // it lies in beds
      const chip = hash2(x >> 1, y) < 0.012 ? 0.2 : hash2(x >> 1, y + 9000) < 0.012 ? -0.2 : 0;
      T.set(x, y, ramp(L.earth, 0.84 - Math.min(0.6, deep / 200) + (N(x * 0.6, lie * 2.4) - 0.5) * 0.3 - (bed < 0.09 ? 0.12 : 0) + chip - (d < depth + 3 ? 0.34 : d < depth + 5 ? 0.16 : 0), x, y, 4)); } }
  for(let y = Math.max(500, y0); y < Math.min(642, y1); y++){ const bed = hash2(y >> 3, 21), out = Math.round(1.5 + (y - 500) / 45 + 2.6 * N(y * 1.9, 40) + 2.2 * bed);
    for(let x = Math.max(F1_CLIFF - out, x0); x < Math.min(F1_CLIFF + 30, x1); x++){ const e = x - F1_CLIFF + out; if(y < F1_Y[Math.max(F1_CLIFF, x)] + 9 || e > 15 + 13 * N(x, y)) continue;
      const m = hash2(y >> 3, 31) < 0.5 ? 1 + faFringe(x, 4, 5, y >> 3) : 0; if(y % 8 < m && e < 3 + hash2(y >> 3, 32) * 9) T.set(x, y, L.turf[y % 8 < 1 ? 1 : y % 8 < 2 ? 2 : 3]); else rock(x, y, -Math.max(0, 1 - e / 7) * 0.8, y % 8 === 0 ? 0.7 : y % 8 === 1 ? -0.5 : 0, bed * 0.12 + e * 0.012); } }
  const mossy = (x, y, d, flat) => { const e = ends[x - x0]; if(!flat){ if(d < 2) T.set(x, y, L.turf[d < 1 ? 1 : 2]); return d < 2; } if(d >= e[2] * 0.72 + 1) return false; T.set(x, y, L.turf[d < 1 ? 0 : d < e[0] * 0.8 ? 1 : d < e[1] * 0.75 ? 2 : d < e[2] * 0.72 ? 3 : 4]); return true; };
  const was = MT_NOW; if(carved) MT_NOW = mtRockLight(Math.max(x0, F6.marks.start + 1));
  for(const k of F1_ROCKS){ const [bx, by, bw, bh, a, b] = k, foot = by + bh, tall = bh > 60;
    for(let x = Math.max(bx, x0); x < Math.min(bx + bw, x1); x++){ const top = f1Top(k, x), l = x - bx, r = bx + bw - 1 - x, e = Math.min(l, r), flat = Math.abs(f1Top(k, Math.min(bx + bw - 1, x + 2)) - f1Top(k, Math.max(bx, x - 2))) < 5;
      for(let y = Math.max(top, y0); y < Math.min(foot, y1, F1_Y[x] + 7 + (hash2(x >> 1, 8) * 5 | 0)); y++){ const d = y - top, up = foot - 1 - y;
        if(carved && bx > F6.marks.start){ const lone = foot < F1_Y[x] - 6, id = bx % 50, n = Math.max(0, Math.min(5, 1.4 + 0.4 * l5Out(l < r ? bx : bx + bw, y) + 1.5 * mtWob(y * 0.09, id))) * (tall ? 1 : 0.7) + (lone ? Math.pow(Math.max(0, 13 - up) / 13, 2) * 8 : 0); if((e < n && d > 1 || lone && up < 1.5 + 1.5 * mtWob(x * 0.35, id)) && !F1_ROCKS.some(o => o !== k && x > o[0] - 8 && x < o[0] + o[2] + 8 && y > f1Top(o, Math.max(o[0], Math.min(o[0] + o[2] - 1, x))) && y < o[1] + o[3])) continue; }          // (rough down its sides; and round underneath, if it's off the ground)
        else if(tall && (e < 2.2 + 2.2 * Math.sin(y * 0.11 + bx) || e < 9 && up < 9 && (9 - e) * (9 - e) + (9 - up) * (9 - up) > 81)) continue;
        if((a || b) && mossy(x, y, d, flat)) continue;
        if(tall && !(carved && bx > F6.marks.start)){ const m = N(x * 1.3 + 9, y * 0.7) - 0.64 - Math.max(0, (S > 0 ? l : r) - bw * 0.3) * 0.012 - faFringe(x, 4, 0.05, 77); if(m > 0){ T.set(x, y, L.turf[m < 0.03 ? 4 : hash2(x >> 1, (y + (x & 1)) >> 2) < 0.4 ? 2 : 3]); continue; } }                                       // moss down its shaded side
        const R = Math.min(14, bw / 3); rock(x, y, (l < R && a ? -(1 - l / R) : 0) + (r < R && b ? 1 - r / R : 0), d < 9 ? -0.3 : up < 7 ? 0.8 : 0, 0); } } }
  for(const [bx, by, bw, bh] of F1_BOX) for(let x = Math.max(bx, x0); x < Math.min(bx + bw, x1); x++){ const l = x - bx, r = bx + bw - 1 - x, e = Math.min(l, r), low = bh - Math.max(0, 5 - e) * 0.9 + (faFacet(x, by)[0] - 0.5) * 6 + (N(x * 2.4, by) - 0.5) * 4;   // a ledge: flat on top, broken underneath, moss hanging off it
    const hang = hash2(x >> 1, by) < 0.14 ? 5 + hash2(x >> 1, by + 1) * 9 : 0;
    for(let y = Math.max(by, y0); y < Math.min(by + bh + 14, y1); y++){ const d = y - by; if(d >= low && d > hang) break; if(mossy(x, y, d, true)) continue; if(d < hang){ T.set(x, y, L.turf[d > hang - 2 ? 1 : 3]); continue; } rock(x, y, l < 6 ? -(1 - l / 6) : r < 6 ? 1 - r / 6 : 0, d > low - 3 ? 0.8 : 0, 0.06); }
    const h = hash2(x, by + 5) < 0.35 ? 1 + hash2(x, by + 6) * 4 : 0; for(let i = 1; i <= h; i++) if(by - i >= y0 && by - i < y1) T.set(x, by - i, L.turf[i > 2 ? 1 : 2]); }
  MT_NOW = was;
  if(F1.frost) F1.frost(T, x0, y0, x1, y1);                                 // (and what's lying on it: level 6's snow)
}
// a boulder that turns to watch him: field stone, a cap of moss
function faRock(w, h){ const L = faLight(), T = new Pix(w, h); for(let y = 0; y < h; y++) for(let x = 0; x < w; x++){ const dx = (x - w / 2 + 0.5) / (w / 2), dy = (y - h + 0.5) / h, d = Math.pow(Math.abs(dx), 2.4) + dy * dy; if(d > 1) continue;
    const top = -Math.sqrt(1 - Math.pow(Math.abs(dx), 2.4)) * h, m = y - h - top - faFringe(x, 4, 4, w); if(m < 1.5 && Math.abs(dx) < 0.8) T.set(x, y, L.turf[m < -2 ? 0 : m < -0.5 ? 1 : m < 0.6 ? 2 : 4]);
    else { const [id, edge] = faFacet(x + w * 9, y); T.set(x, y, ramp(L.stone, 0.44 + dx * L.side * 0.3 - (dy + 0.5) * 0.4 + (id - 0.5) * 0.22 - (edge < 0.9 ? 0.18 : 0) - (y > h - 3 ? 0.2 : 0), x, y)); } } return T.done(); }
F1_C.rockArt = r => l6In(r.x, () => faGet((r.small ? 'rs' : 'rb') + (r.x > F6.marks.start ? faLight().earth[1] + (r.x > F6.snowed) : ''), () => r.small ? faRock(18, 13) : faRock(27, 19)));

// ── the light over it all: shafts from the sun, motes in them ──
function faFront(cx, cy){ const L = faLight(), R = L.rayCol || '255,250,236';
  if(L.rays){ ctx.save(); ctx.globalCompositeOperation = 'screen'; const sx = L.sun[0]; for(let i = 0; i < 5; i++){ const w = 13 + hash2(i, 1) * 22, x = sx - 250 + i * 66 - (cx * 0.1) % 66, a = L.rays * (0.65 + 0.35 * Math.sin(frame / 90 + i * 2)), g = ctx.createLinearGradient(0, 20, 0, 185);
      g.addColorStop(0, `rgba(${R},0)`); g.addColorStop(0.35, `rgba(${R},${a})`); g.addColorStop(1, `rgba(${R},0)`); ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(x + 120, 0); ctx.lineTo(x + 120 + w * 0.6, 0); ctx.lineTo(x + w, VH); ctx.lineTo(x - w * 0.6, VH); ctx.fill(); } ctx.restore(); }
  if(L.motes) for(let i = 0; i < 16; i++){ const x = ((i * 47 + frame * (0.08 + hash2(i, 1) * 0.1) - cx * 0.9) % (VW + 20) + VW + 20) % (VW + 20) - 10, y = 50 + hash2(i, 2) * 95 + Math.sin(frame / 60 + i) * 7; ctx.globalAlpha = 0.35 + 0.35 * Math.sin(frame / 35 + i * 3); ctx.fillStyle = L.motes; ctx.fillRect(Math.round(x), Math.round(y), 1, 1); } ctx.globalAlpha = 1;
  if(L.tint){ ctx.save(); ctx.globalCompositeOperation = 'soft-light'; ctx.globalAlpha = L.tint[1] * 3; ctx.fillStyle = L.tint[0]; ctx.fillRect(0, 0, VW, VH); ctx.restore(); }
}

// ── him and Moon in it ──
// Each takes the light of the hour (engine/lighting.js, litSprite). Under rock it goes: `cover` is how deep in the dark a place is, 0 to 1,
// in quarters. Moon keeps more of his own colour, being light himself, and his sunlit edge is coral, never honey (never near gold).
const faCover = (x, y) => { let k = 0; for(const [ax, ay, bx, by] of F1_CAVES) if(y > ay && y <= by + 6) k = Math.max(k, Math.min(1, Math.min(x - ax, bx - x) / 26)); return Math.max(0, Math.round(k * 4) / 4); };
function faLit(who, x, y){ const L = faLight(), k = faCover(x, y), id = who + FA.i + '/' + k + (L.few ? 'm' + L.few : ''); let o = FA.lit.get(id); if(o) return o; const b = L[who === 'moon' ? 'moon' : 'lit'], under = who === 'moon' ? 0.72 : 0.56;
  o = {low: L.lit.low, gold: L.lit.gold, ...b, id, side: L.side, amb: b.amb.map((v, i) => v * (1 - k * (1 - under * [0.94, 0.96, 1.1][i]))), edge: b.edge * (1 - k), shadow: {...L.lit.shadow, len: L.lit.shadow.len * (1 - k)}}; FA.lit.set(id, o); return o; }
F1.lit = () => faLit('lit', P.x + P.w / 2, P.y + P.h / 2);
F1.shipLit = () => { const L = faLight(), id = 'ship' + FA.i; if(!FA.lit.has(id)) FA.lit.set(id, {...L.lit, ...L.ship, id, side: L.side, wide: 2, lamps: [[92, 36, 5], [84, 5, 4]], shadow: {...L.lit.shadow, len: L.lit.shadow.len * 1.6, a: L.lit.shadow.a * 1.4}}); return FA.lit.get(id); };   // the Kestrel: metal, so it takes the sky as well
F1_C.moonLit = M => faLit('moon', M.x, M.y - 4);

// ── the day ──
let F1_TERRAIN = null;
function faSet(i){ FA.i = i; const L = faLight(); L.turf.forEach((c, k) => F1_TURF[k] = c); L.earth.forEach((c, k) => F1_EARTH[k] = c); if(F1_TERRAIN) terrainFree(F1_TERRAIN); }
const faBuild = () => F1_TERRAIN = tiledTerrain({w: F1.w, h: F6.h}, faPaint, 64);          // (small tiles: a big one takes long enough to paint to be felt)
{ F1.depth = {focus: 0, range: 0.05, far: {blur: 1.6, haze: 0}}; const play = F1.play, label = () => `${TOUCH ? 'TAP' : 'L'}  ${faLight().name}`, next = () => faSet((FA.i + 1) % 3),
    tune = () => `${TOUCH ? 'TAP' : 'V'}  ${SND.want !== 'playground' ? 'NEW' : 'OLD'} MUSIC`, swap = () => { LEVELS[lv].own = LEVELS[lv].own || LEVELS[lv].song; const to = SND.want !== 'playground' ? 'playground' : LEVELS[lv].own; LEVELS[lv].song = to; SND.want = to; if(MUSIC.context) MUSIC.play(to, {at: 'bar', section: [to === 'playground' && {trail: 'walk', trail2: 'water'}[MUSIC.state.sec], MUSIC.state.sec].find(q => q && MUSIC.pieces[to].sections[q]), fade: 1}); };   // (while Scott's choosing)
  play.drawFG = (cx, cy) => faFront(cx, cy);
  const far = 'VIEW (Z)', back = () => { if(F1_S.epic) return; VIEW && !VIEW.to.home ? viewHome(120) : viewTo(0.35, {frames: 150}); };               // (to try the drawn-back view while playing: engine/view.js)
  play.drawHUD = () => { const s = label(); ctx.fillStyle = FRM.bg + '0.6)'; ctx.fillRect(4, 4, textW(s) + 6, 10); px(s, 7, 7, FRM.text);
    const m = tune(); ctx.fillStyle = FRM.bg + '0.6)'; ctx.fillRect(4, 16, textW(m) + 6, 10); px(m, 7, 19, FRM.text); ctx.fillStyle = FRM.bg + '0.6)'; ctx.fillRect(4, 28, textW(far) + 6, 10); px(far, 7, 31, FRM.text); };
  const lake = () => typeof nightCan === 'function' && nightCan();                    // (level 3: straight to the lake. level-03-night.js)
  play.key = e => { if(e.code === 'KeyN' && !e.repeat && lake()) nightGo(); if(e.code === 'KeyL' && !e.repeat) next(); if(e.code === 'KeyV' && !e.repeat) swap(); if(e.code === 'KeyZ' && !e.repeat) back(); };
  c.addEventListener('pointerdown', e => { if(mode !== 'play' || LEVEL !== F1 || paused) return; const r = c.getBoundingClientRect(), x = (e.clientX - r.left) / r.width * VW, y = (e.clientY - r.top) / r.height * VH; if(F1_S.three){ if(lake() && x < textW(nightTag()) + 14 && y < 18) nightGo(); return; } if(x < textW(label()) + 14 && y < 15) next(); else if(x < textW(tune()) + 14 && y < 28) swap(); else if(x < textW(far) + 14 && y < 40) back(); });
  faSet(0);
}

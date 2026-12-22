// ═══ The Field's art: three lights to choose from (LEVEL_01.md: The art pass) ═══
// Scott, 2026-12-22: "I want to do an art pass on this level before progressing to the next... if we can nail the first level of each
// area in perfect detail, it'll make it easier to design and complete the remaining levels in that area".
// The first choice is the light, since every colour hangs on it. The whole level is painted in each; L (or a tap on the label) goes
// from one to the next, and to the rough version. Once one's chosen the others go, and so does the label.
// The dictionary's rules: "Pixels for what you touch, light for what's alive" (the land is crisp; haze, mist and sunlight may be soft);
// field stone is grey-green and mossed; the field is "almost Earth... green, bright and calm"; gold is Immortal's alone, so the
// sunlight is cream or white, never gold; the planet's blue is only for what attacks.
//   sun [x, y, size] on screen, or none; side: which way the light comes from (1 right, -1 left)
//   layers, far to near: {k (how fast it moves), y, amp, seed, pal, trees (how many), mist (how thickly it lies at its foot)}

const F1_LIGHTS = [
  {name: 'MORNING MIST', side: 1, sun: [236, 66, 15], sunCol: '#fff6e4', sky: ['#5b8cc0', '#7facd0', '#a8c8da', '#d2dcd8', '#efe6d6'], cloud: ['#b8c8d4', '#d8dcdc', '#f6efe4'], clouds: 7, cloudY: 30, mist: '#eae8dc',
   layers: [{k: 0.04, y: 74, amp: 30, seed: 3, crag: true, pal: ['#8fabc0', '#9db6c6', '#b2c5cc']}, {k: 0.1, y: 92, amp: 16, seed: 1, trees: 46, small: 0.45, pal: ['#7fa3a0', '#93b3a6', '#adc6b0'], mist: 0.75},
     {k: 0.2, y: 108, amp: 17, seed: 5, trees: 26, small: 0.8, pal: ['#4f7f68', '#669870', '#86b27c', '#abc98e'], mist: 0.6}, {k: 0.34, y: 128, amp: 15, seed: 8, trees: 15, small: 1.25, pal: ['#2f6044', '#417a4a', '#5c9652', '#86b560'], mist: 0.42}],
   turf: ['#d3e88c', '#94c558', '#579843', '#387636', '#22502c'], earth: ['#2a1c14', '#412c1e', '#5b402a', '#755638'], stone: ['#2c3734', '#4a5850', '#6d7c6c', '#95a28a', '#c3c9a8'], rays: 0.09, tint: ['#ffe9c8', 0.10], motes: '#fff8e8'},
  {name: 'HIGH NOON', side: -1, sun: null, sky: ['#1f62b2', '#3a83ca', '#64a8de', '#98cbec', '#c4e2f2'], cloud: ['#a8c4dc', '#d6e6f2', '#ffffff'], clouds: 9, cloudY: 46, big: true, mist: '#cfe6ee',
   layers: [{k: 0.04, y: 78, amp: 30, seed: 3, crag: true, pal: ['#6f98c4', '#84aad0', '#a0c0dc']}, {k: 0.1, y: 94, amp: 16, seed: 1, trees: 46, small: 0.45, pal: ['#4f8f94', '#62a48e', '#80ba8c'], mist: 0.3},
     {k: 0.2, y: 110, amp: 17, seed: 5, trees: 26, small: 0.8, pal: ['#2c7048', '#3c8a48', '#58a64c', '#80c45a'], mist: 0.16}, {k: 0.34, y: 130, amp: 15, seed: 8, trees: 15, small: 1.25, pal: ['#1a5230', '#276c34', '#3c8a38', '#5fab42'], mist: 0.06}],
   turf: ['#b8ea58', '#74c23e', '#429a34', '#2b762b', '#195122'], earth: ['#2c1a10', '#472c1a', '#654126', '#825a36'], stone: ['#2a3430', '#48584c', '#6c7e68', '#94a486', '#ccd6b0'], rays: 0, tint: null, motes: null},
  {name: 'AFTER THE RAIN', side: 1, sun: null, sky: ['#26344c', '#374a64', '#50687e', '#8298a2', '#d6d8c4'], cloud: ['#2c3a50', '#44566c', '#6a7e8e'], clouds: 15, cloudY: 28, big: true, mist: '#c6d2c8',
   layers: [{k: 0.04, y: 76, amp: 30, seed: 3, crag: true, pal: ['#4c647a', '#5a7486', '#728c96']}, {k: 0.1, y: 94, amp: 16, seed: 1, trees: 46, small: 0.45, pal: ['#4a7270', '#5e8a78', '#86ac84'], mist: 0.55},
     {k: 0.2, y: 110, amp: 17, seed: 5, trees: 26, small: 0.8, pal: ['#23503e', '#336a44', '#549050', '#96c464'], mist: 0.35}, {k: 0.34, y: 130, amp: 15, seed: 8, trees: 15, small: 1.25, pal: ['#123828', '#1c4e30', '#30703a', '#62a048'], mist: 0.18}],
   turf: ['#e2f48a', '#86ca4c', '#40903c', '#23683a', '#113f2c'], earth: ['#1a120e', '#2e2018', '#463224', '#5e4630'], stone: ['#1c2628', '#384844', '#5a6c62', '#869682', '#d2dcb8'], rays: 0.07, tint: ['#f6f4d8', 0.06], motes: null, wet: true},
];
const FA = {i: 0, cache: new Map(), rough: [[...F1_TURF], [...F1_EARTH]], W: 960, H: 230, TOP: 74};
const faLight = () => F1_LIGHTS[FA.i] || null;                             // (null: the rough version)
const FA_N = noise2(71, 64);                                               // periodic along x: over W, at W/64 a step
const faSin = (x, f, s) => Math.sin(x / FA.W * Math.PI * 2 * f + s);

// a round-headed tree: lobes of leaves, lit from the light's side, on a short trunk
function faTree(T, x, g, s, pal, side, seed){
  const h = Math.round((12 + hash2(seed, 1) * 9) * s), n = 4 + (hash2(seed, 2) * 3 | 0), lobes = [];
  for(let i = 0; i < n; i++) lobes.push([x + (hash2(seed, 10 + i) - 0.5) * 15 * s, g - h - (hash2(seed, 20 + i) - 0.35) * 9 * s, (4.5 + hash2(seed, 30 + i) * 3.5) * s]);
  for(let y = 0; y < h; y++) for(let w = 0; w < Math.max(1, Math.round(2 * s)); w++) T.wset(x + w, g - y, pal[0]);
  const cy = g - h; for(let y = Math.floor(cy - 14 * s); y < cy + 10 * s; y++) for(let X = Math.floor(x - 15 * s); X < x + 15 * s; X++){
    let best = -1; for(const [lx, ly, r] of lobes){ const dx = (X - lx) / r, dy = (y - ly) / r, d = dx * dx + dy * dy; if(d < 1 - hash2(X, y) * 0.25) best = Math.max(best, 0.42 + dx * side * 0.32 - dy * 0.42); }
    if(best >= 0 || best > -1 && best < 0) T.wset(X, y, ramp(pal, Math.max(0, best) * 0.9 + hash2(X >> 1, y >> 1) * 0.16 - 0.05, ((X % FA.W) + FA.W) % FA.W, y)); }
}
function faLayer(L, D){                                                    // one range of hills, as wide as it takes to come round again
  const T = new Pix(FA.W, FA.H), top = new Float32Array(FA.W);
  for(let x = 0; x < FA.W; x++){ let h = 0.5 * faSin(x, D.crag ? 3 : 2, D.seed) + 0.3 * faSin(x, D.crag ? 7 : 5, D.seed * 2) + 0.14 * faSin(x, 13, D.seed * 3);
    if(D.crag) h += (Math.abs(faSin(x, 11, D.seed)) + 0.5 * Math.abs(faSin(x, 23, D.seed * 1.7))) * 0.38 - 0.3; top[x] = FA.TOP - D.amp * h; }
  if(D.trees) for(let i = 0; i < D.trees; i++){ const x = Math.round((i + hash2(i, D.seed) * 0.9) / D.trees * FA.W) % FA.W, n = hash2(i, D.seed + 1) < 0.4 ? 3 : 1;
    for(let j = 0; j < n; j++){ const X = (x + j * Math.round(11 * D.small)) % FA.W; faTree(T, X, Math.round(top[X]) + 2, D.small * (0.8 + hash2(i, j) * 0.4), D.pal, L.side, i * 7 + j + D.seed * 100); } }
  const M = hex(L.mist);
  for(let x = 0; x < FA.W; x++){ const slope = (top[(x + 5) % FA.W] - top[(x + FA.W - 5) % FA.W]) / 10;
    for(let y = Math.round(top[x]); y < FA.H; y++){ const d = y - top[x], n = FA_N(x * 64 / FA.W * 3, y * 0.13);
      T.set(x, y, ramp(D.pal, 0.78 - d / (D.crag ? 60 : 48) - slope * L.side * -0.5 + (n - 0.5) * 0.5 + (d < 2 ? 0.25 : 0), x, y)); } }
  T.done();
  if(D.mist){ const g = T.g, gr = g.createLinearGradient(0, FA.TOP - 10, 0, FA.TOP + 50); gr.addColorStop(0, `rgba(${M},0)`); gr.addColorStop(1, `rgba(${M},${D.mist})`);   // mist, lying in the valley: soft
    g.globalCompositeOperation = 'source-atop'; g.fillStyle = gr; g.fillRect(0, 0, FA.W, FA.H); g.globalCompositeOperation = 'source-over'; }
  return T.cv;
}
function faClouds(L){ const T = new Pix(FA.W, 130);
  for(let i = 0; i < L.clouds; i++){ const cx = (i + hash2(i, 5) * 0.8) / L.clouds * FA.W, s = (L.big ? 1.5 : 0.85) * (0.6 + hash2(i, 6) * 0.8), base = L.cloudY + hash2(i, 7) * 26 + (L.big ? 14 : 0), n = 6 + (hash2(i, 8) * 5 | 0), lobes = [];
    for(let j = 0; j < n; j++){ const u = (j + 0.5) / n * 2 - 1; lobes.push([cx + u * 34 * s, base - (1 - u * u) * 9 * s * hash2(i, 40 + j), (5 + (1 - u * u) * 9 * (0.6 + hash2(i, 50 + j) * 0.6)) * s]); }
    for(let y = Math.floor(base - 32 * s); y <= base; y++) for(let x = Math.floor(cx - 50 * s); x < cx + 50 * s; x++){
      let b = -9; for(const [lx, ly, r] of lobes){ const dx = (x - lx) / r, dy = (y - ly) / r; if(dx * dx + dy * dy < 1) b = Math.max(b, 0.55 + dx * L.side * 0.25 - dy * 0.55); }
      if(b > -9) T.wset(x, y, ramp(L.cloud, b - Math.max(0, y - base + 5) * 0.06, ((x % FA.W) + FA.W) % FA.W, y)); } }
  return T.done(); }
function faSky(L){ const T = new Pix(VW, VH); for(let y = 0; y < VH; y++) for(let x = 0; x < VW; x++) T.set(x, y, ramp(L.sky, y / 150, x, y)); return T.done(); }
function faGet(what, make){ const k = FA.i + what; if(!FA.cache.has(k)) FA.cache.set(k, make()); return FA.cache.get(k); }
function faWrap(cv, x, y, w, h = cv.height){ let o = -(((x % w) + w) % w); for(; o < VW; o += w) ctx.drawImage(cv, Math.round(o), Math.round(y), w, h); }

function faBackground(cx, cy){ const L = faLight(); ctx.drawImage(faGet('sky', () => faSky(L)), 0, 0); const lift = (cy - 400) * 0.1;
  if(L.sun){ const [x, y, r] = L.sun, Y = y - lift * 0.5, g = ctx.createRadialGradient(x, Y, 0, x, Y, r * 7), C = hex(L.sunCol); g.addColorStop(0, `rgba(${C},0.95)`); g.addColorStop(0.1, `rgba(${C},0.85)`); g.addColorStop(0.17, `rgba(${C},0.42)`); g.addColorStop(1, `rgba(${C},0)`); ctx.fillStyle = g; ctx.fillRect(0, 0, VW, VH); }
  faWrap(faGet('clouds', () => faClouds(L)), cx * 0.02 + frame * 0.02, -lift * 0.4, FA.W);
  L.layers.forEach((D, i) => { const y = D.y - FA.TOP - lift * (0.6 + D.k * 3); faWrap(faGet('l' + i, () => faLayer(L, D)), cx * D.k, y, FA.W);
    if(L.sun && i === 1){ const [sx, sy, r] = L.sun; ctx.save(); ctx.globalCompositeOperation = 'screen'; const g = ctx.createRadialGradient(sx, sy + 14, 0, sx, sy + 14, r * 6); g.addColorStop(0, `rgba(${hex(L.sunCol)},0.5)`); g.addColorStop(1, `rgba(${hex(L.sunCol)},0)`); ctx.fillStyle = g; ctx.fillRect(0, 0, VW, VH); ctx.restore(); } });
}

// ── the land: turf with light along its brow, earth with stones and roots in it, field stone, mossed; and what grows ──
function faPaint(T, x0, y0, x1, y1){
  const L = faLight(), N = (x, y) => PG_NOISE(x * 0.05, y * 0.05), S = L.side; if(y1 <= 200) return;
  const stone = (t, x, y) => T.set(x, y, ramp(L.stone, t, x, y));
  const turf = (x, y, d, lit = 0) => T.set(x, y, d < 1 ? L.turf[lit > -0.12 || hash2(x, 2) < 0.4 ? 0 : 1] : ramp(L.turf, 0.2 + d / 15 + (N(x * 2, y * 2) - 0.5) * 0.45 - lit * 0.6, x, y));
  for(const [ax, ay, bx, by, m] of F1_CAVES) for(let y = Math.max(ay, y0); y < Math.min(by, y1); y++) for(let x = Math.max(ax, x0); x < Math.min(bx, x1); x++){
    const q = (y - ay) / (by - ay), into = Math.abs(m) * 4 * q * (1 - q); if(m > 0 ? x < ax + 14 - into : x > bx - 12 + into) continue;
    T.set(x, y, ramp(['#0c0a0a', L.earth[0], L.earth[1]], 0.1 + N(x, y) * 0.5 + Math.max(0, 1 - (m > 0 ? x - ax : bx - x) / 40) * 0.35, x, y)); }
  // undergrowth behind him: grass in tufts, broad leaves, clover, daisies (white: the only yellow heads are the Turners')
  for(let x = x0 - 12; x < x1 + 12; x++){ if(x < 2 || x > F1.w - 2) continue; const g = F1_Y[x]; if(g < y0 - 4 || g - 26 > y1 || Math.abs(F1_Y[Math.min(F1.w - 1, x + 3)] - g) > 6 || x > F1_CLIFF - 80 && x < F1_CLIFF + 4) continue;
    const thick = N(x * 0.7, 9), r = hash2(x, 61);
    if(r < 0.2 + thick * 0.5){ const h = 2 + hash2(x, 62) * (3 + thick * 8), l = (hash2(x, 63) - 0.5) * h * 0.7; for(let i = 0; i <= h; i++) T.set(x + l * (i / h) * (i / h), g - i, L.turf[i > h * 0.7 ? 1 : i > h * 0.35 ? 2 : 3]); }
    if(thick > 0.52 && hash2(x, 64) < 0.075) for(let k = -3; k <= 3; k++){ const n = 7 + hash2(x, 70 + k) * 5; for(let i = 0; i < n; i++){ const X = x + k * i * 0.34, Y = g - i * (1.15 - Math.abs(k) * 0.12) + i * i * 0.045 * Math.abs(k) * 0.6; T.set(X, Y, L.turf[k * S > 0 ? 2 : 3]); T.set(X, Y - 1, L.turf[k * S > 0 && i > 3 ? 1 : 3]); } }   // a fern's arching leaves
    if(hash2(x, 65) < 0.022){ const h = 4 + hash2(x, 66) * 5 | 0; for(let i = 0; i < h; i++) T.set(x, g - i, L.turf[2]); T.set(x - 1, g - h, '#f4f6f0'); T.set(x + 1, g - h, '#f4f6f0'); T.set(x, g - h - 1, '#ffffff'); T.set(x, g - h, '#c8d0c0'); } }
  for(let x = x0; x < x1; x++){ const g = F1_Y[x], lit = (F1_Y[Math.min(F1.w - 1, x + 4)] - F1_Y[Math.max(0, x - 4)]) / 8 * S * (Math.abs(x - F1_CLIFF) < 6 ? 0 : 1), depth = 8 + N(x * 3, 3) * 9 + hash2(x >> 1, 4) * 3;
    for(let y = Math.max(g, y0); y < y1; y++){ const d = y - g; if(d < depth) { turf(x, y, d, lit); continue; }
      const deep = x >= F1_CLIFF && x < F1_CLIFF + 170 && y > 500 ? Math.min(d, Math.max(0, y - 640) + x - F1_CLIFF) : d;          // (how far in from the open air: the cliff's face counts)
      const band = 0.07 * Math.sin(y * 0.16 + N(x * 0.6, 7) * 7), t = 0.8 - Math.min(0.62, deep / 210) + (N(x, y) - 0.5) * 0.36 + band - (d < depth + 3 ? 0.35 : 0);
      const cx = Math.floor(x / 26), cy = Math.floor(y / 19), px = cx * 26 + 6 + hash2(cx, cy) * 14, py = cy * 19 + 5 + hash2(cy, cx + 99) * 9, r = hash2(cx + 5, cy) < 0.34 ? 1.6 + hash2(cx, cy + 7) * 3.6 : 0, dx = (x - px) / (r * 1.4 || 1), dy = (y - py) / (r || 1);   // stones in it
      if(r && py - r > F1_Y[Math.max(0, Math.min(F1.w - 1, Math.round(px)))] + 23 && dx * dx + dy * dy < 1) stone(0.5 - dy * 0.32 + dx * S * 0.16 - Math.min(0.42, deep / 260), x, y);
      else { const rx = Math.floor(x / 9), hang = hash2(rx, 81) < 0.4 ? 5 + hash2(rx, 82) * 22 : 0, k = d - depth;                                                    // and roots hanging into it
        if(k < hang && x === rx * 9 + 4 + Math.round(Math.sin(k * 0.3 + rx) * 2)) T.set(x, y, ramp(L.earth, 0.95 - k / hang * 0.3, x, y)); else T.set(x, y, ramp(L.earth, t, x, y)); } } }
  // stone. t: from how it's turned to the light
  const crack = (x, y) => Math.abs(N(x * 1.1 + 40, y * 1.6) - 0.5) < 0.016, rock = (x, y, nx, ny, foot) => stone(0.5 + nx * S * 0.22 - ny * 0.3 + (N(x * 1.7, y * 2.2) - 0.5) * 0.55 - (crack(x, y) ? 0.4 : crack(x, y - 1) ? -0.14 : 0) - foot, x, y);
  for(let y = Math.max(500, y0); y < Math.min(642, y1); y++){ const bed = hash2(y >> 3, 21), out = Math.round(1.5 + (y - 500) / 45 + 2.6 * N(y * 1.9, 40) + 2.2 * bed);
    for(let x = Math.max(F1_CLIFF - out, x0); x < Math.min(F1_CLIFF + 30, x1); x++){ const e = x - F1_CLIFF + out; if(y < F1_Y[Math.max(F1_CLIFF, x)] + 9 || e > 15 + 13 * N(x, y)) continue;
      if(y % 8 < 2 && hash2(y >> 3, 31) < 0.5 && hash2(x, y >> 3) < 0.7 && e < 3 + hash2(y >> 3, 32) * 9) T.set(x, y, L.turf[y % 8 ? 3 : 2]); else rock(x, y, -Math.max(0, 1 - e / 7) * 0.8, y % 8 === 0 ? 0.7 : y % 8 === 1 ? -0.5 : 0, bed * 0.16 + e * 0.012); } }
  const mossy = (x, y, d, flat) => { const m = flat ? 3 + N(x * 3.2, y >> 6) * 6 + hash2(x >> 1, 12) * 3 : N(x * 2, 5) * 3; if(d < m){ turf(x, y, d * 1.7, 0); return true; } return false; };
  for(const k of F1_ROCKS){ const [bx, by, bw, bh, a, b] = k, foot = by + bh, tall = bh > 60;
    for(let x = Math.max(bx, x0); x < Math.min(bx + bw, x1); x++){ const top = f1Top(k, x), l = x - bx, r = bx + bw - 1 - x, e = Math.min(l, r), flat = Math.abs(f1Top(k, Math.min(bx + bw - 1, x + 2)) - f1Top(k, Math.max(bx, x - 2))) < 5;
      for(let y = Math.max(top, y0); y < Math.min(foot, y1, F1_Y[x] + 7 + (hash2(x >> 1, 8) * 5 | 0)); y++){ const d = y - top, up = foot - 1 - y;
        if(tall && (e < 2.2 + 2.2 * Math.sin(y * 0.11 + bx) || e < 9 && up < 9 && (9 - e) * (9 - e) + (9 - up) * (9 - up) > 81)) continue;
        if((a || b) && mossy(x, y, d, flat)) continue;
        if(tall && N(x * 1.6 + 9, y * 0.8) > 0.66 && l * S > 0 === (l < bw / 2)) { turf(x, y, 5 + N(x * 4, y * 4) * 7, 0); continue; }                                    // moss down its shaded side
        const R = Math.min(14, bw / 3); rock(x, y, (l < R && a ? -(1 - l / R) : 0) + (r < R && b ? 1 - r / R : 0), d < 9 ? -0.4 : up < 7 ? 0.9 : 0, 0); } } }
  for(const [bx, by, bw, bh] of F1_BOX) for(let x = Math.max(bx - 1, x0); x < Math.min(bx + bw + 1, x1); x++){ const l = x - bx, r = bx + bw - 1 - x, e = Math.min(l, r), low = bh - Math.max(0, 5 - e) * 0.9 + (N(x * 2.4, by) - 0.5) * 7;   // a ledge: flat on top, broken underneath, moss hanging off it
    if(e < 0) continue; const hang = hash2(x >> 1, by) < 0.14 ? 4 + hash2(x >> 1, by + 1) * 9 : 0;
    for(let y = Math.max(by, y0); y < Math.min(by + bh + 12, y1); y++){ const d = y - by; if(d >= low && d > hang) break; if(mossy(x, y, d, true)) continue; if(d < hang) { T.set(x, y, L.turf[d > hang - 2 ? 2 : 3]); continue; } if(d < low) rock(x, y, l < 6 ? -(1 - l / 6) : r < 6 ? 1 - r / 6 : 0, d > low - 3 ? 0.9 : 0, 0); }
    const h = hash2(x, by + 5) < 0.35 ? 1 + hash2(x, by + 6) * 4 : 0; for(let i = 1; i <= h; i++) if(by - i >= y0 && by - i < y1) T.set(x, by - i, L.turf[i > 2 ? 1 : 2]); }
}

// a boulder that turns to watch him: field stone, a cap of moss
function faRock(w, h){ const L = faLight(), T = new Pix(w, h); for(let y = 0; y < h; y++) for(let x = 0; x < w; x++){ const dx = (x - w / 2 + 0.5) / (w / 2), dy = (y - h + 0.5) / h, d = Math.pow(Math.abs(dx), 2.4) + dy * dy; if(d > 1 - hash2(x >> 1, y >> 1) * 0.06) continue;
    const top = d > 0.62 && dy < -0.45 + hash2(x >> 1, 3) * 0.16; if(top) T.set(x, y, ramp(L.turf, 0.15 + (1 - d) * 1.6 + hash2(x, y) * 0.2, x, y)); else T.set(x, y, ramp(L.stone, 0.42 + dx * L.side * 0.28 - (dy + 0.5) * 0.4 + hash2(x >> 1, y >> 1) * 0.16 - (y > h - 3 ? 0.2 : 0), x, y)); } return T.done(); }
F1_C.rockArt = r => faLight() ? faGet(r.small ? 'rs' : 'rb', () => r.small ? faRock(18, 13) : faRock(27, 19)) : null;

// ── the light over it all: shafts from the sun, motes in them, a wet glint after rain ──
function faFront(cx, cy){ const L = faLight();
  if(L.wet) for(let i = 0; i < 26; i++){ const x = Math.floor((cx + (i * 53) % (VW + 60)) / 13) * 13 + (hash2(i, 3) * 9 | 0), t = (frame + hash2(x, 4) * 220) % 220; if(t < 9 && x > 0 && x < F1.w){ const y = F1_Y[x] - cy - 1 - (hash2(x, 6) * 4 | 0); ctx.fillStyle = '#ffffff'; ctx.fillRect(x - cx, y, 1, 1); if(t > 2 && t < 6){ ctx.fillRect(x - cx - 1, y, 3, 1); ctx.fillRect(x - cx, y - 1, 1, 3); } } }
  if(L.rays){ ctx.save(); ctx.globalCompositeOperation = 'screen'; const sx = L.sun ? L.sun[0] : 250; for(let i = 0; i < 5; i++){ const w = 13 + hash2(i, 1) * 22, x = sx - 250 + i * 66 - (cx * 0.1) % 66, a = L.rays * (0.65 + 0.35 * Math.sin(frame / 90 + i * 2)), g = ctx.createLinearGradient(0, 20, 0, 185);
      g.addColorStop(0, 'rgba(255,250,236,0)'); g.addColorStop(0.35, `rgba(255,250,236,${a})`); g.addColorStop(1, 'rgba(255,250,236,0)'); ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(x + 120, 0); ctx.lineTo(x + 120 + w * 0.6, 0); ctx.lineTo(x + w, VH); ctx.lineTo(x - w * 0.6, VH); ctx.fill(); } ctx.restore(); }
  if(L.motes) for(let i = 0; i < 16; i++){ const x = ((i * 47 + frame * (0.08 + hash2(i, 1) * 0.1) - cx * 0.9) % (VW + 20) + VW + 20) % (VW + 20) - 10, y = 50 + hash2(i, 2) * 95 + Math.sin(frame / 60 + i) * 7; ctx.globalAlpha = 0.35 + 0.35 * Math.sin(frame / 35 + i * 3); ctx.fillStyle = L.motes; ctx.fillRect(Math.round(x), Math.round(y), 1, 1); } ctx.globalAlpha = 1;
  if(L.tint){ ctx.save(); ctx.globalCompositeOperation = 'soft-light'; ctx.globalAlpha = L.tint[1] * 3; ctx.fillStyle = L.tint[0]; ctx.fillRect(0, 0, VW, VH); ctx.restore(); }
}

// ── choosing ──
function faSet(i){ FA.i = i; const L = faLight(); (L ? L.turf : FA.rough[0]).forEach((c, k) => F1_TURF[k] = c); (L ? L.earth : FA.rough[1]).forEach((c, k) => F1_EARTH[k] = c); if(F1_TERRAIN) terrainFree(F1_TERRAIN); }
let F1_TERRAIN = null;
const faBuild = () => F1_TERRAIN = tiledTerrain(F1, (...a) => (faLight() ? faPaint : f1Paint)(...a), 64);      // (small tiles: a big one takes long enough to paint to be felt)
{ const play = F1.play, back0 = play.drawBackground, label = () => `${TOUCH ? 'TAP' : 'L'}  ${faLight() ? faLight().name : 'THE ROUGH VERSION'}`, next = () => faSet((FA.i + 1) % (F1_LIGHTS.length + 1));
  play.drawBackground = (cx, cy) => { if(!faLight()) return back0(cx, cy); faBackground(cx, cy); ctx.save(); ctx.translate(-cx, -cy); F1E.drawBack(); ctx.restore(); };
  play.drawFG = (cx, cy) => { if(faLight()) faFront(cx, cy); };
  play.drawHUD = () => { const s = label(); ctx.fillStyle = FRM.bg + '0.6)'; ctx.fillRect(4, 4, textW(s) + 6, 10); px(s, 7, 7, FRM.text); };
  play.key = e => { if(e.code === 'KeyL' && !e.repeat) next(); };
  c.addEventListener('pointerdown', e => { if(mode !== 'play' || LEVEL !== F1 || paused) return; const r = c.getBoundingClientRect(), x = (e.clientX - r.left) / r.width * VW, y = (e.clientY - r.top) / r.height * VH; if(x < textW(label()) + 14 && y < 20) next(); });
  faSet(0);
}

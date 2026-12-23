// ═══ The Lookbook: Planet Life, the rest of the planet ═══
// After the plants (lookbook-life.js): Rocks, then every stone in every size; Trees, then every kind of tree; Roots;
// Fungi and moss; Crystals; Water weed. The same four stages, WATCHING, WARNING, STRIKING, HUNTING, and the same rule: a
// tell before it acts (Visual Dictionary: Planet life, and each family's entry). Studies of how each looks, warns and
// escalates; what each can do is level design's (phase 3), so nothing here is solid. Then the ladders are laid out.

const plClamp = (v, a, b) => Math.max(a, Math.min(b, v));
const plMid = () => P.x + P.w / 2;
const plShake = () => ((frame >> 1) & 1) ? 1 : -1;
function plGrit(o, x, y, n, col){ for(let i = 0; i < n; i++) o.grit.push({x: x + (Math.random() - 0.5) * 4, y, vx: (Math.random() - 0.5) * 0.7, vy: -0.4 - Math.random() * 1.1, life: 34, col}); }
function plGritTick(o){ for(const g of o.grit){ g.vy += 0.08; g.x += g.vx; g.y = Math.min(PL_G - 1, g.y + g.vy); g.life--; } o.grit = o.grit.filter(g => g.life > 0); }
function plGritDraw(o){ for(const g of o.grit){ ctx.fillStyle = g.col; ctx.fillRect(Math.round(g.x), Math.round(g.y), 1, 1); } }

// ── ROCKS: one stone per area (Visual Dictionary: Rocks), drawn once a face and cached ──
const PL_STONE = [
  {name: 'FIELD STONE',   c: ['#b4bea4', '#86947a', '#5a664c', '#343c2c'], moss: ['#4a8a32', '#2e6a22']},
  {name: 'LAKE STONE',    c: ['#7e8c98', '#525e6a', '#343e4a', '#1a2028'], wet: '#d0e0f0'},
  {name: 'GRANITE',       c: ['#b8b2a8', '#8a847c', '#5e5a54', '#36322e'], fleck: '#e0dad0'},
  {name: 'BASALT',        c: ['#5e4c3c', '#40322a', '#2a2018', '#140e0a'], vein: '#6e4426'},
  {name: 'RIVER GLASS',   c: ['#f4f8ff', '#c8d6e8', '#94a6bc', '#5e7088'], glass: true},
  {name: 'SEA RIME',      c: ['#e4ecf4', '#aab8c6', '#768696', '#465462'], rime: '#eef6ff'},   // (the cold world's white: a touch of blue, never Immortal's)
  {name: 'OBSIDIAN',      c: ['#50566a', '#2a2c38', '#16171e', '#08080c'], glint: '#a8b8d8'},
];
const PL_SIZE = {pebble: [3, 2], small: [8, 6], medium: [14, 13], large: [24, 26], boulder: [56, 62]};   // his height is 22
const PL_ROCKS = new Map();
function plRockImg(w, h, st, face, seed, round){          // a rock: lumpy, faceted, lit from the side that faces him
  const key = [w, h, st, face, seed, round ? 1 : 0].join();
  let c = PL_ROCKS.get(key); if(c) return c;
  c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d'), S = PL_STONE[st];
  const at = (x, y) => round ? [(x + 0.5 - w / 2) / (w / 2), (h / 2 - y - 0.5) / (h / 2)] : [(x + 0.5 - w / 2) / (w / 2), (h - y - 0.5) / h];
  const inside = (x, y) => { if(x < 0 || y < 0 || x >= w || y >= h) return false; const [nx, ny] = at(x, y), a = Math.atan2(ny, nx);
    return Math.hypot(nx, ny) < 1 - 0.07 * Math.sin(a * 3 + seed) - 0.05 * Math.sin(a * 5 + seed * 2.3); };
  const lx = -0.55 + face * 0.8, ly = 0.8, ln = Math.hypot(lx, ly), q = Math.PI / (w > 20 ? 7 : 4);
  for(let y = 0; y < h; y++) for(let x = 0; x < w; x++){ if(!inside(x, y)) continue;
    const [nx, ny] = at(x, y), d = Math.min(1, Math.hypot(nx, ny)), a = Math.round(Math.atan2(ny, nx) / q) * q;   // facets
    const l = (Math.cos(a) * lx + Math.sin(a) * ly) / ln * d + (1 - d) * 0.45 + (hash2(x + seed * 31, y) - 0.5) * 0.16;
    let col = S.c[l > 0.5 ? 0 : l > 0.1 ? 1 : l > -0.3 ? 2 : 3];
    if(!inside(x - 1, y) || !inside(x + 1, y) || !inside(x, y - 1) || (round && !inside(x, y + 1))) col = S.c[3];
    else if(S.moss && ny > 0.62 && hash2(x, y + seed) < 0.6) col = S.moss[hash2(y, x) < 0.5 ? 0 : 1];
    else if(S.wet && l > 0.5 && hash2(x * 3, y + seed) < 0.05) col = S.wet;
    else if(S.fleck && hash2(x + seed, y * 7) < 0.06) col = S.fleck;
    else if(S.vein && Math.abs(Math.sin(x * 0.35 + y * 0.6 + seed) + Math.sin(x * 0.13 - y * 0.27)) < 0.05) col = S.vein;
    else if(S.rime && ny > 0.55 && hash2(x, y * 5 + seed) < 0.75) col = hash2(y, x) < 0.5 ? S.rime : S.c[0];
    else if(S.glint && l > 0.6 && (x + y + seed) % 9 === 0 && hash2(x, y) < 0.7) col = S.glint;
    g.globalAlpha = S.glass ? (col === S.c[3] ? 0.9 : col === S.c[0] ? 0.8 : 0.35) : 1;
    g.fillStyle = col; g.fillRect(x, y, 1, 1); }
  PL_ROCKS.set(key, c); return c;
}
const plFace = x => plNear(x, 120) ? Math.round(plClamp(plDx(x) / 40, -1, 1) * 2) / 2 : 0;   // it twists to keep him in sight (Decided)
function plRockDraw(r, st, opt = {}){
  const [w, h] = PL_SIZE[r.z], img = plRockImg(w, h, st, r.face, r.seed, opt.round), x = Math.round(r.x) + (opt.shake || 0);
  if(opt.rot){ ctx.save(); ctx.translate(x, PL_G - h / 2); ctx.rotate(opt.rot); ctx.drawImage(img, -(w >> 1), -(h >> 1)); ctx.restore(); }
  else if(opt.tilt){ ctx.save(); ctx.translate(x, PL_G); ctx.rotate(opt.tilt); ctx.drawImage(img, -(w >> 1), -h); ctx.restore(); }
  else ctx.drawImage(img, x - (w >> 1), PL_G - h);
}
function plFaceTurn(o, r, col){ const f = plFace(r.x); if(f !== r.face){ r.face = f; plGrit(o, r.x + (Math.random() - 0.5) * PL_SIZE[r.z][0] * 0.6, PL_G - 2, 2, col); } }   // a grinding turn

const PL_RSTONE = [0, 1, 3, 6];                           // a stage's stone: its area's
function rocksInit(o, s){
  o.grit = []; o.t = 0;
  if(s === 0) o.r = [['small', -22, 1], ['medium', -3, 2], ['large', 20, 3]].map(([z, dx, seed]) => ({z, x: o.x + dx, face: 0, seed}));
  if(s === 1){ o.r = [{z: 'medium', x: o.x + 16, face: 0, seed: 4, tilt: 0}]; o.peb = [0, 1, 2, 3, 4].map(i => ({z: 'pebble', x: o.x - 14 + i * 4, home: o.x - 14 + i * 4, face: 0, seed: 10 + i})); }
  if(s === 2) o.r = [{z: 'medium', x: o.x - 2, home: o.x - 2, face: 0, seed: 5, vx: 0, ang: 0}, {z: 'large', x: o.x + 22, face: 0, seed: 6, tip: 0}];
  if(s === 3){ o.r = [{z: 'large', x: o.x - 20, home: o.x - 20, face: 0, seed: 7, vx: 0, ang: 0}];
  }
}
function rocksTick(o, s){
  plGritTick(o); const st = PL_RSTONE[s], grit = PL_STONE[st].c[1];
  for(const r of o.r) if(!r.vx) plFaceTurn(o, r, grit);
  if(s === 1){ const r = o.r[0];                          // it rocks in place, and its pebbles skitter at him, and stop short
    if(o.t > 0){ o.t++; r.tilt = o.t < 70 ? Math.sin(o.t * 0.45) * 0.14 : 0; if(o.t % 7 === 0 && o.t < 70) plGrit(o, r.x, PL_G - 3, 1, grit);
      if(o.t > 24 && o.t < 70) for(const p of o.peb){ const side = Math.sign(plDx(p.home)) || 1, tx = plMid() - side * (12 + (p.home - o.x + 14) * 0.6);
        if(Math.abs(tx - p.x) > 1 && (o.t & 3) === 0) p.x += Math.sign(tx - p.x) * 2; }
      if(o.t > 170) o.t = 0; }
    else { for(const p of o.peb) p.x += (p.home - p.x) * 0.03; if(plNear(o.x, 40)) (o.t = 1, plTell()); } }
  if(s === 2){ const r = o.r[0], L = o.r[1];             // it grinds, then rolls into him; the large one tips toward him
    if(o.t > 0){ o.t++;
      if(o.t < 40){ if(o.t % 4 === 0) plGrit(o, r.x + (Math.random() - 0.5) * 10, PL_G - 4, 1, grit); }
      else if(o.t === 40){ r.vx = (Math.sign(plDx(r.x)) || 1) * 1.9; SND.sfx('drop'); }
      if(r.vx){ r.x += r.vx; r.ang += r.vx / 7; r.vx *= 0.975; if(Math.abs(plDx(r.x)) < 10 && P.y > PL_G - 40) plHit(o, r.x); if(Math.abs(r.vx) < 0.15) r.vx = 0; }
      if(o.t > 220) o.t = 0; }
    else { r.x += (r.home - r.x) * 0.02; r.ang *= 0.94; if(o.cool <= 0 && plNear(r.x, 40)) (o.t = 1, plTell()); }
    L.tip += ((plNear(L.x, 34) ? (Math.sign(plDx(L.x)) || 1) * 0.22 : 0) - L.tip) * 0.05;
    if(Math.abs(L.tip) > 0.18 && plFrame % 9 === 0) plGrit(o, L.x, PL_G - 2, 1, grit); }
  if(s === 3){ const r = o.r[0], ahead = plDx(r.x);      // the boulder rolls after him (the stone giants are not Rocks)
    if(ahead > 6 && plNear(r.x, 90)) r.vx = Math.min(1.3, r.vx + 0.03); else r.vx *= 0.94;
    r.x = plClamp(r.x + r.vx, o.x - 24, o.x + 70); r.ang += r.vx / 11;
    if(Math.abs(ahead) < 11 && r.vx > 0.5) plHit(o, r.x);
    if(r.vx < 0.05 && !plNear(r.x, 100)){ r.vx = 0; r.x += (r.home - r.x) * 0.03; }
  }
}
function rocksDraw(o, s){
  const st = PL_RSTONE[s];
  if(o.peb) for(const p of o.peb) plRockDraw(p, st);
  for(const r of o.r) plRockDraw(r, st, {round: r.ang !== undefined, rot: r.ang || 0, tilt: r.tilt || r.tip || 0, shake: s === 2 && o.t > 0 && o.t < 40 ? plShake() : 0});
  plGritDraw(o);
}

// ── the stones: every stone in every size, each on its area ──
const PL_SPAN = 150, PL_PEBX = [8, 12, 15];
function stonesBack(f){ for(let i = 0; i < 7; i++){ const x = f.fx + 30 + i * PL_SPAN;
  asBand(x, PL_SPAN - 2, 228, PL_G, asSky(i)); asBand(x, PL_SPAN - 2, PL_G, PL_G + 12, AREAS[i].ground);
  px(PL_STONE[i].name, x + ((PL_SPAN - textW(PL_STONE[i].name)) >> 1), PL_G + 16, '#8aa8d0'); } }
function stonesInit(f){ f.r = []; for(let i = 0; i < 7; i++){ const x = f.fx + 30 + i * PL_SPAN;
  PL_PEBX.forEach((dx, k) => f.r.push({z: 'pebble', x: x + dx, st: i, face: 0, seed: 30 + k}));
  [['small', 26], ['medium', 44], ['large', 68], ['boulder', 112]].forEach(([z, dx], k) => f.r.push({z, x: x + dx, st: i, face: 0, seed: i * 5 + k})); } }
function stonesTick(f){ for(const r of f.r) r.face = plFace(r.x); }
function stonesDraw(f){ for(const r of f.r) if(r.x > camX - 40 && r.x < camX + VW + 40) plRockDraw(r, r.st); }

// ── TREES: from bushes that lash out to the glass redwoods ──
function plBush(x, L, o = {}){                            // stems fanning from the root, leaf clumps at their tips
  const lean = o.lean || 0, spread = o.spread || 1, lash = o.lash || 0, sh = o.shiver ? plShake() * 0.6 : 0, n = 7, h = o.h || 14;
  for(let i = 0; i < n; i++){ const k = (i - 3) / 3, len = h * (0.65 + 0.35 * hash2(i, x)) + Math.abs(k) * lash * 0.4;
    const tx = Math.round(x + k * 9 * spread + lean * (1 - Math.abs(k) * 0.3) + (lash ? Math.sign(lean || 1) * lash * (1 - Math.abs(k) * 0.5) : 0) + sh * (i & 1 ? 1 : -1));
    const ty = Math.round(PL_G - 1 - len * (lash ? 0.7 : 1));
    plLine(x, PL_G - 1, tx, ty, '#3a2a18');
    ctx.fillStyle = L[1]; ctx.fillRect(tx - 2, ty - 1, 4, 3); ctx.fillStyle = L[2]; ctx.fillRect(tx - 1, ty - 1, 2, 1);
    if(lash > 4){ ctx.fillStyle = COL.turned[0]; ctx.fillRect(tx + Math.sign(lean || 1), ty, 1, 1); } }   // the strike shows at the tips
}
function plCanopy(cx, cy, rx, ry, L, seed, sh){          // a dithered mass of leaves
  for(let y = -ry; y <= ry; y++) for(let x = -rx; x <= rx; x++){ const d = (x * x) / (rx * rx) + (y * y) / (ry * ry);
    if(d > 1 - hash2(x + seed, y) * 0.25) continue; const lit = -x * 0.4 - y * 0.8 + (hash2(y, x + seed) - 0.5) * 3;
    ctx.fillStyle = L[lit > 2 ? 2 : lit > -2 ? 1 : 0]; ctx.fillRect(Math.round(cx + x + (sh && (y & 1) ? sh : 0)), Math.round(cy + y), 1, 1); }
}
function plBroadleaf(x, H, L, lean = 0, sh = 0){
  for(let y = 0; y < H; y++){ const k = y / H; ctx.fillStyle = y % 5 ? '#4a3420' : '#3a2818'; ctx.fillRect(Math.round(x - 1 + lean * k * k), PL_G - 1 - y, 3 - (k > 0.6 ? 1 : 0), 1); }
  plCanopy(x + lean, PL_G - H - 4, 13, 9, L, x, sh);
}
function plSapling(x, H, L, lean = 0){ for(let y = 0; y < H; y++){ ctx.fillStyle = '#4a3420'; ctx.fillRect(Math.round(x + lean * y / H), PL_G - 1 - y, 1, 1); }
  plCanopy(x + lean, PL_G - H - 2, 5, 5, L, x, 0); }
function plConifer(x, H, L, lean = 0){
  ctx.fillStyle = '#3a2818'; ctx.fillRect(x - 1, PL_G - 8, 3, 8);
  for(let y = 8; y < H; y++){ const k = (y - 8) / (H - 8), w = Math.round((1 - k) * 12 * (0.75 + 0.25 * (((y - 8) % 9) / 9))), cx = Math.round(x + lean * k * k);
    for(let dx = -w; dx <= w; dx++){ ctx.fillStyle = L[dx < -w * 0.3 ? 2 : dx > w * 0.4 ? 0 : 1]; if(Math.abs(dx) < w || hash2(dx, y) < 0.5) ctx.fillRect(cx + dx, PL_G - 1 - y, 1, 1); } }
}
// The ice forest's redwood: a trunk of smoky obsidian glass, refracting what's behind it as a real glass rod would.
// The trunk is a vertical cylinder, so light bends across it and never up or down. Each column of it is a ray traced
// through: in at the near face (Snell's law, n = 1.5), across the chord, and out at the far face, bent twice toward the
// axis, then on to what stands behind. Near the middle, that shows the world behind it flipped and spread wide, as a
// glass rod does. Toward the rims the rays graze, and the edges go dark. It is smoked by the depth of glass each ray
// crosses, so it's darkest where it's thickest. It catches the sky's light in a sheen down its lit side but gives none.
const PL_GL = document.createElement('canvas'), PL_GG = PL_GL.getContext('2d');   // a copy of what's behind it, taken first
const PL_GLASS = {n: 1.5, depth: 3, band: 2, smoke: 0.018, tint: [14, 12, 26]};   // index; how far behind (in radii) the
                                                                                    // world it shows stands; rows a step
function plRay(u, R){                                     // where a ray through the rod at u (-1..1 across it) sees, from its axis
  const th = Math.asin(u), tp = Math.asin(u / PL_GLASS.n), dev = 2 * (th - tp);
  const exit = R * Math.sin(2 * tp - th), out = exit - Math.sign(u) * PL_GLASS.depth * R * Math.tan(Math.min(Math.abs(dev), 1.25));
  return {x: out, len: 2 * R * Math.cos(tp)};             // (len: the glass it crossed)
}
// One row of the rod, by its width: where each column looks (from the row's left edge) and its skin: the smoke of the glass
// it crossed, the dark of the grazing rims and the stripes of caught light, put together into one strip of pixels.
const PL_GROW = new Map();
function plGlassRow(w){
  let c = PL_GROW.get(w); if(c) return c;
  const G = PL_GLASS, R = w / 2, [tr, tg, tb] = G.tint, s0 = [], s1 = [], skin = document.createElement('canvas'); skin.width = w; skin.height = 1;
  const sg = skin.getContext('2d'), id = sg.createImageData(w, 1);
  for(let i = 0; i < w; i++){ const dx = i + 0.5 - R, u = plClamp(dx / R, -0.995, 0.995);
    const a = plRay(plClamp((dx - 0.5) / R, -0.995, 0.995), R), b = plRay(plClamp((dx + 0.5) / R, -0.995, 0.995), R), cc = plRay(u, R);
    s0[i] = Math.min(a.x, b.x); s1[i] = Math.max(a.x, b.x) + 0.25;
    const rim = Math.max(0, (Math.abs(u) - 0.8) / 0.2), a1 = Math.min(0.95, 1 - Math.exp(-G.smoke * cc.len) + rim * rim * 0.85);
    const a2 = u > -0.74 && u < -0.5 ? 0.55 : u > -0.88 && u < -0.81 ? 0.4 : u > 0.7 && u < 0.76 ? 0.16 : 0;   // the light, caught in hard
    const A = a2 + a1 * (1 - a2), mix = (S, T) => Math.round((S * a2 + T * a1 * (1 - a2)) / A);                // flat stripes (Decided)
    id.data.set([mix(214, tr), mix(226, tg), mix(250, tb), Math.round(A * 255)], i * 4); }
  sg.putImageData(id, 0, 0); c = {s0, s1, skin}; PL_GROW.set(w, c); return c;
}
function plRedwood(x, H, lean = 0, bw = 16, o = {}){                      // o: taper (how much it narrows up), snow
  const m = ctx.getTransform(), G = PL_GLASS, reach = bw * (G.depth + 1), x0 = Math.floor(x - Math.abs(lean) - reach), y0 = PL_G - H - 16;
  const x1 = Math.ceil(x + Math.abs(lean) + reach);
  const sx = Math.round(m.a * x0 + m.e), sy = Math.round(m.d * y0 + m.f), sw = Math.round(m.a * (x1 - x0)), shh = Math.round(m.d * (H + 16));
  if(PL_GL.width < sw || PL_GL.height < shh){ PL_GL.width = Math.max(PL_GL.width, sw); PL_GL.height = Math.max(PL_GL.height, shh); }
  PL_GG.clearRect(0, 0, PL_GL.width, PL_GL.height); PL_GG.drawImage(ctx.canvas, sx, sy, sw, shh, 0, 0, sw, shh);
  const tp = o.taper === undefined ? 0.8 : o.taper;
  for(let y = 0; y < H; y += G.band){ const k = y / H, wy = PL_G - y - G.band; if(wy + G.band < camY - 2) break;   // (above the screen: done)
    const w = Math.max(3, Math.round(bw * (1 - k * tp) + (y < 6 ? (6 - y) * bw / 16 : 0))), R = w / 2, cx = x + lean * k * k, left = Math.round(cx - R);
    const col = plGlassRow(w);                                                       // (worked out once for each width)
    for(let i = 0; i < w; i++){ const s0 = col.s0[i] + (left - cx + R), s1 = col.s1[i] + (left - cx + R);   // the strip of the world this column shows
      ctx.drawImage(PL_GL, (cx + s0 - x0) * m.a, (wy - y0) * m.d, Math.max(1, (s1 - s0) * m.a), G.band * m.d, left + i, wy, 1, G.band); }
    ctx.drawImage(col.skin, left, wy, w, G.band); }                                  // the smoke, the dark rims, the stripes of light
  for(let b = 0; b < 11; b++){ const k = 0.5 + b * 0.045, by = PL_G - 1 - Math.round(H * k), bx = Math.round(x + lean * k * k), side = b & 1 ? 1 : -1, len = Math.round((4 + (10 - b)) * bw / 16);   // glass boughs
    plLine(bx + side * 2, by, bx + side * len, by + 2, 'rgba(30,30,48,0.8)'); ctx.fillStyle = 'rgba(214,226,250,0.7)'; ctx.fillRect(bx + side * len, by + 2, 1, 1);
    if(o.snow) for(let j = 2; j <= len; j++){ const sy = by + Math.round(2 * j / len) - 1;                       // snow along the bough, lit from the left
      ctx.fillStyle = j < len * 0.5 ? '#f2f6fc' : '#c2cee0'; ctx.fillRect(bx + side * j, sy - (j > 3 && j < len - 1 ? 1 : 0), 1, j > 3 && j < len - 1 ? 2 : 1); } }
  if(o.snow){ const dw = Math.round(bw * 0.95);                                                                  // the drift banked at its foot,
    for(let i = -dw; i <= dw; i++){ const k = i / dw, h = Math.round((1 - k * k) * bw * 0.4 + (i < 0 ? Math.sin((1 + k) * Math.PI) * bw * 0.25 : 0));             // a little more up its
      for(let j = 0; j < h; j++){ if(j === h - 1 && hash2(i, j) < 0.4) continue;                                                       // sunward side
        ctx.fillStyle = IF_SNOW[Math.max(0, Math.min(4, Math.round(1 + k * 1.6 + (hash2(i * 3, j) - 0.5))))]; ctx.fillRect(Math.round(x) + i, PL_G - 1 - j, 1, 1); } } }
}
function plIceWood(x0, w, seed){                          // the ice forest behind: far trunks and a cliff, something for the glass to bend
  for(let i = 0; i < w; i += 7 + ((hash2(i, seed) * 9) | 0)){ const tw = 2 + ((hash2(seed, i) * 4) | 0), far = hash2(i * 3, seed) < 0.5;
    ctx.fillStyle = far ? '#1c2a44' : '#2a3c5c'; ctx.fillRect(x0 + i, PL_G - 150, tw, 150);
    ctx.fillStyle = far ? '#2a3a58' : '#4a6288'; ctx.fillRect(x0 + i, PL_G - 150, 1, 150); }
  for(let i = 0; i < w; i++){ const h = 18 + Math.round(10 * Math.sin(i * 0.09 + seed) + 5 * Math.sin(i * 0.31 + seed * 2));   // the cliff, pale
    ctx.fillStyle = '#6a8ab0'; ctx.fillRect(x0 + i, PL_G - h, 1, 1); ctx.fillStyle = '#3a5274'; ctx.fillRect(x0 + i, PL_G - h + 1, 1, h - 1); }
}

function treesInit(o, s){ o.t = 0; o.lean = 0; o.leaves = []; o.cool = 0; }
function treesTick(o, s){
  const want = plNear(o.x, 70) ? plClamp(plDx(o.x) / 12, -1, 1) : 0;
  o.lean += (want - o.lean) * 0.05;
  if(s === 1 || s === 2){
    if(o.t > 0){ o.t++;
      if(s === 1 && o.t > 30 && o.t < 90 && o.t % 5 === 0) o.leaves.push({x: o.x + 18 + (Math.random() - 0.5) * 24, y: PL_G - 46, a: Math.random() * 6});   // the tree sheds
      if(s === 2 && o.t === 34){ SND.sfx('step'); if(Math.abs(plDx(o.x - 12)) < 24) plHit(o, o.x - 12); }
      if(o.t > 110) o.t = 0; }
    else if(o.cool <= 0 && plNear(o.x, s === 2 ? 34 : 48)) (o.t = 1, plTell()); }
  for(const l of o.leaves){ l.y += 0.35; l.a += 0.08; l.x += Math.sin(l.a) * 0.4; }
  o.leaves = o.leaves.filter(l => l.y < PL_G - 1);
  if(s === 3) o.close = (o.close || 0) + ((plNear(o.x, 60) ? 1 : 0) - (o.close || 0)) * 0.03;   // they close ranks over him
}
function treesFront(o, s){ if(s === 3) plRedwood(o.x + 18, 126, -(o.close || 0) * 16, 18); }   // this one stands in front of him: he's seen through it
function treesDraw(o, s){
  const L = PL_LEAF[s], tell = o.t > 0 && o.t < 30;
  if(s === 0){ plBush(o.x - 14, L, {lean: o.lean * 3}); plBroadleaf(o.x + 18, 32, L, o.lean * 3); }
  if(s === 1){ const go = o.t >= 30 && o.t < 90; plBush(o.x - 14, L, {lean: o.lean * 2, spread: go ? 1.6 : 1, shiver: tell || go}); plBroadleaf(o.x + 18, 32, L, o.lean * 2, tell ? plShake() : 0); }
  if(s === 2){ const k = o.t >= 30 && o.t < 70 ? Math.min(1, (o.t - 30) / 4) * (1 - Math.max(0, o.t - 50) / 20) : 0;
    plBush(o.x - 12, L, {h: 16, lean: o.lean * 3, shiver: tell, lash: k * 22}); plBush(o.x + 20, L, {h: 12, lean: o.lean * 3, shiver: tell}); }
  if(s === 3){ plIceWood(o.x - (PL_SW >> 1) + 1, PL_SW - 2, 7); plRedwood(o.x - 22, 120, (o.close || 0) * 16); }
  ctx.fillStyle = L[2]; for(const l of o.leaves) ctx.fillRect(Math.round(l.x), Math.round(l.y), 2, 1);
}

// ── the kinds of tree, each on the area it grows in ──
const PL_KINDS = [['BUSH', 0], ['SAPLING', 1], ['BROADLEAF', 2], ['CONIFER', 4], ['GLASS REDWOOD', 6]], PL_KW = 90;
function kindsBack(f){ PL_KINDS.forEach(([name, i], k) => { const x = f.fx + 30 + k * PL_KW;
  asBand(x, PL_KW - 2, PL_G - 150, PL_G, asSky(i)); asBand(x, PL_KW - 2, PL_G, PL_G + 12, AREAS[i].ground);
  px(name, x + ((PL_KW - textW(name)) >> 1), PL_G + 16, '#8aa8d0'); }); }
function kindsDraw(f){ const lean = k => { const x = f.fx + 30 + k * PL_KW + 44; return plNear(x, 60) ? plClamp(plDx(x) / 12, -1, 1) * 2 : 0; };
  const cx = k => f.fx + 30 + k * PL_KW + 44;
  plBush(cx(0), PL_LEAF[0], {lean: lean(0)}); plSapling(cx(1), 18, PL_LEAF[1], lean(1));
  plBroadleaf(cx(2), 40, PL_LEAF[2], lean(2)); plConifer(cx(3), 58, PL_LEAF[3], lean(3));
  plIceWood(f.fx + 30 + 4 * PL_KW, PL_KW - 2, 3); }
function kindsFront(f){ const x = f.fx + 30 + 4 * PL_KW + 44;   // the glass redwood stands in front of him, so he's seen through it
  if(x > camX - 60 && x < camX + VW + 60) plRedwood(x, 140, 0, 24); }

// ── ROOTS: the planet's hands under the ground (never gold: gold roots are Immortal's) ──
const PL_ROOT = ['#4a3020', '#2e1c10', '#160c06'], PL_THORN = '#a89880';
function plRootArc(x0, x1, hgt, w = 2){                  // a thorned root breaking the surface, arching from x0 to x1
  const n = Math.max(2, Math.abs(x1 - x0));
  for(let i = 0; i <= n; i++){ const t = i / n, x = Math.round(x0 + (x1 - x0) * t), y = Math.round(PL_G - Math.sin(Math.PI * t) * hgt);
    for(let q = 0; q < w; q++){ ctx.fillStyle = PL_ROOT[q === 0 ? 0 : 1]; ctx.fillRect(x, y + q, 1, 1); }
    if(i % 4 === 2 && hgt > 3){ ctx.fillStyle = PL_THORN; ctx.fillRect(x, y - 1, 1, 1); } }
}
function plSpike(x, hgt, lean = 0){                       // a root bursting straight up, tapering, thorned
  for(let y = 0; y < hgt; y++){ const k = y / hgt, w = k < 0.5 ? 3 : k < 0.85 ? 2 : 1, rx = Math.round(x + lean * k);
    ctx.fillStyle = PL_ROOT[1]; ctx.fillRect(rx, PL_G - 1 - y, w, 1); ctx.fillStyle = PL_ROOT[0]; ctx.fillRect(rx, PL_G - 1 - y, 1, 1);
    if(y % 5 === 3){ ctx.fillStyle = PL_THORN; ctx.fillRect(rx + (y & 2 ? w : -1), PL_G - 1 - y, 1, 1); } }
}
function rootsInit(o, s){ o.grit = []; o.t = 0; o.rx = o.x - 30; o.at = 0; o.up = 0; }
function rootsTick(o, s){
  plGritTick(o); const G = AREAS[PL_AREA[s]].ground, near = plNear(o.x, s === 0 ? 44 : 26);
  if(s === 0){ o.up += ((near ? 1 : 0) - o.up) * 0.04; if(near) o.rx += plClamp(plMid() - 6 * P.dir - o.rx, -0.7, 0.7); return; }   // a ridge, following his steps
  if(o.t > 0){ o.t++;
    if(o.t < 30){ if(o.t % 3 === 0) plGrit(o, o.at + (Math.random() - 0.5) * 10, PL_G - 1, 1, G[o.t & 1]); }   // the tell: the ground bulges and soil jumps
    if(o.t === 30){ SND.sfx('drop'); if(s === 2 && Math.abs(plDx(o.at)) < 10){ plHit(o, o.at); P.vy = -4.4; } plGrit(o, o.at, PL_G - 2, 8, G[1]); }
    o.up = o.t < 30 ? 0 : o.t < 38 ? (o.t - 30) / 8 : o.t < (s === 3 ? 240 : 90) ? 1 : Math.max(0, o.up - 0.03);
    if(o.t > (s === 3 ? 280 : 130)) o.t = 0; }
  else if(o.cool <= 0 && near){ o.t = 1; plTell(); o.at = s === 1 ? plMid() - P.dir * 16 : s === 2 ? plMid() : plMid() + P.dir * 26; }
}
function rootsDraw(o, s){
  const G = AREAS[PL_AREA[s]].ground, tell = o.t > 0 && o.t < 30;
  if(s === 0){ const h = Math.round(o.up * 5); if(h){ for(let dx = -10; dx <= 10; dx++){ const hh = Math.round(h * Math.cos(dx / 10 * Math.PI / 2));
      ctx.fillStyle = G[1]; ctx.fillRect(Math.round(o.rx) + dx, PL_G - hh, 1, hh); ctx.fillStyle = G[0]; ctx.fillRect(Math.round(o.rx) + dx, PL_G - hh, 1, 1); }
    ctx.fillStyle = '#120c08'; ctx.fillRect(Math.round(o.rx) - 1, PL_G - h, 2, 1); ctx.fillRect(Math.round(o.rx) + 1, PL_G - h + 1, 1, 1); } }
  if(tell){ const n = Math.round(o.t / 3); ctx.fillStyle = '#0c0806';                       // a crack, running
    for(let i = -n; i <= n; i++) ctx.fillRect(Math.round(o.at) + i, PL_G + ((i * 7 + 3) % 3 === 0 ? 1 : 0), 1, 1);
    for(let dx = -5; dx <= 5; dx++){ ctx.fillStyle = G[0]; ctx.fillRect(Math.round(o.at) + dx, PL_G - (Math.abs(dx) < 3 ? 2 : 1), 1, 1); } }
  if(o.up > 0){ const a = Math.round(o.at), u = o.up;
    if(s === 1){ plRootArc(a - 9, a + 3, 8 * u, 3); plRootArc(a - 2, a + 11, 6 * u); }
    if(s === 2){ plSpike(a - 6, 18 * u, -3); plSpike(a - 1, 24 * u, 1); plSpike(a + 5, 16 * u, 4); }
    if(s === 3){ const w = Math.round(20 * u);                                     // they tear the ground away: a hole, and its slabs pulled down
      ctx.fillStyle = '#050408'; ctx.fillRect(a - (w >> 1), PL_G, w, 12);
      for(const side of [-1, 1]){ const ex = a + side * (w >> 1); ctx.fillStyle = G[1]; ctx.fillRect(ex - (side > 0 ? 0 : 5), PL_G + Math.round(5 * u), 5, 3);
        plRootArc(ex - side * 1, ex + side * 7, -6 * u, 2); plRootArc(ex + side * 2, ex + side * 12, 5 * u, 2); } } }
  plGritDraw(o);
}

// ── FUNGI AND MOSS: soft life, taking away his footing ──
const PL_MOSS = [['#3a6a2a', '#5a8a3a', '#7aa84a'], ['#3a5a3a', '#4e7248', '#6a8a5a'], ['#2e4a48', '#3e5e5a', '#58787a'], ['#2a3442', '#3a4656', '#56647a']];
const PL_CAP = ['#c8a070', '#b0906c', '#8a8a84', '#7a8494'];
function plCap(x, h, r, turn, s, shiver){                // a cap on its stem; it turns its gills to him
  const sh = shiver ? plShake() * 0.5 : 0, cx = Math.round(x + 1 + turn * 2 + sh), ch = Math.max(2, Math.round(r * 0.8)), top = PL_G - h - ch;
  ctx.fillStyle = '#b8ac90'; ctx.fillRect(x, PL_G - h, 2, h); ctx.fillStyle = '#d8ccb0'; ctx.fillRect(x, PL_G - h, 1, h);
  for(let y = 0; y < ch; y++){ const t = (y + 1) / ch, hw = Math.max(1, Math.round(r * Math.sqrt(t * (2 - t))));
    for(let dx = -hw; dx < hw; dx++){ ctx.fillStyle = y === 0 || dx < -hw + 2 && y < ch - 1 ? PL_MOSS[s][2] : dx > hw - 3 ? PL_MOSS[s][0] : PL_CAP[s]; ctx.fillRect(cx + dx, top + y, 1, 1); } }
  ctx.fillStyle = '#e8dcc0'; const g0 = turn > 0.3 ? cx : turn < -0.3 ? cx - r : cx - (r >> 1); ctx.fillRect(g0, top + ch, r, 1);   // the gills, on his side
}
function plMat(x0, x1, s, ripple, y = PL_G - 1){        // a mat of moss, lying on the ground (or a ledge)
  const M = PL_MOSS[s]; for(let x = Math.round(Math.min(x0, x1)); x < Math.max(x0, x1); x++){ const r = ripple ? ((x + (frame >> 2)) & 3) === 0 : false;
    ctx.fillStyle = M[1]; ctx.fillRect(x, y - (r ? 1 : 0), 1, 1); if(hash2(x, s) < 0.4){ ctx.fillStyle = M[2]; ctx.fillRect(x, y - 1 - (r ? 1 : 0), 1, 1); } ctx.fillStyle = M[0]; ctx.fillRect(x, y + 1, 1, 1); }
}
function fungiInit(o, s){ o.t = 0; o.turn = 0; o.reach = 0; o.ledge = 1; o.crumbs = []; o.mat = 0;
  o.holds = [[-14, 8], [2, 14], [18, 10]].map(([dx, h]) => ({x: o.x + dx, h, moss: 0, left: 1})); }
function fungiTick(o, s){
  const near = plNear(o.x, s === 3 ? 60 : 44);
  o.turn += ((plNear(o.x, 80) ? plClamp(plDx(o.x) / 20, -1, 1) : 0) - o.turn) * 0.06;
  for(const c of o.crumbs){ c.vy += 0.1; c.y = Math.min(PL_G - 1, c.y + c.vy); } o.crumbs = o.crumbs.filter(c => c.y < PL_G - 1);
  if(s === 3){ const go = plNear(o.x, 70);              // moss spreads ahead of him and takes his footholds, one after another
    for(const h of o.holds){ const ahead = (h.x - plMid()) * P.dir;
      if(go && ahead > 0 && ahead < 34) h.moss = Math.min(1, h.moss + 0.03);
      if(h.moss >= 1 && h.left > 0){ h.left = Math.max(0, h.left - 0.02); if(plFrame % 5 === 0) o.crumbs.push({x: h.x + Math.round(12 * h.left) - 6, y: PL_G - h.h, vy: 0}); }
      if(!go){ h.moss = Math.max(0, h.moss - 0.01); if(h.moss === 0) h.left = Math.min(1, h.left + 0.02); } }
    return; }
  if(o.t > 0){ o.t++;
    if(s === 1) o.reach = o.t < 30 ? 0 : o.t < 110 ? Math.min(1, (o.t - 30) / 60) : Math.max(0, 1 - (o.t - 110) / 60);
    if(s === 2){ o.reach = o.t < 30 ? 0 : Math.min(1, (o.t - 30) / 40);
      if(o.t > 60 && o.t < 120){ o.ledge = Math.max(0.35, 1 - (o.t - 60) / 60); if(o.t % 4 === 0) o.crumbs.push({x: o.x + 4 + Math.round(26 * o.ledge), y: PL_G - 12, vy: 0}); } }
    if(o.t > (s === 2 ? 260 : 180)){ o.t = 0; o.ledge = 1; o.reach = 0; } }
  else if(near) (o.t = 1, plTell());
}
function fungiDraw(o, s){
  const tell = o.t > 0 && o.t < 30;
  if(s === 0 || s === 1){ plCap(o.x - 24, 8, 5, o.turn, s, tell); plCap(o.x - 15, 5, 4, o.turn, s, tell); plCap(o.x - 5, 11, 6, o.turn, s, tell);
    const x0 = o.x + 2, x1 = s === 1 ? o.x + 14 - (o.x + 14 - (plMid() + 8 * Math.sign(plDx(o.x)))) * o.reach : o.x + 20;   // the mat creeps at his foot, and stops short
    plMat(x0, Math.max(x0 + 6, x1), s, tell); plMat(o.x + 14, o.x + 30, s, tell); }
  if(s === 2){ const lw = Math.round(26 * o.ledge), lx = o.x + 4;                     // a ledge: the mat grows over its edge, and it goes
    ctx.fillStyle = '#5a524a'; ctx.fillRect(lx, PL_G - 14, lw, 4); ctx.fillStyle = '#3a342e'; ctx.fillRect(lx, PL_G - 10, lw, 1);
    ctx.fillStyle = '#5a524a'; ctx.fillRect(lx, PL_G - 10, 3, 10);
    plMat(lx, lx + Math.round(lw * Math.min(1, o.reach * 1.4)), s, tell, PL_G - 15);
    if(o.reach > 0.7){ ctx.fillStyle = PL_MOSS[s][1]; for(let d = 0; d < Math.round((o.reach - 0.7) * 20); d++) ctx.fillRect(lx + lw - 1, PL_G - 14 + d, 1, 1); }   // over the edge
    ctx.fillStyle = '#5a524a'; for(const c of o.crumbs) ctx.fillRect(c.x, Math.round(c.y), 2, 1);
    plCap(o.x - 20, 6, 4, o.turn, s, tell); plCap(o.x - 12, 4, 3, o.turn, s, tell); }
  if(s === 3){ for(const h of o.holds){ const w = Math.round(12 * h.left), lx = h.x - 6, ty = PL_G - h.h;   // footholds: stone, mossed over, then gone
      if(w > 0){ ctx.fillStyle = '#4a4650'; ctx.fillRect(lx, ty, w, 3); ctx.fillStyle = '#2e2a34'; ctx.fillRect(lx, ty + 3, w, 1);
        plMat(lx, lx + Math.round(w * h.moss), s, h.moss > 0 && h.moss < 1, ty - 1);
        if(h.moss >= 1){ ctx.fillStyle = PL_MOSS[s][1]; for(let d = 0; d < 3; d++) ctx.fillRect(lx + w - 1, ty + d, 1, 1); } } }
    ctx.fillStyle = '#4a4650'; for(const c of o.crumbs) ctx.fillRect(c.x, Math.round(c.y), 2, 1);
    plMat(o.x - 34, o.x + 34, s, false);
    plCap(o.x - 26, 6, 4, o.turn, s, false); plCap(o.x + 28, 5, 3, o.turn, s, false); }
}

// ── CRYSTALS: living mineral that catches light, never gives it ──
const PL_CRY = ['#eef6ff', '#d4e4f6', '#94b0d0', '#56709a'];
function plCrystal(x, len, ang, w, face, crack){        // a spike: two faces, the one toward him lit
  const tx = x + Math.sin(ang) * len, ty = PL_G - Math.cos(ang) * len, bl = x - w / 2, br = x + w / 2;
  const lit = face >= 0, poly = (pts, col) => { ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(pts[0], pts[1]); for(let i = 2; i < pts.length; i += 2) ctx.lineTo(pts[i], pts[i + 1]); ctx.closePath(); ctx.fill(); };
  poly([bl, PL_G, x, PL_G, tx, ty], lit ? PL_CRY[2] : PL_CRY[1]); poly([x, PL_G, br, PL_G, tx, ty], lit ? PL_CRY[1] : PL_CRY[2]);
  plLine(Math.round(x), PL_G - 1, Math.round(tx), Math.round(ty), PL_CRY[0]);
  plLine(Math.round(face >= 0 ? br : bl), PL_G - 1, Math.round(tx), Math.round(ty), PL_CRY[3]);
  if(crack > 0){ let cx = x, cy = PL_G - 2; ctx.fillStyle = PL_CRY[0];                // a crack running up it, with a ring
    for(let k = 0; k < len * crack; k++){ cx += Math.sin(ang) + ((k * 7) % 3 - 1) * 0.6; cy -= Math.cos(ang); ctx.fillRect(Math.round(cx), Math.round(cy), 1, 1); } }
}
function crystalsInit(o, s){ o.t = 0; o.face = 0; o.spur = 0; o.shards = []; o.spikes = 0; o.at = 0; o.seal = 0; o.cool = 0; }
function crystalsTick(o, s){
  o.face += ((plNear(o.x, 80) ? (Math.sign(plDx(o.x)) || 1) : 0) - o.face) * 0.08;
  for(const sh of o.shards){ sh.x += sh.vx; sh.y += sh.vy; sh.vy += 0.03; if(Math.abs(plMid() - sh.x) < 5 && sh.y > P.y && sh.y < P.y + P.h){ plHit(o, sh.x); sh.y = 999; } }
  o.shards = o.shards.filter(sh => sh.y < PL_G);
  if(s === 3){ const behind = plDx(o.x - 14) > 14 && plNear(o.x, 70); o.seal += ((behind ? 1 : 0) - o.seal) * (behind ? 0.03 : 0.01); return; }   // seal the way behind him
  if(o.t > 0){ o.t++;
    if(o.t === 20) SND.sfx('step');
    if(s === 1) o.spur = o.t < 24 ? 0 : o.t < 60 ? (o.t - 24) / 36 : o.t < 150 ? 1 : Math.max(0, 1 - (o.t - 150) / 40);
    if(s === 2){ if(o.t === 24){ const d = plMid() - o.x, n = Math.hypot(d, 14) || 1; for(let i = 0; i < 3; i++) o.shards.push({x: o.x, y: PL_G - 14, vx: d / n * 2.2 + (i - 1) * 0.3, vy: -0.8 + (i - 1) * 0.3}); }
      if(o.t === 40) o.at = plMid();
      o.spikes = o.t < 60 ? 0 : o.t < 66 ? (o.t - 60) / 6 : Math.max(0, 1 - (o.t - 90) / 30);
      if(o.t === 64 && Math.abs(plDx(o.at)) < 8) plHit(o, o.at); }
    if(o.t > 200) o.t = 0; }
  else if(o.cool <= 0 && plNear(o.x, 34)) (o.t = 1, plTell());
}
function crystalsDraw(o, s){
  const f = o.face, crack = s === 1 || s === 2 ? Math.min(1, o.t / 20) * (o.t < 30 ? 1 : 0) : 0;
  plCrystal(o.x - 4, 16, -0.25, 6, f, 0); plCrystal(o.x + 1, 22, 0.05, 7, f, crack); plCrystal(o.x + 6, 12, 0.4, 5, f, 0);
  if(o.spur > 0) plCrystal(o.x + 6 * Math.sign(plDx(o.x)), 14 * o.spur, 1.1 * Math.sign(plDx(o.x)), 4, f, 0);   // grows toward him, then stops
  for(const sh of o.shards){ ctx.fillStyle = PL_CRY[1]; ctx.fillRect(Math.round(sh.x), Math.round(sh.y), 2, 1); ctx.fillStyle = COL.cold[2]; ctx.fillRect(Math.round(sh.x + Math.sign(sh.vx)), Math.round(sh.y), 1, 1); }
  if(s === 2 && o.t > 40 && o.t < 60){ ctx.fillStyle = PL_CRY[0]; const n = Math.round((o.t - 40) / 3); for(let i = -n; i <= n; i++) ctx.fillRect(Math.round(o.at) + i, PL_G + (i & 1), 1, 1); }   // a crack underfoot
  if(o.spikes > 0) for(const dx of [-5, 0, 5]) plCrystal(o.at + dx, (dx ? 10 : 15) * o.spikes, dx * 0.05, 4, f, 0);
  if(s === 3 && o.seal > 0.02){ const x = o.x - 14;                                // a wall of spikes across the way he came
    for(let i = 0; i < 6; i++) plCrystal(x - 8 + i * 3, (16 + (i * 7) % 13) * o.seal, (i - 2.5) * 0.12, 5, f, 0); }
  if(s === 3){ ctx.fillStyle = '#050408'; ctx.fillRect(o.x - 24, PL_G, 20, 12); }  // the gap they grow across
}

// ── WATER WEED: the lake's ribbons ──
const PL_WEED = [['#2a5a3a', '#3e7a4a'], ['#22483a', '#346448'], ['#1e3a3a', '#2e5252'], ['#18283a', '#28405a']], PL_SURF = PL_G - 14;
function weedInit(o, s){ o.w = [-26, -16, -6, 4, 14, 24].map((dx, i) => ({x: o.x + dx, len: 10 + (i * 5) % 7, ph: i * 1.3})); o.t = 0; o.cool = 0; }
function plLegs(){ return [plMid(), P.y + P.h - 4]; }
function weedTick(o, s){
  const near = plNear(o.x, 40);
  if(s === 0) return;
  if(s === 3){ o.rise = (o.rise || 0) + ((plNear(o.x, 70) ? 1 : 0) - (o.rise || 0)) * 0.03;
    if(o.rise > 0.6 && near && Math.abs(plDx(o.x)) < 32) LF.slow = Math.min(LF.slow, 0.55); return; }
  if(o.t > 0){ o.t++;
    if(o.t > 30 && o.t < (s === 2 ? 120 : 90) && near) LF.slow = Math.min(LF.slow, s === 2 ? 0.35 : 0.8);
    if(o.t > (s === 2 ? 220 : 150)) o.t = 0; }
  else if(near) (o.t = 1, plTell());
}
function weedRibbon(r, s, mode, k){                       // a ribbon: drifting, pointing, or reaching for his legs
  const W = PL_WEED[s], [lx, ly] = plLegs(), pts = [];
  if(mode === 'point'){ const a = Math.atan2(lx - r.x, PL_G - ly); for(let i = 0; i <= r.len; i += 2) pts.push([r.x + Math.sin(a) * i, PL_G - Math.cos(a) * i]); }
  else if(mode === 'reach'){ const n = 12; for(let i = 0; i <= n; i++){ const t = i / n, bx = r.x + (lx - r.x) * t, by = PL_G + (ly - PL_G) * t - Math.sin(Math.PI * t) * 6;
      pts.push([r.x + (bx - r.x) * k + Math.sin(frame * 0.05 + r.ph + t * 3) * (1 - k) * 2, PL_G + (by - PL_G) * k - t * r.len * (1 - k)]); } }
  else { const drift = plNear(r.x, 80) ? plClamp(plDx(r.x) / 30, -1, 1) * 0.5 : 0, len = mode === 'rise' ? r.len + 30 * k : r.len;
    let x = r.x, y = PL_G, a = drift * 0.6; pts.push([x, y]);
    for(let i = 0; i < len; i += 2){ a += Math.sin(frame * 0.04 + r.ph + i * 0.3) * 0.12 + drift * 0.05; x += Math.sin(a) * 2; y -= Math.cos(a) * 2; pts.push([x, y]); } }
  for(let i = 1; i < pts.length; i++){ plLine(Math.round(pts[i - 1][0]), Math.round(pts[i - 1][1]), Math.round(pts[i][0]), Math.round(pts[i][1]), W[0]);
    plLine(Math.round(pts[i - 1][0]) + 1, Math.round(pts[i - 1][1]), Math.round(pts[i][0]) + 1, Math.round(pts[i][1]), W[0]);
    ctx.fillStyle = W[1]; if(i & 1) ctx.fillRect(Math.round(pts[i][0]), Math.round(pts[i][1]), 1, 1); }
}
function weedDraw(o, s){
  const mode = s === 0 ? 'drift' : s === 3 ? 'rise' : o.t > 0 && o.t < 30 ? 'point' : o.t >= 30 && o.t < (s === 2 ? 120 : 90) ? 'reach' : 'drift';
  const k = mode === 'reach' ? Math.min(1, (o.t - 30) / 20) : mode === 'rise' ? (o.rise || 0) : 0;
  for(const r of o.w){ const m = mode === 'reach' && !plNear(r.x, 26) ? 'point' : mode; weedRibbon(r, s, m === 'rise' && plNear(r.x, 30) && k > 0.6 ? 'reach' : m, k); }
}
function weedFront(o, s){                                 // the water over it, and the wraps, over his legs
  const x0 = o.x - (PL_SW >> 1) + 1;
  ctx.fillStyle = 'rgba(30,70,110,0.5)'; ctx.fillRect(x0, PL_SURF, PL_SW - 2, PL_G - PL_SURF);
  ctx.fillStyle = 'rgba(170,200,230,0.5)'; for(let x = x0; x < x0 + PL_SW - 2; x++) if(((x + (frame >> 3)) % 5) < 3) ctx.fillRect(x, PL_SURF, 1, 1);
  if(s === 2 && o.t >= 40 && o.t < 120 && plNear(o.x, 40)){ const [lx, ly] = plLegs(); ctx.fillStyle = PL_WEED[s][1];   // wrapped round his legs
    for(let i = 0; i < 3; i++) ctx.fillRect(Math.round(lx) - 4, Math.round(ly) - i * 3 + 2, 8, 1); }
}

// ── the ladders: the plants, then the rest; Rocks and Trees each followed by their catalogue ──
const PL_FAMS = [
  {kind: 'turners',  name: 'TURNERS',  init: turnersInit,  tick: turnersTick,  draw: turnersDraw},
  {kind: 'snappers', name: 'SNAPPERS', init: snappersInit, tick: snappersTick, draw: snappersDraw},
  {kind: 'creepers', name: 'CREEPERS', init: creepersInit, tick: creepersTick, draw: creepersDraw, front: creepersFront},
  {kind: 'puffers',  name: 'PUFFERS',  init: puffersInit,  tick: puffersTick,  draw: puffersDraw, front: puffersFront},
  {kind: 'blades',   name: 'BLADES',   init: bladesInit,   tick: bladesTick,   draw: bladesDraw},
  {kind: 'airborne', name: 'AIRBORNE', init: airborneInit, tick: airborneTick, draw: airborneDraw},
  {kind: 'rocks',    name: 'ROCKS',    init: rocksInit,    tick: rocksTick,    draw: rocksDraw},
  {kind: 'stones',   name: 'STONES: PEBBLE TO BOULDER', panel: true, w: 30 + 7 * PL_SPAN + 20, init: stonesInit, tick: stonesTick, draw: stonesDraw, back: stonesBack},
  {kind: 'trees',    name: 'TREES',    init: treesInit,    tick: treesTick,    draw: treesDraw, front: treesFront, sky: PL_G - 150},
  {kind: 'kinds',    name: 'KINDS OF TREE', panel: true, w: 30 + PL_KINDS.length * PL_KW + 20, init: () => {}, tick: () => {}, draw: kindsDraw, back: kindsBack, front: kindsFront},
  {kind: 'roots',    name: 'ROOTS',    init: rootsInit,    tick: rootsTick,    draw: rootsDraw},
  {kind: 'fungi',    name: 'FUNGI AND MOSS', init: fungiInit, tick: fungiTick, draw: fungiDraw},
  {kind: 'crystals', name: 'CRYSTALS', init: crystalsInit, tick: crystalsTick, draw: crystalsDraw},
  {kind: 'weed',     name: 'WATER WEED', init: weedInit,   tick: weedTick,     draw: weedDraw, front: weedFront},
];
let plFrame = 0;
function plTell(){ if(plFrame - LF.lastTell > 30){ LF.lastTell = plFrame; SND.sfx('tell'); } }   // the planet's one shared warning sound, under every tell
const LF = {slow: 1, lastTell: -99, fams: []};
{ let fx = PL_X;
  for(const F of PL_FAMS){ const f = {...F, fx, w: F.w || PL_FW}; fx += f.w;
    if(f.panel){ f.st = []; f.init(f); }
    else f.st = PL_STAGES.map((_, s) => { const o = {x: fx - f.w + PL_SX + s * PL_SW, s, cool: 0}; F.init(o, s); return o; });
    LF.fams.push(f); } }
const LF_END = LF.fams[LF.fams.length - 1].fx + PL_FW;

function plBack(f){                                        // each stage stands on its areas' ground, under its areas' sky
  f.st.forEach((o, s) => { const i = PL_AREA[s], x = o.x - (PL_SW >> 1) + 1;
    asBand(x, PL_SW - 2, f.sky || 236, PL_G, asSky(i)); asBand(x, PL_SW - 2, PL_G, PL_G + 12, AREAS[i].ground);
    px(PL_STAGES[s], o.x - (textW(PL_STAGES[s]) >> 1), PL_G + 16, '#8aa8d0'); });
}
PG_SIGNS.push([LB_PL, 'PLANET LIFE']);
for(const f of LF.fams) PG_SIGNS.push([f.fx + 14, f.name]);
{ const tick0 = PG.play.tick, world0 = PG.play.drawWorld, front0 = PG.play.drawWorldFront, speed0 = PG.play.speed;
  const near = f => P.x > f.fx - PL_FW && P.x < f.fx + f.w + PL_FW, seen = f => !(f.fx > camX + VW || f.fx + f.w < camX);
  PG.play.tick = function(){ if(tick0) tick0.call(this); LF.slow = 1; plFrame++;
    if(P.x < LF_END + 40) for(const f of LF.fams) if(near(f)){ if(f.panel) f.tick(f); else for(const o of f.st){ if(o.cool > 0) o.cool--; f.tick(o, o.s); } } };
  PG.play.speed = function(){ const sp = speed0 ? speed0.call(this) : 1; return P.x < LF_END ? sp * (plCloudOn() ? 0.6 : 1) * LF.slow : sp; };   // spores and weed slow him
  PG.play.drawWorld = function(){ world0.call(this); if(camX > LF_END + 20) return;
    for(const f of LF.fams){ if(!seen(f)) continue; if(f.panel){ f.back(f); f.draw(f); } else { plBack(f); for(const o of f.st) f.draw(o, o.s); } } };
  PG.play.drawWorldFront = function(){ if(front0) front0.call(this); if(camX > LF_END + 20) return;
    for(const f of LF.fams) if(f.front && seen(f)){ if(f.panel) f.front(f); else for(const o of f.st) f.front(o, o.s); } };
}

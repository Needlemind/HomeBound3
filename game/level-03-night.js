// ═══ Level 3: the lake, and the night beside it (LEVEL_03.md, LEVELS.md: Night at the lake) ═══
// He runs out of land, and the light in the boots goes out. Then one still view, unplayed, no words, while the night goes by. Scott: "a brief unplayed cut scene that
// shows time moving through the night and back to day time? Like a timelapse, so that when level 4 starts, it's morning again, by the waters edge?"
//   dusk         he sits down at the edge, and Moon settles on him. The dark comes on; the stars turn, and the clouds race
//   deep night   both asleep. Out on the black water something rises, with no light of its own, and reaches in towards the shore. It stops short of Moon, and only
//                the player sees it. (Water weed: level 4's danger)
//   first light  it slides back under. The morning comes up behind it all
//   morning      Moon's awake first, and at the water already, leaning over where it was. Barnes gets up. It's level 4
// Seen once, a jump skips it. S.lake counts it, from the moment he starts to skid. The dark is drawn over the dusk; the morning is the same place painted again in
// level 1's light (nightDay), laid over it, stronger and stronger, and once it's whole it's the only one drawn.
const NT = {SIT: 280, LAP: 330, DARK: 340, NIGHT: 580, RISE: 570, REACH: 660, HOLD: 850, BACK: 900, UNDER: 1000, LIGHT: 960, DAY: 1230, MOON: 1130, STAND: 1290, END: 1450, X: LK.SHORE + 158, day: false, drawing: false, sheet: null, terrain: null};
const nkE = (a, b) => TK.ease((F1_S.lake - a) / (b - a));
const nightDay = () => F1_S.three && F1_S.lake ? nkE(NT.LIGHT, NT.DAY) : 0;                 // how much of the morning's come, 0 to 1
const nightDark = () => F1_S.three && F1_S.lake ? nkE(NT.DARK, NT.NIGHT) * (NT.day || NT.drawing ? 0 : 1) : 0;
const NT_EDGE = (() => { let x = LK.SHORE - 30; while(f1y(x) <= LK.Y) x++; return x; })();   // where the water starts

function l3Lake(){ const S = F1_S, m = l1Mid(); if(!S.lake){ if(m < LK.SHORE - 150 || !P.grnd) return; S.lake = 1; S.skid = Math.max(1, P.vx); S.seenNight = !!SAVE.get('sawNight', 0); } const t = ++S.lake; l2Hold(); P.dir = 1;
  if(S.skid > 0.12){ S.skid *= 0.962; P.push = 2; P.pushV = S.skid; if(t % 2) FL.dust.push({x: m + 5, y: P.y + P.h - 1, vx: 0.8 * S.skid * Math.random(), vy: -0.35 * Math.random() - 0.1, t: 0, life: 24, w: 2, g: false}); }
  if(TOUCH && K.Space) nightSkip(); if(S.dip > 0) S.dip--;
  if(t > 60 && t % 7 === 0) nightReady(t); if(t > 200 && t < NT.LIGHT && !NT.day) nightLight(0, () => terrainWarm(NT.terrain, camX, camY, VW, VH, 3));
  // how fast the night's going by: the sky's own clock runs on ahead of his
  const rush = nkE(NT.DARK - 40, NT.DARK + 80) * (1 - nkE(NT.DAY - 120, NT.DAY + 90)); S.sky += 26 * rush; S.turn += 0.00135 * rush;
  if(t === 130) F1K.moon('gaze'); if(t === NT.LAP) F1K.moon('nestle'); if(t === NT.RISE + 20) SND.sfx('tell'); if(t === NT.REACH + 60) SND.sfx('creep'); if(t === NT.BACK) SND.sfx('slither');
  if(t === NT.MOON){ F1K.moon('early'); SND.sfx('moonNear', {gain: 0.5}); }
  if(t === NT.DAY){ NT.day = true; faSet(0); CUR.terrain = NT.terrain; }                  // the morning's the only light now
  if(t > NT.END){ SAVE.set('sawNight', 1); gameover = win = true; overAt = frame; P.vx = 0; } }
function nightSkip(){ const S = F1_S; if(S.seenNight && S.lake > NT.SIT + 30 && S.lake < NT.LIGHT){ S.lake = NT.DAY - 60; S.dip = 30; S.turn = 0.8; F1K.moon('early'); S.moon.x = NT_EDGE - 7; } }
function nightStart(){ NT.day = NT.drawing = false; Object.assign(F1_S, {sky: 0, turn: 0, dip: 0, seenNight: false}); if(F1_TERRAIN) for(const E of LEVELS) if(E.L === F1) E.terrain = F1_TERRAIN; if(NT.terrain) terrainFree(NT.terrain); }

// ── the morning, painted ahead of time ── the place again in another light: whatever fn draws, it draws in that
function nightLight(i, fn){ const was = FA.i, set = k => { FA.i = k; const L = faLight(); L.turf.forEach((c, n) => F1_TURF[n] = c); L.earth.forEach((c, n) => F1_EARTH[n] = c); }; if(!NT.terrain) NT.terrain = tiledTerrain(F1, faPaint, 64); set(i); try { fn(); } finally { set(was); } }
function nightSheet(fn){ if(!NT.sheet){ NT.sheet = document.createElement('canvas'); NT.sheet.width = VIEW_W * SCALE; NT.sheet.height = VIEW_H * SCALE; } const main = ctx; ctx = NT.sheet.getContext('2d'); ctx.setTransform(SCALE, 0, 0, SCALE, 0, 0); ctx.globalAlpha = 1; ctx.globalCompositeOperation = 'source-over'; ctx.imageSmoothingEnabled = false; try { fn(); } finally { ctx = main; } }
// its hills and clouds, one of them every few frames while nothing much is happening, so none of it is felt
function nightReady(t){ const L = F1_LIGHTS[0], n = Math.floor((t - 60) / 7), jobs = [['clouds', () => faClouds(L), 1.1, 0.12], ...L.layers.map((D, i) => ['l' + i, () => faLayer(L, D), D.blur, D.haze]), ['bank', () => faBank(L), 0, 0]]; const j = jobs[n - 1]; if(!j) return;
  nightLight(0, () => nightSheet(() => depthLayer(1, () => faWrap(faGet(j[0], j[1]), 0, 0, j[2], j[3]), {baked: true}))); }
// and laid over the night, once it's drawn (the whole scene again, in the morning's light)
function nightDawn(){ const k = nightDay(); if(k <= 0 || NT.day || NT.drawing) return; const B = levelPlay(), [cx, cy] = camPixels(), dusk = CUR.terrain;
  nightLight(0, () => nightSheet(() => { NT.drawing = true; CUR.terrain = NT.terrain; try { B.drawBackground(cx, cy); drawPlane(B, cx, cy); drawNear(B, cx, cy); } finally { NT.drawing = false; CUR.terrain = dusk; } }));
  ctx.globalAlpha = k; ctx.drawImage(NT.sheet, 0, 0, VW, VH); ctx.globalAlpha = 1; }
// the sun's below the hills to begin with, and rises (it's drawn behind them)
function nightSun(fn){ const L = F1_LIGHTS[0], y = L.sun[1]; if(NT.day || NT.drawing) L.sun[1] = y + 74 * (1 - nkE(NT.LIGHT + 60, NT.END)); try { fn(); } finally { L.sun[1] = y; } }

// ── the lake ── it lies over the shore, so its edge is the slope's own: it starts at nothing where the ground goes under, and deepens with it
const NT_WATER = {night: {deep: '4,5,14', a: 0.97, top: '70,78,140', ta: 0.4, line: '#6a72a2', glint: '#c4cced', ring: '#aab4dc'}, day: {deep: '34,84,100', a: 0.86, top: '214,232,226', ta: 0.62, line: '#f6f4e2', glint: '#ffffff', ring: '#ffffff'}};
function l3Water(){ if(camX + VW < NT_EDGE - 2) return; const S = F1_S, W = NT_WATER[NT.day || NT.drawing ? 'day' : 'night'], x0 = Math.max(NT_EDGE, Math.floor(camX)), x1 = Math.ceil(camX + VW) + 1, still = 1 - 0.6 * nightDark();
  const g = ctx.createLinearGradient(0, LK.Y, 0, LK.Y + 16); g.addColorStop(0, `rgba(${W.top},${W.ta})`); g.addColorStop(1, `rgba(${W.top},0)`);
  const body = ctx.createLinearGradient(0, LK.Y, 0, LK.Y + 46); body.addColorStop(0, `rgba(${W.deep},${W.a * 0.72})`); body.addColorStop(1, `rgba(${W.deep},${W.a})`); const bed = ctx.createLinearGradient(0, 0, 0, 26); bed.addColorStop(0, `rgba(${W.deep},0.8)`); bed.addColorStop(1, `rgba(${W.deep},0)`);          // (the water stops at the ground; the turf under it is wet, a little way in)
  for(let x = x0; x < x1; x++){ const d = f1y(x) - LK.Y; if(d <= 0) continue; ctx.globalAlpha = 1; ctx.fillStyle = body; ctx.fillRect(x, LK.Y, 1, d); ctx.globalAlpha = W.a * l3Clamp(d / 34); ctx.save(); ctx.translate(0, f1y(x)); ctx.fillStyle = bed; ctx.fillRect(x, 0, 1, 26); ctx.restore();
    ctx.globalAlpha = l3Clamp(d / 20) * still; ctx.fillStyle = g; ctx.fillRect(x, LK.Y, 1, Math.min(16, d)); ctx.globalAlpha = l3Clamp(d / 9) * (0.4 + 0.6 * still); ctx.fillStyle = W.line; ctx.fillRect(x, LK.Y, 1, 1); }
  for(let i = 0; i < 70; i++){ const x = LK.SHORE + 40 + hash2(i, 91) * (F3_W - LK.SHORE), y = LK.Y + 3 + hash2(i, 92) * 54, w = 1 + hash2(i, 93) * 5 * (0.6 + 0.4 * Math.sin(frame / 30 + i)); if(x < NT_EDGE + 6 || x > x1 || y > f1y(x) - 1 && f1y(x) < LK.Y + 40) continue; ctx.globalAlpha = (0.15 + 0.4 * hash2(i, 94)) * (0.7 + 0.3 * Math.sin(frame / 24 + i * 2)) * (0.3 + 0.7 * still); ctx.fillStyle = W.glint; ctx.fillRect(Math.round(x - w / 2), Math.round(y), Math.round(w), 1); }
  const ring = (t0, k) => { const u = S.lake - t0; if(u > 0) for(let i = 0; i < 4; i++){ const q = u - i * 26; if(q < 0 || q > 150) continue; const r = q * 0.62; ctx.globalAlpha = k * (1 - q / 150); ctx.fillStyle = W.ring; for(const s of [-1, 1]){ const x = Math.round(NT.X + s * r) - 3; if(x > NT_EDGE) ctx.fillRect(x, LK.Y - (q < 60 ? 1 : 0), 7, 1); } } };
  ring(NT.RISE - 30, 0.6); ring(NT.UNDER - 30, 0.8); ring(NT.MOON + 40, 0.8); ctx.globalAlpha = 1; }

// ── what comes out of it ── weed, black, wet, with only the starlight along its back. r: how far up it is; q: how far in it's reached
function nightWeed(){ const S = F1_S, t = S.lake; if(t < NT.RISE || t > NT.UNDER + 40) return; const r = nkE(NT.RISE, NT.REACH + 40) * (1 - nkE(NT.BACK + 20, NT.UNDER + 30)), q = nkE(NT.REACH, NT.HOLD) * (1 - nkE(NT.BACK, NT.UNDER)); if(r <= 0.01) return;
  const stop = S.moon.x + 20, sway = i => Math.sin(t / 34 + i * 1.7) * 4, dark = '#04050d', rim = '#4c5a94';
  for(let i = 0; i < 8; i++){ const main = i === 7, bx = NT.X + (main ? 0 : -38 + i * 12 + hash2(i, 41) * 6), h = (main ? 78 : 22 + hash2(i, 42) * 38) * r, late = main ? 0 : 0.2 * hash2(i, 43);
    let tx = bx - 8 * r + sway(i), ty = LK.Y - h * (1 - late), kx = bx + 7, ky = LK.Y - h * 1.15; if(main){ const u = q; ty = LK.Y - h + (h - 13) * u + (1 - u) * sway(3) * 0.5 - (t > NT.HOLD && t < NT.BACK ? Math.sin((t - NT.HOLD) / 9) * 1.6 : 0); tx = tx + (stop - tx) * u; kx = bx - 26 * u + 6; ky = LK.Y - h * 1.3 - 16 * u; } else { tx -= 16 * q * hash2(i, 44); }
    const n = main ? 330 : 70, S1 = main ? 330 / 70 : 70 / 30, pt = u => [(1 - u) * (1 - u) * bx + 2 * u * (1 - u) * kx + u * u * tx + Math.sin(u * 9 + t / 26 + i) * 1.6 * u, (1 - u) * (1 - u) * (LK.Y + 2) + 2 * u * (1 - u) * ky + u * u * ty];
    for(let k = 0; k <= n; k++){ const u = k / n, [x, y] = pt(u), w = Math.max(1.8, (main ? 6 : 3.6) * (1 - u * 0.72)); if(y > LK.Y) continue; const X = Math.round(x - w / 2), Y = Math.round(y - w / 2), Z = Math.max(1, Math.round(w)); ctx.fillStyle = dark; ctx.fillRect(X, Y, Z, Z); ctx.fillStyle = rim; ctx.globalAlpha = 0.75 - 0.4 * u; ctx.fillRect(X, Y, Math.max(1, Z - 2), 1); ctx.globalAlpha = 1;
      if(k % Math.round((main ? 6 : 5) * S1) === 7){ const l = (main ? 9 : 6) * (1 - 0.5 * u) * (0.6 + 0.6 * hash2(k, i)), side = k & 1 ? 1 : -1; ctx.fillStyle = dark; for(let e = 0; e < l; e++) ctx.fillRect(Math.round(x + side * Math.sin(e / l * 1.6) * 3.4), Math.round(y + e), e > l - 3 ? 1 : 2, 1); }                                   // limp leaves, hanging off it
      if(main && k % 80 === 40){ const f = (t * 1.3 + k * 11) % 60, dy = f * f * 0.03; if(y + dy < LK.Y){ ctx.fillStyle = rim; ctx.fillRect(Math.round(x), Math.round(y + 4 + dy), 1, 2); } } } } }            // and it drips

// ── the sky, turning ── all of it round one still point, as it does. (Drawn behind the clouds and the hills: field-art.js)
const NT_POLE = [104, 30];
function nightSky(){ const n = nightDark(); if(n <= 0) return; const g = ctx.createLinearGradient(0, 0, 0, 140); ['#050822', '#0a1030', '#141c48', '#222c62'].forEach((c, i) => g.addColorStop(i / 3, c)); ctx.globalAlpha = n; ctx.fillStyle = g; ctx.fillRect(0, 0, VW, VH); ctx.globalAlpha = 1; }
// over it all: the dark itself, thinner in the sky; and Moon, who's never quite dark, slowly, as he breathes
function nightShade(){ const n = nightDark(); if(n > 0){ const g = ctx.createLinearGradient(0, 40, 0, 130); g.addColorStop(0, 'rgba(52,60,124,0.5)'); g.addColorStop(1, 'rgba(34,42,92,0.72)'); ctx.save(); ctx.globalCompositeOperation = 'multiply'; ctx.globalAlpha = n; ctx.fillStyle = g; ctx.fillRect(0, 0, VW, VH); ctx.restore();
    const M = F1_S.moon, [cx, cy] = camPixels(), b = 0.5 + 0.5 * Math.sin(frame / 46); ctx.save(); ctx.globalCompositeOperation = 'screen'; faGlow(M.x - cx, M.y - 6 - cy, 26 + 4 * b, '#e08ca4', [[0, (0.34 + 0.12 * b) * n], [0.4, 0.13 * n], [1, 0]]); ctx.restore(); }
  if(NT.day || NT.drawing){ const [cx, cy] = camPixels(), L = F1_LIGHTS[0], a = 0.75 * (1 - 0.45 * nkE(NT.DAY, NT.END)); ctx.globalAlpha = a; faWrap(faGet('bank', () => faBank(L)), cx * 0.5 + frame * 0.12, LK.Y - cy - 34); ctx.globalAlpha = 1; } }      // mist, lying on the water
const nightHUD = () => { const S = F1_S, t = S.lake; if(!t) return; const h = Math.round(9 * Math.min(nkE(NT.SIT, NT.SIT + 60), 1 - nkE(NT.END - 60, NT.END))); if(h > 0){ ctx.fillStyle = '#000'; ctx.fillRect(0, 0, VW, h); ctx.fillRect(0, VH - h, VW, h); if(S.seenNight && t < NT.LIGHT && h > 7) pxc(TOUCH ? 'JUMP TO SKIP' : 'SPACE TO SKIP', VH - 7, FRM.help); }
  if(S.dip > 0){ ctx.globalAlpha = S.dip / 30; ctx.fillStyle = '#000'; ctx.fillRect(0, 0, VW, VH); ctx.globalAlpha = 1; } };

// ── the two of them ──
Object.assign(F1_C.moonDoes, {
  nestle(M){ const k = TK.ease(M.t / 60), x = l1Mid() + 14, y = P.y + P.h - 1; M.x = M.fx + (x - M.fx) * k; M.y = M.fy + (y - M.fy) * k - Math.sin(Math.min(1, M.t / 60) * Math.PI) * 5 + (k >= 1 ? 0.5 + 0.5 * Math.sin(frame / 46) : 0); return M.t < 130 ? 2 * (1 - k) : -1; },          // down off his shoulder, and in against his father's shins
  early(M){ const x = NT_EDGE - 7, u = Math.min(1, M.t / 74), k = u * u * (3 - 2 * u); if(M.x < x) M.x = M.fx + (x - M.fx) * k; M.y = (u < 1 ? M.fy + (f1y(M.x) - M.fy) * Math.min(1, u * 3) - Math.abs(Math.sin(M.t / 5)) * 4 : f1y(M.x)) - 1; return u < 1 ? 3 : 4 + Math.sin(M.t / 30); },     // and he's off to look
});
const nightPose = () => { const S = F1_S, t = S.lake; return P.vx > 0.3 ? 'reach0' : t < NT.SIT ? 'idle' : t < NT.NIGHT - 60 ? 'sit' : t < NT.STAND - 50 ? 'doze' : t < NT.STAND ? 'sit' : t < NT.STAND + 26 ? 'crouch0' : 'idle'; };
const nightCue = () => { const t = F1_S.lake; return t < NT.SIT ? 'under' : t < NT.LIGHT ? 'night' : 'dawn'; };

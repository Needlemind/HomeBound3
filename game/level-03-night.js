// ═══ Level 3: the lake, and the night beside it (LEVEL_03.md, LEVELS.md: Night at the lake) ═══
// He runs out of land, and the light in the boots goes out. Then one still view, unplayed, no words, while the night goes by. Scott: "a brief unplayed cut scene that
// shows time moving through the night and back to day time? Like a timelapse, so that when level 4 starts, it's morning again, by the waters edge?"
//   dusk         he sits down at the edge, and Moon settles on him. The dark comes on; the stars turn, and the clouds race
//   deep night   both asleep. Out on the black water a glow, and Immortal rises out of it, gold, and reaches in towards the shore; a sitar, a very long way off. She
//                stops short of Moon, who glows a little brighter for it. Only the player sees her. (Scott, 2026-12-23. It was water weed, to begin with)
//   first light  she slides back under. The morning comes up behind it all
//   morning      Moon's awake first, and at the water already, leaning over where it was. Barnes gets up. It's level 4
// It's a timelapse, and looks like one (Scott: "that distinctive choppy timelapse feel"): a picture every few frames, held till the next, and everything in it's jumped on
// (S.shot: when the last was taken; S.shotF: the clock it's drawn by). The gaps close up as the morning slows to its own speed again.
// Seen once, a jump skips it. S.lake counts it, from the moment he starts to skid. The dark is drawn over the dusk; the morning is the same place painted again in
// level 1's light (nightDay), laid over it, stronger and stronger, and once it's whole it's the only one drawn.
const NT = {SIT: 280, LAP: 330, DARK: 340, NIGHT: 580, RISE: 570, REACH: 660, HOLD: 850, BACK: 900, UNDER: 1000, LIGHT: 960, DAY: 1230, MOON: 1130, STAND: 1290, END: 1450, X: LK.SHORE + 158, SHOT: 7, day: false, drawing: false, sheet: null, terrain: null};
const nkE = (a, b) => TK.ease((F1_S.lake - a) / (b - a));
const nkS = (a, b) => TK.ease(((F1_S.shot || F1_S.lake) - a) / (b - a));                      // (by the last picture taken)
const nightDay = () => F1_S.three && F1_S.lake ? nkS(NT.LIGHT, NT.DAY) : 0;                 // how much of the morning's come, 0 to 1
const nightDark = () => F1_S.three && F1_S.lake ? nkS(NT.DARK, NT.NIGHT) * (NT.day || NT.drawing ? 0 : 1) : 0;
const NT_EDGE = (() => { let x = LK.SHORE - 30; while(f1y(x) <= LK.Y) x++; return x; })();   // where the water starts

function l3Lake(){ const S = F1_S, m = l1Mid(); if(!S.lake){ if(m < LK.SHORE - 150 || !P.grnd) return; S.lake = 1; S.skid = Math.max(1, P.vx); S.seenNight = !!SAVE.get('sawNight', 0); } const t = ++S.lake; l2Hold(); P.dir = 1;
  if(S.skid > 0.12){ S.skid *= 0.962; P.push = 2; P.pushV = S.skid; if(t % 2) FL.dust.push({x: m + 5, y: P.y + P.h - 1, vx: 0.8 * S.skid * Math.random(), vy: -0.35 * Math.random() - 0.1, t: 0, life: 24, w: 2, g: false}); }
  if(TOUCH && K.Space) nightSkip(); if(S.dip > 0) S.dip--;
  if(t > 60 && t % 7 === 0) nightReady(t); if(t > 200 && t < NT.LIGHT && !NT.day) nightLight(0, () => terrainWarm(NT.terrain, camX, camY, VW, VH, 3));
  // how fast the night's going by: the sky's own clock runs on ahead of his
  const rush = nkE(NT.DARK - 40, NT.DARK + 80) * (1 - nkE(NT.DAY - 120, NT.DAY + 90)); S.skyOn += 26 * rush; S.turnOn += 0.00135 * rush;
  if(rush < 0.02 || t < S.shot || t - S.shot >= 1 + (NT.SHOT - 1) * rush){ S.shot = t; S.shotF = frame; S.shots++; S.sky = S.skyOn; S.turn = S.turnOn; S.flick = rush; S.snap = rush > 0.5 && hash2(S.shots >> 2, 51) < 0.45 ? 1 : 0; }
  if(t === 130) F1K.moon('gaze'); if(t === NT.LAP) F1K.moon('nestle'); if(t === NT.RISE - 60) SND.sfx('farCall'); if(t === NT.HOLD - 20) SND.sfx('farGo');
  if(t === NT.MOON){ F1K.moon('early'); SND.sfx('moonNear', {gain: 0.5}); }
  if(t === NT.DAY){ NT.day = true; faSet(0); CUR.terrain = NT.terrain; }                  // the morning's the only light now
  if(t > NT.END){ SAVE.set('sawNight', 1); gameover = win = true; overAt = frame; P.vx = 0; } }
function nightSkip(){ const S = F1_S; if(S.seenNight && S.lake > NT.SIT + 30 && S.lake < NT.LIGHT){ S.lake = NT.DAY - 60; S.dip = 30; S.turnOn = 0.8; S.shot = 0; F1K.moon('early'); S.moon.x = NT_EDGE - 7; } }
// straight to it, while Scott's looking at it: N, or a tap on its label, anywhere in level 3 (to come out again with L, V and Z)
const nightCan = () => F1_S.three > L3.FREE && !F1_S.lake && !gameover && !paused;
const nightTag = () => `${TOUCH ? 'TAP' : 'N'}  THE NIGHT`;
function nightTagDraw(){ if(!nightCan() || F1_S.epic) return; const n = nightTag(); ctx.fillStyle = FRM.bg + '0.6)'; ctx.fillRect(4, 4, textW(n) + 6, 10); px(n, 7, 7, FRM.text); }
function nightGo(){ const S = F1_S; if(!nightCan()) return; VIEW = null; Object.assign(S, {epic: 0, boots: true, flew: true, first: true, lit: 1, stars: 1, sulk: 0, armT: 0, tapped: null}); for(const j of L3_JAWS) S.awake.add(j.sec);
  P.x = LK.SHORE - 330; P.y = f1y(P.x + 5) - P.h - 1; P.vx = P.vy = 0; P.dir = 1; if(P.crouch) setCrouch(false); P.slide = 0; S.moon.x = P.x; S.moon.y = P.y; F1K.moon('pack'); camX = P.x - VW / 2; camY = P.y - VH * 0.55; }
function nightStart(){ NT.day = NT.drawing = false; NT.took = -1; Object.assign(F1_S, {sky: 0, turn: 0, skyOn: 0, turnOn: 0, shot: 0, shotF: 0, shots: 0, flick: 0, snap: 0, real: null, dip: 0, seenNight: false}); if(F1_TERRAIN) for(const E of LEVELS) if(E.L === F1) E.terrain = F1_TERRAIN; if(NT.terrain) terrainFree(NT.terrain); }

// ── the morning, painted ahead of time ── the place again in another light: whatever fn draws, it draws in that
function nightLight(i, fn){ const was = FA.i, set = k => { FA.i = k; const L = faLight(); L.turf.forEach((c, n) => F1_TURF[n] = c); L.earth.forEach((c, n) => F1_EARTH[n] = c); }; if(!NT.terrain) NT.terrain = tiledTerrain(F1, faPaint, 64); set(i); try { fn(); } finally { set(was); } }
function nightSheet(fn){ if(!NT.sheet){ NT.sheet = document.createElement('canvas'); NT.sheet.width = VIEW_W * SCALE; NT.sheet.height = VIEW_H * SCALE; } const main = ctx; ctx = NT.sheet.getContext('2d'); ctx.setTransform(SCALE, 0, 0, SCALE, 0, 0); ctx.globalAlpha = 1; ctx.globalCompositeOperation = 'source-over'; ctx.imageSmoothingEnabled = false; try { fn(); } finally { ctx = main; } }
// its hills and clouds, one of them every few frames while nothing much is happening, so none of it is felt
function nightReady(t){ const L = F1_LIGHTS[0], n = Math.floor((t - 60) / 7), jobs = [['clouds', () => faClouds(L), 1.1, 0.12], ...L.layers.map((D, i) => ['l' + i, () => faLayer(L, D), D.blur, D.haze]), ['bank', () => faBank(L), 0, 0]]; const j = jobs[n - 1]; if(!j) return;
  nightLight(0, () => nightSheet(() => depthLayer(1, () => faWrap(faGet(j[0], j[1]), 0, 0, j[2], j[3]), {baked: true}))); }
// and laid over the night, once it's drawn (the whole scene again, in the morning's light)
function nightDawn(){ const k = nightDay(); if(k <= 0 || NT.day || NT.drawing) return; const B = levelPlay(), [cx, cy] = camPixels(), dusk = CUR.terrain;
  if(NT.took !== F1_S.shot || F1_S.moon.mode === 'early') nightLight(0, () => nightSheet(() => { NT.took = F1_S.shot; NT.drawing = true; CUR.terrain = NT.terrain; try { B.drawBackground(cx, cy); drawPlane(B, cx, cy); drawNear(B, cx, cy); } finally { NT.drawing = false; CUR.terrain = dusk; } }));
  ctx.globalAlpha = k; ctx.drawImage(NT.sheet, 0, 0, VW, VH); ctx.globalAlpha = 1; }
// the sun's below the hills to begin with, and rises (it's drawn behind them)
function nightSun(fn){ const L = F1_LIGHTS[0], y = L.sun[1]; if(NT.day || NT.drawing) L.sun[1] = y + 74 * (1 - nkS(NT.LIGHT + 60, NT.END)); try { fn(); } finally { L.sun[1] = y; } }

// ── the lake ── it lies over the shore, so its edge is the slope's own: it starts at nothing where the ground goes under, and deepens with it
const NT_WATER = {night: {deep: '4,5,14', a: 0.97, top: '70,78,140', ta: 0.4, line: '#6a72a2', glint: '#c4cced', ring: '#aab4dc'}, day: {deep: '34,84,100', a: 0.86, top: '214,232,226', ta: 0.62, line: '#f6f4e2', glint: '#ffffff', ring: '#ffffff'}};
function l3Water(){ if(camX + VW < NT_EDGE - 2) return; const S = F1_S, W = NT_WATER[NT.day || NT.drawing ? 'day' : 'night'], x0 = Math.max(NT_EDGE, Math.floor(camX)), x1 = Math.ceil(camX + VW) + 1, still = 1 - 0.6 * nightDark();
  const g = ctx.createLinearGradient(0, LK.Y, 0, LK.Y + 16); g.addColorStop(0, `rgba(${W.top},${W.ta})`); g.addColorStop(1, `rgba(${W.top},0)`);
  const body = ctx.createLinearGradient(0, LK.Y, 0, LK.Y + 46); body.addColorStop(0, `rgba(${W.deep},${W.a * 0.72})`); body.addColorStop(1, `rgba(${W.deep},${W.a})`); const bed = ctx.createLinearGradient(0, 0, 0, 26); bed.addColorStop(0, `rgba(${W.deep},0.8)`); bed.addColorStop(1, `rgba(${W.deep},0)`);          // (the water stops at the ground; the turf under it is wet, a little way in)
  for(let x = x0; x < x1; x++){ const d = f1y(x) - LK.Y; if(d <= 0) continue; ctx.globalAlpha = 1; ctx.fillStyle = body; ctx.fillRect(x, LK.Y, 1, d); ctx.globalAlpha = W.a * l3Clamp(d / 34); ctx.save(); ctx.translate(0, f1y(x)); ctx.fillStyle = bed; ctx.fillRect(x, 0, 1, 26); ctx.restore();
    ctx.globalAlpha = l3Clamp(d / 20) * still; ctx.fillStyle = g; ctx.fillRect(x, LK.Y, 1, Math.min(16, d)); ctx.globalAlpha = l3Clamp(d / 9) * (0.4 + 0.6 * still); ctx.fillStyle = W.line; ctx.fillRect(x, LK.Y, 1, 1); }
  for(let i = 0; i < 70; i++){ const x = LK.SHORE + 40 + hash2(i, 91) * (F3_W - LK.SHORE), y = LK.Y + 3 + hash2(i, 92) * 54, w = 1 + hash2(i, 93) * 5 * (0.6 + 0.4 * Math.sin(frame / 30 + i)); if(x < NT_EDGE + 6 || x > x1 || y > f1y(x) - 1 && f1y(x) < LK.Y + 40) continue; ctx.globalAlpha = (0.15 + 0.4 * hash2(i, 94)) * (0.7 + 0.3 * Math.sin(frame / 24 + i * 2)) * (0.3 + 0.7 * still); ctx.fillStyle = W.glint; ctx.fillRect(Math.round(x - w / 2), Math.round(y), Math.round(w), 1); }
  const ring = (t0, k, col) => { const u = S.lake - t0; if(u > 0) for(let i = 0; i < 4; i++){ const q = u - i * 26; if(q < 0 || q > 150) continue; const r = q * 0.62; ctx.globalAlpha = k * (1 - q / 150); ctx.fillStyle = col || W.ring; for(const s of [-1, 1]){ const x = Math.round(NT.X + s * r) - 3; if(x > NT_EDGE) ctx.fillRect(x, LK.Y - (q < 60 ? 1 : 0), 7, 1); } } };
  ring(NT.RISE - 30, 0.6, '#e0b45c'); ring(NT.UNDER - 30, 0.8, '#e0b45c'); ring(NT.MOON + 40, 0.8); ctx.globalAlpha = 1; }

// ── what comes out of it ── Immortal: only ever a part of her. Light, never paint (Visual Dictionary: Immortal), so it's all drawn on a sheet of its own and added
// once, over the dark; gold, with a warm white down the lit side that's gone by the tip. The night goes by in jumps and she doesn't: she's the one thing in it that
// moves smoothly. r: how far up she is; q: how far in she's reached
const nightUp = () => { const t = F1_S.lake; return nkE(NT.RISE, NT.REACH + 40) * (1 - nkE(NT.BACK + 20, NT.UNDER + 30)); }, nightIn = () => nkE(NT.REACH, NT.HOLD) * (1 - nkE(NT.BACK, NT.UNDER));
const NT_HER = [[-58, 40, 3.4], [-30, 74, 4.6], [22, 58, 4], [48, 96, 5.6], [76, 66, 4.4], [104, 112, 6.4], [134, 80, 5]];                          // the others, behind: from where, how tall, how thick
function nightHer(cx, cy){ const S = F1_S, t = S.lake; if(!t || NT.day || NT.drawing || t < NT.RISE - 70 || t > NT.UNDER + 60) return; const r = nightUp(), q = nightIn(), wy = LK.Y - cy, x0 = NT.X - cx, lit = nkE(NT.RISE - 70, NT.RISE + 50) * (1 - nkE(NT.UNDER - 40, NT.UNDER + 60));
  const wet = () => { ctx.beginPath(); ctx.moveTo(NT_EDGE - cx, wy + 1); for(let x = NT_EDGE - cx; x <= VW + 6; x += 3) ctx.lineTo(x, f1y(x + cx) - cy); ctx.lineTo(VW + 6, wy + 1); ctx.closePath(); };          // (the water, and none of the ground under it)
  ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.save(); wet(); ctx.clip();            // under the water, a glow with no edge to it: she's bigger than the lake
  for(const [dx, w, a] of [[60, 230, 0.4], [10, 90, 0.34], [112, 70, 0.26]]){ ctx.save(); ctx.translate(x0 + dx, wy + 16); ctx.scale(1, 0.3); const g = ctx.createRadialGradient(0, 0, 0, 0, 0, w), k = a * lit * (0.86 + 0.14 * Math.sin(t / 40 + dx)); g.addColorStop(0, `rgba(255,208,96,${k})`); g.addColorStop(0.4, `rgba(200,144,48,${k * 0.5})`); g.addColorStop(1, 'rgba(200,144,48,0)'); ctx.fillStyle = g; ctx.fillRect(-w, -w, w * 2, w * 2); ctx.restore(); } ctx.restore();
  if(r > 0.01){ if(!NT.her){ NT.her = document.createElement('canvas'); NT.her.width = VIEW_W * SCALE; NT.her.height = VIEW_H * SCALE; } const G = NT.her.getContext('2d'); G.setTransform(1, 0, 0, 1, 0, 0); G.clearRect(0, 0, NT.her.width, NT.her.height); G.setTransform(SCALE, 0, 0, SCALE, 0, 0); G.save(); G.beginPath(); G.rect(0, 0, VW, wy + 1); G.clip();
    const arm = (pt, w, a) => { const n = 44, P0 = []; for(let i = 0; i <= n; i++) P0.push(pt(i / n)); const side = P0.map((p, i) => { const A = P0[Math.max(0, i - 1)], B = P0[Math.min(n, i + 1)], l = Math.hypot(B[0] - A[0], B[1] - A[1]) || 1; return [(B[1] - A[1]) / l, -(B[0] - A[0]) / l]; }), wd = i => 0.5 + w * Math.pow(1 - i / n, 0.8) / 2;
      const body = (col, al, more, k = 1, off = 0, to = n) => { G.globalAlpha = al * a; G.fillStyle = col; G.beginPath(); for(let i = 0; i <= to; i++){ const e = wd(i) * k * (to < n ? Math.sin((1 - i / to) * Math.PI / 2) : 1) + more, c = off * wd(i); G.lineTo(P0[i][0] + side[i][0] * (c + e), P0[i][1] + side[i][1] * (c + e)); } for(let i = to; i >= 0; i--){ const e = wd(i) * k * (to < n ? Math.sin((1 - i / to) * Math.PI / 2) : 1) + more, c = off * wd(i); G.lineTo(P0[i][0] + side[i][0] * (c - e), P0[i][1] + side[i][1] * (c - e)); } G.fill(); };
      G.strokeStyle = COL.gold[1]; G.lineWidth = 0.4; for(let i = 5; i < n - 2; i += 2){ const s = i % 4 === 1 ? 1 : -1, [x, y] = P0[i], l = (5 + 7 * hash2(i, 47)) * (1 - i / n * 0.6), b = Math.sin(t / 30 + i * 0.6) * 2; G.globalAlpha = 0.4 * a; G.beginPath(); G.moveTo(x, y); G.quadraticCurveTo(x + side[i][0] * s * 5, y + side[i][1] * s * 5 + l * 0.3, x + side[i][0] * s * 5 + b, y + side[i][1] * s * 3 + l); G.stroke(); }      // hairs, fine as a jelly's
      body(COL.gold[0], 0.75, 0); body(COL.gold[1], 0.5, -0.2, 0.62, -0.2);
      const L = side[4][0] < 0 ? 1 : -1; body('#fff4dc', 0.85, 0, 0.2, 0.52 * L, Math.round(n * 0.72));                                          // the highlight, down the side the light's on, until she thins
      for(let i = 3; i < n; i += 3){ G.globalAlpha = 0.3 * a; G.strokeStyle = COL.gold[0]; G.lineWidth = 0.35; const e = wd(i) * 0.8; G.beginPath(); G.moveTo(P0[i][0] - side[i][0] * e, P0[i][1] - side[i][1] * e); G.lineTo(P0[i][0] + side[i][0] * e, P0[i][1] + side[i][1] * e); G.stroke(); }                                   // ringed with age
      for(let k = 0; k < 4; k++){ const u = (t / 210 + k / 4) % 1, i = Math.min(n, Math.round(u * n)), [x, y] = P0[i], R = 1.2 + wd(i); G.globalAlpha = Math.sin(u * Math.PI) * 0.75 * a; const g = G.createRadialGradient(x, y, 0, x, y, R * 1.6); g.addColorStop(0, '#fff8ec'); g.addColorStop(0.4, 'rgba(255,232,160,0.6)'); g.addColorStop(1, 'rgba(255,208,96,0)'); G.fillStyle = g; G.fillRect(x - R * 2, y - R * 2, R * 4, R * 4); }          // light, going up it to the end
      return P0[n]; };
    NT_HER.forEach(([dx, h0, w], i) => { const up = l3Clamp(r * 1.35 - 0.35 * hash2(i, 43)), h = h0 * up, bx = x0 + dx, lean = -10 - 16 * q * hash2(i, 44); if(up > 0.02) arm(u => [bx + lean * u * u + Math.sin(u * 5 + t / 48 + i * 2.1) * 6 * u, wy + 3 - h * (u - 0.12 * u * u * u) * 1.12], w, 0.62); });
    const M = S.moon, stop = M.x - cx + 13, end = M.y - cy - 7, h = 88 * r, ux = x0 - 12 + Math.sin(t / 44) * 5, uy = wy - h, tx = ux + (stop - ux) * q, ty = uy + (end - uy) * q + Math.sin(t / 26) * 1.5 * q, kx = x0 + 9 - 34 * q, ky = wy - h * (1.05 + 0.25 * q);           // and the one that comes in
    const [ex, ey] = arm(u => { const v = 1 - u; return [v * v * x0 + 2 * u * v * kx + u * u * tx + Math.sin(u * 8 - t / 40) * 2.4 * u * v * 2, v * v * (wy + 3) + 2 * u * v * ky + u * u * ty + Math.cos(u * 7 - t / 36) * 2 * u * v * 2]; }, 8.5, 1); G.restore(); G.globalAlpha = 1;
    if(!NT.halo) NT.halo = [4, 10, 20].map(k => { const c = document.createElement('canvas'); c.width = VIEW_W * SCALE / k; c.height = VIEW_H * SCALE / k; return c; }); let from = NT.her;
    for(const c of NT.halo){ const g = c.getContext('2d'); g.imageSmoothingEnabled = true; g.clearRect(0, 0, c.width, c.height); g.drawImage(from, 0, 0, c.width, c.height); from = c; }
    G.save(); G.beginPath(); G.rect(0, 0, VW, wy + 1); G.clip(); G.globalCompositeOperation = 'destination-over'; G.imageSmoothingEnabled = true; NT.halo.forEach((c, i) => { G.globalAlpha = [0.4, 0.5, 0.8][i]; G.drawImage(c, 0, 0, VW, VH); }); G.restore();                  // the light round her: herself, smaller and smaller, spread back out behind
    ctx.globalAlpha = lit; ctx.drawImage(NT.her, 0, 0, VW, VH);
    ctx.save(); wet(); ctx.clip(); for(let d = 0; d < 44; d += 2){ const sy = wy - d * 1.9 - 3.8; if(sy < 0) break; ctx.globalAlpha = lit * 0.34 * (1 - d / 44); ctx.drawImage(NT.her, 0, sy * SCALE, VIEW_W * SCALE, 3.8 * SCALE, Math.sin(d * 0.7 + t / 16) * (0.6 + d * 0.05), wy + 1 + d, VW, 2); } ctx.restore();         // and in the water, broken up
    ctx.restore(); glow(ex, ey, {size: 20, colour: COL.gold[1], intensity: 0.5 * r, pulse: 0}); glow(ex, ey, {size: 5, colour: COL.white[0], intensity: 0.7 * r, pulse: 0}); } else ctx.restore(); }

// ── the sky, turning ── all of it round one still point, as it does. (Drawn behind the clouds and the hills: field-art.js)
const NT_POLE = [104, 30];
function nightSky(){ const n = nightDark(); if(n <= 0) return; const g = ctx.createLinearGradient(0, 0, 0, 140); ['#050822', '#0a1030', '#141c48', '#222c62'].forEach((c, i) => g.addColorStop(i / 3, c)); ctx.globalAlpha = n; ctx.fillStyle = g; ctx.fillRect(0, 0, VW, VH); ctx.globalAlpha = 1; }
// over it all: the dark itself, thinner in the sky; and Moon, who's never quite dark, slowly, as he breathes
function nightShade(){ const n = nightDark(); if(n > 0){ const g = ctx.createLinearGradient(0, 40, 0, 130); g.addColorStop(0, 'rgba(52,60,124,0.5)'); g.addColorStop(1, 'rgba(34,42,92,0.72)'); ctx.save(); ctx.globalCompositeOperation = 'multiply'; ctx.globalAlpha = n; ctx.fillStyle = g; ctx.fillRect(0, 0, VW, VH); ctx.restore();
    const M = F1_S.moon, [cx, cy] = camPixels(), b = 0.5 + 0.5 * Math.sin(F1_S.lake / 46), a = nightIn(); ctx.save(); ctx.globalCompositeOperation = 'screen'; faGlow(M.x - cx, M.y - 6 - cy, 26 + 4 * b + 8 * a, '#e08ca4', [[0, (0.34 + 0.12 * b + 0.3 * a) * n], [0.4, (0.13 + 0.12 * a) * n], [1, 0]]); ctx.restore(); }            // (and brighter, with her that near: he hears her in his sleep)
  if(NT.day || NT.drawing){ const [cx, cy] = camPixels(), L = F1_LIGHTS[0], a = 0.75 * (1 - 0.45 * nkE(NT.DAY, NT.END)); ctx.globalAlpha = a; faWrap(faGet('bank', () => faBank(L)), cx * 0.5 + frame * 0.12, LK.Y - cy - 34); ctx.globalAlpha = 1; } }      // mist, lying on the water
// the held picture: the world's drawn by the clock it was taken at, run on; and no two are exposed quite alike (a little: it mustn't flash)
function nightHold(){ const S = F1_S; if(S.three && S.lake && S.shot){ S.real = frame; frame = S.shotF + Math.round(S.sky * 0.25); } }
function nightLet(){ const S = F1_S; if(S.real != null){ frame = S.real; S.real = null; } }
function nightFlick(){ const S = F1_S, a = S.lake ? 0.07 * S.flick * hash2(S.shots, 52) : 0; if(a > 0){ ctx.globalAlpha = a; ctx.fillStyle = '#000'; ctx.fillRect(0, 0, VW, VH); ctx.globalAlpha = 1; } }
const nightHUD = () => { const S = F1_S, t = S.lake; if(!t) return; const h = Math.round(9 * Math.min(nkE(NT.SIT, NT.SIT + 60), 1 - nkE(NT.END - 60, NT.END))); if(h > 0){ ctx.fillStyle = '#000'; ctx.fillRect(0, 0, VW, h); ctx.fillRect(0, VH - h, VW, h); if(S.seenNight && t < NT.LIGHT && h > 7) pxc(TOUCH ? 'JUMP TO SKIP' : 'SPACE TO SKIP', VH - 7, FRM.help); }
  if(S.dip > 0){ ctx.globalAlpha = S.dip / 30; ctx.fillStyle = '#000'; ctx.fillRect(0, 0, VW, VH); ctx.globalAlpha = 1; } };

// ── the two of them ──
Object.assign(F1_C.moonDoes, {
  nestle(M){ const k = TK.ease(M.t / 60), x = l1Mid() + 14, y = P.y + P.h - 1; M.x = M.fx + (x - M.fx) * k; M.y = M.fy + (y - M.fy) * k - Math.sin(Math.min(1, M.t / 60) * Math.PI) * 5 + (k >= 1 ? 0.5 + 0.5 * Math.sin(frame / 46) : 0); if(k >= 1) M.x += F1_S.snap; return M.t < 130 ? 2 * (1 - k) : -1; },          // down off his shoulder, and in against his father's shins
  early(M){ const x = NT_EDGE - 7, u = Math.min(1, M.t / 74), k = u * u * (3 - 2 * u); if(M.x < x) M.x = M.fx + (x - M.fx) * k; M.y = (u < 1 ? M.fy + (f1y(M.x) - M.fy) * Math.min(1, u * 3) - Math.abs(Math.sin(M.t / 5)) * 4 : f1y(M.x)) - 1; return u < 1 ? 3 : 4 + Math.sin(M.t / 30); },     // and he's off to look
});
const nightPose = () => { const S = F1_S, t = S.lake; return P.vx > 0.3 ? 'reach0' : t < NT.SIT ? 'idle' : t < NT.NIGHT - 60 ? 'sit' : t < NT.STAND - 50 ? 'doze' : t < NT.STAND ? 'sit' : t < NT.STAND + 26 ? 'crouch0' : 'idle'; };
const nightCue = () => { const t = F1_S.lake; return t < NT.SIT ? 'under' : t < NT.LIGHT ? 'night' : 'dawn'; };

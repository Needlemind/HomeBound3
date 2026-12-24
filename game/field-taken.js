// ═══ Level 1: the Kestrel is taken (LEVEL_01.md) ═══
// Scott, 2026-12-22, from a still picture: nose first, tail in the air; "and have a creeper finger their way towards Barnes". Then, having
// played it: "The scene should be played like a vista, forcing the camera to the position we need, so the player sees the scene. right now
// its easy to miss. Plus the cliff creeper disappears - it should probably retract." So it's a held scene: when it starts, and how fast she
// goes, is still the kit's (field-kit.js, S.take), but from then the view and Barnes are the scene's, in two shots:
//   1  her and him together: he runs back to the brink, and reaches, and she's hauled under
//   2  in on the cliff: the creeper comes over the brink, feels for his boots, and draws back the way it came. Then he's the player's again
// Seen once, a jump skips it (as Scott has it for the night at the lake).
//   S.take 0 to .45   creepers come up round her, over her, and grip; the turf heaves
//          .45 to 1   they have her: down by the nose, hauled under in heaves, the ground torn up in slabs
//   F1_S.arm  0 to 1, Barnes's arm out to her      F1_S.finger  0 to 1, how far up the cliff the creeper's felt its way

const TK = {ease: k => { k = Math.max(0, Math.min(1, k)); return k * k * (3 - 2 * k); }};
// a creeper along points, curved between, drawn as the level's others are: two browns, thick to thin, thorned; p: how much of it is out
function tkVine(pts, w0, w1, s, p = 1){ const n = pts.length - 1, W = COL.wood; if(p <= 0) return null;
  const at = u => { const k = Math.min(n - 1, Math.floor(u * n)), t = u * n - k, g = i => pts[Math.max(0, Math.min(n, i))];
    return [0, 1].map(j => { const a = g(k - 1)[j], b = g(k)[j], d = g(k + 1)[j], e = g(k + 2)[j]; return 0.5 * (2 * b + (d - a) * t + (2 * a - 5 * b + 4 * d - e) * t * t + (3 * b - a - 3 * d + e) * t * t * t); }); };
  let len = 0; for(let i = 1; i <= n; i++) len += Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); const N = Math.ceil(len), M = Math.round(N * Math.min(1, p)), P0 = [];
  for(let i = 0; i <= M; i++) P0.push([...at(i / N), Math.max(1, w0 + (w1 - w0) * i / Math.max(1, M))]);
  const run = (c, f) => { ctx.fillStyle = c; P0.forEach(f); }, dot = (x, y, w, h) => ctx.fillRect(Math.round(x), Math.round(y), w, h);      // (a colour at a time: quicker)
  run(W[0], ([x, y, w]) => dot(x - w / 2, y - w / 2 + 1, Math.ceil(w) + 1, Math.ceil(w)));
  for(const c of [1, 2]) run(W[c], ([x, y, w], i) => { if(((i / 7 | 0) & 1 ? 1 : 2) === c) dot(x - w / 2, y - w / 2, Math.ceil(w), Math.ceil(w)); });
  run(W[0], ([x, y, w], i) => { if(i % 11 === 5 + s % 3 && i < M - 3) dot(x + ((i / 11 | 0) & 1 ? w / 2 + 0.5 : -w / 2 - 1), y - 1, 1, 2); });
  const a = P0[M], b = P0[Math.max(0, M - 5)]; return {x: a[0], y: a[1], a: Math.atan2(a[1] - b[1], a[0] - b[0])}; }

// ── the turf, torn ── h (0 to 1): how far it's heaved up. Painted once a step, behind her and in front
const TK_W = 240, TK_LIP = x => { const d = (x - 6) / 92; return Math.abs(d) >= 1 ? 0 : Math.sqrt(1 - d * d) * (3 + faFacet((x + F1_C.ship) * 1.4, 77)[0] * 6 + Math.sin(x * 0.21) * 1.5 + Math.max(0, x - 20) * 0.07); };
const TK_SLABS = [[[70, 13, 24, 12, 0.62], [-66, 10, 20, 11, -0.6], [92, 6, 17, 9, 0.4]], [[44, 6, 18, 9, 0.35], [-34, 5, 16, 9, -0.3], [-86, 4, 14, 7, -0.35]]];     // [x, height, width, depth, tilt]
function tkTurf(front, h){ const q = Math.round(h * 10); if(!q) return null; return faGet('torn' + front + q, () => { const k = q / 10, L = faLight(), T = new Pix(TK_W, 44), G = 40, X0 = TK_W / 2, E = L.earth;
  if(front) for(let x = -100; x <= 110; x++){ const up = TK_LIP(x) * k; if(up < 0.5) continue; const top = Math.round(G - up + 3 * k), turf = faFacet((x + F1_C.ship) * 0.6, 9)[0] < 0.55;
    for(let y = top; y <= G + 2; y++){ const d = y - top, f = faFacet((x + F1_C.ship) * 1.1, y * 1.3); T.set(X0 + x, y, turf && d < 3 ? L.turf[d < 1 ? 0 : d < 2 ? 1 : 3] : d < 1 ? E[3] : f[1] < 0.8 ? E[0] : E[f[0] < 0.5 ? 1 : 2]); } }
  for(const [x, up, w, h2, a0] of TK_SLABS[front]){ const a = a0 * k, y0 = G - up * k + (1 - k) * 2; for(let i = -w / 2; i < w / 2; i += 0.5) for(let j = 0; j < h2 - Math.abs(i) * h2 / w * 0.9; j += 0.5){ const y = y0 + i * Math.sin(a) + j * Math.cos(a); if(y < G + 2) T.set(X0 + x + i * Math.cos(a) - j * Math.sin(a), y, j < 1 ? L.turf[0] : j < 2.5 ? L.turf[1] : j < 4 ? L.turf[3] : E[j < h2 * 0.55 ? 2 : 1]); } }
  return T.done(); }); }

F1_C.shipDraw = S => { const k = S.take, x = F1_C.ship, G = F1_C.shipG, s = Math.max(0, (k - 0.45) / 0.55), E = TK.ease, L = LEVEL.shipLit();
  const u = Math.max(0, s + 0.028 * Math.sin(s * 27)), A = 0.4 * E(u / 0.5), sink = 14 * E(u / 0.3) + 118 * Math.pow(Math.max(0, (u - 0.2) / 0.8), 1.7), shake = k > 0.12 && k < 1 ? Math.sin(frame * 0.9) * (k < 0.45 ? 0.005 : 0.009) : 0;   // (hauled in heaves)
  const heave = k >= 1 ? S.settled ?? 0.5 : E((k - 0.12) / 0.4), turf = front => { const t = tkTurf(front, heave); if(t) ctx.drawImage(t, x - TK_W / 2, G - 40); };
  if(k >= 1){ turf(0); turf(1); return; }
  if(s < 0.4) castShadow(x - 4, G, 104, {...L, shadow: {...L.shadow, a: L.shadow.a * (1 - s / 0.4)}});
  const ca = Math.cos(A + shake), sa = Math.sin(A + shake), R = (a, b) => [x - 2 + a * ca - b * sa, G + sink + a * sa + b * ca], low = 1 - 1.04 * E(s), sw = i => Math.sin(frame / 13 + i * 2.3) * 2;                                       // R: a place on her, from between her feet
  const arc = (i, a, b, grips) => tkVine([[x + a[0], G + 4], ...b.map(([X, Y], j) => [x + X + sw(i + j), G + Y * low]), ...grips], 2.8, 1.5, i, E((k - 0.015 * (i * 3 % 5)) / 0.4));
  turf(0); ctx.save(); ctx.beginPath(); ctx.rect(x - 170, G - 190, 340, 191); ctx.clip();                          // (the torn turf in front hides where she goes in)
  if(k > 0){ arc(0, [-96], [[-97, -40], [-84, -68]], [R(-64, -64), R(-50, -44), R(-46, -34)]); arc(1, [-20], [[-34, -60], [-22, -82]], [R(-6, -47)]); arc(2, [104], [[106, -40], [86, -64]], [R(62, -44), R(55, -33)]); }
  ctx.save(); ctx.translate(x - 2, G + sink); ctx.rotate(A + shake); ctx.drawImage(litSprite(KESTREL, L), -88, -63); ctx.restore();
  if(k > 0){ [[-44, 5, -37], [-22, -6, -45], [2, 7, -45], [48, -6, -37]].forEach(([X, l, h], i) => tkVine([R(X - l * 1.6, 8), R(X - l, -12), R(X, -28), R(X + l * 0.8, h + 2), R(X + l * 1.5, h - 3)], 2.7, 2, i, E((k - 0.2 - i * 0.03) / 0.24)));                      // lashed across her hull, up and over
    arc(3, [-66], [[-86, -22], [-80, -52]], [R(-78, -38), R(-70, -22), R(-73, -10)]); arc(4, [76], [[82, -36], [60, -66]], [R(34, -62), R(16, -56), R(12, -42)]); }                                                            // round her tail, and over the glass
  ctx.restore(); turf(1); };

// ── the creeper that comes for him ── up the cliff from the step below, a feel at a time, over the brink, and stops short of his boots
const TK_CLIMB = to => { const p = [[546, 606], [553, 592], [549, 572], [556, 552], [552, 531], [557, 512], [558, 501]]; for(let x = 563; x <= to; x += 5) p.push([x, f1y(x) - 1]); return p; };
function tkFinger(){ const p = F1_S.finger || 0; if(p <= 0.01) return; const T = tkVine(TK_CLIMB(F1_S.fingerTo || 572), 3, 1.6, 1, p); if(!T) return;
  for(let i = 0; i < 4; i++){ const n = 9 - i % 2 * 2, open = Math.min(1, p * 4), a0 = T.a + (i - 1.5) * 0.52 * open + Math.sin(frame / 9 + i * 1.7) * 0.2; let x = T.x, y = T.y, a = a0;                // its fingers, each feeling about by itself
    for(let q = 0; q < n * open; q++){ a += (T.a - a0) * 0.05 + 0.055 * (T.a > -0.9 ? 1 : 0); x += Math.cos(a); y += Math.sin(a); if(p > 0.85) y = Math.min(y, f1y(x) - 1); fpDot(COL.wood[0], x, y + 1); fpDot(COL.wood[q > n - 3 ? 2 : 1], x, y); } } }

// each frame of it. S.show: 0 not yet, 1 her, 2 the creeper, 3 the view going back to him, 4 done
const TK_EDGE = 584;                                                                                        // where he stands to watch
function tkTick(){ const S = F1_S, m = l1Mid();
  if(!S.show && S.take > 0){ S.show = 1; S.sc = 0; S.vx = camX; S.vy = camY; S.top = m > F1_CLIFF - 6; S.again = !!SAVE.get('sawKestrel', 0); }
  S.settled = S.take < 1 ? 1 : Math.max(0.5, (S.settled ?? 1) - 0.02);
  if(S.take < 1) for(const v of F1_VINES) if(v.soil) v.k = 0;
  if(S.show === 1 || S.show === 2){ S.sc++; toastT = 0; if(TOUCH && K.Space && S.sc > 40) tkSkip();
    for(const q in K) K[q] = false; if(typeof setTouchCrouch === 'function') setTouchCrouch(false);
    const to = S.top ? TK_EDGE : Math.max(F1_C.ship - 205, m), back = S.show === 1 && Math.abs(m - to) > 2; if(S.sc > 14 && P.grnd && back) K[m > to ? 'ArrowLeft' : 'ArrowRight'] = true;                       // he runs back to the edge
    S.let = S.sc > 14 && P.grnd && !back ? (S.let || 0) + 1 : 0; if(S.let === 6) P.dir = Math.sign(F1_C.ship - m) || 1;
    S.arm = S.let > 14 && !(S.show === 2 && S.finger > 0.9 || S.back) ? Math.min(1, S.arm + 0.05) : Math.max(0, S.arm - 0.12);                  // out to her; and snatched in
    S.peep = S.let > 24 && !S.back && (S.let - 24) % 95 < 62 ? 1 : 0;                                         // Moon: up to look; down again
    if(S.take > 0.12 && S.take < 0.95 && frame % 4 === 0){ const x = F1_C.ship - 80 + Math.random() * 176; burst(x, F1_C.shipG - 3, Math.random() < 0.3 ? faLight().turf[1] : faLight().earth[2], S.take > 0.45 ? 3 : 1); }
    S.fingerTo = Math.max(562, Math.min(574, m - 15));
    if(S.top && S.take > 0.36 && !S.back){ const go = Math.sin(frame / 9) > -0.35; if(go && !S.felt && (S.finger < 1 || S.show === 2)) SND.sfx('creep', {gain: S.show === 2 ? 1 : 0.55}); S.felt = go; }   // (a scratch each time it comes on)
    if(S.top && S.take > 0.36 && !S.back) S.finger = Math.min(1, S.finger + (Math.sin(frame / 9) > -0.35 ? S.show === 2 ? 0.0075 : 0.0062 : 0));                                             // it comes on, waits, comes on
    if(S.show === 1 && S.take >= 1 && ++S.gone > 26){ S.show = S.top ? 2 : 3; S.gone = 0; }
    if(S.show === 2){ if(S.finger >= 1 && ++S.gone > 62){ S.back = true; SND.sfx('slither'); } if(S.back && S.finger < 0.12) S.show = 3; }
    if(S.show === 3){ S.sc = 0; SAVE.set('sawKestrel', 1); } }
  else if(S.show === 3){ S.arm = S.peep = 0; if(++S.sc > 45) S.show = 4; }
  if(S.back) S.finger = Math.max(0, S.finger - (S.finger > 0.8 ? 0.004 : 0.0085));                              // back over the edge, and away down the cliff
  S.wide = (S.wide || 0) + ((S.show === 2 ? 1 : 0) - (S.wide || 0)) * 0.05;
  S.bars = Math.max(0, Math.min(1, (S.bars || 0) + (S.show === 1 || S.show === 2 ? 1 / 30 : -1 / 30))); }
function tkSkip(){ const S = F1_S; if(!S.again || S.show !== 1 && S.show !== 2) return; S.take = Math.max(S.take, 0.999); S.back = true; S.show = 3; S.sc = 0; }

F1.pose = () => F1_S.arm > 0 ? F1_S.arm < 0.5 ? 'reach0' : 'reach1' : null;
{ const play = F1.play, tick = play.tick, start = play.start, front = play.drawWorldFront, hud = play.drawHUD, key = play.key, ease = k => k * k * (3 - 2 * k);
  play.start = function(){ start.call(this); Object.assign(F1_S, {show: 0, sc: 0, gone: 0, back: false, felt: false, bars: 0, wide: 0, let: 0, arm: 0, peep: 0, finger: 0, settled: 1}); };
  play.tick = function(){ tick.call(this); tkTick(); };
  play.key = function(e){ if(F1_S.show === 1 || F1_S.show === 2){ if(!e.repeat && (e.code === 'Space' || e.code === 'Enter')) tkSkip(); if(e.code !== 'KeyL') return; } if(key) key.call(this, e); };
  play.camera = function(){ const S = F1_S; if(!S.show || S.show > 3) return; const m = l1Mid();                // the last word on the view
    const [x, y, k] = S.show === 1 ? [S.top ? TK_EDGE - 298 : F1_C.ship - 226, 450, 0.06] : S.show === 2 ? [446, 410, 0.045] : [play.camX(), play.camY(), 0.05 + S.sc * 0.001];
    S.vx += (x - (S.show < 3 ? viewSpare() : 0) - S.vx) * k; S.vy += (y - S.vy) * k; camX = Math.max(0, Math.min(WW - VW, S.vx)); camY = Math.max(0, Math.min(CAM_MAXY, S.vy)); };
  const guide = F1.guide; F1.guide = () => F1_S.show && F1_S.show < 4 ? null : guide();                          // (no arrow over the scene)
  play.drawWorldFront = function(){ faInLight(tkFinger); front.call(this); };
  play.drawHUD = function(){ const S = F1_S, h = Math.round((7 + 9 * (S.wide || 0)) * ease(S.bars || 0)); if(!h){ if(hud) hud.apply(this, arguments); return; }
    ctx.fillStyle = '#000'; ctx.fillRect(0, 0, VW, h); ctx.fillRect(0, VH - h, VW, h); if(S.again && S.show < 3 && h > 6) pxc(TOUCH ? 'JUMP TO SKIP' : 'SPACE TO SKIP', VH - (h + 5 >> 1), FRM.help); }; }   // (a vista's bars, but slimmer while she's in the picture: she and Barnes need the height)

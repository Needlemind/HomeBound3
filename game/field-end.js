// ═══ Level 1: the end (LEVEL_01.md) ═══
// Scott, 2026-12-23: "ending the level on a sad note, as we see the Kestrel dragged away and we're not able to catch up with it." He runs out of hill.
// Below is a whole country, and she's a long way out across it, small, still going. A held scene like her taking (field-taken.js), and its other half:
//   S.end 1  he pulls up at the top. She comes out on the far hills, hauled along; his hand goes out, as it did at the brink
//         2  it calls, out where she's going. Moon goes a little way after her, and comes back. She goes over, and he lets his hand fall
//         3  dark, and it stays dark: level 2 comes up out of it, in the same place (level-02.js)
// Seen once, a jump skips it.
const FE = {X: 7820, SEEN: 70, GONE: 430, HAND: 480, DARK: 560, OUT: 640, ON: 700, CAM: 7739};
const feK = (a, b) => TK.ease((F1_S.et - a) / (b - a));

function feTick(){ const S = F1_S, m = l1Mid();
  if(S.two || S.three || S.four) return; if(!S.end){ if(m < FE.X || !P.grnd || !F1E.R.gone) return; S.end = 1; S.et = 0; S.evx = camX; S.evy = camY; S.endAgain = !!SAVE.get('sawKestrelGone', 0); }
  const t = ++S.et; toastT = 0; for(const q in K) K[q] = false; if(typeof setTouchCrouch === 'function') setTouchCrouch(false); if(t > 20) P.dir = 1;
  if(t < 24 && P.grnd && Math.abs(P.vx) > 0.6 && t % 4 === 0) FL.dust.push({x: m + 4, y: P.y + P.h - 1, vx: 0.6, vy: -0.3, t: 0, life: 20, w: 2, g: false});       // (skidding to a stop)
  S.arm = t > 105 && t < FE.HAND ? Math.min(1, S.arm + 0.04) : Math.max(0, S.arm - 0.025);
  if(t === 200) F1E.call(); if(t === 236 && S.moon.mode === 'pack') { S.moon.mode = 'after'; S.moon.t = 0; }
  S.shut = Math.min(1, S.shut + 1 / 30);
  if(t >= FE.DARK && S.end < 3) S.end = 3;
  if(t >= FE.ON){ SAVE.set('sawKestrelGone', 1); advance(); } }
function feSkip(){ if(F1_S.endAgain && F1_S.et > 20 && F1_S.et < FE.DARK) F1_S.et = FE.DARK; }

// her, far off. She and the creepers belong to the hill she's crossing (the nearest range, L.layers[4]), so they get what it gets (Scott: "make sure Kestrel
// and the creepers match the right level of depth"): its size (things are D.k as big out there), its softness (D.blur), and the air between. They're painted
// together on a sheet of their own, washed with the air's colour, and put down out of focus by exactly as much as the hill is.
const FF = {H: 96, W: 58, AIR: 0.2, X0: 108, W0: 212};
const feShip = () => faGet('farShip', () => { const s = litSprite(KESTREL, LEVEL.shipLit()), h = Math.round(FF.W * 50 / s.width), cv = document.createElement('canvas'); cv.width = FF.W; cv.height = h; const g = cv.getContext('2d');       // (no feet: she's left one behind, and the rest are under the turf)
  g.imageSmoothingQuality = 'high'; g.drawImage(s, 0, 0, s.width, 50, 0, 0, FF.W, h); g.clearRect(0, h * 0.94, FF.W * 0.43, h); return cv; });
const feSheet = i => FF['s' + i] || (FF['s' + i] = Object.assign(document.createElement('canvas'), {width: FF.W0 * SCALE, height: FF.H * SCALE}));
function feFar(cx, cy){ const S = F1_S, t = S.two ? FE.OUT : S.et; if(!S.two && (!S.end || t < FE.SEEN - 20)) return;
  const L = faLight(), D = L.layers[4], lift = (cy - 400) * 0.1, slide = Math.round((FE.CAM - cx) * D.k * SCALE) / SCALE, line = x => D.y - FA.TOP - lift * (0.6 + D.k * 3) + faTop(D, (((x + FE.CAM * D.k) % FA.W) + FA.W) % FA.W);        // (pinned to the hill: it slides as the hill does)
  const k = Math.max(0, Math.min(1, (t - FE.SEEN) / (FE.GONE - FE.SEEN))), x0 = 142, x = x0 + 150 * k + Math.sin(t / 11) * 0.5, z = 1 - 0.3 * k, w = FF.W * z, up = TK.ease((t - FE.SEEN + 20) / 50) * (1 - TK.ease((k - 0.86) / 0.14)), y = line(x), Y0 = Math.round(line(x0 + 75)) - 66;
  const sheet = feSheet(0), g = sheet.getContext('2d'); g.setTransform(1, 0, 0, 1, 0, 0); g.globalCompositeOperation = 'source-over'; g.globalAlpha = 1; g.clearRect(0, 0, sheet.width, sheet.height); g.setTransform(SCALE, 0, 0, SCALE, -FF.X0 * SCALE, -Y0 * SCALE);
  // the trail she's leaving, thin as a thread from here
  for(let X = Math.round(x0 - 22); X < x - w * 0.3; X++){ const Y = Math.round(line(X)); g.fillStyle = L.earth[X & 1 ? 1 : 2]; g.fillRect(X, Y, 1, 1); if(hash2(X, 5) < 0.3) g.fillRect(X, Y - 1, 1, 1); }
  if(up > 0){ const a = Math.atan2(line(x + 9) - line(x - 9), 18), s = feShip();
    g.save(); g.beginPath(); g.moveTo(x - 60, y - 70); for(let X = Math.round(x) - 60; X <= x + 60; X += 2) g.lineTo(X, line(X) + 1); g.lineTo(x + 60, y - 70); g.clip();
    g.translate(x, y + 2 + (1 - up) * 26); g.rotate(a + 0.08); g.imageSmoothingEnabled = true; g.drawImage(s, -w / 2, -s.height * z, w, s.height * z); g.restore();
    if(up > 0.45) for(let i = 0; i < 5; i++){ const q = (t / 34 + i * 0.37) % 1, hx = x + (i - 2.2) * w * 0.17, fx = hx + w * (0.36 - q * 0.46), fy = line(fx) - (q < 0.25 ? Math.sin(q * 4 * Math.PI) * 3 : 0), top = y - (18 + i % 2 * 4) * up * z;      // the creepers, striding along on her
      g.fillStyle = COL.wood[i & 1]; for(let j = 0; j <= 60; j++){ const u = j / 60, px0 = hx + (fx - hx) * u, py0 = u < 0.45 ? y - 7 * up + (top - y + 7 * up) * Math.sin(u / 0.45 * Math.PI / 2) : top + (fy - top) * (1 - Math.cos((u - 0.45) / 0.55 * Math.PI / 2)), T = (u < 0.6 ? 1.5 : 1) * z; g.fillRect(px0 - T / 2, py0 - T / 2, T, T); } }
    g.fillStyle = L.earth[3]; for(let i = 0; i < 7; i++){ const q = ((t + i * 9) % 63) / 63; g.globalAlpha = 0.7 * (1 - q) * up; g.fillRect(x + w * 0.4 - q * 20 + hash2(i, 3) * 7, y - 2 - Math.sin(q * Math.PI) * (4 + hash2(i, 4) * 4), 1, 1); } g.globalAlpha = 1; }
  // the air
  g.setTransform(1, 0, 0, 1, 0, 0); g.globalCompositeOperation = 'source-atop'; g.globalAlpha = FF.AIR; g.fillStyle = L.air; g.fillRect(0, 0, sheet.width, sheet.height);
  // out of focus: soft copies summed, across and then down (the hill's own blur is the browser's, which some phones haven't got for a moving picture)
  const o = D.blur * SCALE * 0.5 * Math.SQRT2; for(const [from, to, i, j] of [[0, 1, o, 0], [1, 2, 0, o]]){ const src = feSheet(from), b = feSheet(to).getContext('2d'); b.globalCompositeOperation = 'source-over'; b.globalAlpha = 1; b.clearRect(0, 0, src.width, src.height);
    b.globalCompositeOperation = 'lighter'; for(const k of [-1, 0, 1]){ b.globalAlpha = k ? 0.25 : 0.5; b.drawImage(src, i * k, j * k); } }
  ctx.drawImage(feSheet(2), FF.X0 + slide, Y0, FF.W0, FF.H); }

{ const play = F1.play, tick = play.tick, start = play.start, key = play.key, cam = play.camera, back = play.drawBackground, hud = play.drawHUD, ease = k => k * k * (3 - 2 * k), guide = F1.guide;
  play.start = function(){ start.call(this); Object.assign(F1_S, {end: 0, et: 0, shut: 0, two: 0, three: 0}); };
  play.tick = function(){ tick.call(this); feTick(); };
  play.key = function(e){ if(F1_S.end){ if(!e.repeat && (e.code === 'Space' || e.code === 'Enter')) feSkip(); return; } key.call(this, e); };
  play.camera = function(){ const S = F1_S; if(!S.end) return cam.call(this); const k = 0.02 + 0.03 * Math.min(1, S.et / 60);
    S.evx += (FE.CAM - viewSpare() - S.evx) * k; S.evy += (f1y(FE.X) - 160 - S.evy) * k; camX = Math.max(0, Math.min(WW - VW, S.evx)); camY = Math.max(0, Math.min(CAM_MAXY, S.evy)); };
  F1.guide = () => F1_S.end ? null : guide();
  play.drawBackground = function(cx, cy){ back.call(this, cx, cy); feFar(cx, cy); };
  play.drawHUD = function(){ const S = F1_S; if(!S.end) return hud.apply(this, arguments);
    const h = Math.round(16 * ease(S.shut)); ctx.fillStyle = '#000'; ctx.fillRect(0, 0, VW, h); ctx.fillRect(0, VH - h, VW, h); if(S.endAgain && S.end < 3 && h > 12) pxc(TOUCH ? 'JUMP TO SKIP' : 'SPACE TO SKIP', VH - (h + 5 >> 1), FRM.help);
    const d = Math.min(1, Math.max(0, (S.et - FE.DARK) / (FE.OUT - FE.DARK))); if(d > 0){ ctx.globalAlpha = d; ctx.fillRect(0, 0, VW, VH); ctx.fillStyle = '#000'; ctx.fillRect(0, 0, VW, VH); ctx.globalAlpha = 1; } }; }

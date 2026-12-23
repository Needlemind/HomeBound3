// ═══ Level 1: the end (LEVEL_01.md) ═══
// Scott, 2026-12-23: "ending the level on a sad note, as we see the Kestrel dragged away and we're not able to catch up with it." He runs out of hill.
// Below is a whole country, and she's a long way out across it, small, still going. A held scene like her taking (field-taken.js), and its other half:
//   S.end 1  he pulls up at the top. She comes out on the far hills, hauled along; his hand goes out, as it did at the brink
//         2  it calls, out where she's going. Moon goes a little way after her, and comes back. She goes over, and he lets his hand fall
//         3  dark. The level's done
// Seen once, a jump skips it.
const FE = {X: 7820, SEEN: 70, GONE: 430, HAND: 480, DARK: 560, OUT: 640};
const feK = (a, b) => TK.ease((F1_S.et - a) / (b - a));

function feTick(){ const S = F1_S, m = l1Mid();
  if(!S.end){ if(m < FE.X || !P.grnd || !F1E.R.gone) return; S.end = 1; S.et = 0; S.evx = camX; S.evy = camY; S.endAgain = !!SAVE.get('sawKestrelGone', 0); }
  const t = ++S.et; toastT = 0; for(const q in K) K[q] = false; if(typeof setTouchCrouch === 'function') setTouchCrouch(false); if(t > 20) P.dir = 1;
  if(t < 24 && P.grnd && Math.abs(P.vx) > 0.6 && t % 4 === 0) FL.dust.push({x: m + 4, y: P.y + P.h - 1, vx: 0.6, vy: -0.3, t: 0, life: 20, w: 2, g: false});       // (skidding to a stop)
  S.arm = t > 105 && t < FE.HAND ? Math.min(1, S.arm + 0.04) : Math.max(0, S.arm - 0.025);
  if(t === 200) F1E.call(); if(t === 236 && S.moon.mode === 'pack') { S.moon.mode = 'after'; S.moon.t = 0; }
  S.shut = Math.min(1, S.shut + 1 / 30);
  if(t >= FE.DARK && S.end < 3) S.end = 3;
  if(t >= FE.OUT && !gameover){ SAVE.set('sawKestrelGone', 1); gameover = true; win = true; overAt = frame; P.vx = 0; } }
function feSkip(){ if(F1_S.endAgain && F1_S.et > 20 && F1_S.et < FE.DARK) F1_S.et = FE.DARK; }

// her, far off: the same ship, made small (a pixel's still a pixel), and paled by the air between
const feShip = w => faGet('far' + w, () => { const L = faLight(), s = litSprite(KESTREL, LEVEL.shipLit()), h = Math.round(w * s.height / s.width), cv = document.createElement('canvas'); cv.width = w + 2; cv.height = h + 2; const g = cv.getContext('2d');
  g.imageSmoothingQuality = 'high'; g.drawImage(s, 1, 1, w, h); const D = g.getImageData(0, 0, w + 2, h + 2), O = D.data.slice(), solidAt = i => i >= 0 && i < O.length && O[i + 3] > 110, A = hex(L.air);
  for(let i = 0; i < D.data.length; i += 4){ const on = solidAt(i), rim = !on && [4, -4, (w + 2) * 4, -(w + 2) * 4].some(d => solidAt(i + d)); D.data[i + 3] = on || rim ? 255 : 0;       // (a dark edge, or a white ship's lost against a pale hill)
    for(let c = 0; c < 3; c++) D.data[i + c] = rim ? [38, 50, 62][c] + (A[c] - 60) * 0.12 : O[i + c] + (A[c] - O[i + c]) * 0.06; } g.putImageData(D, 0, 0); return cv; });
function feFar(cx, cy){ const S = F1_S, t = S.et; if(!S.end || t < FE.SEEN - 20) return;
  const L = faLight(), D = L.layers[4], lift = (cy - 400) * 0.1, line = x => D.y - FA.TOP - lift * (0.6 + D.k * 3) + faTop(D, (((x + cx * D.k) % FA.W) + FA.W) % FA.W);
  const k = Math.max(0, Math.min(1, (t - FE.SEEN) / (FE.GONE - FE.SEEN))), x0 = 142, x = x0 + 150 * k + Math.sin(t / 11) * 0.8, w = 68 - 6 * Math.floor(k * 4.99), s = feShip(w), up = TK.ease((t - FE.SEEN + 20) / 50) * (1 - TK.ease((k - 0.86) / 0.14)), y = line(x);
  // the trail she's leaving, thin as a thread from here
  for(let X = Math.round(x0 - 26); X < x - w * 0.3; X++){ const Y = Math.round(line(X)); ctx.fillStyle = L.earth[X & 1 ? 2 : 3]; ctx.fillRect(X, Y, 1, 1); if(hash2(X, 5) < 0.3) ctx.fillRect(X, Y - 1, 1, 1); }
  if(up <= 0) return; const a = Math.atan2(line(x + 9) - line(x - 9), 18);
  ctx.save(); ctx.beginPath(); ctx.moveTo(x - 60, y - 70); for(let X = Math.round(x) - 60; X <= x + 60; X += 2) ctx.lineTo(X, line(X) + 1); ctx.lineTo(x + 60, y - 70); ctx.clip();
  ctx.translate(Math.round(x), Math.round(y + 6 + (1 - up) * 30)); ctx.rotate(Math.round(a * 12) / 12 + 0.08); ctx.drawImage(s, -(w >> 1), -Math.round(s.height * 0.92)); ctx.restore();
  if(up > 0.45) for(let i = 0; i < 5; i++){ const q = (t / 34 + i * 0.37) % 1, hx = x + (i - 2.2) * w * 0.17, fx = hx + w * (0.36 - q * 0.46), fy = line(fx) - (q < 0.25 ? Math.sin(q * 4 * Math.PI) * 4 : 0), top = y - (21 + i % 2 * 4) * up * w / 68;      // the creepers, striding along on her
    for(let j = 0; j <= 44; j++){ const u = j / 44, px0 = hx + (fx - hx) * u, py0 = u < 0.45 ? y - 8 * up + (top - y + 8 * up) * Math.sin(u / 0.45 * Math.PI / 2) : top + (fy - top) * (1 - Math.cos((u - 0.45) / 0.55 * Math.PI / 2)); ctx.fillStyle = COL.wood[i & 1]; ctx.fillRect(Math.round(px0), Math.round(py0), u < 0.6 ? 2 : 1, 1); } }
  for(let i = 0; i < 7; i++){ const q = ((t + i * 9) % 63) / 63; ctx.globalAlpha = 0.6 * (1 - q) * up; ctx.fillStyle = L.earth[3]; ctx.fillRect(Math.round(x + w * 0.4 - q * 22 + hash2(i, 3) * 8), Math.round(y - 2 - Math.sin(q * Math.PI) * (5 + hash2(i, 4) * 5)), 1, 1); } ctx.globalAlpha = 1; }

{ const play = F1.play, tick = play.tick, start = play.start, key = play.key, cam = play.camera, back = play.drawBackground, hud = play.drawHUD, ease = k => k * k * (3 - 2 * k), guide = F1.guide;
  play.start = function(){ start.call(this); Object.assign(F1_S, {end: 0, et: 0, shut: 0}); };
  play.tick = function(){ tick.call(this); feTick(); };
  play.key = function(e){ if(F1_S.end){ if(!e.repeat && (e.code === 'Space' || e.code === 'Enter')) feSkip(); return; } key.call(this, e); };
  play.camera = function(){ const S = F1_S; if(!S.end) return cam.call(this); const k = 0.02 + 0.03 * Math.min(1, S.et / 60);
    S.evx += (l1Mid() - 84 - S.evx) * k; S.evy += (P.y - 138 - S.evy) * k; camX = Math.max(0, Math.min(WW - VW, S.evx)); camY = Math.max(0, Math.min(CAM_MAXY, S.evy)); };
  F1.guide = () => F1_S.end ? null : guide();
  play.drawBackground = function(cx, cy){ back.call(this, cx, cy); feFar(cx, cy); };
  play.drawHUD = function(){ const S = F1_S; if(!S.end) return hud.apply(this, arguments);
    const h = Math.round(16 * ease(S.shut)); ctx.fillStyle = '#000'; ctx.fillRect(0, 0, VW, h); ctx.fillRect(0, VH - h, VW, h); if(S.endAgain && S.end < 3 && h > 12) pxc(TOUCH ? 'JUMP TO SKIP' : 'SPACE TO SKIP', VH - (h + 5 >> 1), FRM.help);
    const d = Math.min(1, Math.max(0, (S.et - FE.DARK) / (FE.OUT - FE.DARK))); if(d > 0){ ctx.globalAlpha = d; ctx.fillRect(0, 0, VW, VH); ctx.fillStyle = '#000'; ctx.fillRect(0, 0, VW, VH); ctx.globalAlpha = 1; } }; }

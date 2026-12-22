// ═══ Level 1: the ridge, the Kestrel hauled along under the turf (LEVEL_01.md) ═══
// From a still picture, agreed by Scott (2026-12-22), with the creepers' legs brought lower so her fin stands clear: her fin, red lamp and
// glass out of the ground, a bow wave of torn turf before her, a furrow behind. "You're playing": no held camera. How she moves, and where
// each leg grips, is still the echo's (field-echo.js: R); this only draws it.
const RG = {W: 256, FROM: -104, TO: 110, HIP: [30, 44, -30, -28, -30, -30, -30]};
// the turf, as a strip that comes round again: 1 torn open, 0 still whole but cracked. Cut into columns, each lifted to its height
function rgStrip(torn){ return faGet('ridge' + torn, () => { const L = faLight(), T = new Pix(RG.W, 40), E = L.earth;
  for(let x = 0; x < RG.W; x++) for(let y = 0; y < 40; y++){ const f = faFacet(x * 1.1, y * 1.3), turf = torn ? faFacet(x * 0.5, 9)[0] < 0.42 : faFacet(x * 0.35, 12)[1] > 0.12;
    T.set(x, y, turf && y < 4 ? L.turf[y < 1 ? 0 : y < 2 ? 1 : y < 3 ? 2 : 3] : y < 1 ? E[3] : f[1] < 0.8 ? E[0] : E[f[0] < 0.5 ? 1 : 2]); }
  return T.done(); }); }
// a slab of it, tipped (in steps of a tenth), painted once
function rgSlab(x, y, w, h, a){ const q = Math.round(a * 10), R = Math.ceil(w * 0.7) + 2, cv = faGet(`slab${w},${h},${q}`, () => { const L = faLight(), T = new Pix(R * 2, R * 2), A = q / 10;
    for(let i = -w / 2; i < w / 2; i += 0.5) for(let j = 0; j < h - Math.abs(i) * h / w * 0.9; j += 0.5) T.set(R + i * Math.cos(A) - j * Math.sin(A), R + i * Math.sin(A) + j * Math.cos(A), j < 1 ? L.turf[0] : j < 2.5 ? L.turf[1] : j < 4 ? L.turf[3] : L.earth[j < h * 0.55 ? 2 : 1]);
    return T.done(); }); ctx.drawImage(cv, Math.round(x) - R, Math.round(y) - R); }
// the furrow: broken earth, and slabs laid back along it. ahead: how far she's past the end of it (a slab lifts as she comes through)
function rgFurrow(from, to, g){ const E = faLight().earth, lo = Math.max(from, Math.floor(camX) - 14), hi = Math.min(to, camX + VW + 14);
  for(let x = lo; x < hi; x++){ const y = g(x), up = 1 + (hash2(x >> 2, 21) * 2.6 | 0); ctx.fillStyle = E[3]; ctx.fillRect(x, y - up, 1, 1); ctx.fillStyle = E[hash2(x >> 1, 3) * 2 | 0]; ctx.fillRect(x, y - up + 1, 1, up + 2); }
  for(let i = Math.floor(lo / 31); i * 31 < hi; i++){ const x = i * 31 + 6 + hash2(i, 5) * 16, k = Math.min(1, (to - x) / 26); if(x < from + 8 || k <= 0 || hash2(i, 9) < 0.2) continue;
    rgSlab(x, g(x) - 1 - 4 * k, 13 + (hash2(i, 7) * 3 | 0) * 2, 8, (hash2(i, 8) < 0.7 ? -0.35 : 0.3) * k); } }

F1K.ridgeDraw = (R, leg, g) => { for(const [a, b] of R.done) rgFurrow(a, b, g);
  if(!R.on){ if(R.gone) rgFurrow(leg.from, R.x, g); return; }
  const x0 = Math.round(R.x), up = Math.max(0, Math.min(1, R.up)), haul = Math.min(1, R.v / 1.6), heave = Math.sin(frame / 9), G = g(x0), slope = Math.atan2(g(x0 + 45) - g(x0 - 45), 90);
  rgFurrow(leg.from, x0 - 66, g); if(x0 < camX - 160 || x0 > camX + VW + 160) return;
  const A = slope + 0.11 + heave * 0.012 * (0.4 + haul), sink = 27 + (1 - up) * 40, ca = Math.cos(A), sa = Math.sin(A), at = (a, b) => [x0 + a * ca - b * sa, G + sink + a * sa + b * ca];
  // how high the ground's lifted, over her: long behind, steep before
  const lift = d => { if(d <= RG.FROM || d >= RG.TO) return 0; const k = d < 62 ? (d - RG.FROM) / (62 - RG.FROM) : 1 - (d - 62) / (RG.TO - 62); return Math.pow(Math.sin(k * Math.PI / 2), 1.4) * (13 + 3 * haul + heave) * Math.min(1, up * 1.5) * (0.8 + 0.4 * faFacet((x0 + d) * 1.3, 77)[0]); };
  // the legs, splayed (HIP: each joins her well back from where it grips, so it never stands under itself like a post; one of the seven left out, to see her by): from her hull, up over a low knee, to where each one has hold. Swinging, they reach higher; hauling, they're drawn tight
  const legs = back => R.legs.forEach((l, i) => { if((i & 1) !== back || i === 2) return; const k = l.t * l.t * (3 - 2 * l.t), [hx, hy] = at(RL[i][0] + RG.HIP[i], -38), fx = l.fx + (l.ax - l.fx) * k, off = Math.sin(k * Math.PI) * 14, fy = g(fx) - off, top = Math.min(g(hx), fy) - 20 - (i * 5 % 9) - off * 0.3 - (1 - haul) * 2 * Math.sin(frame / (7 + i) + i);
    if(up < 0.25) return;
    tkVine([[hx, Math.min(hy, g(hx) - 2)], [hx + (fx - hx) * 0.34, top], [hx + (fx - hx) * 0.8, top + 5], [fx + Math.sign(fx - hx) * 3, fy - 10], [fx, fy + 1]], 2.4, 1.5, i);
    ctx.fillStyle = COL.wood[1]; for(const d of [-3, -1, 1, 3]) ctx.fillRect(Math.round(fx) + d, Math.round(fy) - (Math.abs(d) > 2 ? 0 : 1), 1, 3); });
  legs(1);
  ctx.save(); ctx.beginPath(); ctx.moveTo(x0 - 130, G - 160); for(let d = -130; d <= 130; d += 2) ctx.lineTo(x0 + d, g(x0 + d) + 1); ctx.lineTo(x0 + 130, G - 160); ctx.clip();
  ctx.save(); ctx.translate(x0, G + sink); ctx.rotate(A); ctx.drawImage(litSprite(KESTREL, LEVEL.shipLit()), -88, -63); ctx.restore();
  [[-38, 5, -38], [0, -6, -46], [52, -6, -38]].forEach(([X, l, h], i) => tkVine([at(X - l * 1.6, -4), at(X - l, -18), at(X, -32), at(X + l * 0.8, h), at(X + l * 1.5, h - 3)], 2.5, 1.9, i)); ctx.restore();
  // the ground she's pushing up, in front of her: torn where she's coming through, whole where she isn't yet
  const torn = rgStrip(1), whole = rgStrip(0);
  for(let d = RG.FROM; d <= RG.TO; d++){ const x = x0 + d, h = lift(d); if(h < 0.6 || x < camX - 1 || x > camX + VW) continue; const open = d < 62, y = g(x), hh = Math.round(h * (open ? 0.5 : 1) + (open ? faFacet(x * 1.6, 31)[0] * 3 * Math.min(1, up * 1.5) : 0));
    ctx.drawImage(open ? torn : whole, ((x % RG.W) + RG.W) % RG.W, 0, 1, hh + 2, x, y - hh, 1, hh + 2); }
  if(up > 0.3){ const j = i => Math.sin(frame / 6 + i * 1.9) * 0.1 * haul; for(const [d, w, h, a, dy] of [[60, 24, 11, -0.42, 5], [84, 18, 9, 0.5, 2], [36, 16, 8, -0.3, 3], [-30, 14, 7, 0.3, 2]]) rgSlab(x0 + d, g(x0 + d) - lift(d) * (d < 62 ? 0.5 : 1) - dy * up + 1, w, h, a * (0.5 + 0.5 * up) + j(d)); }
  legs(0);
  if(!paused && R.v > 0.9 && frame % 5 === 0){ const L = faLight(); burst(x0 + 64 + Math.random() * 22, g(x0 + 70) - 12, Math.random() < 0.3 ? L.turf[1] : L.earth[2], 1); } };

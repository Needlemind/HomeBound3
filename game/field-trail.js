// ═══ Level 1: the trail she leaves (LEVEL_01.md) ═══
// Scott, 2026-12-23: "The torn ground is too much to start with, I think we need to introduce it slowly, and yes leaving a few bits of ship
// behind (as level decoration not collectibles) is a good clue to leave behind."
// She starts deep, and is dragged nearer the surface the further she goes. So: a crack or two in the turf; then short torn stretches with whole
// ground between; then longer; and by the last door the furrow the chase picks up (field-ridge.js: rgFurrow). Nothing where the ground's stone
const FT = {from: 700, to: 4020, stone: [[942, 1062], [2640, 2812], [3280, 3398]]};
// how near the surface she is at x, 0 to 1
const ftNear = x => Math.pow(Math.max(0, Math.min(1, (x - FT.from) / 2900)), 1.15);
// how torn the ground is at x, 0 (whole) to 1
FT.torn = (() => { const out = new Float32Array(F1.w), at = (i, s) => hash2(i, s), wave = (x, w, s) => { const i = Math.floor(x / w), k = x / w - i, e = k * k * (3 - 2 * k); return at(i, s) + (at(i + 1, s) - at(i, s)) * e; };
  for(let x = FT.from; x <= FT.to; x++){ if(FT.stone.some(([a, b]) => x >= a && x <= b)) continue; const n = 0.75 * wave(x, 74, 61) + 0.25 * wave(x, 23, 62);
    out[x] = Math.max(0, Math.min(1, (0.2 + ftNear(x) * 0.95 - n) / 0.22)) * (0.3 + 0.7 * ftNear(x)); }
  // on into level 2 (drawn only then): she's gone deep again. A torn stretch here and there, and none in the grass
  for(let x = 8180; x < F1.w - 1; x++){ if([...F2.meadows, ...F3.meadows].some(m => x > m.x0 - 30 && x < m.x1 + 30) || [...F1_DOORS, ...F3.doors].some(([d]) => x > d - 20 && x < d + 70)) continue; out[x] = 0.5 * Math.max(0, Math.min(1, (0.34 + 0.3 * Math.max(0, 1 - (x - 8180) / 300) - 0.75 * wave(x, 90, 61) - 0.25 * wave(x, 23, 62)) / 0.2)); }
  return out; })();
function ftTrail(){ const E = faLight().earth, lo = Math.max(FT.from, Math.floor(camX) - 14), hi = Math.min(F1_S.two ? F1.w : FT.to, camX + VW + 14);
  for(let x = lo; x < hi; x++){ const k = FT.torn[x]; if(k <= 0.02) continue; const y = f1y(x);
    if(k < 0.3){ if(hash2(x >> 2, 23) < 0.35 + k * 1.6){ ctx.fillStyle = E[hash2(x >> 1, 3) * 2 | 0]; ctx.fillRect(x, y, 1, 1 + (hash2(x, 24) * (1 + k * 9) | 0)); } continue; }            // cracked: dark nicks in the turf
    const up = Math.max(0, Math.round((1 + (hash2(x >> 2, 21) * 2.6 | 0)) * (k - 0.15) / 0.85)); ctx.fillStyle = E[3]; ctx.fillRect(x, y - up, 1, 1); ctx.fillStyle = E[hash2(x >> 1, 3) * 2 | 0]; ctx.fillRect(x, y - up + 1, 1, 1 + Math.round((up + 1) * k)); }
  for(let i = Math.floor(lo / 31); i * 31 < hi; i++){ const x = Math.round(i * 31 + 6 + hash2(i, 5) * 16), k = FT.torn[Math.min(F1.w - 1, Math.max(0, x))]; if(x < lo || k < 0.3 || hash2(i, 9) < 0.55 - k * 0.35) continue;
    rgSlab(x, f1y(x) - 1 - 4 * k, 7 + Math.round((3 + hash2(i, 7) * 3) * k) * 2, k < 0.6 ? 6 : 8, hash2(i, 8) < 0.7 ? -0.35 : 0.3); } }

// ── what's come off her ──
// All of it from underneath, where the ground would have it: so nothing's lying here that she's still wearing in the chase. Cut from her own picture.
// Scenery: half buried, still, and dull. Nothing glitters, Moon doesn't want it, and it can't be picked up.
//   cut: the piece's outline on KESTREL. turn: how it's lying. sink: how much is under the ground
const FT_BITS = [
  {x: 1150, cut: [[60, 31], [71, 31], [70, 36], [73, 41], [66, 43], [59, 40]], turn: 0.5, sink: 5},                                     // a bit of plate, no bigger than his hand
  {x: 1996, cut: [[117, 48], [124, 48], [134, 57], [134, 64], [124, 64], [124, 58]], turn: 2.75, sink: 0},                              // one of her feet
  {x: 2440, cut: [[47, 58], [54, 44], [64, 45], [74, 46], [62, 53], [52, 57]], turn: 2.1, sink: 7},                                     // the small fin, on end
  {x: 3150, cut: [[76, 31], [86, 30], [88, 33], [87, 40], [89, 47], [80, 46], [77, 49], [74, 41]], turn: -0.6, sink: 6},                // plate, with her stripe on it
  {x: 3660, cut: [[98, 30], [111, 31], [126, 30], [125, 36], [129, 41], [122, 48], [113, 45], [106, 49], [99, 44], [101, 38]], turn: -1.05, sink: 9}];      // a whole panel of her, stood up out of the turf
const ftBit = (b, i) => faGet('bit' + i, () => { const s = litSprite(KESTREL, LEVEL.shipLit()), src = s.getContext('2d').getImageData(0, 0, s.width, s.height).data, R = 26, T = new Pix(R * 2, R * 2), c = Math.cos(b.turn), n = Math.sin(b.turn);
  const mx = b.cut.reduce((a, p) => a + p[0], 0) / b.cut.length, my = b.cut.reduce((a, p) => a + p[1], 0) / b.cut.length;
  const inside = (x, y) => { let on = false; for(let j = 0, k = b.cut.length - 1; j < b.cut.length; k = j++){ const [ax, ay] = b.cut[j], [bx, by] = b.cut[k]; if(ay > y !== by > y && x < (bx - ax) * (y - ay) / (by - ay) + ax) on = !on; } return on; };
  const at = (X, Y) => { const dx = X + 0.5 - R, dy = Y + 0.5 - R, x = mx + dx * c + dy * n, y = my - dx * n + dy * c; if(!inside(x, y)) return null; const o = (Math.floor(y) * s.width + Math.floor(x)) * 4; return src[o + 3] > 128 ? [src[o], src[o + 1], src[o + 2]] : null; };
  let foot = 0; const hx = v => '#' + v.map(q => Math.max(0, Math.min(255, Math.round(q))).toString(16).padStart(2, '0')).join('');
  for(let Y = 1; Y < R * 2 - 1; Y++) for(let X = 1; X < R * 2 - 1; X++){ const p = at(X, Y); if(p){ foot = Y; T.set(X, Y, hx(p.map((v, q) => v * 0.86 + [8, 8, 10][q]))); } else if(at(X - 1, Y) || at(X + 1, Y) || at(X, Y - 1) || at(X, Y + 1)) T.set(X, Y, '#1a2030'); }
  const cv = T.done(); cv.foot = foot; return cv; });
function ftBits(){ const E = faLight().earth; for(const [i, b] of FT_BITS.entries()){ if(b.x < camX - 40 || b.x > camX + VW + 40) continue; const cv = ftBit(b, i), g = f1y(b.x);
    ctx.save(); ctx.beginPath(); ctx.moveTo(b.x - 27, g - 60); for(let d = -27; d <= 27; d++) ctx.lineTo(b.x + d, f1y(b.x + d) + 1); ctx.lineTo(b.x + 27, g - 60); ctx.clip(); ctx.drawImage(cv, b.x - 26, g - cv.foot + b.sink); ctx.restore();
    const w = 8 + b.sink; for(let d = -w; d <= w; d++){ const x = b.x + d, y = f1y(x), k = Math.pow(1 - d * d / (w * w + 1), 0.7), h = Math.round((1 + b.sink * 0.3) * k * (0.5 + hash2(x >> 1, 41) * 0.8)), deep = Math.round(k * 2 + hash2(x >> 1, 42));       // the earth it's stuck in, heaped a little
      for(let j = -h; j < deep; j++){ ctx.fillStyle = j === -h ? E[3] : E[hash2(x >> 1, 3) * 2 | 0]; ctx.fillRect(x, y + j, 1, 1); } } } }

// The first piece: he notices (Scott: "Yes, Barnes should notice the first piece"). He slows, and his head goes down to it as he passes; once, and never
// again, though there's worse to come. Nothing's taken from the player: he can stop there, turn back or jump, and a jump ends it. S.look: 0 not yet, then frames; -1 done
const FT_LOOK = {near: 30, past: 12, slow: 0.36, still: 200};
function ftLook(){ const S = F1_S, x = FT_BITS[0].x, d = x - l1Mid(), W = F1.pace.walk ?? 1; F1.pace.walk = S.look > 0 ? W + (FT_LOOK.slow - W) * 0.2 : Math.min(1, W + 0.03);       // (and away again, not all at once)
  if(S.look < 0 || S.take < 1 || S.show && S.show < 4) return;
  if(!S.look){ if(P.grnd && !P.crouch && P.dir > 0 && d < FT_LOOK.near && d > 4) S.look = 1; return; }
  if(!P.grnd || P.crouch || d < -FT_LOOK.past || d > FT_LOOK.near + 6 || ++S.look > FT_LOOK.still){ S.look = -1; if(!P.grnd) F1.pace.walk = 1; } }

{ const play = F1.play, world = play.drawWorld, tick = play.tick, start = play.start, pose = F1.pose; play.drawWorld = function(){ if(F1_S.take >= 1){ ftTrail(); ftBits(); } world.apply(this, arguments); };
  play.start = function(){ start.call(this); F1_S.look = 0; F1.pace.walk = 1; }; play.tick = function(){ tick.call(this); ftLook(); };
  F1.pose = () => pose() || (F1_S.look > 0 && P.grnd ? P.vx !== 0 ? 'b_run' + P.anim : 'b_idle' : null); }

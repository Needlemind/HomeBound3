// ═══ Level 3: what the run's made of (LEVEL_03.md: The run) ═══
// Scott: "right now... all we're doing is repeatedly running and jumping over ditches or boulders. Can't we mix it up a little?" So four more answers than a jump:
//   THE SLIDE   Down, at speed: under a tangle of roots that's too tall to jump (engine/player.js, LEVEL.slide). Over, or under?
//   THE LEAVES  broad ones, that bend under him and fling him up. They're harmless, and never brighter than the turf: bright means it strikes
//   THE HIGH ROAD  where they fling him to: quicker, with the crumbs on it, and easy to fall off. All that a mistake up there costs is the low road, which always gets there
//   THE GROUND THAT GIVES  stretches of the high road that drop out behind him. Keep running and it's as good as any other
// Each comes on its own first, where it can't go wrong; then harder; then all of them. And MOON sees them coming: he ducks before something low, and stretches up before a leaf.
const RN = {GAP: 20, TALL: 55, SEG: 30, HOLD: 15, BACK: 260, UP: 11, HIGH: 0.45, SLIDE: {from: 1.9, keep: 0.994, min: 14, max: 4.1, roll: 0.08, stop: 1.2}};
const RN_ARCH = F3.arches.map(({x, w, g}) => { const G = g ?? f1y(x + w / 2); return {x, w, g: G, c: {x, y: G - RN.GAP - RN.TALL, w, h: RN.TALL, t: 'g'}}; });
const RN_LEAF = F3.leaves.map(({x, g, up}) => ({x, g: g ?? f1y(x), up: up || RN.UP, k: 0, t: 99}));
const RN_GIVE = F3.gives.flatMap(({x, y, n}, r) => Array.from({length: n}, (_, i) => ({x: x + i * RN.SEG, y, r, i, n, t: 0, c: {x: x + i * RN.SEG, y, w: RN.SEG, h: 10, t: 'p'}})));
for(const a of RN_ARCH) F1.colliders.push(a.c); for(const s of RN_GIVE) F1.colliders.push(s.c);
const rnSee = x => x > camX - 170 && x < camX + VW + 60;

function runStart(){ Object.assign(F1_S, {brace: 0, high: 0, slid: 0}); F1.slide = null; for(const s of RN_GIVE){ s.t = 0; s.c.y = s.y; } for(const l of RN_LEAF){ l.k = 0; l.t = 99; } }
function runTick(){ const S = F1_S, m = l1Mid(), y = P.y + P.h; F1.slide = S.boots && !S.lake && !S.epic ? RN.SLIDE : null;
  for(const l of RN_LEAF){ l.t++; l.k = l.t < 60 ? Math.exp(-l.t / 13) * Math.cos(l.t / 3.2) : 0;
    if(l.t > 20 && Math.abs(m - l.x) < 22 && y > l.g - 12 && y < l.g + 5 && P.vy >= 0 && P.push <= 0){ l.t = 0; P.slide = 0; if(P.crouch && canStand()) setCrouch(false); P.vy = -l.up; P.grnd = false; P.jumped = true; if(typeof setTouchCrouch === 'function') setTouchCrouch(false);
      if(S.boots && Math.abs(P.vx) > 0.4) P.runT = Math.max(P.runT, 160); MUSIC.tap('leafUp', 0.9); burst(l.x, l.g - 6, PL_TIPS[1], 7); } }
  for(const s of RN_GIVE){ if(!s.t){ if(P.grnd && Math.abs(y - s.y) < 1 && P.x + P.w > s.x && P.x < s.x + RN.SEG){ s.t = 1; if(s.i % 2 === 0) MUSIC.tap('crumble', 0.55); } continue; }
    s.t++; if(s.t === RN.HOLD){ s.c.y = -999; burst(s.x + RN.SEG / 2, s.y + 6, COL.wood[2], 3); }
    if(s.t > RN.BACK && Math.abs(m - s.x) > 200){ s.t = 0; s.c.y = s.y; } }                      // (and it's there again for anyone who goes back)
  if(P.slide){ S.slid++; if(frame % 2) S.motes.push({x: m + P.dir * 4, y: y - 1, vx: -P.dir * (0.4 + Math.random()), vy: -Math.random() * 1.1, t: 0, n: 14 + Math.random() * 16}); }
  if(P.grnd) S.high += ((P.on === 'p' ? 1 : 0) - S.high) * 0.06;
  // Moon, looking ahead: what's next on the way he's on, if it's nearly here
  let next = null, d = 26 + Math.abs(P.vx) * 40; const seen = (x, g, w) => { const e = (x - m) * P.dir; if(e > -8 && e < d && Math.abs(g - y) < 46){ d = e; next = w; } };
  if(S.boots && !S.epic && !S.lake && Math.abs(P.vx) > 1.5){ for(const a of RN_ARCH) seen(P.dir > 0 ? a.x : a.x + a.w, a.g, -1); for(const l of RN_LEAF) seen(l.x, l.g, 1); } S.brace = P.slide ? -1 : next || 0;
  if(S.boots && !S.slid && !S.lake && m > F3.marks.under + 20 && m < F3.marks.both) showToast(TOUCH ? 'DOWN TO SLIDE' : 'HOLD DOWN TO SLIDE', 20); }

// ── drawing ──
// the roots: a great knot of them, heaved up out of the turf on one side and down into it on the other, each strand rounded, moss along the top; and pale root-tips
// hanging where his head would be
const rnArchArt = w => faGet('arch' + w, () => { const M = 24, W = w + 2 * M, B = 14, H = B + RN.TALL + RN.GAP + 6, T = new Pix(W, H), L = faLight(), cx = W / 2, floor = H - 5, under = B + RN.TALL, WD = ['#120c12', '#2c2028', '#4a3638', '#6e5248', '#97765e'];
  // each strand is an arch: foot, over, foot. t: 0 the innermost (its underside is the gap's roof) to 1 the outermost
  const n = 7, strand = (t, dark) => { const half = w / 2 - 1 + t * (M - 5), top = under - 5 - t * (RN.TALL - 7), th = 5.6 - t * 0.8, sq = 3.4 - t * 1.1; for(let i = 0; i <= 420; i++){ const a = i / 420 * Math.PI, c = Math.cos(a), s = Math.sin(a), x = cx - Math.sign(c) * half * Math.pow(Math.abs(c), 2 / sq) + Math.sin(a * 5 + t * 9) * 1.6 * s, y = floor - (floor - top) * Math.pow(s, 2 / sq) + Math.sin(a * 7 + t * 13) * 1.8 * s;
      for(let dy = -th; dy <= th; dy++) for(let dx = -1; dx <= 1; dx++){ const q = dy / th, v = 0.62 - q * 0.42 * (s > 0.5 ? 1 : 0.5) - dx * c * 0.3 - (dark || 0) - (Math.sin(i * 0.31 + t * 20 + dy) > 0.8 ? 0.16 : 0), X = x + (s > 0.6 ? dx : dy * 0.62), Y = y + (s > 0.6 ? dy : dx); if(Y > floor + 3) continue; if(Math.abs(X - cx) < w / 2 - 2 && Y > under) continue; T.set(X, Y, Math.abs(q) > 0.86 ? WD[0] : ramp(WD.slice(1), v, Math.round(X), Math.round(Y))); } } };
  for(let y = B + 10; y < under; y++) for(let x = -w / 2 + 1; x < w / 2; x++) T.set(cx + x, y, WD[0]); for(let k = n; k >= 0; k--) strand(k / n, k % 2 ? 0.14 : 0);
  for(let x = 3; x < W - 3; x++){ let y = 0; while(y < H && !T.get(x, y)) y++; const u = Math.abs(x - cx) / (w / 2 + 6); if(u > 1 || y > B + 26) continue; const deep = (3 + hash2(x >> 1, w) * 6) * (1 - u * u * 0.7); for(let d = 0; d < deep; d++) T.set(x, y + d, L.turf[d < 1 ? 0 : d < deep * 0.45 ? 1 : d < deep - 1.5 ? 2 : 3]); if(hash2(x, w + 1) < 0.4) for(let d = 1; d < 2 + hash2(x, 6) * 4; d++) T.set(x, y - d, L.turf[2]); }
  for(let x = -w / 2 + 4; x < w / 2 - 2; x += 5){ const k0 = 3 + hash2(x + 99, w + 3) * 5; for(let k = 0; k < k0; k++) T.set(cx + x + (k > 3 ? 1 : 0), under + k, k > k0 - 4 ? '#e6dccb' : WD[4]); }
  return T.done(); });
function rnArch(a){ ctx.drawImage(rnArchArt(a.w), a.x - 24, a.g - RN.GAP - RN.TALL - 14); }
// a leaf: two broad halves off a thick rib, cupped, on a short coiled stalk. n: how far it's bent, -4 (flung up) to 4 (pressed flat)
const rnLeafArt = n => faGet('spring' + n, () => { const W = 66, H = 42, T = new Pix(W, H), C = (faLight().life || {leaf: PL_LEAF[0]}).leaf, D = ['#0c1626', ...C], rim = ramp([C[2], '#e8f0dc'], 0.45), cx = W / 2, gy = H - 3, lift = 15 - n * 2.6;
  for(let i = 0; i <= 60; i++){ const t = i / 60, x = cx + Math.sin(t * 13) * 5 * (1 - t * 0.3), y = gy - t * (lift + 1); for(let q = -2; q <= 2; q++) T.set(x + q, y, D[q < -1 ? 0 : q < 1 ? 1 : 2]); }                                                    // its stalk, coiled
  for(let x = -30; x <= 30; x++){ const u = Math.abs(x) / 30, y0 = gy - lift - u * u * (12 - n * 2.4), th = 9 * Math.sqrt(1 - u * u) + 1; for(let k = 0; k < th; k++) T.set(cx + x, y0 + k, k < 1.5 ? rim : (Math.abs(x) * 0.8 + k * 2) % 8 < 1.3 ? D[1] : k > th - 1.6 ? D[0] : k < th * 0.45 ? D[3] : D[2]);
    if(u > 0.85) T.set(cx + x, y0 - 1, rim); }
  return T.done(); });
function rnLeaf(l){ const n = Math.max(-4, Math.min(4, Math.round(l.t < 60 ? l.k * 4 : Math.sin(frame / 30 + l.x) * 0.9))); ctx.drawImage(rnLeafArt(n), Math.round(l.x - 33), l.g - 39); }
// the ground that gives: a thin shelf, cracked right through, bits of it already gone from underneath
const rnGiveArt = k => faGet('give' + k, () => { const W = RN.SEG, T = new Pix(W, 26), L = faLight(); for(let x = 0; x < W; x++){ const e = Math.min(x, W - 1 - x), low = 5 + hash2(x >> 2, k + 50) * 5 - Math.max(0, 3 - e), gap = e < 1 + hash2(k, 9); for(let y = 0; y < low; y++){ if(gap && y > 1) continue; const t = 2 + hash2(x >> 1, k) * 2;
      T.set(x, y + 4, y < 1 ? L.turf[0] : y < t ? L.turf[2] : ramp(L.stone, 0.62 - y * 0.05 + (hash2(x >> 2, y >> 1) - 0.5) * 0.3, x, y)); }
    if(hash2(x, k + 70) < 0.12) for(let y = 0; y < 6; y++) T.set(x, y + 4 + low, L.earth[2]); if(hash2(x, k + 80) < 0.2) T.set(x, 3, L.turf[1]); }
  for(let y = 1, x = 9 + hash2(k, 3) * 12; y < 9; y++){ T.set(x, y + 4, '#0a0b12'); x += hash2(k, y + 20) < 0.5 ? 1 : -1; } return T.done(); });
function rnGive(s){ const f = Math.max(0, s.t - RN.HOLD); if(f > 70) return; const a = rnGiveArt((s.i * 3 + s.r) % 5), j = s.t && !f ? (s.t >> 1) % 2 : 0; ctx.save(); if(f > 40) ctx.globalAlpha = 1 - (f - 40) / 30; ctx.translate(s.x + RN.SEG / 2 + j, s.y - 4 + Math.round(f * f * 0.09)); ctx.rotate(f * 0.012 * (s.i & 1 ? 1 : -1)); ctx.drawImage(a, -RN.SEG / 2, 0); ctx.restore(); }
function runDraw(){ for(const a of RN_ARCH) if(rnSee(a.x)) rnArch(a); for(const s of RN_GIVE) if(rnSee(s.x)) rnGive(s); for(const l of RN_LEAF) if(rnSee(l.x)) rnLeaf(l); }

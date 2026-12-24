// ═══ Level 3: what the run's made of (LEVEL_03.md: The run) ═══
// Scott: "right now... all we're doing is repeatedly running and jumping over ditches or boulders. Can't we mix it up a little?" So four more answers than a jump:
//   THE SLIDE   Down, at speed: under a tangle of roots that's too tall to jump (engine/player.js, LEVEL.slide). Over, or under?
//   THE LEAVES  broad ones, that bend under him and fling him up. They're harmless, and never brighter than the turf: bright means it strikes
//   THE HIGH ROAD  where they fling him to: quicker, with the crumbs on it, and easy to fall off. All that a mistake up there costs is the low road, which always gets there
//   THE GROUND THAT GIVES  stretches of the high road that drop out behind him. Keep running and it's as good as any other
// Each comes on its own first, where it can't go wrong; then harder; then all of them. And MOON sees them coming: he ducks before something low, and stretches up before a leaf.
const RN = {GAP: 20, TALL: 55, SEG: 30, UP: 12.4, HIGH: 0.45};
const RN_ARCH = F3.arches.map(({x, w, g}) => { const G = g ?? f1y(x + w / 2); return {x, w, g: G, c: {x, y: G - RN.GAP - RN.TALL, w, h: RN.TALL, t: 'g'}}; });
const RN_LEAF = F3.leaves.map(({x, g, up}) => ({x, y: g ?? f1y(x), up: up || RN.UP, k: 0, t: 99}));
const RN_GIVE = F3.gives.flatMap(({x, y, n}, r) => Array.from({length: n}, (_, i) => ({x: x + i * RN.SEG, y, w: RN.SEG, r, i, n, t: 0, c: {x: x + i * RN.SEG, y, w: RN.SEG, h: 10, t: 'g'}})));
for(const a of RN_ARCH) F1.colliders.push(a.c); for(const s of RN_GIVE) F1.colliders.push(s.c);
const rnSee = x => x > camX - 170 && x < camX + VW + 60;

function runStart(){ Object.assign(F1_S, {brace: 0, high: 0, slid: 0}); F1.slide = null; F1.springs = F1_S.three ? RN_LEAF : null; F1.gives = F1_S.three ? RN_GIVE : null; }   // (how they work: engine/ground.js)
function runTick(){ const S = F1_S, m = l1Mid(), y = P.y + P.h; F1.slide = S.boots && !S.lake && !S.epic ? BOOTS.SLIDE : null;
  if(P.slide){ S.slid++; if(frame % 2) S.motes.push({x: m + P.dir * 4, y: y - 1, vx: -P.dir * (0.4 + Math.random()), vy: -Math.random() * 1.1, t: 0, n: 14 + Math.random() * 16}); }
  if(P.grnd) S.high += ((S.boots && y < f1y(m) - 40 ? 1 : 0) - S.high) * 0.06;
  // Moon, looking ahead: what's next on the way he's on, if it's nearly here
  let next = null, d = 26 + Math.abs(P.vx) * 40; const seen = (x, g, w) => { const e = (x - m) * P.dir; if(e > -8 && e < d && Math.abs(g - y) < 46){ d = e; next = w; } };
  if(S.boots && !S.epic && !S.lake && Math.abs(P.vx) > 1.5){ for(const a of RN_ARCH) seen(P.dir > 0 ? a.x : a.x + a.w, a.g, -1); for(const l of RN_LEAF) seen(l.x, l.y, 1); } S.brace = P.slide ? -1 : next || 0;
  if(S.boots && !S.slid && !S.lake && m > F3.marks.under + 20 && m < F3.marks.both) showToast(TOUCH ? 'HOLD ACTION TO SLIDE' : 'HOLD DOWN TO SLIDE', 20); }

F1.play.onSpring = l => { if(F1_S.boots && Math.abs(P.vx) > 0.4) P.runT = Math.max(P.runT, 160); MUSIC.tap('leafUp', 0.9); burst(l.x, l.y - 6, PL_TIPS[1], 7); };
F1.play.onGive = s => { if(s.i % 2 === 0) MUSIC.tap('crumble', 0.55); };
F1.play.onGone = s => burst(s.x + RN.SEG / 2, s.y + 6, COL.wood[2], 3);

// ── drawing ──
let rnArchArt, rnArch;                                                      // the roots: level-03-art.js
// a leaf: two broad halves off a thick rib, cupped, on a short coiled stalk. n: how far it's bent, -4 (flung up) to 4 (pressed flat)
const rnLeafArt = n => faGet('spring' + n, () => { const W = 66, H = 42, T = new Pix(W, H), C = (faLight().life || {leaf: PL_LEAF[0]}).leaf, D = ['#0c1626', ...C], rim = ramp([C[2], '#e8f0dc'], 0.45), cx = W / 2, gy = H - 3, lift = 15 - n * 2.6;
  for(let i = 0; i <= 60; i++){ const t = i / 60, x = cx + Math.sin(t * 13) * 5 * (1 - t * 0.3), y = gy - t * (lift + 1); for(let q = -2; q <= 2; q++) T.set(x + q, y, D[q < -1 ? 0 : q < 1 ? 1 : 2]); }                                                    // its stalk, coiled
  for(let x = -30; x <= 30; x++){ const u = Math.abs(x) / 30, y0 = gy - lift - u * u * (12 - n * 2.4), th = 9 * Math.sqrt(1 - u * u) + 1; for(let k = 0; k < th; k++) T.set(cx + x, y0 + k, k < 1.5 ? rim : (Math.abs(x) * 0.8 + k * 2) % 8 < 1.3 ? D[1] : k > th - 1.6 ? D[0] : k < th * 0.45 ? D[3] : D[2]);
    if(u > 0.85) T.set(cx + x, y0 - 1, rim); }
  return T.done(); });
function rnLeaf(l){ const n = Math.max(-4, Math.min(4, Math.round(l.t < 60 ? l.k * 4 : Math.sin(frame / 30 + l.x) * 0.9))); ctx.drawImage(rnLeafArt(n), Math.round(l.x - 33), l.y - 39); }
// the ground that gives. Scott: "I would make the breakaway parts more obviously breakaway". So it's clods, not a shelf: each on its own, with daylight between
// them, hung a little crooked, narrowing to nothing underneath; what grows on it has dried out and died; and it's always dropping crumbs
const RN_DRY = ['#c8b48c', '#94805e', '#5c4c40'];
const rnGiveArt = k => faGet('give' + k, () => { const W = RN.SEG, T = new Pix(W, 34), L = faLight(), dim = L.stars ? 0.62 : 0.95, dry = RN_DRY.map(c => ramp(['#1c1838', c], dim)), mid = W / 2 + (hash2(k, 1) - 0.5) * 6;
  for(let x = 2; x < W - 2; x++){ const u = Math.abs(x + 0.5 - mid) / (W / 2 - 1), low = Math.max(3, (15 + hash2(k, 2) * 4) * (1 - Math.pow(Math.min(1, u), 1.7)) + (hash2(x >> 1, k + 50) - 0.5) * 4), t = 2 + hash2(x >> 1, k) * 2;
    for(let y = 0; y < low; y++) T.set(x, y + 8, y < 1 ? dry[0] : y < t ? dry[1] : y < t + 1 ? dry[2] : ramp(L.earth, 0.95 - y * 0.035 + (hash2(x >> 2, y >> 1) - 0.5) * 0.35 + (mid - x) * L.side * -0.012, x, y));
    if(hash2(x, k + 80) < 0.34){ const h = 2 + hash2(x, k + 81) * 4, a = (hash2(x, k + 82) - 0.5) * 1.4; for(let q = 1; q <= h; q++) T.set(x + a * q, 8 - q, dry[q > h * 0.6 ? 0 : 1]); }                                                                      // dead stalks
    if(hash2(x, k + 70) < 0.1) for(let y = 0; y < 5; y++) T.set(x, y + 8 + low, L.earth[3]); }
  for(let y = 0, x = mid + (hash2(k, 3) - 0.5) * 10; y < 12; y++){ if(T.get(Math.round(x), y + 8)) { T.set(x, y + 8, '#0a0b12'); if(y > 3) T.set(x + 1, y + 8, '#0a0b12'); } x += hash2(k, y + 20) < 0.5 ? 1 : -1; } return T.done(); });
function rnGive(s){ const f = Math.max(0, s.t - GIVE.HOLD); if(f > 70) return; const n = s.i * 3 + s.r, a = rnGiveArt(n % 5), j = s.t && !f ? (s.t >> 1) % 2 : 0, hang = (hash2(n, 31) - 0.5) * 0.09, dip = hash2(n, 32) < 0.5 ? 1 : 0; ctx.save(); if(f > 40) ctx.globalAlpha = 1 - (f - 40) / 30;
  ctx.translate(s.x + RN.SEG / 2 + j, s.y - 8 + dip + Math.round(f * f * 0.09)); ctx.rotate(hang * (f ? 0 : 1) + f * 0.012 * (s.i & 1 ? 1 : -1)); ctx.drawImage(a, -RN.SEG / 2, 0); ctx.restore();
  if(!s.t) for(let q = 0; q < 2; q++){ const T = 70 + hash2(n, q + 33) * 60, u = (frame + hash2(n, q + 35) * 200) % T; if(u > 34) continue; ctx.globalAlpha = 1 - u / 34; ctx.fillStyle = faLight().earth[3]; ctx.fillRect(Math.round(s.x + 7 + hash2(n + Math.floor((frame + hash2(n, q + 35) * 200) / T), q + 37) * 16), Math.round(s.y + 14 + u * u * 0.045), 1 + (q & 1), 1); ctx.globalAlpha = 1; } }
let runDraw = function(){ for(const a of RN_ARCH) if(rnSee(a.x)) rnArch(a); for(const s of RN_GIVE) if(rnSee(s.x)) rnGive(s); for(const l of RN_LEAF) if(rnSee(l.x)) rnLeaf(l); };

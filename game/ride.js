// ═══ The Ride ═══ the end of level 6 (LEVEL_06.md)
// Scott, of the run it replaces: "I just run under them and get to the end of the level. No real idea what the challenge is intended to be here? It's an anti-climax". So one blow too many breaks
// loose the slab they're stood on, and it goes down the mountain with them on it. (Tried first by itself, on the title. Scott: "Put The Ride into level 6")
//   WHERE HE STANDS is how it's steered, and it's all one idea: his weight tips it (as the slabs do, all through level 6)
//   FORWARD    faster. But the nose is down: a rock stops it dead, and pitches him forward (or off the front, and it scoops him up)
//   BACK       the nose is up: it rides over a rock, and it's off again with a kick
//   IN THE AIR (over a ledge, or a blow's kicked it up) the same: come down as the ground lies and it's faster; come down on an end and it's slower
//   JUMP       he jumps, and the slab goes on beneath: over a trunk that's across the way. On the blow itself, the slab comes up with him, high
// HE ALWAYS GETS DOWN  Swept off, he runs after it in his boots; and Moon digs in, so it's never far ahead. And run on ahead of it, and it comes and gets him. Nothing sends him back, and nothing hurts
//
// RIDE.WAY is the way down, measured from its own start: open; rocks; trunks; ledges; all of it; and one last long straight, and a great leap off the end. (level-06-land.js lays it on the mountain)
// rideKit(L, o): o.x0, o.y0, where that start is; o.land, the level's own points from there on; o.u() and o.T(), frames since a blow, and from one to the next. It gives back {S, reset, tick, blow, move, moonAt, draw, drawFront, cam, end}
//   S.x, S.y  the slab's middle, on the ground under it    S.v, S.vy  how fast    S.off  where he is along it, from the middle    S.on  he's on it    S.free  frames since it broke loose
const RIDE = {HALF: 44, TH: 9, START: 430, END: 8700, WALK: 2.4, BASE: 2.7, LEAN: 1.25, MAX: 5.4, GRAV: 0.3, TIP: 0.2, AIR: 0.5, UP: -0.22, KICK: 3, BIG: 6.4, NEAR: 11, EVEN: 0.32, FAR: 80, FLAT: 560,
  WAY: [[0, 300], [560, 300], [760, 345], [1500, 545], [1900, 610], [2600, 780], [3200, 880], [4000, 1070], [4400, 1130], [4404, 1168], [4900, 1290], [4904, 1336], [5400, 1440], [6000, 1590], [6280, 1625], [6284, 1672], [6900, 1800], [7300, 1880], [7900, 2110], [8020, 2122], [8080, 2106], [8084, 2230], [8500, 2360], [8760, 2400], [9700, 2400]].map(([x, y]) => [x, y - 300]),
  ROCKS: [1950, 2480, 2820, 2960, 5560, 6480, 6620, 7000, 7560], LOGS: [3480, 3920, 4680, 5180, 5860, 6780, 7300]};
function rideKit(L, o){
  const R = RIDE, S = {}, x0 = o.x0, W = R.WAY.at(-1)[0], end = x0 + R.END, pts = R.WAY.map(([x, y]) => [x + x0, y + o.y0]), lips = pts.filter(([x], i) => i && x - pts[i - 1][0] < 9).map(p => p[0] - 6);
  // the ground, to a fraction of a pixel, curved and smoothed just as level-01.js does it; and how it lies, leaving the ledges out: so the slab goes off one level, not on its nose
  const [GY, LIE] = (() => { const a = new Float32Array(W + 1), b = new Float32Array(W + 1); let last = 0; for(let k = 1; k < pts.length; k++){ const [ax, ay] = pts[k - 1], [bx, by] = pts[k], n = bx - ax; for(let x = 0; x <= n; x++){ const t = x / n; a[ax - x0 + x] = ay + (by - ay) * (t * 0.5 + t * t * (3 - 2 * t) * 0.5); if(n > 9) last = Math.atan2((by - ay) * (0.5 + 3 * t * (1 - t)), n); b[ax - x0 + x] = last; } }
    const soft = (q, r) => { const out = new Float32Array(W + 1); for(let x = 0; x <= W; x++){ let s = 0; for(let d = -r; d <= r; d++) s += q[Math.max(0, Math.min(W, x + d))]; out[x] = s / (2 * r + 1); } return out; }; return [soft(a, 14), soft(b, 22)]; })();
  const gy = x => { const c = Math.max(0, Math.min(W - 1, x - x0)), i = Math.floor(c); return GY[i] + (GY[i + 1] - GY[i]) * (c - i); }, lie = x => LIE[Math.max(0, Math.min(W, Math.round(x - x0)))];
  const rocks = R.ROCKS.map(x => ({x: x + x0, y: f1y(x + x0), k: 0})), logs = R.LOGS.map(x => ({x: x + x0, y: f1y(x + x0) - 38, w: 12, h: 13, t: 'g'}));       // (a trunk's underside is clear of the slab; its top's below his jump)
  L.colliders.push(...logs);
  function reset(){ Object.assign(S, {x: x0 + R.START, y: gy(x0 + R.START), v: 0, vy: 0, air: false, tip: 0, base: 0, off: 0, on: false, leap: null, big: 0, boost: 0, u: 0, free: 0, set: 0, thud: 0, wait: 0, past: 0, knocks: 0, clean: 0, offs: 0, t: 0, done: 0, held: false, moon: 0, moonV: 0, lead: 0}); for(const r of rocks) r.k = 0; }
  reset();

  // ── the slab ──
  const lean = () => S.on ? Math.max(-1, Math.min(1, S.off / (R.HALF - 6))) : 0;
  const ang = () => S.base + S.tip;                                                                  // (as the ground lies, and his weight)
  const surf = o => { const a = ang(); return S.y - R.TH - Math.abs(Math.sin(S.air ? 0 : S.tip)) * R.HALF + Math.sin(a) * o; };
  const now = () => { const u = S.u = o.u(); return u < R.NEAR || o.T() - u < R.NEAR; };
  function slab(){ const L = lean(), slope = lie(S.x);
    if(S.air) S.base += (slope - S.base) * 0.012; else S.base = slope;
    S.tip += (L * (S.air ? R.AIR : R.TIP) - S.tip) * 0.16; S.thud *= 0.86; S.boost *= 0.988;
    if(!S.free && P.x > S.x + 130 && !S.on){ S.free = 1; S.v = 1.2; SND.sfx('drop'); }          // (gone on without it? It comes after him)
    if(!S.free){ S.v = 0; S.y = gy(S.x); return; } S.free++;
    // how fast it wants to go. Without him, Moon's got his heels in; if he's in front, it comes for him
    const d = S.x - P.x - 5, want = S.x > end ? 0 : S.on || S.leap ? R.BASE + R.LEAN * L + slope * 1.6 + S.boost : S.x < S.past ? 2.6 : d > R.FAR ? 0 : d > -20 ? 0.5 : Math.min(R.MAX, 3.4 - (d + 20) / 60);
    S.v += (Math.max(0, Math.min(R.MAX, want)) - S.v) * (S.air ? 0.01 : S.x > end ? 0.018 : want < S.v ? 0.045 : 0.03); if(S.v < 0.06 && want === 0) S.v = 0;
    const y0 = S.y; S.x += S.v; const g = gy(S.x);
    S.vy += R.GRAV; const y = S.y + S.vy;
    if(y < g - (S.air ? 0 : 1.6)){ S.y = y; S.air = true; }
    else { if(S.air) land(slope); S.air = false; S.y = g; S.vy = Math.max(-2, Math.min(4, g - y0)); }
    // over a ledge, its back end's still on the lip
    if(S.air) for(const l of lips) if(S.x > l && S.x - R.HALF < l){ const low = surf(l - S.x - 6) + R.TH - gy(l - 6); if(low > 0){ S.y -= low; S.vy = Math.min(S.vy, 0.6); } }
    for(const r of rocks){ if(r.k) r.k++; else if(S.x + R.HALF - 4 > r.x && S.x < r.x){ if(S.y < r.y - 15) continue; r.k = 1; rock(r, L); } } }
  function land(slope){ const miss = Math.abs(ang() - slope), hard = S.vy > 2.2; if(!hard) return; S.thud = 5; SND.sfx('land'); burst(S.x - 30, S.y - 2, '#b8b0a4', 5); burst(S.x + 30, S.y - 2, '#b8b0a4', 5);
    if(!S.on) return; if(miss < R.EVEN){ S.boost = Math.min(1.8, S.boost + 0.9); S.clean++; SND.sfx('moonYes', {gain: 0.6}); burst(S.x - 40, S.y - 3, '#f4efe6', 8); } else { S.v *= 0.6; S.boost = 0; S.knocks++; SND.sfx('drop'); } }
  function rock(r, L){ if(L <= R.UP){ S.boost = Math.min(1.8, S.boost + 0.7); S.vy = -2.1; S.air = true; S.y -= 2; S.clean++; SND.sfx('land'); burst(r.x, r.y - 8, '#f4efe6', 8); return; }
    S.v *= S.on ? 0.42 : 0.8; S.boost = 0; S.vy = -1.8; S.air = true; S.y -= 2; S.thud = 6; SND.sfx('drop'); burst(r.x, r.y - 6, '#8a7f88', 12); if(!S.on) return; S.knocks++; 
    if(L > 0.62) thrown(2.6, -5.6); else S.off = Math.min(R.HALF - 6, S.off + 16); }
  // off it: v and vy are how he goes
  function thrown(v, vy){ S.on = false; S.leap = null; S.wait = 34; S.offs++; Object.assign(P, {vx: 0, vy, grnd: false, jumped: true, push: 14, pushV: v}); }
  // the giants' blow: it's felt first, and then it lands. The second with him stood on it is the one that breaks it loose
  function blow(){ if(S.on && !S.free){ S.set++; burst(S.x + 40, S.y, '#b8b0a4', 10); if(S.set > 1){ S.free = 1; S.v = 1.2; SND.sfx('drop'); } }
    if(!S.free || S.air || S.x > end) return; const big = S.on && S.big > 0; S.big = 0; kick(big); }
  function kick(big){ S.vy = -(big ? R.BIG : R.KICK); S.y -= 2; S.air = true; if(big){ S.boost = Math.min(1.8, S.boost + 0.5); SND.sfx('jump'); } burst(S.x, S.y, '#b8b0a4', big ? 14 : 6); }

  // ── him ──
  const key = (...k) => k.some(c => K[c]);
  function move(B){ const up = key('Space', 'ArrowUp', 'KeyW'), tap = up && !S.held, dir = (key('ArrowRight', 'KeyD') ? 1 : 0) - (key('ArrowLeft', 'KeyA') ? 1 : 0); S.held = up; if(S.wait > 0) S.wait--; if(S.big > 0) S.big--;
    if(S.on){ // along it, never off the end of it while it's going
      const stuck = S.free && S.x < end; S.off += dir * (stuck ? R.WALK : 1.6); if(dir) P.dir = dir; else if(stuck) P.dir = 1;
      if(stuck) S.off = Math.max(6 - R.HALF, Math.min(R.HALF - 6, S.off)); else if(Math.abs(S.off) > R.HALF){ S.on = false; S.wait = 12; P.vx = dir * 1.6; P.vy = 0; P.y -= 2; P.grnd = false; return; }
      if(P.crouch) setCrouch(false); P.vx = dir * 1.6; P.vy = 0; P.grnd = true; P.on = 'g'; P.wet = false; if(dir){ if(++P.at >= 3){ P.at = 0; P.anim = (P.anim + 1) % 8; } } else P.anim = 0;
      if(tap){ if(S.free && !S.air && now()){ if(S.u < R.NEAR) kick(true); else S.big = R.NEAR + 2; }           // (on the beat: it comes up with him)
        else { S.on = false; S.leap = {v: S.v}; P.vy = -7.6 + Math.min(0, S.vy); P.grnd = false; P.jumped = true; SND.sfx('jump'); } }
      if(S.on){ P.x = S.x + S.off * Math.cos(ang()) - 5; P.y = surf(S.off) - P.h; } else { P.x += S.leap.v; P.y += P.vy; } P.vx = dir * 1.6; }
    else if(S.leap){ const l = S.leap; l.v += (S.v - l.v) * 0.12; P.vy = Math.min(P.vy + G, MAXFALL); P.x += l.v + dir * 1.1; P.y += P.vy; P.vx = l.v; if(dir) P.dir = dir; const o = P.x + 5 - S.x;
      if(P.vy > 0 && Math.abs(o) < R.HALF + 5 && P.y + P.h >= surf(o)) board(o); else if(P.y + P.h >= gy(P.x + 5) - 1){ S.leap = null; S.offs++; S.wait = 0; P.y = f1y(P.x + 5) - P.h - 1; P.vy = 0; } }
    else { movePlayer(B); const o = P.x + 5 - S.x; if(!S.wait && Math.abs(o) < R.HALF + 3 && P.vy >= 0 && P.y + P.h > surf(o) - 3 && P.y + P.h < surf(o) + 26) board(o); }
    // a trunk, and he wasn't over it
    if(S.on || S.leap) for(const g of logs) if(P.x + P.w > g.x && P.x < g.x + g.w && P.y + P.h > g.y + 2 && P.y < g.y + g.h){ if(P.y + P.h < g.y + 9 && P.vy > 0){ P.y = g.y - P.h; P.vy = -4; continue; } S.past = g.x + R.HALF + 50; S.knocks++; S.boost = 0; P.x = g.x - P.w - 2; SND.sfx('drop'); burst(g.x, P.y + 10, '#8a6446', 10); thrown(-1.6, -3); S.moonV = -2; break; } }
  function board(o){ S.on = true; S.leap = null; P.push = 0; P.runT = 0; if(P.slide) P.slide = 0; if(P.crouch) setCrouch(false); S.off = Math.max(6 - R.HALF, Math.min(R.HALF - 6, o)); P.vy = 0; P.grnd = true; S.thud = 2; SND.sfx('step'); }

  function tick(){ S.u = o.u(); slab(); if(S.free && !S.done) S.t++;
    // Moon, up at the front: whatever it does he does a moment after, and higher
    S.moonV += 0.35; S.moon += S.moonV; if(S.air && S.vy < -1 && S.moon >= 0) S.moonV = S.vy * 0.75; if(S.moon > 0){ S.moon = 0; if(S.moonV > 0) S.moonV = 0; }
    if(S.free && S.v > 2 && !S.air && frame % 3 === 0) burst(S.x - R.HALF + Math.random() * 10, S.y - 1, '#b8b0a4', 1);
    if(!S.done && S.free && S.x > end && S.v < 0.1) S.done = 1; }
  // where Moon is, on it: [x, y, how he leans]. (Without his father, he leans back, and his heels are in)
  const moonAt = () => { const at = R.HALF - 9; return [S.x + at * Math.cos(ang()), surf(at) + 1 + S.moon, S.free && !S.on && !S.leap && S.v > 0 ? -3 : S.v * 0.5]; };
  // the camera: well ahead, and quicker the quicker it goes
  const cam = {x(){ const r = S.on || S.leap; S.lead += ((r && S.free ? VW * 0.2 + S.v * 9 : S.free ? 30 : 0) - S.lead) * 0.05; return (r ? S.x : P.x + 5) - VW / 2 + S.lead; },
    y(){ const r = S.on || S.leap, x = r ? S.x : P.x + 5; return (r ? Math.min(S.y, gy(S.x)) : P.y + P.h) - VH * 0.6 + (r && S.free ? S.v * Math.sin(lie(x)) * 11 + 14 : 0); }};
  const F = (c, x, y, w, h) => { ctx.fillStyle = c; ctx.fillRect(Math.round(x), Math.round(y), w, h); }, see = x => x > camX - 80 && x < camX + VW + 80 || viewWide() && Math.abs(x - camX) < 1200;
  function draw(){ const L = faLight();
    for(const r of rocks) if(see(r.x)) for(let i = 0; i < 11; i++){ const w = Math.round(Math.sqrt(1 - Math.pow(1 - (i + 1) / 12, 2)) * 12); F(L.stone[i < 2 ? 4 : i < 6 ? 3 : 2], r.x - w, r.y - 11 + i, w * 2, 1); F(L.stone[1], r.x + w - 3, r.y - 11 + i, 3, 1); }
    // a fir that's come down across the path: it leans in over it from behind, off its own broken stump, with what's left of its branches, and snow along it
    for(const g of logs) if(see(g.x)){ const n = 58, x0 = g.x + 6, y0 = g.y + 7, x1 = x0 + n, y1 = f1y(x1) - 5; for(let i = 0; i < n; i++){ const k = i / n, w = 6 - 2.5 * k, x = x0 + i, y = Math.round(y0 + (y1 - y0) * k * k * 0.8 + (y1 - y0) * k * 0.2); F(L.wood[0], x, y - w, 1, w * 2 + 1); F(L.wood[1], x, y - w + 1, 1, w * 1.2); if((i + g.x) % 5 < 2) F(L.wood[0], x, y - w + 3 + i % 3, 1, 1); F(mtCold(x) > 0.3 ? '#eef5fa' : L.turf[2], x, y - w - 1, 1, 2 + (hash2(i >> 2, 7) < 0.4)); if(i % 11 === 7) for(let q = 0; q < 9 - 3 * k; q++){ F(L.wood[0], x + q * 0.7, y + w + q, 1, 1); F(L.wood[1], x + q * 0.5, y - w - q, 1, 1); if(q > 2) F('#2f5e5b', x + q * 0.7 - 1, y + w + q, 3, 1); } }
      const b = f1y(x1 + 4) + 3; for(let i = 0; i < 12; i++) F(L.wood[i % 4 === 0 ? 0 : 1], x1 - 1 + i, b - 9 - 7 * hash2(i, 11), 1, 20); F('#eef5fa', x1 + 1, b - 11, 8, 2); }
    if(!see(S.x)) return; const a = ang(), n = R.HALF, wob = S.on && !S.free && o.T() - S.u < 40 ? frame >> 1 & 1 : 0; if(S.air) F('rgba(12,28,34,0.4)', S.x - 36, f1y(S.x), 72, 2);
    ctx.save(); ctx.translate(Math.round(S.x) + wob, Math.round(surf(0) + S.thud * 0.4)); ctx.rotate(a); F(L.stone[2], -n, 0, n * 2, R.TH); F(L.stone[3], -n, 0, n * 2, 4); F(L.stone[4], -n, 0, n * 2, 1); F(L.stone[1], -n, R.TH - 2, n * 2, 2); for(let i = 0; i < 9; i++) F(L.stone[1], -n + 5 + i * 10 + hash2(i, 9) * 4, 3, 1, 5); for(let i = 0; i < 6; i++) F(L.turf[1], -n + 2 + i * 14, -1, 4 + i % 3 * 2, 2);
    if(S.set && !S.free) for(let i = 0; i < 9; i++) F('#0a0b0e', -n + 24 + (i % 3 - 1), i, 2, 1); ctx.restore(); }          // (the first blow's cracked it)
  // the end of it, over the path: sawn by nobody, but broken off clean. Its rings; and snow on top
  function drawFront(){ const L = faLight(); for(const g of logs) if(see(g.x)){ for(let y = 0; y < g.h; y++) for(let x = -8; x < 8; x++){ const d = Math.hypot((x + 0.5) / 7.6, (y + 0.5) / g.h * 2 - 1); if(d > 1) continue; F(d > 0.84 ? L.wood[0] : d > 0.7 ? L.wood[1] : (d * 7 + 0.4 * Math.sin(Math.atan2(y - g.h / 2, x) * 3) | 0) % 2 ? '#b08d6c' : '#8a6a52', g.x + 6 + x, g.y + y, 1, 1); } F('#f4f9fd', g.x + 1, g.y - 1, 10, 2); F('#d4e3ef', g.x, g.y + 1, 11, 1); } }
  return {S, rocks, logs, reset, tick, blow, move, moonAt, draw, drawFront, cam, gy, lie, thrown, ang, end};
}

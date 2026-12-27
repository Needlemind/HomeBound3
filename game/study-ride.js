// ═══ Study: THE RIDE (the end of level 6, LEVEL_06.md) ═══
// Scott, of the run it replaces: "I just run under them and get to the end of the level. No real idea what the challenge is intended to be here? It's an anti-climax". So one blow too many breaks
// loose the slab they're stood on, and it goes down the mountain with them on it. A study, not the level, and not its art. On the title's menu.
//   WHERE HE STANDS is how it's steered, and it's all one idea: his weight tips it (as the slabs do, all through level 6)
//   FORWARD    faster. But the nose is down: a rock stops it dead, and pitches him forward (or off the front, and it scoops him up)
//   BACK       the nose is up: it rides over a rock, and it's off again with a kick
//   IN THE AIR (over a ledge, or a blow's kicked it up) the same: come down as the ground lies and it's faster; come down on an end and it's slower
//   JUMP       he jumps, and the slab goes on beneath: over a trunk that's across the way. On the blow itself, the slab comes up with him, high
// HE ALWAYS GETS DOWN  (Scott: yes to "a thrill you always survive".) Swept off, he runs after it in his boots; and Moon digs in, so it's never far ahead. And run on ahead of it, and it comes and gets him. Nothing sends him back, and nothing hurts
//   S.x, S.y  the slab's middle, on the ground under it    S.v, S.vy  how fast    S.off  where he is along it, from the middle    S.on  he's on it    S.free  frames since it broke loose
const RD = {W: 9400, H: 2700, T: 230, HALF: 44, TH: 9, START: 430, END: 8700, WALK: 2.4, BASE: 2.7, LEAN: 1.25, MAX: 5.4, GRAV: 0.3, TIP: 0.2, AIR: 0.5, UP: -0.22, KICK: 3, BIG: 6.4, NEAR: 11, EVEN: 0.32, FAR: 80};
// down, and down: open; rocks; trunks; ledges; all of it; and one last long straight, and a great leap off the end
const RD_PTS = [[0, 300], [560, 300], [760, 345], [1500, 545], [1900, 610], [2600, 780], [3200, 880], [4000, 1070], [4400, 1130], [4404, 1168], [4900, 1290], [4904, 1336], [5400, 1440], [6000, 1590], [6280, 1625], [6284, 1672], [6900, 1800], [7300, 1880], [7900, 2110], [8020, 2122], [8080, 2106], [8084, 2230], [8500, 2360], [8760, 2400], [RD.W, 2400]];
const RD_G = (() => { const raw = new Float32Array(RD.W + 1), out = new Float32Array(RD.W + 1), R = 12; let i = 1; for(let x = 0; x <= RD.W; x++){ while(x > RD_PTS[i][0]) i++; const [a, p] = RD_PTS[i - 1], [b, q] = RD_PTS[i]; raw[x] = p + (q - p) * (x - a) / (b - a); }
  for(let x = 0; x <= RD.W; x++){ let s = 0; for(let k = -R; k <= R; k++) s += raw[Math.max(0, Math.min(RD.W, x + k))]; out[x] = s / (R * 2 + 1); } return out; })();
const rdG = x => { const c = Math.max(0, Math.min(RD.W - 1, x)), i = Math.floor(c); return RD_G[i] + (RD_G[i + 1] - RD_G[i]) * (c - i); }, rdY = x => Math.round(rdG(Math.round(x))), rdSlope = x => RD_A[Math.max(0, Math.min(RD.W, Math.round(x)))];
// how the ground lies, leaving the ledges out of it: so it goes off one level, not on its nose
const RD_A = (() => { const raw = new Float32Array(RD.W + 1), out = new Float32Array(RD.W + 1), R = 22; let i = 1, last = 0; for(let x = 0; x <= RD.W; x++){ while(x > RD_PTS[i][0]) i++; const [a, p] = RD_PTS[i - 1], [b, q] = RD_PTS[i]; if(b - a > 9) last = Math.atan2(q - p, b - a); raw[x] = last; }
  for(let x = 0; x <= RD.W; x++){ let s = 0; for(let k = -R; k <= R; k++) s += raw[Math.max(0, Math.min(RD.W, x + k))]; out[x] = s / (R * 2 + 1); } return out; })();
const RD_LIPS = RD_PTS.filter(([x], i) => i && x - RD_PTS[i - 1][0] < 9).map(p => p[0] - 6);
const RD_ROCKS = [1950, 2480, 2820, 2960, 5560, 6480, 6620, 7000, 7560].map(x => ({x, y: rdY(x), k: 0}));
const RD_LOGS = [3480, 3920, 4680, 5180, 5860, 6780, 7300].map(x => ({x, y: rdY(x) - 38, w: 12, h: 13, t: 'g'}));       // (its underside's clear of the slab; its top's below his jump)
const RD_SIGNS = [[430, 'STAND ON THE SLAB, AND WAIT'], [1050, 'FORWARD: FASTER'], [1700, 'BACK: THE NOSE LIFTS OVER ROCKS'], [3260, 'JUMP THE TRUNKS'], [4200, 'LAND IT LEVEL WITH THE GROUND'], [5400, 'JUMP ON THE BLOW: THE SLAB COMES TOO']];
const RDL = newLevel(RD.W, RD.H, {x: RD.W - 180, y: 2400});
Object.assign(RDL, {spawn: {x: 250, y: 270}, lights: [], pace: {...F1.pace}, grace: BOOTS.GRACE, slide: BOOTS.SLIDE, dust: '#cfe0a0'});
for(let x = 0, a = 0; x <= RD.W; x++) if(x === RD.W || rdY(x) !== rdY(a)){ RDL.solids.push({x: a, y: rdY(a), w: x - a, h: RD.H - rdY(a), t: 'g', slope: true}); a = x; }
RDL.colliders = [...RDL.solids, ...RD_LOGS];
const RD_BG = 380;
const RD_S = {}, rdBest = () => SAVE.get('rideBest', 0);
function rdReset(){ bootsStart(RD_S); Object.assign(RD_S, {x: RD.START, y: rdG(RD.START), v: 0, vy: 0, air: false, tip: 0, base: 0, off: 0, on: false, leap: null, big: 0, boost: 0, f: 0, u: 0, blows: 0, free: 0, set: 0, jolt: 0, thud: 0, wait: 0, past: 0, knocks: 0, clean: 0, offs: 0, why: [], t: 0, done: 0, held: false, moon: 0, moonV: 0, lead: 0}); for(const r of RD_ROCKS) r.k = 0; }
rdReset();

// ── the slab ──
const rdLean = () => RD_S.on ? Math.max(-1, Math.min(1, RD_S.off / (RD.HALF - 6))) : 0;
const rdAng = () => RD_S.base + RD_S.tip;                                                                  // (as the ground lies, and his weight)
const rdSurf = o => { const S = RD_S, a = rdAng(); return S.y - RD.TH - Math.abs(Math.sin(S.air ? 0 : S.tip)) * RD.HALF + Math.sin(a) * o; };
const rdNow = () => { const u = RD_S.u; return u < RD.NEAR || RD.T - u < RD.NEAR; };
function rdSlab(){ const S = RD_S, L = rdLean(), slope = rdSlope(S.x);
  if(S.air) S.base += (slope - S.base) * 0.012; else S.base = slope;
  S.tip += (L * (S.air ? RD.AIR : RD.TIP) - S.tip) * 0.16; S.thud *= 0.86; S.boost *= 0.988;
  if(!S.free && P.x > S.x + 130 && !S.on){ S.free = 1; S.v = 1.2; SND.sfx('drop'); }          // (gone on without it? It comes after him)
  if(!S.free){ S.v = 0; S.y = rdG(S.x); return; } S.free++;
  // how fast it wants to go. Without him, Moon's got his heels in; if he's in front, it comes for him
  const d = S.x - P.x - 5, want = S.x > RD.END ? 0 : S.on || S.leap ? RD.BASE + RD.LEAN * L + slope * 1.6 + S.boost : S.x < S.past ? 2.6 : d > RD.FAR ? 0 : d > -20 ? 0.5 : Math.min(RD.MAX, 3.4 - (d + 20) / 60);
  S.v += (Math.max(0, Math.min(RD.MAX, want)) - S.v) * (S.air ? 0.01 : S.x > RD.END ? 0.018 : want < S.v ? 0.045 : 0.03); if(S.v < 0.06 && want === 0) S.v = 0;
  const y0 = S.y; S.x += S.v; const g = rdG(S.x);
  S.vy += RD.GRAV; const y = S.y + S.vy;
  if(y < g - (S.air ? 0 : 1.6)){ S.y = y; S.air = true; }
  else { if(S.air) rdLand(slope); S.air = false; S.y = g; S.vy = Math.max(-2, Math.min(4, g - y0)); }
  // over a ledge, its back end's still on the lip
  if(S.air) for(const l of RD_LIPS) if(S.x > l && S.x - RD.HALF < l){ const low = rdSurf(l - S.x - 6) + RD.TH - rdG(l - 6); if(low > 0){ S.y -= low; S.vy = Math.min(S.vy, 0.6); } }
  for(const r of RD_ROCKS){ if(r.k) r.k++; else if(S.x + RD.HALF - 4 > r.x && S.x < r.x){ if(S.y < r.y - 15) continue; r.k = 1; rdRock(r, L); } } }
function rdLand(slope){ const S = RD_S, miss = Math.abs(rdAng() - slope), hard = S.vy > 2.2; if(!hard) return; S.thud = 5; SND.sfx('land'); burst(S.x - 30, S.y - 2, '#b8b0a4', 5); burst(S.x + 30, S.y - 2, '#b8b0a4', 5);
  if(!S.on) return; if(miss < RD.EVEN){ S.boost = Math.min(1.8, S.boost + 0.9); S.clean++; SND.sfx('moonYes', {gain: 0.6}); burst(S.x - 40, S.y - 3, '#f4efe6', 8); } else { S.v *= 0.6; S.boost = 0; S.knocks++; S.why.push('land ' + Math.round(S.x) + ' ' + miss.toFixed(2)); SND.sfx('drop'); } }
function rdRock(r, L){ const S = RD_S; if(L <= RD.UP){ S.boost = Math.min(1.8, S.boost + 0.7); S.vy = -2.1; S.air = true; S.y -= 2; S.clean++; SND.sfx('land'); burst(r.x, r.y - 8, '#f4efe6', 8); return; }
  S.v *= S.on ? 0.42 : 0.8; S.boost = 0; S.vy = -1.8; S.air = true; S.y -= 2; S.thud = 6; SND.sfx('drop'); burst(r.x, r.y - 6, '#8a7f88', 12); if(!S.on) return; S.knocks++; S.why.push('rock ' + r.x + ' ' + L.toFixed(2));
  if(L > 0.62) rdThrow(2.6, -5.6); else S.off = Math.min(RD.HALF - 6, S.off + 16); }
// off it: v and vy are how he goes
function rdThrow(v, vy){ const S = RD_S; S.on = false; S.leap = null; S.wait = 34; S.offs++; Object.assign(P, {vx: 0, vy, grnd: false, jumped: true, push: 14, pushV: v}); }
// the giants' blow: it's felt first, and then it lands. The second with him stood on it is the one that breaks it loose
function rdBlow(){ const S = RD_S; S.blows++; S.jolt = 16; SND.sfx('land'); if(S.on && !S.free){ S.set++; burst(S.x + 40, S.y, '#b8b0a4', 10); if(S.set > 1){ S.free = 1; S.v = 1.2; SND.sfx('drop'); } }
  if(!S.free || S.air || S.x > RD.END) return; const big = S.on && S.big > 0; S.big = 0; rdKick(big); }
function rdKick(big){ const S = RD_S; S.vy = -(big ? RD.BIG : RD.KICK); S.y -= 2; S.air = true; if(big){ S.boost = Math.min(1.8, S.boost + 0.5); SND.sfx('jump'); } burst(S.x, S.y, '#b8b0a4', big ? 14 : 6); }

// ── him ──
const rdKey = (...k) => k.some(c => K[c]);
function rdMove(){ const S = RD_S, up = rdKey('Space', 'ArrowUp', 'KeyW'), tap = up && !S.held, dir = (rdKey('ArrowRight', 'KeyD') ? 1 : 0) - (rdKey('ArrowLeft', 'KeyA') ? 1 : 0); S.held = up; if(S.wait > 0) S.wait--; if(S.big > 0) S.big--;
  if(S.on){ // along it, never off the end of it while it's going
    const stuck = S.free && S.x < RD.END; S.off += dir * (stuck ? RD.WALK : 1.6); if(dir) P.dir = dir; else if(stuck) P.dir = 1;
    if(stuck) S.off = Math.max(6 - RD.HALF, Math.min(RD.HALF - 6, S.off)); else if(Math.abs(S.off) > RD.HALF){ S.on = false; S.wait = 12; P.vx = dir * 1.6; P.vy = 0; P.y -= 2; P.grnd = false; return; }
    if(P.crouch) setCrouch(false); P.vx = dir * 1.6; P.vy = 0; P.grnd = true; P.on = 'g'; P.wet = false; if(dir){ if(++P.at >= 3){ P.at = 0; P.anim = (P.anim + 1) % 8; } } else P.anim = 0;
    if(tap){ if(S.free && !S.air && rdNow()){ if(S.u < RD.NEAR) rdKick(true); else S.big = RD.NEAR + 2; }           // (on the beat: it comes up with him)
      else { S.on = false; S.leap = {v: S.v}; P.vy = -7.6 + Math.min(0, S.vy); P.grnd = false; P.jumped = true; SND.sfx('jump'); } }
    if(S.on){ P.x = S.x + S.off * Math.cos(rdAng()) - 5; P.y = rdSurf(S.off) - P.h; } else { P.x += S.leap.v; P.y += P.vy; } P.vx = dir * 1.6; }
  else if(S.leap){ const l = S.leap; l.v += (S.v - l.v) * 0.12; P.vy = Math.min(P.vy + G, MAXFALL); P.x += l.v + dir * 1.1; P.y += P.vy; P.vx = l.v; if(dir) P.dir = dir; const o = P.x + 5 - S.x;
    if(P.vy > 0 && Math.abs(o) < RD.HALF + 5 && P.y + P.h >= rdSurf(o)) rdBoard(o); else if(P.y + P.h >= rdG(P.x + 5) - 1){ S.leap = null; S.offs++; S.wait = 0; P.y = rdY(P.x + 5) - P.h - 1; P.vy = 0; } }
  else { movePlayer(this); const o = P.x + 5 - S.x; if(!S.wait && Math.abs(o) < RD.HALF + 3 && P.vy >= 0 && P.y + P.h > rdSurf(o) - 3 && P.y + P.h < rdSurf(o) + 26) rdBoard(o); }
  // a trunk, and he wasn't over it
  if(S.on || S.leap) for(const g of RD_LOGS) if(P.x + P.w > g.x && P.x < g.x + g.w && P.y + P.h > g.y + 2 && P.y < g.y + g.h){ if(P.y + P.h < g.y + 9 && P.vy > 0){ P.y = g.y - P.h; P.vy = -4; continue; } S.past = g.x + RD.HALF + 50; S.knocks++; S.why.push('log ' + g.x + ' ' + Math.round(P.y + P.h - g.y)); S.boost = 0; P.x = g.x - P.w - 2; SND.sfx('drop'); burst(g.x, P.y + 10, '#8a6446', 10); rdThrow(-1.6, -3); S.moonV = -2; break; } }
function rdBoard(o){ const S = RD_S; S.on = true; S.leap = null; P.push = 0; P.runT = 0; if(P.slide) P.slide = 0; if(P.crouch) setCrouch(false); S.off = Math.max(6 - RD.HALF, Math.min(RD.HALF - 6, o)); P.vy = 0; P.grnd = true; S.thud = 2; SND.sfx('step'); }

const rdLate = () => { const bar = SND.bar(); if(bar === null) return 0; const d = bar - (RD_S.f / RD.T) % 1; return Math.max(-0.08, Math.min(0.08, (d - Math.round(d)) * RD.T)); };       // (a bar of the music's a blow, as in the level)
RDL.play = {
  start(){ Object.assign(F1_S, {three: 0, two: 0, lake: 0, epic: 0, turn: 0, four: 0, five: 0, six: 0}); rdReset(); },
  move: rdMove,
  tick(){ const S = RD_S, was = S.u; bootsTick(S, true, true); S.f += 1 + rdLate(); S.u = S.f % RD.T; if(S.jolt > 0) S.jolt--; if(S.u < was) rdBlow(); if(RD.T - S.u < 74 && Math.floor(S.u) % 24 === 0 && Math.floor(S.u) !== Math.floor(was)) SND.sfx('tell', {gain: 0.4});
    rdSlab(); if(S.free && !S.done) S.t++;
    // Moon, up at the front: whatever it does he does a moment after, and higher
    S.moonV += 0.35; S.moon += S.moonV; if(S.air && S.vy < -1 && S.moon >= 0) S.moonV = S.vy * 0.75; if(S.moon > 0){ S.moon = 0; if(S.moonV > 0) S.moonV = 0; }
    if(S.free && S.v > 2 && !S.air && frame % 3 === 0) burst(S.x - RD.HALF + Math.random() * 10, S.y - 1, '#b8b0a4', 1);
    if(!S.done && S.free && S.x > RD.END && S.v < 0.1){ S.done = 1; S.new = !rdBest() || S.t < rdBest(); if(S.new) SAVE.set('rideBest', S.t); } },
  camX(){ const S = RD_S, r = S.on || S.leap; S.lead += ((r && S.free ? VW * 0.2 + S.v * 9 : S.free ? 30 : 0) - S.lead) * 0.05; return (r ? S.x : P.x + 5) - VW / 2 + S.lead; },
  camY(){ const S = RD_S, r = S.on || S.leap, x = r ? S.x : P.x + 5; return (r ? Math.min(S.y, rdG(S.x)) : P.y + P.h) - VH * 0.6 + (r && S.free ? S.v * Math.sin(rdSlope(x)) * 11 + 14 : 0); },
  drawBackground: (cx, cy) => faBackground(cx, RD_BG + cy * 0.1),
  drawWorld(){ const S = RD_S, L = faLight(), F = (c, x, y, w, h) => { ctx.fillStyle = c; ctx.fillRect(Math.round(x), Math.round(y), w, h); }, see = x => x > camX - 80 && x < camX + VW + 80, j = S.jolt > 0 ? Math.round(Math.sin(S.jolt * 1.9) * S.jolt / 8) : 0; if(j) ctx.translate(0, j);
    for(const [x, t] of RD_SIGNS) if(Math.abs(x - camX - VW / 2) < VW){ const y = rdY(x) - 84, w = textW(t); ctx.fillStyle = FRM.bg + '0.55)'; ctx.fillRect(x - w / 2 - 4, y - 3, w + 8, 11); px(t, Math.round(x - w / 2), y, FRM.text); }
    for(const r of RD_ROCKS) if(see(r.x)) for(let i = 0; i < 11; i++){ const w = Math.round(Math.sqrt(1 - Math.pow(1 - (i + 1) / 12, 2)) * 12); F(L.stone[i < 2 ? 4 : i < 6 ? 3 : 2], r.x - w, r.y - 11 + i, w * 2, 1); F(L.stone[1], r.x + w - 3, r.y - 11 + i, 3, 1); }
    for(let i = Math.floor((camX - 10) / 27); i * 27 < camX + VW + 10; i++){ const x = Math.round(i * 27 + hash2(i, 3) * 20), k = S.u / 22, n = hash2(i, 5) < 0.3 ? 3 : 2; F(L.stone[3], x, rdY(x) - n + 1 - (k < 1 && S.blows ? (5 + hash2(i, 7) * 9) * 4 * k * (1 - k) : 0), n + 1, n); }
    for(const g of RD_LOGS) if(see(g.x)){ const y = g.y + g.h - 3, b = rdY(g.x + 6) + 2; for(let i = y; i < b; i++){ const w = 3 + Math.max(0, i - b + 7); F(L.wood[1], g.x + 6 - w, i, w * 2, 1); F(L.wood[2], g.x + 6 - w, i, 2, 1); } }          // (what it's propped on, at the far side of the path)
    // the slab, and Moon on the front of it
    const a = rdAng(), y = rdSurf(0), wob = S.on && !S.free && RD.T - S.u < 40 ? frame >> 1 & 1 : 0; if(S.air) F('rgba(12,28,34,0.4)', S.x - 36, rdY(S.x), 72, 2);
    ctx.save(); ctx.translate(Math.round(S.x) + wob, Math.round(y + S.thud * 0.4)); ctx.rotate(a); const n = RD.HALF; F(L.stone[2], -n, 0, n * 2, RD.TH); F(L.stone[3], -n, 0, n * 2, 4); F(L.stone[4], -n, 0, n * 2, 1); F(L.stone[1], -n, RD.TH - 2, n * 2, 2); for(let i = 0; i < 9; i++) F(L.stone[1], -n + 5 + i * 10 + hash2(i, 9) * 4, 3, 1, 5); for(let i = 0; i < 6; i++) F(L.turf[1], -n + 2 + i * 14, -1, 4 + i % 3 * 2, 2); ctx.restore();
    const mo = n - 9, m = litSprite(MOON_SPR[0], null), dig = S.free && !S.on && !S.leap && S.v > 0 ? -3 : S.v * 0.5; for(let r = 0; r < m.height; r++) ctx.drawImage(m, 0, r, m.width, 1, Math.round(S.x + mo * Math.cos(a) - m.width / 2 + dig * (1 - r / m.height)), Math.round(rdSurf(mo) - m.height + 1 + S.moon) + r, m.width, 1); },
  drawWorldFront(){ const L = faLight(), F = (c, x, y, w, h) => { ctx.fillStyle = c; ctx.fillRect(x, y, w, h); }; bootsDraw(RD_S);
    for(const g of RD_LOGS) if(g.x > camX - 40 && g.x < camX + VW + 40){ for(let y = 0; y < g.h; y++){ const w = Math.round(Math.sqrt(1 - Math.pow((y + 0.5) / g.h * 2 - 1, 2)) * 7); F(L.wood[y < 4 ? 2 : y < 9 ? 1 : 0], g.x + 6 - w, g.y + y, w * 2, 1); } F(L.wood[2], g.x + 4, g.y + 5, 4, 3); F(L.wood[0], g.x + 5, g.y + 6, 2, 1); F(L.turf[1], g.x + 1, g.y, 9, 2); } },
  drawHUD(){ const S = RD_S, T = t => (t / 60).toFixed(1); if(S.done){ const t = `DOWN IN ${T(S.t)} SECONDS. BEST ${T(rdBest())}. KNOCKS ${S.knocks}`; ctx.fillStyle = FRM.bg + '0.6)'; ctx.fillRect(4, VH - 14, textW(t) + 6, 10); px(t, 7, VH - 11, FRM.text); } if(!TOUCH) px('R  AGAIN', 6, 6, FRM.text); },
  key(e){ if(!e.repeat && e.code === 'KeyR') rideGo(); },
};
RDL.lit = () => faLit('lit', -999, -999); RDL.musicNow = () => RD_S.free ? 'down' : 'top';
function rdPaint(T, x0, y0, x1, y1){ const L = faLight(); for(let x = x0; x < x1; x++){ const g = rdY(x), deep = 4 + hash2(x >> 1, 61) * 4; for(let y = Math.max(y0, g); y < y1; y++){ const d = y - g; T.set(x, y, d < 1 ? L.turf[0] : d < 3 ? L.turf[1] : d < deep ? L.turf[2] : d < deep + 2 ? L.turf[3] : L.earth[hash2(x >> 2, y >> 1) < 0.12 ? 2 : 1]); } } }
// as the skim test is: only in the list of levels while it's being played
const RD_LEVEL = {L: RDL, num: 6, name: 'THE RIDE', hint: '', song: 'ridge', light: LAKE, from: {...RDL.spawn}, build(){ this.terrain = tiledTerrain(RDL, rdPaint, 64); }};
function rideGo(){ if(!LEVELS.includes(RD_LEVEL)) LEVELS.push(RD_LEVEL); testRun = true; beginLevel(LEVELS.indexOf(RD_LEVEL)); }
function rideGone(){ const i = LEVELS.indexOf(RD_LEVEL); if(i >= 0) LEVELS.splice(i, 1); }

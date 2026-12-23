// ═══ Level 2: Grass, the rough version (LEVEL_02.md) ═══
// The grass hides his son, gives him back, and then hits him. It comes up at sunset out of level 1's darkness, in the same place, and carries on over
// the same ground (level-02-land.js), so it's level 1's world, F1, with S.two counting: 0 in level 1; in level 2, frames since it began.
// Scott: "can we leave this level in blackness, the fade up in sunset? We could continue level 2 directly from this location couldn't we?"
//   1 hilltop     Barnes has stood there all day (never explained). Two far notes. Moon hops down, tries to be noticed, and goes; the player sees, Barnes doesn't
//   2 without him a small patch of grass, lighter and stiffer than the rest, strikes him on the way down: that's what the colour means. Scott: "the player
//                 learns the lesson too late". Then the eye-plant's by the path. Barnes can poke it, and there's nobody to press the button. Its door's beyond the tall grass
//   3 the grass   Moon's in it, playing his flute. Come near and he's off, twice; the second time it's back the way Barnes came
//   4 given back  the grass opens round him by itself. Barnes's hand goes out, as it did twice for the ship, and gets there
//   5 together    nothing wrong at all. Crumbs, and winged seeds spinning down
//   6 one Moon    these eye-plants spring up again, so to hold a door open he has to stay on the button, and Barnes has to go on without him.
//                 A door to learn it on; then the hollow, with three doors and three buttons, and only one of him
//   7 the field   Scott: "show Barnes a field of the stuff, with no obvious way through. The puzzle will then be how he gets passed (finding an alternative
//                 route)." An eye-plant on a bare island in it. The way's underneath, behind the ordinary grass he hopped over; up a hole to the island;
//                 and Moon's left there, holding the last door, alone in the middle of it. It never touches him
//   8 out         he looks back at it, and it's perfectly still
// Decided (Scott, 2026-12-23): the grass always spares Moon, and it's never explained; the first strike can be avoided, just; Barnes's hand gets there.
//   S.found  he's back    S.give  frames of 4    S.struck  the grass has struck    S.out  frames of 8
const L2 = {X: 7823, WALL: 7700, BLACK: 40, UP: 210, CARD: 150, CALL: 326, GO: 350, UPAT: 726, FREE: 786, LOOK: 170, BACK: 12985, wall: {x: 7690, y: -999, w: 10, h: 900, t: 'g'}};
F1.colliders.push(L2.wall);                                                 // (he can't walk back into the morning)
const l2On = () => CUR && CUR.L === F1 && CUR.num === 2;
const l2Near = (x, r = 0) => x > camX - 20 - r && x < camX + VW + 20 + r;
const l2Noise = i => 0.12 + 1.1 * i * i;

// ── the tall grass ──
// what else moves it: Moon in it (a shiver where he plays, a wake where he runs), and at the last, itself, opening to let him go
function l2Push(x){ const S = F1_S, M = S.moon, d = x - M.x, a = Math.abs(d); if(M.mode === 'join' && M.y < FI.TOP + 4 && M.x > FI.A[0]) return a < 20 ? Math.sign(d) * 0.9 * (1 - a / 20) : 0;     // (it parts for him)
  if(S.found && !S.give) return 0;
  if(M.mode === 'given') return a < 34 ? (Math.sign(d) || 1) * 1.15 * TK.ease(M.t / 34) * (1 - TK.ease((S.give - 170) / 40)) * (1 - a / 60) : 0;
  if(M.mode === 'dart') return a < 26 ? Math.sin(frame * 0.9 + x) * 0.5 * (1 - a / 26) - S.way * 0.5 * (1 - a / 26) : 0;
  if(M.mode === 'grass') return a < 15 ? Math.sin(frame * 0.7 + x * 0.8) * (S.note > 0 ? 0.42 : 0.05) * (1 - a / 15) : 0;
  return 0; }
const F2_GRASS = [...F2.meadows, ...F3.meadows].map(m => grSow({...m, gy: m.top ? () => m.top : f1y, tall: 8, tell: () => SND.sfx('tell'), push: l2Push}));
function l2Grass(){ const S = F1_S; let duck = 0;
  for(const m of F2_GRASS){ if(!l2Near(m.x0, 0) && !l2Near(m.x1, 0) && !(m.x0 < camX && m.x1 > camX)) continue; grTick(m);
    if(m.strikes) for(const p of m.patches){ const d = p.x - l1Mid();
      if(p.t && p.t < GR.tell + 20 || !p.t && !p.spent && !p.cool && (p.roam ? Math.abs(d) < 24 && Math.abs(P.y + P.h - m.top) < 30 : p.wild ? Math.abs(d) < p.half + 34 : d > 0 && d < 34)) duck = 1;            // Moon knows, a moment before it stirs
      if(p.t === GR.tell + 2){ S.struck = S.found; SND.sfx('slither'); if(LG_S.win === CAP.window) S.hits++; } } }
  S.cower += (duck - S.cower) * (duck ? 0.22 : 0.05); if(S.cower < 0.01) S.cower = 0; }
// a knock: the cap from the Playground's Lost Ground (no more than 48 pixels, and nothing for a second and a half after). On slopes there's no ledge to keep him on
function l2Knock(){ const G = LG_S; if(G.win > 0) G.win--; if(GM_STATE.flash > 0) GM_STATE.flash--; G.pend = null; if(G.shove){ G.shove.t++; if(G.shove.t > 2 && P.grnd && P.push === 0 && P.vx * G.shove.away < 0.08) G.shove = null; } }

// ── Moon ── (field-kit.js runs these; each gives his lean)
F1_C.moonDoes = {
  // on the pack, up at the two far notes: then down in front of his father, a look up at him, a hop; and off down the hill. Once, he looks back
  slip(M, px0, py0){ const E = TK.ease, t = M.t, x0 = L2.X + 17, g = x => f1y(x) - 1;
    if(t < 40){ M.x = px0; M.y = py0 - 7 * E(t / 24); return 3; }
    if(t < 60){ const k = (t - 40) / 20; M.x = px0 + (x0 - px0) * k; M.y = py0 - 7 + (g(x0) - py0 + 7) * k - Math.sin(k * Math.PI) * 9; return 2; }
    if(t < 150){ M.x = x0; const h = t > 84 && t < 100 ? (t - 84) / 16 : t > 104 && t < 120 ? (t - 104) / 16 : 0; M.y = g(x0) - Math.sin(h * Math.PI) * 8; if(t === 86) SND.sfx('moonNear', {gain: 0.5}); return t < 140 ? -3 : 3; }
    const u = t - 150, stop = L2.X + 128; if(u < 92){ M.x = x0 + (stop - x0) * E(u / 92); M.y = g(M.x) - Math.abs(Math.sin(u / 5)) * 3; return 3; }
    if(u < 140){ M.x = stop; M.y = g(stop); return u < 128 ? -3 : 3; }
    M.x += Math.min(2.6, (u - 140) * 0.08); M.y = g(M.x) - Math.abs(Math.sin(u / 4)) * 3; if(M.x > 8150) l2Hide(0); return 3; },
  // in the tall grass: always looking right, playing his tune
  grass(M){ const S = F1_S, x = F2.spots[S.spot]; M.x = x; M.y = f1y(x) - 2 + Math.sin(frame / 25) * 0.6; const d = Math.hypot(l1Mid() - x, P.y + P.h - f1y(x)), last = S.spot === F2.spots.length - 1;
    if(--S.flute <= 0){ const near = Math.max(0, 1 - d / 700); SND.sfx('moonNear', {gain: l2Noise(near)}); S.flute = 170 - 70 * near; S.note = 46; }
    if(P.grnd && S.two > L2.FREE) if(!last && d < 58){ S.spot++; S.way = Math.sign(F2.spots[S.spot] - x); SND.sfx('moonYes'); F1K.moon('dart'); } else if(last && d < 30){ S.give = 1; F1K.moon('given'); }
    return 3; },
  // a giggle, and he's somewhere else
  dart(M){ const S = F1_S, to = F2.spots[S.spot], v = Math.min(3.5, 0.8 + M.t * 0.15), d = to - M.x; if(Math.abs(d) <= v) l2Hide(S.spot, 50); else M.x += Math.sign(d) * v; M.y = f1y(M.x) - 2 - Math.abs(Math.sin(M.t / 4)) * 2; return Math.sign(d) * 4; },
  // the grass has opened. He's looking right; then he sees his father, and goes to his hand
  given(M, px0, py0){ const S = F1_S, E = TK.ease, t = M.t, f = P.dir, hx = l1Mid() + f * 13, hy = P.y + 12, g = f1y(M.fx) - 2;
    if(t < 96){ M.x = M.fx; M.y = g; return t < 58 ? 3 : -f * 3; }
    if(t < 122){ const k = E((t - 96) / 26); M.x = M.fx + (hx - M.fx) * k; M.y = g + (hy - g) * k - Math.sin(k * Math.PI) * 7; return -f * 2; }
    if(t < 164){ M.x = hx + Math.sin(t / 5) * 0.8; M.y = hy; return -f * 3; }
    M.bud = {}; S.found = true; F1K.moon('joy'); return 0; },
  // sat on a button, keeping a door open: small bounces, looking after his father. Another button bared, and he's off to it; no longer needed, he comes
  sit(M){ const b = M.bud, d = l1Mid() - b.x, next = F1_C.buds.find(o => o !== b && o.hold && o.ask && !o.pressed); M.x = b.x; M.y = b.g - 5 - Math.max(0, Math.sin(M.t / 9)) * (M.t % 170 < 57 ? 3 : 0);
    if(M.t % 170 === 90) SND.sfx('moonNear', {gain: Math.max(0.08, 0.4 - Math.abs(d) / 900)});
    if(next || b.done && P.grnd && l1Mid() > b.done && P.y > (b.under || 0)){ l2Up(b); SND.sfx('moonYes'); M.to = next || null; F1K.moon(next ? 'hop' : 'join'); } return Math.sign(d) * 3; },
  hop(M){ const b = M.to, d = b.x - M.x, v = Math.min(3.2, 0.6 + M.t * 0.12), k = Math.max(0, 1 - Math.abs(d) / 60), way = l2Way(M) - 2, high = b.g < f1y(b.x) - 20;               // along the ground, and up to it
    const q = F1Q.games.find(q => q.bud === b); q.down = Math.min(q.down, 200);                                                                                // (it stays down till he's there: or both ends of the passage could be shut)
    M.x += Math.sign(d) * Math.min(v, Math.abs(d)); const y = high ? way + (b.g - 7 - way) * TK.ease(k) : way - Math.abs(Math.sin(M.t / 4)) * 3; M.y += Math.max(-7, Math.min(7, y - M.y));
    if(Math.abs(d) < 2 && Math.abs(M.y - b.g) < 12){ M.bud = b; F1K.moon('press'); } return Math.sign(d) * 4; },
  join(M, px0, py0){ const d = px0 - M.x, v = Math.min(3.8, 0.6 + M.t * 0.12), way = l2Way(M) - 2 - Math.abs(Math.sin(M.t / 4)) * 3; M.x += Math.sign(d) * Math.min(v, Math.abs(d)); M.y += Math.max(-6, Math.min(6, (Math.abs(d) < 24 ? py0 : way) - M.y));
    if(Math.abs(d) < 14){ M.bud = {}; F1K.moon('joy'); } return Math.sign(d) * 4; },
};
// a button he's got off: the plant gets up again (its door follows: field-kit.js)
function l2Up(b){ const q = F1Q.games.find(q => q.bud === b); b.pressed = b.ask = b.bare = false; b.held = true; b.lit = 0; q.down = 0; SND.sfx('budPeek'); }
// the last door's a long way from its button: the first time, the view goes to see it open, and comes back
const L2_FAR = [[7, HO.D3, HO.G], [8, FI.GATE - 30, FI.FLOOR], [9, FI.IN, FI.FLOOR]];
function l2Glance(){ const S = F1_S; const low = P.y > 636; if(F1_C.gates[9].k > 0.1 || low && l1Mid() > FI.A[0] + 14 && l1Mid() < FI.END) S.open = true; if(low && P.grnd && l1Mid() > 12196 && l1Mid() < FI.IN) S.saw = true; S.cover += ((S.open ? 0 : 1) - S.cover) * 0.07;
  if(!S.glance) for(const f of L2_FAR) if(F1_C.buds[f[0]].pressed && !S.seen.includes(f)){ S.seen.push(f); S.glance = 1; S.look2 = f; }
  if(S.glance){ S.glance++; l2Hold(); if(S.glance >= L2.LOOK) S.glance = 0; } }
// the ground under Moon as he runs: the top of the field, if that's where he is
const l2Way = M => M.y < FI.TOP + 4 && M.x > FI.A[0] && M.x < FI.END ? FI.TOP : f1y(M.x);
// wading: in that grass he can barely move, or jump. It's thick; and it sends him back faster than he can get on. Never more than the cap, never without the window
const l2In = () => P.y + P.h > FI.TOP - 24 && P.y + P.h <= FI.TOP + 2 && [FI.W, FI.E].some(([a, b]) => l1Mid() > a && l1Mid() < b);
// (and the shove never takes him off the bank he's on: down there is the way in, and he should find it, not be thrown into it)
function l2Wade(){ if(P.grnd){ const s = Math.abs(P.y + P.h - FI.TOP) < 2 && [FI.A, FI.B].find(s => P.x + P.w > s[0] && P.x < s[0] + s[2]); LG_S.support = s ? {a: s[0], b: s[0] + s[2], top: FI.TOP} : null; }
  if(!l2In() || P.push > 0 || LG_S.shove) return; P.vx = Math.max(-0.36, Math.min(0.36, P.vx)); if(P.vy < -3.4) P.vy = -3.4; }
// from outside there's nothing to say how far it goes: behind the roots it's earth, like the rest, till they open. (The ground's own painter, told the ground's higher than it is)
const l2Earths = [];                                                       // (one for each light it's seen in)
function l2Cover(){ const S = F1_S, x0 = FI.IN + 12, x1 = FI.END - 2, y0 = 640, h = 74; if(S.cover < 0.01 || camX + VW < x0) return;
  if(!l2Earths[FA.i]){ const T = new Pix(x1 - x0, h), keep = F1_Y.slice(x0 - 20, x1 + 20); F1_Y.fill(590, x0 - 20, x1 + 20); const put = T.set.bind(T); faPaint({set: (x, y, c) => { x = Math.round(x) - x0; y = Math.round(y) - y0; if(x >= 0 && y >= 0 && x < x1 - x0 && y < h) put(x, y, c); }}, x0, y0, x1, y0 + h); F1_Y.set(keep, x0 - 20);
    T.done(); const g = T.cv.getContext('2d'); g.globalCompositeOperation = 'destination-in'; let f = g.createLinearGradient(0, 0, 0, h); f.addColorStop(0, '#000'); f.addColorStop(0.7, '#000'); f.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = f; g.fillRect(0, 0, x1 - x0, h);
    f = g.createLinearGradient(0, 0, 18, 0); f.addColorStop(0, 'rgba(0,0,0,0)'); f.addColorStop(1, '#000'); g.fillStyle = f; g.fillRect(0, 0, x1 - x0, h); l2Earths[FA.i] = T.cv; }
  ctx.save(); ctx.globalAlpha = S.cover; ctx.drawImage(l2Earths[FA.i], x0, y0); ctx.restore(); }
// under the field: dark earth, a few roots hanging in it, and the light coming down the hole
function l2Under(){ const x0 = Math.max(FI.A[0] + 2, Math.floor(camX)), x1 = Math.min(FI.END - 3, Math.ceil(camX + VW)); for(let x = x0; x < x1; x++){ const g = f1y(x), h = Math.abs(x - FI.HOLE), top = h < 20 ? FI.TOP + 3 : 638;
    ctx.fillStyle = '#1c120f'; ctx.fillRect(x, top, 1, g - top + 1); ctx.fillStyle = '#2c1c15'; ctx.fillRect(x, g - 9 - Math.round(hash2(x >> 3, 21) * 5), 1, 14); const mouth = Math.min(x - FI.A[0], FI.END - x); if(mouth < 34){ ctx.globalAlpha = 0.35 * (1 - mouth / 34); ctx.fillStyle = faLight().pale[0]; ctx.fillRect(x, top, 1, g - top); ctx.globalAlpha = 1; }
    if(h < 26){ ctx.globalAlpha = 0.34 * (1 - h / 26); ctx.fillStyle = faLight().pale[1]; ctx.fillRect(x, top, 1, g - top); ctx.globalAlpha = 1; }
    if(hash2(x, 33) < 0.07 && h > 24){ const l = 4 + hash2(x, 5) * 11; ctx.fillStyle = COL.wood[2]; for(let i = 0; i < l; i++) ctx.fillRect(x + Math.round(Math.sin(i / 3 + x) * 1.2), 640 + i, 1, 1); } } }
const l2Eye = t => t && t < L2.LOOK ? TK.ease(t / 40) * (1 - TK.ease((t - L2.LOOK + 40) / 40)) : 0;
// the level card: its name over the opening view, held still (Visual Dictionary: Level card; tried first in the Frame Room)
function l2Card(t){ FR_CARD.num = 'LEVEL ' + CUR.num; FR_CARD.name = CUR.name; frCard(t); }
function l2Hide(i, wait = 30){ const S = F1_S; S.spot = i; S.flute = wait; F1K.moon('grass'); S.moon.x = F2.spots[i]; S.moon.y = f1y(S.moon.x) - 2; }
function l2Give(){ const S = F1_S; if(!S.give || S.free2) return; const t = ++S.give; l2Hold(); if(t > 4 && t < 160) P.dir = Math.sign(S.moon.fx - l1Mid()) || 1;
  if(t === 60) SND.sfx('view'); S.arm = t > 62 && t < 166 ? Math.min(1, S.arm + 0.05) : Math.max(0, S.arm - 0.08); if(t > 190){ S.free2 = true; S.arm = 0; } }
function l2Skip(){ const S = F1_S; if(S.seenGo && S.two > L2.UP && S.two < L2.UPAT){ S.two = L2.UPAT; l2Hide(0); } }                       // (seen once, a jump skips it)
function l2Hold(){ toastT = 0; for(const q in K) K[q] = false; if(typeof setTouchCrouch === 'function') setTouchCrouch(false); }

// ── winged seeds (Airborne, met here first, and harmless): they spin down, and turn a little towards him ──
function l2Keys(){ const S = F1_S, m = l1Mid(), on = S.free2 && !S.struck && m > 9230 && m < 10740; if(on && S.keys.length < 5 && frame % 48 === 0) S.keys.push({x: m - 60 + Math.random() * 230, y: camY - 8, vx: 0, t: Math.random() * 60, down: 0});
  for(const k of S.keys){ if(k.down){ k.down++; continue; } k.t++; k.vx += (Math.max(-1, Math.min(1, (m - k.x) / 60)) * 0.35 - k.vx) * 0.02; k.x += k.vx + Math.sin(k.t / 16) * 0.3; k.y += 0.55; if(k.y > f1y(k.x) - 2){ k.y = f1y(k.x) - 2; k.down = 1; } }
  S.keys = S.keys.filter(k => k.down < 200 && Math.abs(k.x - m) < 420); }
function l2KeysDraw(){ const L = faLight(); for(const k of F1_S.keys){ const a = k.down ? 0.4 : k.t * 0.45, w = Math.cos(a) * 5, x = Math.round(k.x), y = Math.round(k.y); ctx.globalAlpha = k.down > 150 ? (200 - k.down) / 50 : 1;
    for(const s of [-1, 1]) for(let i = 1; i <= Math.abs(w); i++) fpDot(i > Math.abs(w) - 2 ? L.pale[1] : L.pale[0], x + Math.sign(w) * s * i, y - 1 - (i > 2 ? 1 : 0) + (s * Math.sign(w) > 0 ? 0 : Math.round(Math.sin(a)))); fpDot(L.wood[1], x, y - 1, 1, 2); } ctx.globalAlpha = 1; }

// ── the end ── over the last crest he stops, and looks back at a meadow that did nothing
function l2Out(){ const S = F1_S; if(!S.out){ if(l1Mid() < L2.BACK || !P.grnd) return; S.out = 1; S.evx = camX; } const t = ++S.out; l2Hold(); if(t === 34) P.dir = -1; if(t === 236) P.dir = 1;
  if(t >= 280) duskGo(); }                                                    // and straight on into level 3, with no cut: the light's been going since the field (level-03-dusk.js)

// the arrow, for a player who's stood still eight seconds: never while Moon's missing
function l2Guide(){ const S = F1_S, B = F1_C.buds, m = l1Mid();
  if(m > 12010 && m < FI.GATE && !B[8].pressed && S.free2){ if(B[9].pressed || S.open) return null;                                              // the field. First, sent back again and again: look down there
    if(!S.saw) return S.hits > 6 && m > 12180 ? {x: 12236, y: 640} : null; return S.idle > 900 && P.y + P.h > 600 ? {x: 12133, y: 552} : null; }        // then, stood a long while, having seen the roots: the first stone up. No more than that
  if(S.idle < 480 || !S.free2 || S.out) return null; const b = !B[3].pressed ? B[3] : m < 10986 && m > 10700 && !B[4].pressed ? B[4] : null;
  if(!b && m > 11300 && m < HO.D3) return null; return b ? {x: b.x, y: b.g - 30} : {x: m + 90, y: f1y(m + 90) - 30}; }

{ const play = F1.play, start = play.start, tick = play.tick, key = play.key, cam = play.camera, hud = play.drawHUD, world = play.drawWorld, front = play.drawWorldFront, fg = play.drawFG, guide = F1.guide, pose = F1.pose, now = F1.musicNow;
  play.start = function(){ start.call(this); const S = F1_S, two = l2On(); S.two = two ? 1 : 0; L2.wall.y = two ? 0 : -999; Object.assign(S, {found: false, free2: false, give: 0, spot: 0, way: 1, struck: false, hits: 0, out: 0, glance: 0, seen: [], look2: L2_FAR[0], lead: 0, open: false, cover: 1, saw: false, keys: [], seenGo: false});
    for(const m of F2_GRASS) for(const p of m.patches) Object.assign(p, {t: 0, spent: false, cool: 0}); if(!two) return;
    Object.assign(LG_S, {win: 0, shove: null, support: null, earned: 0, rescue: 0, pend: null}); GM_STATE.flash = 0; S.seenGo = !!SAVE.get('sawMoonGo', 0);
    Object.assign(S, {take: 1, show: 4, settled: 0.5, look: -1, walked: true, jumped: true, crawled: true});                                     // all that's behind him
    Object.assign(F1E.R, {on: false, gone: 1, free: true, x: 8180}); F1E.E.clock = 1e6; for(const s of F1_STIRS) s.t = 99; for(const m of F1_HEAPS) m.k = 1; for(const c of F1_C.crumbs) c.got = c.x < L2.X; };
  play.tick = function(){ const S = F1_S; if(S.two){ S.two++; l2Grass(); } tick.call(this); if(!S.two) return;
    if(S.two < L2.FREE){ if(TOUCH && K.Space) l2Skip(); l2Hold(); if(S.two === L2.CALL) SND.sfx('call'); if(S.two === L2.GO) F1K.moon('slip'); if(S.two === L2.UPAT + 14) P.dir = -1; if(S.two === L2.UPAT + 40) P.dir = 1; }   // his head comes up; the pack's light; he looks round
    if(S.two === L2.FREE){ SAVE.set('sawMoonGo', 1); if(S.moon.mode !== 'grass') l2Hide(0); }
    if(S.saw && !S.open) for(const f of F1_C.flowers) if(f.x > 12090 && f.x < 12180) f.turn += (-6 - f.turn) * 0.16;                                    // (he's seen the roots: these two stop watching him, and look back, at what opens them)
    l2Knock(); l2Give(); l2Glance(); l2Keys(); l2Out(); };
  play.beforeStep = () => { if(F1_S.two){ l2Wade(); lgBeforeStep(); } };
  play.key = function(e){ const S = F1_S; if(!S.two) return key.call(this, e); if(e.code === 'KeyL') key.call(this, e);
    if(!e.repeat && (e.code === 'Space' || e.code === 'Enter')) l2Skip(); };
  play.camera = function(){ const S = F1_S; if(!S.two) return cam.call(this); const k = TK.ease((S.two - L2.FREE) / 120);                       // from exactly where level 1 left it, to his shoulder
    if(S.out){ S.evx += (L2.BACK - 290 - S.evx) * 0.03; camX = S.evx; return; }
    const from = FE.CAM - viewSpare(); camX = from + (Math.min(WW - VW, Math.max(L2.WALL - 60 - viewSpare(), l1Mid() - VW / 2)) - from) * k; camY += (f1y(L2.X) - 160 - camY) * (1 - k);
    const e = l2Eye(S.glance); if(e > 0){ camX += (S.look2[1] - VW * 0.6 - camX) * e; camY += (S.look2[2] - 150 - camY) * e; }
    S.lead += ((l1Mid() > 12200 && l1Mid() < FI.W[1] && P.y + P.h < FI.TOP + 8 ? 64 : 0) - S.lead) * 0.04; camX += S.lead; };                                       // (at the field's edge, far enough on to see the island)
  play.drawWorld = function(){ const here = F1_S.two || F1_S.fresh; if(here && camX + VW > FI.A[0]) l2Under(); world.call(this); if(here) l2Cover(); if(F1_S.two || F1_S.three) faInLight(() => { for(const m of F2_GRASS) grBlades(m, false); }); };
  play.drawWorldFront = function(){ front.call(this); if(!F1_S.two && !F1_S.three) return; faInLight(() => { for(const m of F2_GRASS) grBlades(m, true); }); if(F1_S.two) l2KeysDraw(); gmFlashDraw(); };
  play.drawFG = function(cx, cy){ fg.call(this, cx, cy); const k = (F1_S.two || F1_S.fresh) && !(F1_S.dusk > 0 && FA.i === 2) ? TK.ease((l1Mid() - 12040) / 800) : 0; if(k > 0){ ctx.save(); ctx.globalCompositeOperation = 'multiply'; ctx.globalAlpha = 0.5 * k; ctx.fillStyle = '#6a62a8'; ctx.fillRect(0, 0, VW, VH); ctx.restore(); } };   // the light's going
  F1.guide = () => F1_S.two ? l2Guide() : guide();
  F1.musicNow = () => { const S = F1_S; return !S.two ? now() : S.two < L2.FREE ? 'gone' : !S.found ? 'under' : !S.struck ? 'walk' : S.out ? 'trail' : 'trail2'; };        // (level 1's, lent: its own comes later)
  F1.pose = () => F1_S.two && F1_S.two < L2.UPAT ? 'b_idle' : pose();
  play.drawHUD = function(){ const S = F1_S, t = S.two; if(!t) return hud.apply(this, arguments);
    const a = 1 - TK.ease((t - L2.BLACK) / (L2.UP - L2.BLACK)); if(a > 0){ ctx.globalAlpha = a; ctx.fillStyle = '#000'; ctx.fillRect(0, 0, VW, VH); ctx.globalAlpha = 1; }
    if(t > L2.CARD && t < L2.CARD + 200) l2Card(t - L2.CARD);
    else if(S.seenGo && t > L2.UP && t < L2.UPAT) pxc(TOUCH ? 'JUMP TO SKIP' : 'SPACE TO SKIP', VH - 11, FRM.help); };
  play.hidePauseBtn = () => F1_S.end === 3 || F1_S.two > 0 && F1_S.two < L2.UP; }

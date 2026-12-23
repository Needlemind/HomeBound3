// ═══ Level 2: Field 2, the rough version (LEVEL_02.md) ═══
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
//   7 the strike  near the end, once: the same grass leans as it did in level 1. Moon's down behind Barnes before it moves. It snaps
//                 flat, and knocks him back. Scott: "Save it so that it only happens once, near the end of this level."
//   8 out         he looks back at it, and it's perfectly still
// Decided (Scott, 2026-12-23): the grass always spares Moon, and it's never explained; the first strike can be avoided, just; Barnes's hand gets there.
//   S.found  he's back    S.give  frames of 4    S.struck  the grass has struck    S.out  frames of 8
const L2 = {X: 7823, WALL: 7700, BLACK: 40, UP: 210, CARD: 150, CALL: 326, GO: 350, UPAT: 726, FREE: 786, LOOK: 170, BACK: 12795, wall: {x: 7690, y: -999, w: 10, h: 900, t: 'g'}};
F1.colliders.push(L2.wall);                                                 // (he can't walk back into the morning)
const l2On = () => CUR && CUR.L === F1 && CUR.num === 2;
const l2Near = (x, r = 0) => x > camX - 20 - r && x < camX + VW + 20 + r;
const l2Noise = i => 0.12 + 1.1 * i * i;

// ── the tall grass ──
// what else moves it: Moon in it (a shiver where he plays, a wake where he runs), and at the last, itself, opening to let him go
function l2Push(x){ const S = F1_S, M = S.moon; if(S.found && !S.give) return 0; const d = x - M.x, a = Math.abs(d);
  if(M.mode === 'given') return a < 34 ? (Math.sign(d) || 1) * 1.15 * TK.ease(M.t / 34) * (1 - TK.ease((S.give - 170) / 40)) * (1 - a / 60) : 0;
  if(M.mode === 'dart') return a < 26 ? Math.sin(frame * 0.9 + x) * 0.5 * (1 - a / 26) - S.way * 0.5 * (1 - a / 26) : 0;
  if(M.mode === 'grass') return a < 15 ? Math.sin(frame * 0.7 + x * 0.8) * (S.note > 0 ? 0.42 : 0.05) * (1 - a / 15) : 0;
  return 0; }
const F2_GRASS = F2.meadows.map(m => grSow({...m, gy: f1y, tall: 8, tell: () => SND.sfx('tell'), push: l2Push}));
function l2Grass(){ const S = F1_S; let duck = 0;
  for(const m of F2_GRASS){ if(!l2Near(m.x0, 0) && !l2Near(m.x1, 0) && !(m.x0 < camX && m.x1 > camX)) continue; grTick(m);
    if(m.strikes) for(const p of m.patches){ const d = p.x - l1Mid();
      if(p.t && p.t < GR.tell + 20 || !p.t && !p.spent && !p.cool && (p.wild ? Math.abs(d) < p.half + 34 : d > 0 && d < 34)) duck = 1;            // Moon knows, a moment before it stirs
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
    if(next || b.done && P.grnd && l1Mid() > b.done){ l2Up(b); SND.sfx('moonYes'); M.to = next || null; F1K.moon(next ? 'hop' : 'join'); } return Math.sign(d) * 3; },
  hop(M){ const b = M.to, d = b.x - M.x, v = Math.min(3.2, 0.6 + M.t * 0.12), k = Math.max(0, 1 - Math.abs(d) / 60), way = f1y(M.x) - 2, high = b.g < f1y(b.x) - 20;               // along the ground, and up to it
    const q = F1Q.games.find(q => q.bud === b); q.down = Math.min(q.down, 200);                                                                                // (it stays down till he's there: or both ends of the passage could be shut)
    M.x += Math.sign(d) * Math.min(v, Math.abs(d)); const y = high ? way + (b.g - 7 - way) * TK.ease(k) : way - Math.abs(Math.sin(M.t / 4)) * 3; M.y += Math.max(-7, Math.min(7, y - M.y));
    if(Math.abs(d) < 2 && Math.abs(M.y - b.g) < 12){ M.bud = b; F1K.moon('press'); } return Math.sign(d) * 4; },
  join(M, px0, py0){ const d = px0 - M.x, v = Math.min(3.8, 0.6 + M.t * 0.12), way = f1y(M.x) - 2 - Math.abs(Math.sin(M.t / 4)) * 3; M.x += Math.sign(d) * Math.min(v, Math.abs(d)); M.y += Math.max(-6, Math.min(6, (Math.abs(d) < 24 ? py0 : way) - M.y));
    if(Math.abs(d) < 14){ M.bud = {}; F1K.moon('joy'); } return Math.sign(d) * 4; },
};
// a button he's got off: the plant gets up again (its door follows: field-kit.js)
function l2Up(b){ const q = F1Q.games.find(q => q.bud === b); b.pressed = b.ask = b.bare = false; b.held = true; b.lit = 0; q.down = 0; SND.sfx('budPeek'); }
// the last door's a long way from its button: the first time, the view goes to see it open, and comes back
function l2Glance(){ const S = F1_S, c = F1_C.buds[7]; if(!S.glance && c.pressed) S.glance = 1; if(S.glance && S.glance < L2.LOOK){ S.glance++; l2Hold(); } }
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
  if(t > 280){ gameover = win = true; overAt = frame; P.vx = 0; } }

// the arrow, for a player who's stood still eight seconds: never while Moon's missing
function l2Guide(){ const S = F1_S, B = F1_C.buds, m = l1Mid(); if(S.idle < 480 || !S.free2 || S.out) return null; const b = !B[3].pressed ? B[3] : m < 10986 && m > 10700 && !B[4].pressed ? B[4] : null; if(!b && m > 11300 && m < HO.D3) return null; return b ? {x: b.x, y: b.g - 30} : {x: m + 90, y: f1y(m + 90) - 30}; }

{ const play = F1.play, start = play.start, tick = play.tick, key = play.key, cam = play.camera, hud = play.drawHUD, world = play.drawWorld, front = play.drawWorldFront, fg = play.drawFG, guide = F1.guide, pose = F1.pose, now = F1.musicNow;
  play.start = function(){ start.call(this); const S = F1_S, two = l2On(); S.two = two ? 1 : 0; L2.wall.y = two ? 0 : -999; Object.assign(S, {found: false, free2: false, give: 0, spot: 0, way: 1, struck: false, hits: 0, out: 0, glance: 0, keys: [], seenGo: false});
    for(const m of F2_GRASS) for(const p of m.patches) Object.assign(p, {t: 0, spent: false, cool: 0}); if(!two) return;
    Object.assign(LG_S, {win: 0, shove: null, support: null, earned: 0, rescue: 0, pend: null}); GM_STATE.flash = 0; S.seenGo = !!SAVE.get('sawMoonGo', 0);
    Object.assign(S, {take: 1, show: 4, settled: 0.5, look: -1, walked: true, jumped: true, crawled: true});                                     // all that's behind him
    Object.assign(F1E.R, {on: false, gone: 1, free: true, x: 8180}); F1E.E.clock = 1e6; for(const s of F1_STIRS) s.t = 99; for(const m of F1_HEAPS) m.k = 1; for(const c of F1_C.crumbs) c.got = c.x < L2.X; };
  play.tick = function(){ const S = F1_S; if(S.two){ S.two++; l2Grass(); } tick.call(this); if(!S.two) return;
    if(S.two < L2.FREE){ if(TOUCH && K.Space) l2Skip(); l2Hold(); if(S.two === L2.CALL) SND.sfx('call'); if(S.two === L2.GO) F1K.moon('slip'); if(S.two === L2.UPAT + 14) P.dir = -1; if(S.two === L2.UPAT + 40) P.dir = 1; }   // his head comes up; the pack's light; he looks round
    if(S.two === L2.FREE){ SAVE.set('sawMoonGo', 1); if(S.moon.mode !== 'grass') l2Hide(0); }
    l2Knock(); l2Give(); l2Glance(); l2Keys(); l2Out(); };
  play.beforeStep = () => { if(F1_S.two) lgBeforeStep(); };
  play.key = function(e){ const S = F1_S; if(!S.two) return key.call(this, e); if(e.code === 'KeyL') key.call(this, e);
    if(!e.repeat && (e.code === 'Space' || e.code === 'Enter')) l2Skip(); };
  play.camera = function(){ const S = F1_S; if(!S.two) return cam.call(this); const k = TK.ease((S.two - L2.FREE) / 120);                       // from exactly where level 1 left it, to his shoulder
    if(S.out){ S.evx += (L2.BACK - 282 - S.evx) * 0.03; camX = S.evx; return; }
    camX = FE.CAM + (Math.min(WW - VW, Math.max(L2.WALL - 60, l1Mid() - VW / 2)) - FE.CAM) * k; camY += (f1y(L2.X) - 160 - camY) * (1 - k);
    const e = l2Eye(S.glance); if(e > 0){ camX += (HO.D3 - VW * 0.6 - camX) * e; camY += (HO.G - 150 - camY) * e; } };
  play.drawWorld = function(){ world.call(this); if(F1_S.two) faInLight(() => { for(const m of F2_GRASS) grBlades(m, false); }); };
  play.drawWorldFront = function(){ front.call(this); if(!F1_S.two) return; faInLight(() => { for(const m of F2_GRASS) grBlades(m, true); }); l2KeysDraw(); gmFlashDraw('#e6ead6', 0.8); };
  play.drawFG = function(cx, cy){ fg.call(this, cx, cy); const k = F1_S.two ? TK.ease((l1Mid() - 12040) / 800) : 0; if(k > 0){ ctx.save(); ctx.globalCompositeOperation = 'multiply'; ctx.globalAlpha = 0.5 * k; ctx.fillStyle = '#6a62a8'; ctx.fillRect(0, 0, VW, VH); ctx.restore(); } };   // the light's going
  F1.guide = () => F1_S.two ? l2Guide() : guide();
  F1.musicNow = () => { const S = F1_S; return !S.two ? now() : S.two < L2.FREE ? 'gone' : !S.found ? 'under' : !S.struck ? 'walk' : S.out ? 'trail' : 'trail2'; };        // (level 1's, lent: its own comes later)
  F1.pose = () => F1_S.two && F1_S.two < L2.UPAT ? 'b_idle' : pose();
  play.drawHUD = function(){ const S = F1_S, t = S.two; if(!t) return hud.apply(this, arguments);
    const a = 1 - TK.ease((t - L2.BLACK) / (L2.UP - L2.BLACK)); if(a > 0){ ctx.globalAlpha = a; ctx.fillStyle = '#000'; ctx.fillRect(0, 0, VW, VH); ctx.globalAlpha = 1; }
    if(t > L2.CARD && t < L2.CARD + 200) l2Card(t - L2.CARD);
    else if(S.seenGo && t > L2.UP && t < L2.UPAT) pxc(TOUCH ? 'JUMP TO SKIP' : 'SPACE TO SKIP', VH - 11, FRM.help); };
  play.hidePauseBtn = () => F1_S.end === 3 || F1_S.two > 0 && F1_S.two < L2.UP; }

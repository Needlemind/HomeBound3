// ═══ Level 4: Lake, the rough version (LEVEL_04.md) ═══
// Morning, the same place, and no cut: the night's just gone by. It's level 1's world again, F1, with S.four counting: 0 in the other levels; in this one, frames
// since it began. After the sprint, a breath: still water, and working out how to get across it.
//   Moon     is looking for her. He calls to the water, and nothing answers, till the very end
//   Barnes   thinks they're playing. He's got his own reason to cross: bubbles, coming up where the Kestrel was dragged under
//   the player saw the night. So when something follows them under the water and brushes his legs, they'll think it's her. It's the weed
// THE WATER  shallow, he wades. Deep, he floats, and it carries him: short of two thirds over, back to the bank he left; past that, on to the far one. So it says no,
//   and never keeps him. Two of them only ever go his way (flow: 1). Petals on the top show which way it's going
// THE SKIM   (engine/player.js) is the way over, and how far he gets is how fast he came in. So each water's a question, and the answer's a run-up (level-04-land.js)
// THE WEED   never hurts him here, or stops him: it leans after him, brushes his legs, and slows him a little. In level 5 it takes hold
//   S.four  frames    S.dips  times he's ended up in deep water    S.skims  times he's skimmed    S.fol  what's following    S.over  frames of the end
const L4 = {CARD: 40, STONE: 250, CALL: 350, BACK: 455, FREE: 500, BLACK: 30, UP: 130, WALL: LK.SHORE - 540, TURN: 0.68, FLOW: 1.35, END: 460, wall: {x: LK.SHORE - 550, y: -999, w: 10, h: 900, t: 'g'}};
F1.colliders.push(L4.wall); for(const p of F4.pads) F1.colliders.push(p);
const l4On = () => CUR && CUR.L === F1 && CUR.num === 4;
const L4_END = F4.marks.far + 74, L4_NOTES = [62, 64, 66, 69, 71, 74, 76, 78, 81, 83, 86, 88, 90];
const L4_WET = (() => { const out = []; let a = -1; for(let x = LK.SHORE; x <= F1.w; x++){ const wet = x < F1.w && F1_Y[x] > LK.Y; if(wet && a < 0) a = x; if(!wet && a >= 0){ out.push([a, x]); a = -1; } } return out; })();       // every stretch of it, shallow or deep
const l4Water = x => F4.waters.find(w => x > w.a && x < w.b);
const l4Flow = x => { const w = l4Water(x); if(!w) return 0; const u = (x - w.a) / (w.b - w.a), edge = l3Clamp(Math.min(x - w.a, w.b - x) / 40 + 0.25); return edge * (w.flow > 0 || u > L4.TURN ? L4.FLOW : -L4.FLOW); };
const l4See = (x, r = 30) => x > camX - r && x < camX + VW + r;

// ── over from the night ── no cut (a fade means time's passed, and the night has shown it). He's where he was, and Moon, and the view, and the light
function l4Go(){ const S = F1_S, him = {x: P.x, y: P.y, dir: P.dir, anim: P.anim, at: P.at, grnd: true}, moon = {...S.moon}, kept = [camX, camY, frame, blink, S.sky, S.stones], t = NT.terrain.tiles; NT.terrain.tiles = new Map();
  advance(); F1_TERRAIN.tiles = t; F1_TERRAIN.viewAt = ''; Object.assign(P, him); Object.assign(S.moon, moon); [camX, camY, frame, blink, S.sky] = kept; S.fresh4 = 1; S.cx = camX; S.cy = camY; F1K.moon('shore'); }

// ── Moon ──
Object.assign(F1_C.moonDoes, {
  // at the edge, where she was. He flicks a stone out over it (that's how it's done); he calls; he waits; nothing. Back to his father
  shore(M, px0, py0){ const S = F1_S, x = NT_EDGE - 7, t = S.four; M.x = x; M.y = f1y(x) - 1; if(t === L4.STONE){ S.stone = {x: x + 6, y: M.y - 4, v: 3.5, vy: -0.9, n: 0, t: 0}; SND.sfx('moonYes'); }
    if(t > L4.STONE - 34 && t < L4.STONE) return -4 * TK.ease((t - L4.STONE + 34) / 20); if(t === L4.CALL){ SND.sfx('moonNear', {gain: 1}); S.note = 46; } if(t > L4.BACK){ M.bud = {}; F1K.moon('joy'); } return t > L4.CALL - 20 ? 4 + 1.5 * Math.sin(t / 30) : 3; },
  // on his father's pack, but leaning right out over the water; a call to it, and a listen
  ask(M, px0, py0){ const S = F1_S, k = TK.ease(M.t / 24) * (1 - TK.ease((M.t - 190) / 24)); M.x = px0 + (P.dir * 14) * k; M.y = py0 + 5 * k; if(M.t === 40){ SND.sfx('moonNear', {gain: 0.9}); S.note = 46; } if(M.t > 214) F1K.moon('pack'); return P.dir * 4 * k; },
});
const L4_ASKS = [F4.marks.shoal + 30, F4.marks.d + 130];                              // where he calls to it again
function l4Moon(){ const S = F1_S, m = l1Mid(); S.brace = P.skim ? 1 : 0;                                  // (out over the water, he's up on tiptoe for all of it)
  if(S.moon.mode === 'pack' && P.wet) for(const x of L4_ASKS) if(!S.asked.has(x) && m > x && m < x + 120){ S.asked.add(x); F1K.moon('ask'); break; }
  const s = S.stone; if(s){ s.t++; s.x += s.v; s.vy += 0.14; s.y += s.vy; if(s.y >= LK.Y - 1 && s.vy > 0){ s.n++; if(s.n > 6){ burst(s.x, LK.Y - 1, '#eaf6f0', 4); S.stone = null; } else { s.y = LK.Y - 1; s.v *= 0.86; s.vy = -(1.5 - s.n * 0.17); } l4Ring(s.x, 0.5); MUSIC.tap('skimHop', 0.35, L4_NOTES[s.n + 1]); } } }

// ── the water ──
function l4Ring(x, k){ F1_S.rings.push({x, t: 0, k}); }
function l4WaterTick(){ const S = F1_S, m = l1Mid(), w = l4Water(m); S.rings = S.rings.filter(r => ++r.t < 60); for(const p of F4.pads) p.k *= 0.9;
  if(P.skim && !S.skimming) S.skims++; S.skimming = P.skim > 0;
  if(P.afloat && w){ if(!S.deep) S.dips++; S.deep = 40; } else if(S.deep > 0) S.deep--;
  // what's under it: it keeps after him, wherever there's water, and never quite shows itself
  const F = S.fol, span = L4_WET.find(([a, b]) => m > a - 60 && m < b + 20) || L4_WET.find(([a]) => a > m); if(span && S.four > L4.FREE){ const to = Math.max(span[0] + 16, Math.min(span[1] - 16, m - P.dir * 34)), v = Math.max(-2.6, Math.min(2.6, (to - F.x) * 0.03)); if(Math.abs(to - F.x) > 700) F.x = to; F.v += (v - F.v) * 0.06; F.x += F.v; }
  // it brushes his legs
  const wet = P.wet && !P.skim && P.y + P.h > LK.Y + 5; if(S.touch > 0) S.touch--; S.hold += ((S.touch > 0 && wet ? 1 : 0) - S.hold) * 0.08; if(wet && S.touch <= 0 && --S.next <= 0){ S.touch = 62; S.next = 250 + 120 * hash2(S.four, 5); l4Ring(m - P.dir * 6, 0.5); l4Ring(m + 9, 0.35); SND.sfx('weed'); } }

// ── the end ── dry land, a long way from anywhere he's been. He looks back at it; it's all stopped, and it's pointing at him. Then, from ahead, an answer
function l4Over(){ const S = F1_S; if(!S.over){ if(l1Mid() < L4_END || !P.grnd) return; S.over = 1; } const t = ++S.over; l2Hold(); if(t === 40) P.dir = -1; if(t === 60) SND.sfx('tell'); if(t === 250) SND.sfx('call'); if(t === 262) F1K.moon('gaze'); if(t === 300) P.dir = 1;
  if(t > L4.END && !gameover){ gameover = win = true; overAt = frame; P.vx = 0; } }

function l4Say(){ const S = F1_S; if(S.four < L4.FREE || S.skims || S.over) return; if(S.dips > 0 || S.idle > 200 || S.four > L4.FREE + 700) showToast(TOUCH ? 'RUN, AND HOLD ACTION AT THE WATER' : 'RUN, AND HOLD DOWN AT THE WATER', 20); }
// the arrow, for a player who's stood still eight seconds: back to where the run-up is
function l4Guide(){ const S = F1_S, m = l1Mid(), M = F4.marks, B = F1_C.buds.find(b => b.gate === 11); if(S.over || S.four < L4.FREE || S.idle < 480) return null; const at = (x, y = f1y(x) - 34) => ({x, y});
  if(m < LK.SHORE + 100) return at(LK.SHORE - 420); if(m > M.b && m < M.w2) return !B.pressed ? P.y + P.h < LK.Y - 100 ? at(B.x, B.g - 26) : at(M.top - 128, LK.Y - 122) : m > M.top + 160 ? at(M.top + 60) : at(M.w2 - 30); if(m > M.strip - 40 && m < M.w4) return at(M.strip + 20, LK.Y - 64); if(P.on === 'p' && m > M.d && m < M.strip) return at(M.strip - 436, LK.Y - 120); return at(m + 90, f1y(m + 90) - 30); }

{ const play = F1.play, start = play.start, tick = play.tick, key = play.key, camx = play.camX, camy = play.camY, cam = play.camera, hud = play.drawHUD, world = play.drawWorld, front = play.drawWorldFront, fg = play.drawFG, back = play.drawBackground, guide = F1.guide, pose = F1.pose, now = F1.musicNow, noPause = play.hidePauseBtn;
  play.start = function(){ start.call(this); const S = F1_S, on = l4On(); Object.assign(S, {four: on ? 1 : 0, fresh4: 0, dips: 0, skims: 0, skimming: false, deep: 0, rings: [], stone: null, asked: new Set(), fol: {x: LK.SHORE + 170, v: 0}, touch: 0, next: 90, hold: 0, over: 0, look4: 0, up4: 0}); for(const p of F4.pads) p.k = 0;
    F1.water = on ? LK.Y : 0; F1.waterX = on ? [LK.SHORE - 30, F1.w] : null; F1.surfX = L4_WET; F1.skim = on ? BOOTS.SKIM : null; L4.wall.y = on ? LK.Y - 800 : -999; if(!on) return;
    bootsStart(S); S.boots = true; F1.slide = BOOTS.SLIDE; F1.grace = BOOTS.GRACE; S.lit = 0; LEVEL.pace.run = RUN_MAX; if(P.x < LK.SHORE + 60){ P.y = f1y(l1Mid()) - P.h; P.grnd = true; }
    Object.assign(S, {take: 1, show: 4, settled: 0.5, look: -1, walked: true, jumped: true, crawled: true, found: true, free2: true}); Object.assign(LG_S, {win: 0, shove: null, support: null, earned: 0, rescue: 0, pend: null}); GM_STATE.flash = 0;
    Object.assign(F1E.R, {on: false, gone: 1, free: true, x: 8180}); F1E.E.clock = 1e6; for(const s of F1_STIRS) s.t = 99; for(const m of F1_HEAPS) m.k = 1; for(const c of F1_C.crumbs) c.got = c.x < LK.SHORE; F1K.moon('shore'); S.moon.x = NT_EDGE - 7; S.moon.y = f1y(NT_EDGE - 7) - 1; S.moon.placed = true; };
  play.tick = function(){ const S = F1_S; tick.call(this); if(!S.four) return; S.four++; if(S.fresh4) S.fresh4++; if(S.four < L4.FREE || S.over) l2Hold();
    bootsTick(S, true, true, 0.02); l4Moon(); l4WaterTick(); l4Over(); l4Say(); };
  // (it's got him through a hop as well, or he could hop all the way across)
  play.wind = () => F1_S.four && !P.skim && !P.grnd && (P.wet && P.y + P.h > LK.Y + 8 || F1_S.deep > 0) ? l4Flow(l1Mid()) : 0;
  play.speed = () => F1_S.four && P.wet ? 1 - 0.3 * F1_S.hold : 1;
  play.onSkim = (x, v, n) => { if(!F1_S.four) return; l4Ring(x, v / 3.2); burst(x - P.dir * 3, LK.Y - 1, '#eaf6f0', 2 + Math.round(v)); burst(x, LK.Y - 1, '#9ccfd0', 2); MUSIC.tap('skimHop', 0.35 + 0.15 * v, L4_NOTES[Math.min(L4_NOTES.length - 1, n - 2)] || 62); };
  play.skimOn = on => { if(on !== 'p' || !F1_S.four) return false; const p = F4.pads.find(p => P.x + P.w > p.x && P.x < p.x + p.w && Math.abs(P.y + P.h - p.y) < 3); if(!p) return false; p.k = 1; P.skimV = Math.sign(P.skimV) * Math.min(4, Math.abs(P.skimV) + 0.75); return true; };
  play.key = function(e){ const S = F1_S; if(S.four && S.four < L4.FREE && !e.repeat && (e.code === 'Space' || e.code === 'Enter') && SAVE.get('sawLake', 0) && S.four > L4.UP){ S.four = L4.FREE; S.stone = null; S.moon.bud = {}; F1K.moon('joy'); return; } key.call(this, e); };
  play.camX = function(){ const S = F1_S; if(!S.four) return camx.call(this); const x = l1Mid() - VW / 2 + S.lead - 96 * S.look4, at = f1Glance(); return x + (at ? (at.g.x - VW / 2 - x) * at.k : 0); };
  play.camY = function(){ const S = F1_S, y = camy.call(this); return S.four ? y + 44 * (S.up4 += ((P.grnd ? P.on === 'p' && P.y + P.h < LK.Y - 80 && l1Mid() > F4.marks.d ? 1 : 0 : S.up4) - S.up4) * 0.05) : y; };      // (up on the long root, he can see the water he's making for)
  play.camera = function(){ if(cam) cam.call(this); const S = F1_S; if(!S.four) return; if(S.fresh4){ const k = 0.02 + 0.98 * TK.ease((S.four - L4.FREE) / 160); camX = S.cx += (camX - S.cx) * k; camY = S.cy += (camY - S.cy) * k; }                     // (from where the night left it)
    if(S.over){ S.look4 += ((S.over > 40 && S.over < 270 ? 1 : 0) - S.look4) * 0.035; } };
  play.drawBackground = function(cx, cy){ const S = F1_S; if(!S.four) return back.call(this, cx, cy); const f = frame, y = cy - Math.max(0, cy - 320) * 0.76; frame = f + (S.sky || 0); try { back.call(this, cx, y); } finally { frame = f; } };
  play.drawWorld = function(){ const S = F1_S; if(S.four && camX < LK.SHORE + 300) runDraw(); world.call(this); if(!S.four) return; l3Water(); l4Weed(); l4Top(); };
  play.drawWorldFront = function(){ if(F1_S.four) bootsDraw(F1_S); front.call(this); if(F1_S.four) l4Front(); };
  play.drawFG = function(cx, cy){ fg.call(this, cx, cy); const S = F1_S; if(!S.four) return; const a = 0.75 * 0.55 * (1 - 0.6 * TK.ease((l1Mid() - LK.SHORE) / 2600)); ctx.globalAlpha = a; faWrap(faGet('bank', () => faBank(faLight())), cx * 0.5 + (frame + (S.sky || 0)) * 0.12 - (S.sky || 0) * 0.12, LK.Y - cy - 34); ctx.globalAlpha = 1; };      // the mist, thinning as the morning goes on
  F1.guide = () => F1_S.four ? l4Guide() : guide();
  F1.musicNow = () => { const S = F1_S; return !S.four ? now() : S.four < L4.FREE ? 'dawn' : S.over ? S.over > 60 && S.over < 300 ? 'still' : 'dawn' : l1Mid() > F4.marks.e ? 'view' : l1Mid() > F4.marks.b && l1Mid() < F4.marks.w2 || S.skims > 1 && l1Mid() > F4.marks.strip ? 'walk' : 'water'; };     // (level 1's, lent)
  F1.pose = () => { const S = F1_S; if(!S.four) return pose(); if(S.four < L4.FREE) return 'b_idle'; return pose(); };
  play.drawHUD = function(){ const S = F1_S, t = S.four; if(!t) return hud.apply(this, arguments); const a = S.fresh4 ? 0 : 1 - TK.ease((t - L4.BLACK) / (L4.UP - L4.BLACK)); if(a > 0){ ctx.globalAlpha = a; ctx.fillStyle = '#000'; ctx.fillRect(0, 0, VW, VH); ctx.globalAlpha = 1; }
    if(t > L4.CARD && t < L4.CARD + 200) l2Card(t - L4.CARD); else if(t < L4.FREE && t > L4.UP && SAVE.get('sawLake', 0)) pxc(TOUCH ? 'JUMP TO SKIP' : 'SPACE TO SKIP', VH - 11, FRM.help); if(t === L4.FREE) SAVE.set('sawLake', 1); };
  play.hidePauseBtn = () => F1_S.four ? F1_S.four < L4.UP && !F1_S.fresh4 : noPause(); }

// ── drawing ── a rough pass: the shapes and where they are; its art comes later
// the weed: long ribbons from the bottom, all of it swaying; near him it leans his way. At the last it stops, and points
const L4_WEED = L4_WET.flatMap(([a, b], s) => { const out = []; for(let x = a + 14; x < b - 10; x += 13 + 16 * hash2(x, 61)){ const d = f1y(x) - LK.Y; if(d > 7 && hash2(x, 62) < 0.8) out.push({x: Math.round(x), d, len: Math.min(d - 2, 8 + d * (0.45 + 0.5 * hash2(x, 63))), ph: hash2(x, 64) * 6}); } return out; });
const L4_GREEN = ['#1d5050', '#1c4f45', '#4f9a74'], L4_DARK = ['#17393f', '#17393f', '#1b4248'];
function l4Ribbon(x, g, len, ph, lean, stiff, far = 0, C = L4_GREEN){ let px0 = x, a = lean * 0.5; const n = Math.max(3, Math.round(len / 2)); for(let i = 1; i <= n; i++){ const u = i / n; a = lean * u * 1.1 + Math.sin(frame * 0.035 + ph + u * 3.4) * 0.34 * u * (1 - stiff); px0 += Math.sin(a) * len / n; const y = g - len * u * Math.cos(lean * 0.4), w = u > 0.85 ? 1 : u > 0.5 ? 2 : 3; ctx.fillStyle = C[far ? 0 : i % 5 === 0 || u > 0.88 ? 2 : 1]; ctx.fillRect(Math.round(px0), Math.round(y), w, Math.ceil(len / n) + 1); } }
function l4Weed(){ const S = F1_S, m = l1Mid(), wet = P.y + P.h > LK.Y - 20, end = S.over > 40 ? TK.ease((S.over - 50) / 26) : 0;
  for(const w of L4_WEED){ if(!l4See(w.x)) continue; const d = m - w.x, near = wet ? l3Clamp(1 - Math.abs(d) / 70) : 0; l4Ribbon(w.x, LK.Y + w.d, w.len, w.ph, end ? 0.95 * end * Math.sign(d) : Math.sign(d) * 0.75 * near + 0.16 * Math.sign(l4Flow(w.x)), end, hash2(w.x, 66) < 0.3); }
  const F = S.fol; if(S.four > L4.FREE && l4See(F.x, 60)) for(let i = 0; i < 13; i++){ const x = F.x + (i - 6) * 4 + Math.sin(frame / 30 + i) * 3, g = f1y(x), d = g - LK.Y; if(d > 6) l4Ribbon(x, g, Math.min(d - 3, d * (0.96 - 0.05 * Math.abs(i - 6))), i * 1.7, l3Clamp(Math.abs(F.v) / 2) * Math.sign(F.v) * 0.9 + 0.3 * Math.sign(m - F.x), end, 0, L4_DARK); } }         // the one that follows: a knot of it, moving along the bottom
// on the top: petals, going the water's way; rings; what's following, a dint in the light; bubbles, up ahead; the stone
function l4Top(){ const S = F1_S, day = '#ffffff';
  for(const w of F4.waters){ if(w.b < camX || w.a > camX + VW) continue; const L = w.b - w.a; for(let i = 0; i < L / 46; i++){ const v = 0.28 + 0.16 * hash2(i, 71), t = frame * v + hash2(i, 72) * L, one = w.flow > 0, cut = one ? L : L * L4.TURN, back = !one && i % 3 !== 0, u = back ? cut - t % cut : one ? t % L : cut + t % (L - cut), x = w.a + u, k = Math.min(1, (back ? u : L - u) / 30, (back ? cut - u : one ? u : u - cut) / 30); if(!l4See(x) || k <= 0) continue; ctx.globalAlpha = k; ctx.fillStyle = i % 2 ? '#f6dfe2' : '#ffffff'; ctx.fillRect(Math.round(x), LK.Y - 1, 2 + i % 2, 1); } } ctx.globalAlpha = 1;
  for(const r of S.rings){ const w = 4 + r.t * 0.7 * r.k, a = 1 - r.t / 60; ctx.globalAlpha = 0.85 * a; ctx.fillStyle = day; for(const s of [-1, 1]) ctx.fillRect(Math.round(r.x + s * w - 3), LK.Y, 6, 1); ctx.globalAlpha = 0.5 * a; ctx.fillRect(Math.round(r.x - w * 0.5), LK.Y + 2, Math.round(w), 1); }
  const F = S.fol, v = Math.min(1, Math.abs(F.v)); if(S.four > L4.FREE && f1y(F.x) > LK.Y + 5 && v > 0.15){ ctx.globalAlpha = 0.6 * v; ctx.fillStyle = day; for(let i = 0; i < 4; i++) ctx.fillRect(Math.round(F.x - Math.sign(F.v) * (i * 7 - 4)), LK.Y + (i & 1), 6 - i, 1); }
  for(const w of F4.waters){ const x0 = w.b - 80; if(!l4See(x0, 60)) continue; for(let i = 0; i < 7; i++){ const T = 110 + 50 * hash2(i, 81), t = (frame + hash2(i, 82) * T) % T, d = f1y(x0) - LK.Y, y = LK.Y + d * (1 - t / T); ctx.globalAlpha = 0.75 * l3Clamp(t / 16); ctx.fillStyle = '#d6f0ec'; ctx.fillRect(Math.round(x0 + (hash2(i, 83) - 0.5) * 26 + Math.sin(t / 9 + i) * 2), Math.round(y), 1 + (i & 1), 1 + (i & 1)); } }
  ctx.globalAlpha = 1; const s = S.stone; if(s){ ctx.fillStyle = '#5c6470'; ctx.fillRect(Math.round(s.x) - 1, Math.round(s.y) - 1, 3, 1); ctx.fillStyle = '#a8b0ba'; ctx.fillRect(Math.round(s.x) - 1, Math.round(s.y) - 2, 2, 1); }
  for(const p of F4.pads) if(l4See(p.x, 80)){ const L = faLight(), d = Math.round(p.k * 3); ctx.fillStyle = L.turf[3]; ctx.fillRect(p.x + 3, p.y + d + 2, p.w - 6, 2); ctx.fillStyle = L.turf[2]; ctx.fillRect(p.x, p.y + d, p.w, 2); ctx.fillStyle = L.turf[0]; ctx.fillRect(p.x + 2, p.y + d, p.w - 4, 1); ctx.fillRect(p.x, p.y + d - 2, 2, 2); ctx.fillRect(p.x + p.w - 2, p.y + d - 2, 2, 2); } }
// the water in front of his legs; and a ribbon, round them for a moment
function l4Front(){ const S = F1_S; if(P.y + P.h > LK.Y + 1 && !P.skim){ const h = S.hold; if(h > 0.05) for(let i = 0; i < 3; i++) l4Ribbon(l1Mid() - P.dir * 9 + i * 5, P.y + P.h + 5, 17 * h, i * 2, P.dir * 0.7, 0); ctx.fillStyle = 'rgba(62,112,124,0.42)'; for(let x = Math.floor(P.x) - 2; x < P.x + 12; x++){ const d = Math.min(f1y(x) - LK.Y, P.y + P.h - LK.Y); if(d > 0) ctx.fillRect(x, LK.Y + 1, 1, d - 1); } ctx.fillStyle = '#eaf6f0'; ctx.fillRect(Math.round(P.x) - 3, LK.Y, 16, 1); } }
F1.waterLook = {deep: 'rgba(0,0,0,0)', tint: 'rgba(0,0,0,0)', surf: ['#ffffff', '#e4f2ea', '#b4d8d4']};
// a phone's buttons fade while there's a scene to watch, and he isn't the player's to move
F1.play.watching = () => { const S = F1_S; return S.show === 1 || S.show === 2 || S.end > 0 || S.epic > 0 || S.lake > NT.SIT || S.two > 0 && S.two < L2.FREE && !S.fresh || S.three > 0 && S.three < L3.FREE && !S.fresh || S.four > 0 && S.four < L4.FREE && !S.fresh4; };
// ── a very wide screen (a phone on its side, engine/core.js) ──
// Standing at a shut door he never sees its bud: "sought", not spotted. Past about 436 across he would, so there the view leans toward the door while he's at it.
const F1_SIGHT = 218;                                       // as far behind him as he may see from a door
function f1Lean(){ const over = VW / 2 - F1_SIGHT; if(over <= 0) return 0; const m = l1Mid(); let k = 0;
  for(const b of F1_C.buds){ const g = F1_C.gates[b.gate]; if(!g || b.pressed || g.x - b.x < 200 || g.x - b.x > 280) continue; k = Math.max(k, 1 - TK.ease(l3Clamp((Math.abs(m - g.x) - 50) / 90))); }
  return over * k; }
{ const camx = F1.play.camX; F1.play.camX = function(){ return camx.call(this) + f1Lean(); }; }

// ═══ Level 5: Reeds, the second rough version (LEVEL_05.md) ═══
// The far bank, a little later. It's level 4's lake still (S.four is on, and all that goes with it: the water, the current, the skim), with S.five counting frames as well.
// WHAT'S IN THE REEDS?  Something huge is lying out there, tied down by the weed, with a light under it. Moon thinks it's her, and so does the player. It isn't.
//   Moon       frees it, a knot at a time. It's a stone giant. When his father's gone on, it opens its eyes, and looks at him
//   Barnes     sees a hill in his way. Whenever something throws him clear he looks down, and gives his boots a grateful pat
//   the player learns that the planet keeps prisoners, that it can't let go of things, and that Moon can make it
// THE RULE   prod the weed and it lets go of whatever it has. It has to open, to snap at Moon. And it can only hold one thing at a time
// THE LOGS   held under, straining to come up (F5.under). Let go, they leap; and so does whoever's floating over them. The weed has them back under again, so there's always another go
// THE ARMS   a whole plant of it, standing up out of the reeds (F5.arms). Come within its reach, in the water or over it, and it has him. It lifts him out, and holds him. Prodded, it drops him
//            back the way he came. Give it a log, and it won't let go of it; and that's its hands full, for good. Skimming, he's too quick for it; but the reeds stop a skim
// THE KNOTS  three of them, tied over the shape (F5.knots). Each one Moon undoes, it heaves itself up a bit further, and what was drowned is ground
// THE LAST   nothing to give it but himself. Held, he holds Right, and Moon goes on alone, looking back; lets go, and Moon comes back to him
// NO TRAPS   nothing hurts him. Held and doing nothing, Moon has him down again after a while, back where he came from. Left alone in the water, he's carried to dry ground
//   S.knot  knots undone    S.rise  how far up it is (0 to 3)    S.heave  frames of it moving    S.snag {s, t}  what's got him    S.send  how far Moon's gone without him (0 to 1)
//   S.pat   frames of patting his boots    S.over  frames of the end    S.eyes  how far open (0 to 1)
const L5 = {BLACK: 20, UP: 110, FREE: 250, AUTO: 420, PUSH: 30, V: 3.3, HOP: 5.4, REACH: 124, THROW: 13.4, LEAP: 9, WAIT: 36, RISE: 130, PAT: 66, SEND: 0.0062, END: 560};
const l5On = () => CUR && CUR.L === F1 && CUR.num === 5, L5_END = F5.marks.far + 26;
const l5InBed = x => F5.beds.some(b => x > b.a && x < b.b);
// the top of the shape, in the world, where it is now; or, off it, somewhere under everything
const l5Rise = (u, r) => { const n = Math.min(2, Math.floor(r)), k = r - n, a = G5_H[n][u]; return k ? a + (G5_H[n + 1][u] - a) * k : a; };
const g5y = (x, r = F1_S.rise || 0) => { const u = Math.round(x - G5.X); return u < 0 || u > G5.W ? 1e6 : LK.Y - Math.round(l5Rise(u, r)); };
const l5Foot = () => { let y = 1e6; for(let x = Math.floor(P.x); x <= P.x + P.w; x++) y = Math.min(y, g5y(x)); return y; };
const l5OnIt = () => P.grnd && Math.abs(P.y + P.h - l5Foot()) < 3;
const l5Ground = x => Math.min(f1y(x), g5y(x));
// it's ground wherever he is: a few columns of it, a pixel wide, that go along under him
const L5_COL = Array.from({length: 48}, () => ({x: 0, y: -9999, w: 1, h: 400, t: 'g', slope: true})); for(const c of L5_COL) F1.colliders.push(c);

// what Moon could get at from here, nearest first: what has his father; a knot he's standing at; a log under the water
function l5Reach(){ const S = F1_S, m = l1Mid(); if(!S.five || S.five < L5.FREE || S.over || S.heave || S.pat || S.jab) return null; if(S.snag) return S.snag.s; if(P.skim || P.slide || P.crouch) return null;
  const k = F5.knots[S.knot]; if(k && !k.far && P.grnd && Math.abs(m - k.x) < k.w / 2 + 14) return k; if(P.grnd && Math.abs(P.vx) > 1.3) return null;
  return F5.under.filter(s => !s.t && !s.gone && Math.abs(s.x - m) < L5.REACH).sort((a, b) => Math.abs(a.x - m) - Math.abs(b.x - m))[0] || null; }
const l5At = s => F5.arms.includes(s) ? [s.x + (P.x + 5 < s.x ? 8 : -8), LK.Y - 30] : F5.knots.includes(s) ? [s.x, g5y(s.x) - 8] : [s.x, LK.Y - 3];

Object.assign(F1_C.moonDoes, {
  // on his father's shoulder, up as tall as he goes: there's a light out there. He calls to it
  light5(M, px0, py0){ const S = F1_S; if(M.t === 40 || M.t === 96){ SND.sfx('moonNear', {gain: 1.2}); S.note = 46; } M.x += (px0 + 5 - M.x) * 0.3; M.y += (py0 - 8 - 4 * Math.abs(Math.sin(M.t / 7)) - M.y) * 0.4; if(M.t > 150) F1K.moon('pack'); return 5; },
  // off, a jab, and back
  jab(M, px0, py0){ const J = F1_S.jab; if(!J){ F1K.moon('pack'); return 0; } const [tx, ty] = J.at, t = M.t, k = t <= 10 ? TK.ease(t / 10) : 1 - TK.ease((t - 13) / 14);
    if(t <= 10){ M.x = M.fx + (tx - M.fx) * k; M.y = M.fy + (ty - M.fy) * k - Math.sin(k * Math.PI) * 12; } else { M.x = px0 + (tx - px0) * k; M.y = py0 + (ty - py0) * k - Math.sin(k * Math.PI) * 14; }
    if(t === 10) l5Snap(J.s); if(t > 28){ F1_S.jab = null; F1K.moon('pack'); } return Math.sign(tx - px0) * (t < 14 ? 5 : -2); },
  // out over the reeds by himself, from head to head of them. S.send's how far. Twice he stops, and looks back
  alone(M, px0, py0){ const S = F1_S, k = F5.knots[2], q = S.send, tx = k.x, ty = LK.Y - 24, hop = Math.abs(Math.sin(q * 26)) * 9; M.x += (px0 + (tx - px0) * q - M.x) * 0.5; M.y += (py0 + (ty - py0) * TK.ease(q * 2.2) - hop - M.y) * 0.5; if(q <= 0 && !S.sending) F1K.moon('pack'); return S.sending && !S.back ? 4 : -5; },
  // it's up; and where's the light gone? He looks one way, and the other. It was only the sun. He gets smaller
  seek5(M, px0, py0){ const t = M.t, x = F5.knots[2].x + (t < 40 ? 0 : t < 90 ? -26 * TK.ease((t - 40) / 26) : t < 150 ? -26 + 48 * TK.ease((t - 90) / 36) : 22), at = Math.abs(l1Mid() - x) < 24; M.x = x; M.y = g5y(x) - 1 + 3 * TK.ease((t - 170) / 60) - Math.abs(Math.sin(t / 5)) * 4 * (t < 150 ? 1 : 0); if(t === 160){ SND.sfx('moonNear', {gain: 0.6}); F1_S.note = 40; } if(at && t > 60 || l1Mid() > x + 24){ F1K.moon('pack'); viewHome(120); } return t < 90 ? -4 : t < 150 ? 4 : 0; },
  // on the bank, behind his father's back. He looks round at it; it looks at him; and he goes after his father
  eyes5(M, px0, py0){ const S = F1_S, t = M.t, x = M.at ?? (M.at = Math.min(M.fx, l1Mid() - 14)), k = TK.ease(t / 20), up = t > 214 && t < 236 ? Math.sin((t - 214) / 22 * Math.PI) * 9 : 0, go = TK.ease((t - 330) / 50); if(go >= 1){ F1K.moon('pack'); return 0; }
    const y = f1y(x) - 1; M.x = M.fx + (x - M.fx) * k; M.y = M.fy + (y - M.fy) * k - Math.sin(k * Math.PI) * 6 - up; if(go > 0){ M.x = x + (px0 - x) * go; M.y = f1y(M.x) - 1 + (py0 - f1y(px0) + 1) * go - Math.abs(Math.sin(t / 5)) * 5; } return go > 0 ? 4 : t < 60 ? 2 : -5; },
});
const l5Moon = mode => { F1_S.moon.at = undefined; F1K.moon(mode); };
function l5Jab(s){ const S = F1_S; if(S.jab) return; S.jab = {s, at: l5At(s)}; S.jabs++; l5Moon('jab'); }

// it snaps at Moon; and so it isn't holding on to anything
function l5Snap(s){ const S = F1_S, m = l1Mid(); MUSIC.tap('podLeaf', 1); MUSIC.tap('podOpen', 0.7); l4Ring(s.x, 1.2); burst(s.x, l5At(s)[1], '#eaf6f0', 9);
  if(F5.knots.includes(s)) return l5Undo(s);
  if(F5.under.includes(s)){ s.t = 1; s.on = false; return; }
  s.snap = 24; s.limp = 200; s.has = null; if(!S.snag) return; S.snag = null; S.send = 0; S.sending = false; P.dir = -1; P.push = L5.PUSH; P.pushV = -L5.V; P.vy = -L5.HOP; S.sling = L5.PUSH + 6; S.slung++; SND.sfx('splash'); viewHome(110); }
function l5Undo(k){ const S = F1_S; S.knot++; S.heave = 1; k.free = 1; SND.sfx('drop'); viewTo(k.far ? 0.58 : 0.6, {frames: 70}); if(k.far) S.freed = 1; }

// ── it gets up ── a moment of nothing; then all of it, slowly, with the lake running off its back, and him on it
function l5Heave(){ const S = F1_S; for(const k of F5.knots) if(k.free) k.free++; if(!S.heave) return; const t = ++S.heave, r0 = S.rise, on = l5OnIt(); if(t < L5.WAIT + L5.RISE + 30) l2Hold();
  if(t === L5.WAIT){ SND.sfx('tell'); SND.sfx('drop'); if(S.snag){ const a = S.snag.s; a.has = null; a.limp = 1e6; a.snap = 24; S.snag = null; S.sending = false; P.vy = 0; S.owed = 1; l5Moon('seek5'); S.moon.t = -L5.RISE + 30; } }
  S.rise = S.knot - 1 + TK.ease((t - L5.WAIT) / L5.RISE); if(S.rise !== r0){ const y = l5Foot(); if(on || P.y + P.h > y){ P.y = y - P.h; P.vy = 0; P.grnd = true; P.on = 'g'; P.wet = false; P.afloat = false; } if(t % 7 === 0){ const x = camX - 40 + Math.random() * (VW + 80), y1 = g5y(x); if(y1 < LK.Y - 6) burst(x, y1 + 2, '#eaf6f0', 3); l4Ring(x, 1); } if(t % 22 === 0) SND.sfx('splash', 0, 0, 0.5); }
  if(t > L5.WAIT + L5.RISE + 30){ S.heave = 0; if(S.knot > 1) S.owed = 1; if(S.knot < 3){ viewHome(110); l5Moon('light5'); } } }

// ── the logs held under ── s.t: frames since one was let go. Up it comes, out, over, and down; and the weed has it again
function l5Under(){ const S = F1_S, m = l1Mid(); for(const s of F5.under){ if(!s.t) continue; const t = ++s.t; if(t === L5.LEAP){ s.on = Math.abs(m - s.x) < 42 && P.y + P.h > LK.Y - 4 && !S.snag; l4Ring(s.x, 1.6); burst(s.x, LK.Y - 2, '#eaf6f0', 20); SND.sfx('splash');
      if(s.on){ P.x = Math.max(s.x - 14, Math.min(s.x - 6, m)) - 5; P.vy = -L5.THROW; P.y = LK.Y - P.h - 2; P.grnd = false; P.wet = false; P.afloat = false; P.jumped = true; S.sling = 50; S.thrown++; S.flew = 1; } }
    const A = s.give && !s.on && t === L5.LEAP + 13 && F5.arms[0]; if(A && !A.has && S.snag?.s !== A){ A.has = s; A.limp = 0; s.gone = true; s.t = 0; SND.sfx('weed'); MUSIC.tap('podLeaf', 0.9); continue; }          // (out of the air. It won't let go of that)
    if(t > 150) s.t = 0; } }
// where one is: [y of its middle, how it's tipped]
const l5LogAt = s => { const t = s.t || 0, low = LK.Y + 36 + Math.sin(frame / 24 + s.x) * 1.5 - (frame % 150 < 16 ? Math.sin(frame % 150 / 16 * Math.PI) * 5 : 0); if(!t) return [low, 0.06 * Math.sin(frame / 31 + s.x)]; if(t < L5.LEAP) return [low + (LK.Y - low) * Math.pow(t / L5.LEAP, 2), 0]; const q = t - L5.LEAP, up = 9 * q - 0.35 * q * q; if(q < 26) return [LK.Y - Math.max(0, up), q * 0.035]; return [LK.Y + (low - LK.Y) * TK.ease((q - 26) / 50), 0.9 * (1 - TK.ease((q - 26) / 40))]; };

// ── the arms ──
function l5Arms(){ const S = F1_S, m = l1Mid(), feet = P.y + P.h; if(S.sling > 0) S.sling--;
  if(P.skim && l5InBed(m) && feet > LK.Y - 70){ P.skimV *= 0.84; if(S.five % 3 === 0) burst(m + P.dir * 5, LK.Y - 8, '#6fae86', 2); }                          // the reeds stop him, dead
  for(const s of F5.arms){ if(s.limp > 0) s.limp--; if(s.snap > 0) s.snap--; s.g += ((s.has ? 1 : 0) - s.g) * 0.16; const near = Math.abs(m - s.x) < s.r && feet > LK.Y - s.up; if(!s.has && !s.limp && near && !P.skim && !S.heave && !S.over && P.push <= 0 && S.knot < (s.last ? 3 : 2)){ s.has = 'him'; S.snag = {s, t: 0}; S.snags++; P.vx = P.vy = 0; P.skim = 0; P.push = 0; if(s.last) S.send = 0; SND.sfx('weed'); MUSIC.tap('podLeaf', 0.9); l4Ring(s.x, 1.3); viewTo(s.last ? 0.6 : 0.8, {frames: 60}); }
    if(!s.last && S.knot >= 2 && !s.limp) { s.limp = 1e6; s.has = null; } }
  const G = S.snag; if(!G) return; const s = G.s, t = ++G.t, right = K.ArrowRight || K.KeyD, down = K.ArrowDown || K.KeyS, k = TK.ease(t / 40), sw = Math.sin(t / 26) * 4;
  P.vx = 0; P.vy = 0; P.grnd = false; P.wet = false; P.afloat = false; P.x += (s.x + sw - m) * 0.14 * (0.3 + 0.7 * k); P.y += (LK.Y - 58 + Math.sin(t / 19) * 2 - feet) * 0.1; if(t < 30) return;
  if(s.last && !S.jab){ if(right && t > 50){ P.dir = 1; if(!S.sending){ S.sending = true; if(S.moon.mode !== 'alone') l5Moon('alone'); } const q = S.send; S.back = S.stop > 0; if(S.stop > 0) S.stop--; else S.send = Math.min(1, q + L5.SEND); for(const at of [0.34, 0.68]) if(q < at && S.send >= at){ S.stop = 26; SND.sfx('moonNear', {gain: 0.5}); S.note = 30; } G.idle = 0; }
    else { S.sending = false; if(S.send < 1) S.send = Math.max(0, S.send - 0.02); S.stop = 0; }
    if(S.send >= 1){ if((S.there = (S.there || 0) + 1) > 70 || S.there > 6 && down && !S.prod){ l5Snap(F5.knots[2]); S.there = 0; } S.prod = down; return; } }
  G.idle = (G.idle || 0) + (S.sending ? 0 : 1); if(!S.jab && S.send <= 0 && (down && !S.prod || G.idle > L5.AUTO)) l5Jab(s); S.prod = down; }
function l5Prod(){ const S = F1_S, down = !!(K.ArrowDown || K.KeyS); if(!S.snag && down && !S.prod){ const s = l5Reach(); if(s) l5Jab(s); } if(!S.snag) S.prod = down; }

// ── his boots ── thrown up on a ledge, or put down on a hilltop, he knows who to thank
function l5Pat(){ const S = F1_S; if(S.flew && P.grnd && P.y + P.h < LK.Y - 90){ S.flew = 0; if(!S.pats) S.owed = 1; } if(S.flew && P.grnd) S.flew = 0; if(!S.pat){ if(!S.owed || !P.grnd || S.heave || S.snag || S.over) return; S.owed = 0; S.pat = 1; S.pats++; P.vx = 0; }
  l2Hold(); const t = ++S.pat; if(t === 24 || t === 38){ SND.sfx('step'); S.shine = 1; } if(t > L5.PAT) S.pat = 0; }

// ── the end ── he walks on. Behind them, it opens its eyes
function l5Over(){ const S = F1_S; if(!S.over){ if(l1Mid() < L5_END || !P.grnd || S.knot < 3) return; S.over = 1; viewTo(0.51, {frames: 120, x: F5.marks.far - 130, y: LK.Y - 30, at: [0.5, 0.66]}); } l2Hold(); const t = ++S.over; P.dir = 1; if(t === 40) l5Moon('eyes5'); if(t > 60 && t < 104) K.ArrowRight = true;
  S.eyes = t < 170 ? 0 : t < 196 ? 0.35 * TK.ease((t - 170) / 26) : 0.35 + 0.65 * TK.ease((t - 214) / 30); if(t === 170) SND.sfx('drop'); if(t === 300 || t === 470) S.wink = t;
  if(t > L5.END && !gameover){ gameover = win = true; overAt = frame; P.vx = 0; } }

// words, for the buttons only, and only till he's used them
function l5Say(){ const S = F1_S, G = S.snag, b = TOUCH ? 'ACTION' : 'DOWN', s = l5Reach(); if(S.heave || S.over || S.pat) return; if(G && G.s.last){ if(G.t > 130 && S.send < 0.3 && !S.sending) showToast('HOLD RIGHT: MOON GOES ON ALONE', 20); return; }
  if(s && s !== S.seenS){ S.seenS = s; S.near5 = 0; } if(s && ++S.near5 > (S.jabs < 1 ? 50 : 200) && (S.jabs < 1 || G || F5.knots.includes(s) && S.knot < 1)) showToast(b + ': MOON PRODS IT', 20); }
// the arrow, for a player who's stood still eight seconds: the next thing to do
function l5Guide(){ const S = F1_S, m = l1Mid(), G = G5.X, at = (x, y = Math.min(LK.Y, l5Ground(x)) - 34) => ({x, y}); if(S.over || S.heave || S.snag || S.idle < 480) return null; const [a, b, c] = F5.under, up = P.y + P.h < LK.Y - 100;
  if(S.knot < 1) return m > G ? at(F5.knots[0].x) : up ? at(F5.boxes[1][0] + 230, LK.Y - 150) : at(a.x); if(S.knot < 2) return m > G + 930 ? at(F5.knots[1].x) : up && m > G + 620 ? at(F5.arms[0].has ? F5.knots[1].x : c.x) : at(b.x); if(S.knot < 3) return at(F5.arms[1].x); return at(Math.min(F5.end - 20, m + 90)); }

{ const play = F1.play, start = play.start, tick = play.tick, hud = play.drawHUD, world = play.drawWorld, front = play.drawWorldFront, camy = play.camY, wind = play.wind, before = play.beforeStep, guide = F1.guide, pose = F1.pose, now = F1.musicNow, watching = play.watching;
  play.start = function(){ start.call(this); const S = F1_S, on = l5On(); Object.assign(S, {five: on ? 1 : 0, knot: 0, rise: 0, heave: 0, snag: null, sling: 0, jab: null, jabs: 0, snags: 0, slung: 0, thrown: 0, flew: 0, owed: 0, pat: 0, pats: 0, shine: 0, send: 0, sending: false, stop: 0, back: false, there: 0, prod: false, freed: 0, near5: 0, seenS: null, eyes: 0, wink: 0, cam5: 0});
    for(const s of F5.arms) Object.assign(s, {has: null, g: 0, limp: 0, snap: 0}); for(const s of F5.under) Object.assign(s, {t: 0, on: false, gone: false}); for(const k of F5.knots) k.free = 0; for(const c of L5_COL) c.y = -9999; L4.wall.x = on ? F5.marks.a - 170 : LK.SHORE - 550; if(!on) return;
    S.four = L4.FREE + 1; for(const c of F1_C.crumbs) c.got = c.x < F5.marks.a - 200; F1K.moon('pack'); S.moon.placed = false; };
  // it's under his feet: the columns go along with him; and running uphill he's lifted to the next of them, or a steep bit would stop him like a wall
  play.beforeStep = function(){ if(before) before.call(this); if(!F1_S.five) return; const x0 = Math.floor(P.x) - 19; L5_COL.forEach((c, i) => { c.x = x0 + i; const y = g5y(c.x); c.y = y > 1e5 ? -9999 : y; }); if(P.vy < 0) return; const f = P.y + P.h; let y = 1e6; for(let x = Math.floor(P.x + P.vx); x <= P.x + P.vx + P.w; x++) y = Math.min(y, g5y(x)); if(y < f && f - y < 7) P.y = y - P.h; };
  play.wind = () => { const w = wind.call(play); const m = l1Mid(); return w && F1_S.five && (F5.under.some(s => !s.gone && m > s.x - 100 && m < s.x + 46) || w < 0 && m > G5.X + 1100) ? Math.sign(w) * Math.max(0.3, Math.abs(w) * 0.2) : w; };                                  // (slack water, over a log: time to think)
  play.tick = function(){ const S = F1_S; if(S.five && S.five < L5.FREE) l2Hold(); tick.call(this); if(!S.five) return; S.five++; if(S.shine > 0) S.shine *= 0.93; if(S.five === 80){ viewTo(0.45, {frames: 70, x: F5.marks.a + 5, y: LK.Y - 20, at: [0.12, 0.66]}); l5Moon('light5'); } if(S.five === L5.FREE - 40) viewHome(90); l5Heave(); l5Under(); l5Prod(); l5Arms(); l5Pat(); l5Over(); l5Say(); };
  play.camY = function(){ const S = F1_S, y = camy.call(this); if(!S.five) return y; const high = P.grnd ? P.y + P.h < LK.Y - 70 ? 1 : 0 : S.cam5 > 0.5 ? 1 : 0; S.cam5 += (high - S.cam5) * 0.04; return y + 34 * S.cam5; };                                                     // (up on it, he can see the water)
  F1.guide = () => F1_S.five ? l5Guide() : guide();
  F1.pose = () => { const S = F1_S; if(!S.five) return pose(); if(S.snag) return S.sending ? 'reach0' : S.snag.t % 60 < 30 ? 'fall' : 'jump'; if(S.pat > 12 && S.pat < 56) return 'crouch0'; if(S.pat || S.heave) return 'idle'; return pose(); };
  F1.musicNow = () => { const S = F1_S, G = S.snag; return !S.five ? now() : S.over > 150 ? 'dawn' : S.heave ? 'view' : G && G.s.last ? 'still' : S.knot > 2 ? 'trail2' : S.knot > 1 ? 'view' : S.knot > 0 ? 'walk' : 'water'; };          // (level 1's, lent)
  play.watching = () => F1_S.five > 0 && (F1_S.five < L5.FREE || F1_S.heave > 0 || F1_S.pat > 0 || F1_S.over > 0) || watching();
  play.drawHUD = function(){ const S = F1_S, t = S.five; hud.apply(this, arguments); if(!t) return; const a = 1 - TK.ease((t - L5.BLACK) / (L5.UP - L5.BLACK)); if(a > 0){ ctx.globalAlpha = a; ctx.fillStyle = '#000'; ctx.fillRect(0, 0, VW, VH); ctx.globalAlpha = 1; } if(t > 30 && t < 230) l2Card(t - 30); };
  play.drawWorld = function(){ if(!F1_S.five) return world.call(this); l5Reeds(false); l5Giant(); world.call(this); l5Light(); for(const s of F5.under) l5LogDraw(s); F5.knots.forEach(l5KnotDraw); for(const s of F5.arms) l5ArmDraw(s, false); };
  play.drawWorldFront = function(){ front.call(this); if(!F1_S.five) return; for(const s of F5.arms) l5ArmDraw(s, true); l5Reeds(true); if(F1_S.shine > 0.05) glow(l1Mid(), P.y + P.h - 2, {size: 12, colour: COL.gold[1], intensity: 0.4 * F1_S.shine, pulse: 0}); }; }

// ═══ Level 6: Teeth, the rough version (LEVEL_06.md) ═══
// It goes straight on from level 5, on the same ground (level-06-land.js), with S.six counting: 0 in the other levels; in this one, frames since it began.
// THE JAWS  the same plant as level 3's, and it's turned. Then, Moon's tap ran on ahead of his father, opening them. Now they open by themselves, and it's just before they strike
//   the beat     all of them keep the same one (J6). Open; wide, and quite still; the lip comes down; and it snaps. Then shut, a while, right across the way. S.beat6 goes round once every J6.T
//   the wave     in a row each opens a little after the last (lag), so the opening runs on ahead of him at the pace of a good run. Keep up, and it's as good as Moon's tap was. Fall behind, and
//                it's lower and lower: that's when he slides
//   their own    they don't know he's there. The beat never waits for him, or hurries
//   what it costs  a knock: 48 pixels, and nothing for a second and a half (level 2's). No traps: whichever side he's on, it opens again
// THE NO    Moon taps the first, as he always has. It opens; he's so proud he stands in it; and it snaps at him. Barnes has him out in time, and has his own hand bitten. And from then on it's no
// THE ASK   one's clamped, and only opens to a tap (level 3's Stop Point). So Barnes has to hold out his hand to it, and ask: Down. Moon isn't quick about it
// THE LOOK  Barnes gets down to him, to put it right. Moon's looking past him: and the land moves, once, a long way off (level-06-art.js). By the time his father looks, it's stopped
//   S.bite  frames of the no    S.ask  frames of the ask    S.over  frames of the end    S.shift  how far the land's gone, 0 to 1
const J6 = {T: 176, OPEN: 14, WIDE: 58, SINK: 88, LOW: 122, SNAP: 126, DOWN: 0.32};
const L6 = {BLACK: 20, UP: 110, FREE: 230, BITE: {OUT: 14, MOUTH: 40, TELL: 78, SNAP: 96, HOLD: 122, AGAIN: 150, NO: 176, END: 214}, ASK: {LOOK: 20, GO: 74, TAP: 104, END: 122}, END: {DOWN: 70, REACH: 110, DROP: 215, SHIFT: 250, STILL: 610, TURN: 690, END: 800}};
const l6On = () => CUR && CUR.L === F1 && CUR.num === 6;
const L6_JAWS = F6.jaws.map((j, i) => ({...j, i, g: f1y(j.x), row: i < F6.jaws.last ? 0 : 1, o: 0, m: 0, q: 0, open: 0, c: {x: j.x - 11, y: -999, w: 22, h: 170, t: 'g'}})), L6_FIRST = L6_JAWS.find(j => j.first), L6_STOP = L6_JAWS.find(j => j.stop);
for(const j of L6_JAWS) F1.colliders.push(j.c);
// how far open: [its hood, its other half], 0 to 1; and whether it's striking. p: where it's got to in the beat
const l6Pose = p => p < J6.OPEN ? [TK.ease(p / J6.OPEN), TK.ease(p / J6.OPEN)] : p < J6.WIDE ? [1, 1] : p < J6.LOW ? [1 - (1 - J6.DOWN) * TK.ease((p - J6.WIDE) / (J6.SINK - J6.WIDE)), 1] : p < J6.SNAP ? [J6.DOWN * (1 - (p - J6.LOW) / 4), 1 - (p - J6.LOW) / 4] : [0, 0];
const l6At = j => { const S = F1_S, t = (j.row ? S.beat6b : S.beat6) - j.lag; return ((t % J6.T) + J6.T) % J6.T; };
const l6Clear = j => 13 + 28 * j.o;                                             // how much room there is under its teeth
const l6Over = j => Math.abs(j.x - l1Mid()) < 11 + P.w / 2 && Math.abs(P.y + P.h - j.g) < 70;
function l6Snap(j){ const near = l3Clamp(1 - Math.abs(j.x - l1Mid()) / 300); j.q = 10; if(near <= 0) return; SND.hit('podLeaf', 0.35 + 0.9 * near); SND.hit('podRise', 0.3 + 0.7 * near, j.i); if(near > 0.3) burst(j.x, j.g - 14, PL_TIPS[1], 4); }
// it's got him: a knock, away from it, and he's lost his run
function l6Bitten(j){ if(!lgHit(j.x, true)) return; const S = F1_S; S.hits6++; P.slide = 0; P.runT = 0; S.shyT = 60; }
function l6Jaws(){ const S = F1_S, b = S.bite, B = L6.BITE; if(!S.bite || b > B.NO) S.beat6++; S.beat6b++;
  for(const j of L6_JAWS){ if(j.q > 0) j.q--; const was = j.o, over = l6Over(j); let o, m;
    if(j.stop){ if(j.open && (Math.abs(j.x - l1Mid()) > 60 && l1Mid() > j.x || Math.abs(j.x - l1Mid()) > 200) && !S.ask){ j.open = 0; l6Snap(j); } const to = j.open ? 1.15 : 0.03; j.o += (to - j.o) * (to > 1 ? 0.2 : 0.34); j.m = j.o; o = null; j.hot = !!j.open; }
    else if(j.first && !S.bit6){ if(!b || b < B.OUT) o = m = 0.03 + 0.03 * Math.sin(frame / 38); else [o, m] = b < B.SNAP ? [TK.ease((b - B.OUT) / 14), 1].map(v => Math.min(v, TK.ease((b - B.OUT) / 14))) : [0, 0]; j.hot = b > B.TELL && b < B.SNAP ? 1 : b >= B.OUT && b < B.SNAP ? 2 : 0; if(b === B.SNAP) l6Snap(j); }
    else { const p = l6At(j); [o, m] = l6Pose(p); if(p >= J6.LOW && p < J6.LOW + 1) l6Snap(j); if(p >= J6.SNAP) o = m = 0.02 + 0.02 * Math.sin((frame + j.i * 23) / 38); j.hot = p < J6.SNAP ? (p > J6.OPEN ? 1 : 2) : 2;
      // his head's in the way of it, or he is
      if(over && P.y + P.h - j.g < 6 && j.g - P.y > 13 + 28 * o + 1 && (o < was || o < 0.1)) l6Bitten(j); }
    if(o !== null){ j.o = o; j.m = m; }
    const shut = j.m < 0.5, low = l6Clear(j) < 25; j.c.y = !(shut || low) || over && (LG_S.win > 0 || P.y + P.h > j.g - 13 - 28 * j.o - 2 && !(P.slide || P.crouch)) ? -999 : j.g + (shut ? 2 : -Math.round(l6Clear(j))) - j.c.h; } }

// ── Moon ──
Object.assign(F1_C.moonDoes, {
  // he taps it, as he always has; and he's so pleased with it that he's in its mouth when it shuts. Then his father has him, tight; and he wants to try again; and he can't
  bite6(M, px0, py0){ const S = F1_S, t = S.bite, B = L6.BITE, j = L6_FIRST, e = Math.sign(j.x - M.fx) || 1, hx = l1Mid() + P.dir * 11, hy = P.y + 13;
    if(t < B.MOUTH){ const k = TK.ease(t / B.OUT), in1 = TK.ease((t - 22) / 16); M.x = M.fx + (j.x - e * 12 - M.fx) * k + e * 13 * in1; M.y = M.fy + (j.g - 24 - M.fy) * k + 21 * in1; return 4 * e; }
    if(t < B.SNAP - 7){ M.x = j.x + e; M.y = j.g - 2 - Math.abs(Math.sin((t - B.MOUTH) / 6)) * 9; return -4 * e; }                                    // (look, look what I did)
    const back = TK.ease((t - B.SNAP + 7) / 9); if(t < B.HOLD){ M.x = j.x + (hx - j.x) * back; M.y = j.g - 4 + (hy - j.g + 4) * back; return 3; }
    const want = Math.sin(l3Clamp((t - B.HOLD) / (B.AGAIN - B.HOLD + 14)) * Math.PI), go = TK.ease((t - B.NO) / 24); M.x = hx + 15 * want + (px0 - hx) * go; M.y = hy - 3 * want + (py0 + 4 - hy) * go; if(go >= 1){ F1K.moon('pack'); return 0; } return t < B.AGAIN ? 4 : -2 * (1 - go); },
  // stood by another of them: he starts to lean out to it. His father's hand; and he goes back in, and doesn't ask again
  want6(M, px0, py0){ const S = F1_S, t = M.t, k = TK.ease(t / 24) * (1 - TK.ease((t - 40) / 20)); if(t > 30 && t < 74) S.arm = Math.min(1, S.arm + 0.1); M.x = px0 + P.dir * 15 * k; M.y = py0 + 3 * k + 4 * TK.ease((t - 40) / 20); if(t > 84){ F1K.moon('pack'); return 0; } return t < 34 ? 4 * P.dir : -3 * P.dir; },
  // asked. He looks at the hand; he looks away; and he goes, in his own time, and does it
  ask6(M, px0, py0){ const S = F1_S, t = S.ask, A = L6.ASK, j = L6_STOP, e = Math.sign(j.x - px0) || 1; if(!t){ F1K.moon('pack'); return 0; } if(t < A.GO){ M.x += (px0 - M.x) * 0.3; M.y += (py0 + (t < A.LOOK ? 4 : 1) - M.y) * 0.1; return t < A.LOOK ? -3 * e : t < 48 ? 3 * e : -3 * e; }
    const k = TK.ease((t - A.GO) / (A.TAP - A.GO)) * (1 - TK.ease((t - A.TAP - 3) / 14)), to = j.x - e * 13; M.x = px0 + (to - px0) * k; M.y = py0 + (j.g - 24 - py0) * k; return 4 * e; },
  // down on the ground in front of his father, and looking past him
  far6(M, px0, py0){ const S = F1_S, t = S.over, E = L6.END, x = M.at ?? (M.at = l1Mid() + 17), g = f1y(x) - 1, k = TK.ease(M.t / 22); M.x = M.fx + (x - M.fx) * k; M.y = M.fy + (g - M.fy) * k - Math.sin(k * Math.PI) * 10; if(S.thud > 0) M.y -= Math.sin(S.thud / 14 * Math.PI) * 2.5;
    if(t > E.STILL + 24 && t < E.TURN + 10){ M.y -= Math.abs(Math.sin((t - E.STILL) / 6)) * 7; return t % 34 < 17 ? -5 : 5; } return t < E.SHIFT ? 1 : 5; },
});
function l6Moon(){ const S = F1_S, m = l1Mid(), M = S.moon; if(S.shyT > 0) S.shyT--;
  // on his father's back he's down low now, and lower as they come to one that isn't open
  let near = null; for(const j of L6_JAWS){ const d = (j.x - m) * P.dir; if(d > -12 && d < 46 + Math.abs(P.vx) * 26 && (!near || d < (near.x - m) * P.dir)) near = j; }
  S.brace = S.bit6 && M.mode === 'pack' && (S.shyT > 0 || near && !near.stop && near.o < 0.9) ? -1 : 0;
  S.still6 = P.grnd && Math.abs(P.vx) < 0.06 && !S.over ? S.still6 + 1 : 0; const by = L6_JAWS.find(j => Math.abs(j.x - m) < 48 && Math.abs(P.y + P.h - j.g) < 40);
  if(!S.bit6 && !S.bite && S.six > L6.FREE && by && by.first && S.still6 > 16){ S.bite = 1; P.dir = Math.sign(by.x - m) || 1; F1K.moon('bite6'); }
  if(S.bit6 && !S.no6 && !S.bite && by && !by.first && !by.stop && S.still6 > 26 && M.mode === 'pack'){ S.no6 = 1; P.dir = Math.sign(by.x - m) || 1; F1K.moon('want6'); } }
// ── the no ── he's held for it: three seconds and a half, once
function l6Bite(){ const S = F1_S, B = L6.BITE; if(!S.bite) return; const t = ++S.bite; l2Hold(); if(t === B.OUT){ SND.hit('podOpen'); burst(L6_FIRST.x, L6_FIRST.g - 22, PL_TIPS[1], 5); } if(t === B.MOUTH) SND.sfx('moonYes'); if(t === B.TELL) SND.sfx('tell');
  S.arm = t > B.TELL + 4 && t < B.SNAP + 4 || t > B.AGAIN - 10 && t < B.NO ? Math.min(1, S.arm + 0.14) : Math.max(0, S.arm - 0.1);
  if(t === B.SNAP){ lgHit(L6_FIRST.x, true); P.inv = 0; } if(t > B.SNAP) P.dir = Math.sign(L6_FIRST.x - l1Mid()) || 1; if(t >= B.END){ S.bite = 0; S.bit6 = 1; S.arm = 0; S.beat6 = J6.LOW + 20; } }          // (and there it goes, by itself)
// ── the ask ── Down, beside the clamped one, and his hand goes out to it
function l6Ask(){ const S = F1_S, A = L6.ASK, j = L6_STOP, m = l1Mid(); if(!S.ask){ const at = !j.open && j.o < 0.3 && Math.abs(j.x - m) < 52 && Math.abs(P.y + P.h - j.g) < 30 && P.grnd; S.by6 = at ? S.by6 + 1 : 0; if(at && S.by6 > 50) showToast(TOUCH ? 'ACTION TO ASK HIM' : 'DOWN TO ASK HIM', 20); if(!at || !P.crouch || P.slide || Math.abs(P.vx) > 0.5) return; S.ask = 1; S.dir6 = Math.sign(j.x - m) || 1; F1K.moon('ask6'); }
  const t = ++S.ask; l2Hold(); P.dir = S.dir6; S.arm = t < A.TAP + 6 ? Math.min(1, S.arm + 0.06) : Math.max(0, S.arm - 0.12);
  if(t === A.TAP){ j.open = 1; S.asked6 = 1; S.beat6b = -18; SND.hit('podOpen'); burst(j.x, j.g - 24, PL_TIPS[1], 6); } if(t > A.END){ S.ask = 0; S.arm = 0; F1K.moon('joy'); S.moon.bud = {}; S.moon.t = 30; } }
// ── the end ──
function l6End(){ const S = F1_S, E = L6.END; if(!S.over){ if(l1Mid() < F6.marks.look || !P.grnd || l1Mid() < 0) return; S.over = 1; } const t = ++S.over; l2Hold(); if(t < 40) K.ArrowRight = true; if(S.thud > 0) S.thud--;
  if(t === E.DOWN) { S.moon.at = undefined; F1K.moon('far6'); } S.arm = t > E.REACH && t < E.DROP ? Math.min(1, S.arm + 0.04) : Math.max(0, S.arm - 0.04);
  if(t > E.DROP + 20 && t < E.TURN) P.dir = -1; if(t >= E.TURN) P.dir = 1;                                     // (he's looking back the way they came, at what bit them)
  const u = l3Clamp((t - E.SHIFT) / (E.STILL - E.SHIFT)); S.shift = u * u * (3 - 2 * u); if(t === E.SHIFT){ SND.hit('ridgeOut'); SND.sfx('drop'); }
  if(t > E.SHIFT && t < E.STILL && (t - E.SHIFT) % 72 === 20){ SND.hit('ridgeFall', 0.9); S.thud = 14; for(let i = 0; i < 7; i++) burst(camX + Math.random() * VW, f1y(camX + VW / 2) - 1, faLight().earth[3], 1); }
  if(t === E.STILL + 24){ SND.sfx('moonNear', {gain: 1}); S.note = 46; } if(t > E.END && !gameover){ gameover = win = true; overAt = frame; P.vx = 0; } }
function l6Guide(){ const S = F1_S, m = l1Mid(), j = L6_STOP; if(S.over || S.bite || S.ask || S.idle < 480) return null; if(!j.open && Math.abs(j.x - m) < 60) return {x: j.x, y: j.g - 70}; return {x: m + 90, y: f1y(m + 90) - 34}; }

{ const play = F1.play, start = play.start, tick = play.tick, hud = play.drawHUD, world = play.drawWorld, front = play.drawWorldFront, guide = F1.guide, now = F1.musicNow, pose = F1.pose, watching = play.watching, before = play.beforeStep, noPause = play.hidePauseBtn;
  play.start = function(){ start.call(this); const S = F1_S, on = l6On(); Object.assign(S, {six: on ? 1 : 0, bite: 0, bit6: 0, no6: 0, ask: 0, asked6: 0, by6: 0, still6: 0, beat6: 0, beat6b: 0, hits6: 0, shyT: 0, shift: 0});
    for(const j of L6_JAWS){ Object.assign(j, {o: 0, m: 0, q: 0, open: 0, hot: 0}); j.c.y = -999; } if(!on) return;
    S.four = L4.FREE + 1; S.lit = 1; L4.wall.x = F6.marks.start - 86; for(const c of F1_C.crumbs) c.got = c.x < F6.marks.start; F1K.moon('pack'); S.moon.placed = false; };
  play.beforeStep = function(){ if(before) before.call(this); if(F1_S.six) lgBeforeStep(); };
  play.tick = function(){ const S = F1_S; if(S.six && S.six < L6.FREE) l2Hold(); tick.call(this); if(!S.six) return; S.six++; l2Knock(); LG_S.support = null; if(S.moon.mode !== 'want6' && !S.bite && !S.ask && !S.over) S.arm = Math.max(0, S.arm - 0.1); l6Bite(); l6Ask(); l6Jaws(); l6Moon(); l6End(); };
  play.drawWorld = function(){ world.call(this); if(F1_S.six) for(const j of L6_JAWS) if(l4See(j.x, 60)) l6Jaw(j); };
  play.drawWorldFront = function(){ front.call(this); if(F1_S.six) for(const j of L6_JAWS) if(l4See(j.x, 60)) l6Jaw(j, true); };
  F1.guide = () => F1_S.six ? l6Guide() : guide();
  F1.musicNow = () => { const S = F1_S, m = l1Mid(), M = F6.marks; return !S.six ? now() : S.over ? 'still' : S.bite > L6.BITE.TELL ? 'still' : !S.bit6 ? 'walk' : m > M.clamp + 30 ? 'surge' : m > M.clamp - 260 ? 'under' : m > M.brow - 40 ? 'chase' : 'under'; };          // (level 1's, lent)
  F1.pose = () => { const S = F1_S; if(S.six && S.over > 60 && S.arm <= 0.02 && S.over < L6.END.TURN) return 'b_idle'; return pose(); };
  play.watching = () => F1_S.six > 0 && (F1_S.six < L6.FREE || F1_S.over > 0 || F1_S.bite > 0) || watching();
  play.hidePauseBtn = () => F1_S.six ? F1_S.over > 0 : noPause();
  play.drawHUD = function(){ const S = F1_S, t = S.six; hud.apply(this, arguments); if(!t) return; const a = 1 - TK.ease((t - L6.BLACK) / (L6.UP - L6.BLACK)); if(a > 0){ ctx.globalAlpha = a; ctx.fillStyle = '#000'; ctx.fillRect(0, 0, VW, VH); ctx.globalAlpha = 1; } if(t > 30 && t < 230) l2Card(t - 30); }; }

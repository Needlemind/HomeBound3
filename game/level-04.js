// ═══ Level 4: Lake, the rough version (LEVEL_04.md) ═══
// Morning, the same place, and no cut: the night's just gone by. It's level 1's world again, F1, with S.four counting: 0 in the other levels; in this one, frames
// since it began. "What's the point of this level?" (Scott): Moon wants something for himself, for the first time, and his father thinks it's a game.
//   Moon     is looking for her. He calls to the water, and she doesn't answer; but the weed does. It's what gets them over, and it's what brings the whole lake down on them.
//            And then she does answer, and it costs her
//   Barnes   thinks they're playing. He's got his own reason to cross: bubbles, coming up where the Kestrel was dragged under
//   the player works out where Moon should call from (level-04-call.js); and sees a planet at war with itself. They don't know who the gold one is. He never sees her: he thinks he
//            kicked free. Moon sees
// THE WATER  he floats, and it carries him: short of two thirds over, back to the bank he left; past that, on to the far one. So it says no, and never keeps him.
//            The last only ever goes his way (flow: 1). Petals on the top show which way it's going
// THE SKIM   (engine/player.js) is how he travels, where there's no weed to stop it
// THE WEED   follows him, snatches at him and just misses; and in the last water, once, it has him. It never hurts him, or pulls him under. All of it's one plant, drawn one way
//            (l4Ribbon, l4Blade)
// THE FIGHT  in the last water: l4Fight, below. It's played, not watched. Whatever the player does, he's held, and whatever they do, he's freed
//   S.four  frames    S.dips  times he's ended up in deep water    S.skims  times he's skimmed    S.fol  what's following    S.over  frames of the end
const L4 = {CARD: 40, STONE: 190, CALL: 290, STONE2: 440, BACK: 500, FREE: 540, BLACK: 30, UP: 130, WALL: LK.SHORE - 540, TURN: 0.68, FLOW: 1.35, END: 540, wall: {x: LK.SHORE - 550, y: -999, w: 10, h: 900, t: 'g'}};
F1.colliders.push(L4.wall); for(const p of F4.pads) F1.colliders.push(p);
const l4On = () => CUR && CUR.L === F1 && CUR.num === 4;
const L4_END = F4.marks.far + 74, L4_NOTES = [62, 64, 66, 69, 71, 74, 76, 78, 81, 83, 86, 88, 90];
const L4_WET = (() => { const out = []; let a = -1; for(let x = LK.SHORE; x <= F1.w; x++){ const wet = x < F1.w && F1_Y[x] > LK.Y; if(wet && a < 0) a = x; if(!wet && a >= 0){ out.push([a, x]); a = -1; } } return out; })();       // every stretch of it, shallow or deep
const L4_LAST = F4.waters.at(-1), l4Water = x => F4.waters.find(w => x > w.a && x < w.b);
const l4Flow = x => { const w = l4Water(x); if(!w) return 0; const u = (x - w.a) / (w.b - w.a), edge = l3Clamp(Math.min(x - w.a, w.b - x) / 40 + 0.25); return edge * (w.flow > 0 || u > L4.TURN ? L4.FLOW : -L4.FLOW); };
const l4See = (x, r = 30) => x > camX - r && x < camX + VW + r;

// ── over from the night ── no cut (a fade means time's passed, and the night has shown it). He's where he was, and Moon, and the view, and the light
function l4Go(){ const S = F1_S, him = {x: P.x, y: P.y, dir: P.dir, anim: P.anim, at: P.at, grnd: true}, moon = {...S.moon}, kept = [camX, camY, frame, blink, S.sky, S.stones], t = NT.terrain.tiles; NT.terrain.tiles = new Map();
  advance(); F1_TERRAIN.tiles = t; F1_TERRAIN.viewAt = ''; Object.assign(P, him); Object.assign(S.moon, moon); [camX, camY, frame, blink, S.sky] = kept; S.fresh4 = 1; S.cx = camX; S.cy = camY; F1K.moon('shore'); }

// ── Moon ──
Object.assign(F1_C.moonDoes, {
  // at the edge, where she was. He flicks a stone out over it, and the weed has it. He calls; he waits; she doesn't come, but all the weed does, and heaps up at his feet. He tries
  // another stone: and it's away, all across. (That's the whole level, before the player's touched a thing.) Back to his father
  shore(M, px0, py0){ const S = F1_S, x = NT_EDGE - 7, t = S.four; M.x = x; M.y = f1y(x) - 1; if(t === L4.STONE || t === L4.STONE2){ S.stone = {x: x + 6, y: M.y - 4, v: 3.5, vy: t === L4.STONE ? -0.9 : -2.4, n: 0, t: 0}; SND.sfx('moonYes'); }
    for(const s of [L4.STONE, L4.STONE2]) if(t > s - 34 && t < s) return -4 * TK.ease((t - s + 34) / 20); if(t === L4.CALL) l4Heard(L4_CHOKED[0], x); if(S.sing) S.sing.stay = L4C.LINGER; if(t > L4.BACK){ S.sing = null; L4_CHOKED[0].stay = 40; M.bud = {}; F1K.moon('joy'); } return t > L4.CALL - 20 ? 4 + 1.5 * Math.sin(t / 30) : 3; },
  // thrown clear, he's in front of his father, hauling at him; till something gold comes up behind, and he stops, and stares at it
  tug(M, px0, py0){ const S = F1_S, k = TK.ease(M.t / 16), see = S.her > 12, t = M.t, x = l1Mid() + 21 + (see ? 3 : 2.5 * Math.sin(t / 4)), y = P.y + (see ? 0 : 5) + Math.sin(t / 7) * 2; M.x = M.fx + (x - M.fx) * k; M.y = M.fy + (y - M.fy) * k - Math.sin(k * Math.PI) * 16; return see ? -5 : 5; },
  // down off his father's shoulder, to the edge of it, behind his back: he can see something
  sees(M, px0, py0){ const x = L4_END - 40, k = TK.ease(M.t / 50); if(F1_S.over > L4H.ON - 10){ F1K.moon('pack'); return 0; } M.x = M.fx + (x - M.fx) * k; M.y = M.fy + (f1y(M.x) - 1 - M.fy) * TK.ease(M.t / 26) - (k < 1 ? Math.abs(Math.sin(M.t / 6)) * 4 : 0); return -4 - Math.sin(M.t / 24); },
});
function l4Moon(){ const S = F1_S, m = l1Mid(); S.brace = P.skim ? 1 : 0;                                  // (out over the water, he's up on tiptoe for all of it)
  const s = S.stone; if(s){ s.t++; s.x += s.v; s.vy += 0.14; s.y += s.vy; if(s.y >= LK.Y - 1 && s.vy > 0){ s.n++; const caught = l4Choke(s.x); if(caught) SND.sfx('weed'); if(s.n > 6 || caught){ burst(s.x, LK.Y - 1, '#eaf6f0', 4); S.stone = null; } else { s.y = LK.Y - 1; s.v *= 0.95; s.vy = -(1.5 - s.n * 0.17); } l4Ring(s.x, 0.5); MUSIC.tap('skimHop', 0.35, L4_NOTES[s.n + 1]); } } }

// ── the water ──
function l4Ring(x, k){ F1_S.rings.push({x, t: 0, k}); }
function l4WaterTick(){ const S = F1_S, m = l1Mid(), w = l4Water(m); S.rings = S.rings.filter(r => ++r.t < 60); for(const p of F4.pads) p.k *= 0.9;
  if(P.skim && !S.skimming) S.skims++; S.skimming = P.skim > 0;
  if(P.afloat && w){ if(!S.deep) S.dips++; S.deep = 40; } else if(S.deep > 0) S.deep--;
  // what's under it: it keeps after him, wherever there's water, and never quite shows itself
  const F = S.fol, span = L4_WET.find(([a, b]) => m > a - 60 && m < b + 20) || L4_WET.find(([a]) => a > m); if(span && S.four > L4.FREE){ const to = Math.max(span[0] + 16, Math.min(span[1] - 16, m - P.dir * 34)), v = Math.max(-2.6, Math.min(2.6, (to - F.x) * 0.03)); if(Math.abs(to - F.x) > 700) F.x = to; F.v += (v - F.v) * 0.06; F.x += F.v; }
  // it brushes his legs
  const wet = P.wet && !P.skim && P.y + P.h > LK.Y + 5; if(S.touch > 0) S.touch--; S.hold += ((S.touch > 0 && wet ? 1 : 0) - S.hold) * 0.08; if(wet && S.touch <= 0 && --S.next <= 0){ S.touch = 62; S.next = 250 + 120 * hash2(S.four, 5); l4Ring(m - P.dir * 6, 0.5); l4Ring(m + 9, 0.35); SND.sfx('weed'); } }

// ── it snatches at him ── from the second water on: it stops, all of it pointing (its tell); it lunges; it closes on where he was. Never on him: it stops short of him, wherever he goes
const L4_SN = {TELL: 34, UP: 46, SHUT: 58, END: 92};
function l4Snatch(){ const S = F1_S, F = S.fol, m = l1Mid(), near = Math.abs(F.x - m), wet = P.wet || P.skim > 0 || !!l4Riding(); if(F.sn){ if(near < 22 && F.sn > L4_SN.TELL && F.sn < L4_SN.SHUT) F.sn = L4_SN.SHUT; if(++F.sn > L4_SN.END){ F.sn = 0; F.rest = 300 - 34 * F4.waters.filter(w => m > w.a).length + 120 * hash2(S.four, 7); } if(F.sn === L4_SN.UP){ l4Ring(F.x, 1); burst(F.x, LK.Y - 1, '#eaf6f0', 7); SND.sfx('weed'); } return; }
  if(m < F4.marks.w2 || S.fight || S.over || !wet || near > 95 || near < 24 || f1y(F.x) < LK.Y + 14) return; if(--F.rest <= 0){ F.sn = 1; SND.sfx('tell'); } }
// where its claw's got to: [x, y], or null
function l4Claw(){ const F = F1_S.fol, t = F.sn; if(t < L4_SN.TELL) return null; const m = l1Mid(), side = Math.sign(F.x - m) || -1, k = t < L4_SN.UP ? TK.ease((t - L4_SN.TELL) / (L4_SN.UP - L4_SN.TELL)) : 1 - TK.ease((t - L4_SN.SHUT) / (L4_SN.END - L4_SN.SHUT)); let x = F.x + side * Math.min(0, 19 - Math.abs(F.x - m)) * k; if(Math.abs(x - m) < 17) x = m + side * 17; return [x, LK.Y + 10 - 26 * k, k]; }

// ── the fight ── in the last water, near the far side. All that's been following him comes up behind him at once, higher than he is, and takes him: out of the skim, if he's skimming.
// He can pull at it, and it pulls him back. Then a gold arm comes up out of the deep behind him, goes round it, and tightens till it lets go. He's looking the other way, and off he goes.
// Once he's on the bank it turns on her instead: winds round her, and drags her under
//   S.fight, S.grab, S.her, S.free   frames since it rose, since it had him, since she came, since he was loose    S.gx  where it's got him
//   S.wx, S.wh   where it is, how far up (0 to 1)    S.turn, S.sink   how far round her it's wound; how far down they've gone
const L4H = {CRY: 640, GO: 430, CATCH: 215, BACK: 34, HELD: 104, FREE: 58, TURN: [110, 190], SINK: [205, 320], CALL: 350, LOOK: 384, ON: 470};
const l4Held = () => F1_S.grab > 0 && !F1_S.free;
function l4Fight(){ const S = F1_S, w = L4_LAST, m = l1Mid(); if(!S.fight){ if(m < w.b - L4H.GO || m > w.b - 110) return; S.fight = 1; S.wx = m - 130; viewTo(0.66, {frames: 80}); SND.sfx('tell'); return; }
  S.fight++; S.wh = Math.min(1, S.wh + 1 / 60);
  if(!S.grab){ S.wx += Math.max(-1, Math.min(4.6, (m - 44 - S.wx) * 0.08)); if(S.fight % 22 === 0){ l4Ring(S.wx + 8, 1); SND.sfx('weed'); }
    if(m > w.b - L4H.CATCH){ S.grab = 1; S.gx = m; P.skim = 0; P.vx = 0; P.vy = Math.max(P.vy, 1); SND.sfx('weed'); SND.sfx('splash'); l4Ring(m, 1.4); burst(m, LK.Y - 1, '#eaf6f0', 16); F1K.moon('tug'); } }
  else if(!S.free){ S.grab++; S.wx += (S.gx - L4H.BACK - S.wx) * 0.12; const go = K.ArrowRight || K.KeyD ? 1 : 0, yank = Math.max(0, Math.sin(S.grab / 9)), back = 12 * TK.ease(S.grab / 70), to = S.gx - back + go * 7 * (1 - yank) - 4 * yank;           // (he pulls; it pulls harder)
    K.ArrowLeft = K.KeyA = false; P.x += (to - m) * 0.16; P.vx = 0; P.dir = 1; P.skim = 0; P.vy = Math.max(P.vy, -0.8); P.swim = Math.min(P.swim, go ? 0.6 : 0.2); if(S.grab % 28 === 0){ l4Ring(m, 0.7); burst(m + 4, LK.Y - 1, '#eaf6f0', 4); SND.sfx('weed'); }
    if(S.her === L4H.FREE){ S.free = 1; P.push = 16; P.pushV = 3; S.lit = 1; l4Ring(m, 1.6); burst(m - 6, LK.Y - 1, '#eaf6f0', 18); F1K.moon('pack'); } }
  else S.free++;
  if(!S.her){ if(S.grab > L4H.HELD){ S.her = 1; S.hx = S.wx; l4Ring(S.wx - 30, 1.4); burst(S.wx - 30, LK.Y - 1, '#eaf6f0', 14); SND.sfx('splash'); SND.sfx('farCall'); } }                         // (she's answered him)
  else { S.her++; const pull = TK.ease((S.her - 30) / 40); S.wx = S.hx - 22 * pull + Math.sin(S.her * 0.55) * 1.1 * pull * (1 - S.turn); if(S.her % 40 === 0 && !S.sink) l4Ring(S.wx, 0.9); }
  S.turn = TK.ease((S.over - L4H.TURN[0]) / (L4H.TURN[1] - L4H.TURN[0])); S.sink = TK.ease((S.over - L4H.SINK[0]) / (L4H.SINK[1] - L4H.SINK[0])); if(S.over > L4H.SINK[0] && S.over < L4H.SINK[1] && S.over % 9 === 0) l4Ring(S.wx - 20 + 40 * hash2(S.over, 3), 0.6); }

// ── the end ── dry land. He gets his breath, looking the way he's going. Behind him it goes for her; Moon sees the last of the light, and calls. So Barnes looks round: and there's only water
function l4Over(){ const S = F1_S; if(!S.over){ if(l1Mid() < L4_END || !P.grnd) return; S.over = 1; } l2Hold(); if(S.over === 30 && S.fight && S.her < 190){ P.dir = 1; return; }                          // (let her hold it a while first)
  const t = ++S.over; if(t === 2) P.dir = 1; if(t === L4H.TURN[0] - 24) F1K.moon('sees'); if(t === L4H.TURN[0]) SND.sfx('weed'); if(t === L4H.CALL){ SND.sfx('moonNear', {gain: 1}); S.note = 46; } if(t === L4H.CALL - 20) viewHome(150); if(t === L4H.LOOK) P.dir = -1; if(t === L4H.ON) P.dir = 1;
  if(t > L4.END && !gameover){ gameover = win = true; overAt = frame; P.vx = 0; } }

// words, for the buttons only, and only for whoever's stuck: how he's sent to call; then how a skim's done
function l4Say(){ const S = F1_S; if(S.four < L4.FREE || S.over) return; if(l1Mid() > L4_CHOKED[0].fb - 30){ const at = l4Spot(); if(at && at.side < 0 && S.idle > 300) showToast(TOUCH ? 'PRESS ACTION BY THE WATER' : 'PRESS DOWN BY THE WATER', 20); return; } const slow = S.idle > 200 && S.four > L4.FREE + 420; if(!S.calls1 && (slow || S.dips > 0 || S.choked > 0) && l4Spot()) showToast(TOUCH ? 'PRESS ACTION BY THE WATER' : 'PRESS DOWN BY THE WATER', 20);
  else if(S.calls1 && !S.skims && (S.dips > 0 || slow)) showToast(TOUCH ? 'RUN, AND HOLD ACTION AT THE WATER' : 'RUN, AND HOLD DOWN AT THE WATER', 20); }
// the arrow, for a player who's stood still eight seconds: the next thing to do
function l4Guide(){ const S = F1_S, m = l1Mid(), M = F4.marks, [A, B, C] = L4_CHOKED; if(S.over || S.four < L4.FREE || S.idle < 480) return null; const at = (x, y = f1y(x) - 34) => ({x, y}), called = c => c.stay > 60;
  if(m < A.fb) return called(A) ? at(LK.SHORE - 420) : at(A.na - 12); if(m < B.fb && P.y + P.h < LK.Y - 80) return at(B.na - 280, LK.Y - 124); if(m < B.fb) return called(B) ? at(B.na + 145, LK.Y - 80) : at(B.na - 12); if(m < C.fb) return called(C) ? at(C.log.x, LK.Y - 40) : at(C.na - 12);
  return m < M.last ? at(M.last) : at(m + 90, f1y(m + 90) - 30); }

{ const play = F1.play, start = play.start, tick = play.tick, key = play.key, camx = play.camX, camy = play.camY, cam = play.camera, hud = play.drawHUD, world = play.drawWorld, front = play.drawWorldFront, fg = play.drawFG, back = play.drawBackground, guide = F1.guide, pose = F1.pose, now = F1.musicNow, noPause = play.hidePauseBtn;
  play.start = function(){ start.call(this); const S = F1_S, on = l4On(); Object.assign(S, {four: on ? 1 : 0, fresh4: 0, dips: 0, skims: 0, skimming: false, deep: 0, rings: [], stone: null, calls1: 0, peer: 0, fol: {x: LK.SHORE + 170, v: 0, sn: 0, rest: 240}, fight: 0, grab: 0, free: 0, gx: 0, her: 0, wx: 0, hx: 0, wh: 0, turn: 0, sink: 0, touch: 0, next: 90, hold: 0, over: 0, look4: 0, up4: 0}); l4CallStart(on); for(const p of F4.pads) p.k = 0;
    F1.water = on ? LK.Y : 0; F1.waterX = on ? [LK.SHORE - 30, F1.w] : null; F1.surfX = L4_WET; F1.skim = on ? BOOTS.SKIM : null; L4.wall.y = on ? LK.Y - 800 : -999; if(!on) return;
    bootsStart(S); S.boots = true; F1.slide = BOOTS.SLIDE; F1.grace = BOOTS.GRACE; S.lit = 0; LEVEL.pace.run = RUN_MAX; if(P.x < LK.SHORE + 60){ P.y = f1y(l1Mid()) - P.h; P.grnd = true; }
    Object.assign(S, {take: 1, show: 4, settled: 0.5, look: -1, walked: true, jumped: true, crawled: true, found: true, free2: true}); Object.assign(LG_S, {win: 0, shove: null, support: null, earned: 0, rescue: 0, pend: null}); GM_STATE.flash = 0;
    Object.assign(F1E.R, {on: false, gone: 1, free: true, x: 8180}); F1E.E.clock = 1e6; for(const s of F1_STIRS) s.t = 99; for(const m of F1_HEAPS) m.k = 1; for(const c of F1_C.crumbs) c.got = c.x < LK.SHORE; F1K.moon('shore'); S.moon.x = NT_EDGE - 7; S.moon.y = f1y(NT_EDGE - 7) - 1; S.moon.placed = true; };
  play.tick = function(){ const S = F1_S; tick.call(this); if(!S.four) return; S.four++; if(S.fresh4) S.fresh4++; if(S.four < L4.FREE || S.over) l2Hold();
    bootsTick(S, true, true, 0.02); l4Moon(); l4CallTick(); if(S.at) S.calls1 = 1; { const at = l4Spot(), B = L4_CHOKED[1]; S.peer += ((S.at && S.at.c.w.over && l1Mid() < S.at.c.fb - 130 || at && at.c === B && B.stay <= 0 ? 1 : 0) - S.peer) * 0.025; } l4WaterTick(); l4Snatch(); l4Over(); l4Fight(); l4Say(); };          // (the view leans over: to where he's gone; or, before he's called, to the log that's out there)
  // (it's got him through a hop as well, or he could hop all the way across)
  play.wind = () => F1_S.four && !l4Held() && !P.skim && !P.grnd && (P.wet && P.y + P.h > LK.Y + 8 || F1_S.deep > 0) ? l4Flow(l1Mid()) : 0;
  play.downTaken = () => F1_S.four > 0 && l4DownTaken();
  { const before = play.beforeStep; play.beforeStep = function(){ if(before) before.call(this); for(const p of F4.pads) p.y = F1_S.four && P.skim ? LK.Y - 1 : -999; }; }       // (a lily pad will bounce him, going over it. It won't hold him)
  play.speed = () => l4Held() ? 0 : F1_S.four && P.wet ? 1 - 0.3 * F1_S.hold : 1;
  play.onSkim = (x, v, n) => { if(!F1_S.four || l4Snag(x)) return; l4Ring(x, v / 3.2); burst(x - P.dir * 3, LK.Y - 1, '#eaf6f0', 2 + Math.round(v)); burst(x, LK.Y - 1, '#9ccfd0', 2); MUSIC.tap('skimHop', 0.35 + 0.15 * v, L4_NOTES[Math.min(L4_NOTES.length - 1, n - 2)] || 62); };
  play.skimOn = on => { if(on !== 'p' || !F1_S.four) return false; const p = F4.pads.find(p => P.x + P.w > p.x && P.x < p.x + p.w && Math.abs(P.y + P.h - p.y) < 3); if(!p) return false; p.k = 1; P.skimV = Math.sign(P.skimV) * Math.min(4, Math.abs(P.skimV) + 0.75); return true; };
  play.key = function(e){ const S = F1_S; if(S.four && S.four < L4.FREE && !e.repeat && (e.code === 'Space' || e.code === 'Enter') && SAVE.get('sawLake', 0) && S.four > L4.UP){ S.four = L4.FREE; S.stone = null; S.sing = null; L4_CHOKED[0].stay = Math.min(L4_CHOKED[0].stay, 40); S.moon.bud = {}; F1K.moon('joy'); return; } key.call(this, e); };
  play.camX = function(){ const S = F1_S; if(!S.four) return camx.call(this); const x = l1Mid() - VW / 2 + S.lead * (1 - S.look4) - ((l1Mid() - S.wx) / 2 + 12) * S.look4 + 84 * S.peer, at = f1Glance(); return x + (at ? (at.g.x - VW / 2 - x) * at.k : 0); };
  play.camY = function(){ const S = F1_S, y = camy.call(this); return S.four ? y + 44 * (S.up4 += ((P.grnd ? P.on === 'p' && P.y + P.h < LK.Y - 80 && l1Mid() > F4.marks.a - 200 ? 1 : 0 : S.up4) - S.up4) * 0.05) : y; };      // (up on the long root, he can see the water he's making for)
  play.camera = function(){ if(cam) cam.call(this); const S = F1_S; if(!S.four) return; if(S.fresh4){ const k = 0.02 + 0.98 * TK.ease((S.four - L4.FREE) / 160); camX = S.cx += (camX - S.cx) * k; camY = S.cy += (camY - S.cy) * k; }                     // (from where the night left it)
    if(S.grab > 30){ S.look4 += ((S.over < L4H.LOOK + 40 ? 1 : 0) - S.look4) * 0.035; } };
  play.drawBackground = function(cx, cy){ const S = F1_S; if(!S.four) return back.call(this, cx, cy); const f = frame, y = cy - Math.max(0, cy - 320) * 0.76; frame = f + (S.sky || 0); try { back.call(this, cx, y); } finally { frame = f; } };
  play.drawWorld = function(){ const S = F1_S; if(S.four && camX < LK.SHORE + 300) runDraw(); world.call(this); if(!S.four) return; laReeds(); l3Water(); l4Lilies(); l4Thick(); l4Weed(); l4FightDraw(); l4Top(); };
  play.drawWorldFront = function(){ if(F1_S.four) bootsDraw(F1_S); front.call(this); if(F1_S.four){ l4Front(); l4FightDraw(true); } };
  play.drawFG = function(cx, cy){ fg.call(this, cx, cy); const S = F1_S; if(!S.four) return; const a = 0.75 * 0.55 * (1 - 0.6 * TK.ease((l1Mid() - LK.SHORE) / 2600)); ctx.globalAlpha = a; faWrap(faGet('bank', () => faBank(faLight())), cx * 0.5 + (frame + (S.sky || 0)) * 0.12 - (S.sky || 0) * 0.12, LK.Y - cy - 34); ctx.globalAlpha = 1; };      // the mist, thinning as the morning goes on
  F1.guide = () => F1_S.four ? l4Guide() : guide();
  F1.musicNow = () => { const S = F1_S; return !S.four ? now() : S.four < L4.FREE ? 'dawn' : S.her && S.over < L4H.SINK[0] + 40 ? 'her' : S.grab && !S.over ? 'chase' : S.fight ? S.over > L4H.ON ? 'dawn' : 'still' : l1Mid() > F4.marks.e ? 'view' : l1Mid() > F4.marks.c ? 'walk' : 'water'; };     // (level 1's, lent)
  F1.pose = () => { const S = F1_S; if(!S.four) return pose(); if(S.four < L4.FREE) return 'b_idle'; return pose(); };
  play.drawHUD = function(){ const S = F1_S, t = S.four; if(!t) return hud.apply(this, arguments); const a = S.fresh4 ? 0 : 1 - TK.ease((t - L4.BLACK) / (L4.UP - L4.BLACK)); if(a > 0){ ctx.globalAlpha = a; ctx.fillStyle = '#000'; ctx.fillRect(0, 0, VW, VH); ctx.globalAlpha = 1; }
    if(t > L4.CARD && t < L4.CARD + 200) l2Card(t - L4.CARD); else if(t < L4.FREE && t > L4.UP && SAVE.get('sawLake', 0)) pxc(TOUCH ? 'JUMP TO SKIP' : 'SPACE TO SKIP', VH - 11, FRM.help); if(t === L4.FREE) SAVE.set('sawLake', 1); };
  play.hidePauseBtn = () => F1_S.four ? F1_S.four < L4.UP && !F1_S.fresh4 : noPause(); }

// ── drawing ── a rough pass: the shapes and where they are; its art comes later
// the weed: long ribbons from the bottom, all of it swaying; near him it leans his way. At the last it stops, and points
const L4_WEED = L4_WET.filter(([a]) => a > F4.marks.e).flatMap(([a, b], s) => { const out = []; for(let x = a + 14; x < b - 10; x += 13 + 16 * hash2(x, 61)){ const d = f1y(x) - LK.Y; if(d > 7 && hash2(x, 62) < 0.8) out.push({x: Math.round(x), d, len: Math.min(d - 2, 8 + d * (0.45 + 0.5 * hash2(x, 63))), ph: hash2(x, 64) * 6}); } return out; });
const L4_GREEN = ['#1d5050', '#1c4f45', '#4f9a74'];
function l4Ribbon(x, g, len, ph, lean, stiff, far = 0, C = L4_GREEN){ let px0 = x, a = lean * 0.5; const n = Math.max(3, Math.round(len / 2)); for(let i = 1; i <= n; i++){ const u = i / n; a = lean * u * 1.1 + Math.sin(frame * 0.035 + ph + u * 3.4) * 0.34 * u * (1 - stiff); px0 += Math.sin(a) * len / n; const y = g - len * u * Math.cos(lean * 0.4), w = u > 0.85 ? 1 : u > 0.5 ? 2 : 3; ctx.fillStyle = C[far ? 0 : (i + (ph * 3 | 0)) % 5 === 0 || u > 0.88 ? 2 : 1]; ctx.fillRect(Math.round(px0), Math.round(y), w, Math.ceil(len / n) + 1); } }
function l4Weed(){ const S = F1_S, m = l1Mid(), wet = P.y + P.h > LK.Y - 20, end = S.turn * (1 - S.sink), at = end ? S.wx : m, all = S.cry && !S.her ? TK.ease((S.cry - 20) / 50) : 0;                   // (all: he's called, from here, and every ribbon there is has heard him)
  for(const w of L4_WEED){ if(!l4See(w.x)) continue; const d = at - w.x, near = wet ? l3Clamp(1 - Math.abs(d) / 70) : 0; if(all){ const x = w.x + Math.sign(d) * Math.min(Math.abs(d) * 0.5, 50 * all); l4Ribbon(x, f1y(x), w.len * (1 + 0.35 * all), w.ph, 0.95 * all * Math.sign(d), all, hash2(w.x, 66) < 0.3); continue; } l4Ribbon(w.x, LK.Y + w.d, w.len, w.ph, end ? 0.95 * end * Math.sign(d) : Math.sign(d) * 0.75 * near + 0.16 * Math.sign(l4Flow(w.x)), end, hash2(w.x, 66) < 0.3); }
  const F = S.fol; if(S.four > L4.FREE && !S.fight && l4See(F.x, 60)) for(let i = 0; i < 13; i++){ const x = F.x + (i - 6) * 4 + Math.sin(frame / 30 + i) * 3, g = f1y(x), d = g - LK.Y; if(d > 6) l4Ribbon(x, g, Math.min(d - 3, d * (0.96 - 0.05 * Math.abs(i - 6))), i * 1.7, l3Clamp(Math.abs(F.v) / 2) * Math.sign(F.v) * 0.9 + (F.sn ? 0.8 : 0.3) * Math.sign(m - F.x), F.sn && F.sn < L4_SN.UP ? 1 : 0); }         // the one that follows: a knot of it, moving along the bottom
  const q = l4Claw(); if(q && q[2] > 0.02) { const d = Math.sign(q[0] - F.x) || 1, shut = TK.ease((F.sn - L4_SN.UP) / 10);                          // (a hand of it: the points spread as it comes over, and close on nothing)
    for(let i = 0; i < 5; i++) l4Blade(u => { const h = hash2(i, 21), x0 = F.x + (i - 2) * 5, g = f1y(x0), v = 1 - u, o = i - 2, tx = q[0] - d * (Math.abs(o) * 5 + 4 * h), ty = q[1] + o * (9 - 6 * shut) + 7 * shut, lift = (30 - 9 * i + 8 * h) * q[2]; return [v * v * x0 + 2 * u * v * (x0 + (tx - x0) * (0.05 + 0.12 * i)) + u * u * tx + Math.sin(u * 7 + h * 6 + frame / 9) * 2.5 * u * v * 2, v * v * g + 2 * u * v * (ty - lift) + u * u * ty + 9 * shut * Math.pow(u, 6)]; }, 0.5 + 0.5 * q[2]); } }
// on the top: petals, going the water's way; rings; what's following, a dint in the light; bubbles, up ahead; the stone
function l4Top(){ const S = F1_S, day = '#ffffff';
  for(const w of F4.waters){ if(w.b < camX || w.a > camX + VW) continue; const L = w.b - w.a, C = L4_CHOKED.find(c => c.w === w); for(let i = 0; i < L / 46; i++){ const v = 0.28 + 0.16 * hash2(i, 71), t = frame * v + hash2(i, 72) * L, one = w.flow > 0, cut = one ? L : L * L4.TURN, back = !one && i % 3 !== 0, u = back ? cut - t % cut : one ? t % L : cut + t % (L - cut), x = w.a + u, k = Math.min(1, (back ? u : L - u) / 30, (back ? cut - u : one ? u : u - cut) / 30); if(!l4See(x) || k <= 0 || C && C.rib.some(r => Math.abs(r.x - x) < 14)) continue; ctx.globalAlpha = k; ctx.fillStyle = i % 2 ? '#f6dfe2' : '#ffffff'; ctx.fillRect(Math.round(x), LK.Y - 1, 2 + i % 2, 1); } } ctx.globalAlpha = 1;
  for(const r of S.rings){ const w = 4 + r.t * 0.7 * r.k, a = 1 - r.t / 60; ctx.globalAlpha = 0.85 * a; ctx.fillStyle = day; for(const s of [-1, 1]) ctx.fillRect(Math.round(r.x + s * w - 3), LK.Y, 6, 1); ctx.globalAlpha = 0.5 * a; ctx.fillRect(Math.round(r.x - w * 0.5), LK.Y + 2, Math.round(w), 1); }
  const F = S.fol, v = Math.min(1, Math.abs(F.v)); if(S.four > L4.FREE && f1y(F.x) > LK.Y + 5 && v > 0.15){ ctx.globalAlpha = 0.6 * v; ctx.fillStyle = day; for(let i = 0; i < 4; i++) ctx.fillRect(Math.round(F.x - Math.sign(F.v) * (i * 7 - 4)), LK.Y + (i & 1), 6 - i, 1); }
  for(const w of F4.waters){ const x0 = w.b - 80; if(!l4See(x0, 60)) continue; for(let i = 0; i < 7; i++){ const T = 110 + 50 * hash2(i, 81), t = (frame + hash2(i, 82) * T) % T, d = f1y(x0) - LK.Y, y = LK.Y + d * (1 - t / T); ctx.globalAlpha = 0.75 * l3Clamp(t / 16); ctx.fillStyle = '#d6f0ec'; ctx.fillRect(Math.round(x0 + (hash2(i, 83) - 0.5) * 26 + Math.sin(t / 9 + i) * 2), Math.round(y), 1 + (i & 1), 1 + (i & 1)); } }
  ctx.globalAlpha = 1; const s = S.stone; if(s){ ctx.fillStyle = '#5c6470'; ctx.fillRect(Math.round(s.x) - 1, Math.round(s.y) - 1, 3, 1); ctx.fillStyle = '#a8b0ba'; ctx.fillRect(Math.round(s.x) - 1, Math.round(s.y) - 2, 2, 1); }
  for(const p of F4.pads) if(l4See(p.x, 80)){ const L = faLight(), d = Math.round(p.k * 3), y = LK.Y - 1; ctx.fillStyle = L.turf[3]; ctx.fillRect(p.x + 3, y + d + 2, p.w - 6, 2); ctx.fillStyle = L.turf[2]; ctx.fillRect(p.x, y + d, p.w, 2); ctx.fillStyle = L.turf[0]; ctx.fillRect(p.x + 2, y + d, p.w - 4, 1); ctx.fillRect(p.x, y + d - 2, 2, 2); ctx.fillRect(p.x + p.w - 2, y + d - 2, 2, 2); } }
// the water in front of him: only over him, whatever shape he's in (his own picture, below the line, in the water's colour); and the line itself, broken where he breaks it
const L4_WETS = document.createElement('canvas');
function l4Front(){ const top = LK.Y + 1; if(P.y + P.h <= top || P.skim) return; const F = playerFrame(), w = F.img.width, h = F.img.height, cut = Math.max(0, top - F.y); if(cut >= h) return; if(L4_WETS.width !== w || L4_WETS.height !== h){ L4_WETS.width = w; L4_WETS.height = h; }
  const g = L4_WETS.getContext('2d'); g.globalCompositeOperation = 'source-over'; g.clearRect(0, 0, w, h); g.drawImage(F.img, 0, 0); g.globalCompositeOperation = 'source-in'; g.fillStyle = '#3e707c'; g.fillRect(0, 0, w, h); ctx.globalAlpha = 0.42; ctx.drawImage(L4_WETS, 0, cut, w, h - cut, F.x, F.y + cut, w, h - cut);
  if(F1_S.lit > 0){ ctx.globalAlpha = 0.7 * F1_S.lit; ctx.drawImage(bootsShod(F.img), F.x, F.y); }          // (but the boots shine through it)
  const m = Math.round(l1Mid()), r = P.swim > 0.7 ? 14 : 8; ctx.fillStyle = '#eaf6f0'; for(let i = -r; i <= r; i++){ const e = 1 - Math.abs(i) / (r + 1); if(hash2(i, 3 + (frame >> 3) % 7) > 1 - e * 1.1){ ctx.globalAlpha = 0.5 + 0.5 * e; ctx.fillRect(m + i, LK.Y, 1, 1); } } ctx.globalAlpha = 1; }
// the same ribbon, along any line it likes: at(u) from its root (0) to its point (1), and whether it's behind him there. part: only what's in front of him, or only what isn't
function l4Blade(at, k = 1, part = null, ph = 0){ let L = 0, p = at(0), d = ph; for(let i = 1; i <= 24; i++){ const q = at(i / 24); L += Math.hypot(q[0] - p[0], q[1] - p[1]); p = q; } const n = Math.max(6, Math.round(L)); p = at(0);
  ctx.globalAlpha = k; for(let i = 1; i <= n; i++){ const u = i / n, q = at(u), dx = q[0] - p[0], dy = q[1] - p[1]; d += Math.hypot(dx, dy); if(part === null || !!q[2] === part){ const w = u > 0.85 ? 1 : u > 0.5 ? 2 : 3, flat = Math.abs(dx) > Math.abs(dy); ctx.fillStyle = L4_GREEN[d % 10 < 2 || u > 0.88 ? 2 : 1]; ctx.fillRect(Math.round(q[0]), Math.round(q[1]), flat ? 2 : w, flat ? w : 2); } p = q; } ctx.globalAlpha = 1; }

// ── the fight, drawn ── in two goes, behind him and in front, as it's round him. Then drawn in tight where she has hold of it, its points still reaching; her arm up out of the deep and
// twice round it; and, at the end, it round her
const L4_GRIP = 20, L4_LOT = 13;                            // how high above the water she has it; how many ribbons
const l4Wraps = n => n % 2 === 0 && n > 1 && n < 11;         // the ones that have him: five
function l4FightDraw(front = false){ const S = F1_S; if(!S.fight || !l4See(S.wx, 190) || S.sink >= 1) return; const bed = f1y(S.wx), X = S.wx, down = S.sink * (bed - LK.Y + 84), grip = TK.ease((S.her - 16) / 26), yG = LK.Y - L4_GRIP, m = l1Mid(), t = frame;
  const hold = S.grab ? TK.ease(S.grab / 12) * (S.free ? 1 - TK.ease(S.free / 16) : 1) : 0; if(front && hold < 0.05) return;
  ctx.save(); ctx.beginPath(); ctx.moveTo(X - 190, LK.Y - 190); ctx.lineTo(X + 190, LK.Y - 190); for(let x = 190; x >= -190; x -= 10) ctx.lineTo(X + x, f1y(X + x) + 1); ctx.closePath(); ctx.clip();
  const H = (bed - LK.Y) + 74 * S.wh, blade = n => u => { const i = n - (L4_LOT - 1) / 2, h = hash2(n, 13) * 6.3, f = i * 5 + 5 * hash2(n, 12), over = Math.max(0, u - 0.45) / 0.55, reach = Math.min(46, Math.max(10, m - 17 - X)) * (S.her ? 1 - 0.35 * grip : 0.62 + 0.38 * Math.sin(S.fight / 13 + i * 0.5)) * (1 - S.turn);
    let y = bed - (H - Math.abs(i) * 4 - 14 * hash2(n, 11)) * (u - 0.16 * u * u * u) + down; const near = Math.exp(-Math.pow((y - down - yG) / 17, 2)) * grip, tug = S.her && !S.turn ? Math.sin(t * 0.6 + i) * 1.2 * over : 0;
    let x = X + (f * (0.6 + 0.5 * u) + Math.sin(t / 28 + h + u * 3.4) * 6 * Math.sin(u * 3.1)) * (1 - 0.78 * near) + f * 0.6 * over * grip + Math.sin(t / 14 + h) * 2.5 * u * (1 - grip * 0.6) + reach * over * over + tug - 34 * S.turn * over, back = false; y += 20 * over * over * S.wh * (1 - 0.5 * grip) + 30 * S.turn * over;
    if(hold > 0 && l4Wraps(n)){ const w = (n - 2) / 2, low = w % 2, yb = P.y + [8, 20, 14, 26, 11][w], A = 0.62, top = yG - 6 - 5 * w * (1 - 0.5 * grip); let hx, hy;          // round his chest, over the top; and round his legs, from below
      if(low && u < A){ const v = u / A, q = 1 - v; hx = q * q * (X + f) + 2 * q * v * (m - 26) + v * v * (m - 7); hy = q * q * bed + 2 * q * v * (LK.Y + 4) + v * v * yb; }
      else if(u < 0.4){ const v = u / 0.4; hx = X + f * (1 - v * (0.6 + 0.35 * grip)) + Math.sin(t / 20 + h + v * 4) * 3 * Math.sin(v * 3.1); hy = bed - (bed - top) * Math.sin(v * 1.45) / 0.993; }
      else if(u < A){ const v = (u - 0.4) / (A - 0.4), q = 1 - v; hx = q * q * (X + f * (0.4 - 0.35 * grip)) + 2 * q * v * (m - 15) + v * v * (m - 7); hy = q * q * top + 2 * q * v * (top - 9) + v * v * yb; }
      else { const v = (u - A) / (1 - A), a = Math.PI + v * Math.PI * 2.2, rr = 7 + 5 * (1 - hold) + (low ? 0 : 1); hx = m + Math.cos(a) * rr; hy = yb - Math.sin(a) * 1.5 + (w % 3 ? 2.5 : -2) * (Math.cos(a) + 1); back = Math.sin(a) > 0; }
      x += (hx - x) * hold; y += (hy - y) * hold; }
    return [x, y, !(back || u < 0.62 || hold < 0.5)]; };
  if(front){ for(let n = 0; n < L4_LOT; n++) if(l4Wraps(n)) l4Blade(blade(n), 1, true, n * 3); ctx.restore(); return; }
  for(let n = 0; n < L4_LOT; n += 2) l4Blade(blade(n), 1, false, n * 3);
  const up = TK.ease(S.her / 24), A = S.her ? l4Arm(X, bed, yG, up, down) : null; if(A) l4Gold(A.filter(r => r.back), up);
  for(let n = 1; n < L4_LOT; n += 2) l4Blade(blade(n), 1, false, n * 3);
  if(A){ l4Gold(A.filter(r => !r.back), up);
    if(S.turn > 0) for(let i = 0; i < 6; i++) l4Blade(u => { const v = u * S.turn, y = bed - (bed - yG + 6) * v + down, x = X - 34 + 30 * Math.pow(v, 2) + Math.sin(v * 13 + i * 1.05) * (10 - 3 * v); return [x, y]; }); }          // round her, and up
  ctx.restore(); if(A){ const k = up * (1 - S.sink), f = 0.9 + 0.1 * Math.sin(t / 9); glow(X, yG + down * 0.8, {size: 60, colour: COL.gold[1], intensity: 0.3 * k * f, pulse: 0}); glow(X - 26, LK.Y + 26 + down * 0.3, {size: 74, colour: COL.gold[0], intensity: 0.42 * k * f, pulse: 0}); } }
// her arm: up from the bed to one side, over, and round it twice and a bit, tightening. In runs, each behind the weed or in front of it
function l4Arm(X, bed, yG, up, down){ const n = 150, S = F1_S, out = [], tight = TK.ease((S.her - 14) / 30); let run = null; for(let i = 0; i <= n * up; i++){ const u = i / n; let x, y, back = false; const x0 = X - 34, w = 0.8 + 7.5 * Math.pow(1 - u, 0.9);
    if(u < 0.42){ const v = u / 0.42, q = 1 - v; x = q * q * x0 + 2 * q * v * (x0 - 12) + v * v * (X - 12); y = q * q * (bed + 6) + 2 * q * v * (yG + 14) + v * v * (yG + 8); x += Math.sin(v * 6 - frame / 22) * 1.6 * v * q * 3; }
    else { const v = (u - 0.42) / 0.58, a = Math.PI + v * Math.PI * 4.6, r = 12 + 11 * (1 - tight) - 3 * v; x = X + Math.cos(a) * r; y = yG + 8 - 17 * v - Math.sin(a) * 4.2 + Math.cos(a) * 2; back = Math.sin(a) > 0;
      if(S.turn > 0){ const k = TK.ease(S.turn * 1.25), h = v * 1.15, ux = X - 12 + 14 * Math.sin(h * 2.4) + 5 * Math.sin(v * 5 - frame / 9) * v, uy = yG + 8 - 40 * h + 16 * h * h * h; x += (ux - x) * k; y += (uy - y) * k; if(k > 0.5) back = false; } }          // (it's got her: the hold comes undone, and she reaches)
              // (round the back first)
    if(!run || run.back !== back){ const last = run && run.pts.at(-1); run = {back, pts: last ? [last] : []}; out.push(run); } run.pts.push([x, y + down, w]); } return out; }
// light, never paint; but by day light alone would wash out, so there's a rim of deep amber under it (Visual Dictionary: Immortal). Smooth
function l4Gold(runs, k){ const S = F1_S, dim = 1 - 0.55 * S.sink; const strip = (pts, wd, off = 0) => { const side = pts.map((p, i) => { const A = pts[Math.max(0, i - 1)], B = pts[Math.min(pts.length - 1, i + 1)], l = Math.hypot(B[0] - A[0], B[1] - A[1]) || 1; return [(B[1] - A[1]) / l, -(B[0] - A[0]) / l]; }); ctx.beginPath(); pts.forEach((p, i) => { const e = wd(p[2]), c = off * p[2]; ctx.lineTo(p[0] + side[i][0] * (c + e), p[1] + side[i][1] * (c + e)); }); for(let i = pts.length - 1; i >= 0; i--){ const p = pts[i], e = wd(p[2]), c = off * p[2]; ctx.lineTo(p[0] + side[i][0] * (c - e), p[1] + side[i][1] * (c - e)); } ctx.fill(); };
  for(const {pts, back} of runs){ if(pts.length < 2) continue; ctx.save(); ctx.globalAlpha = 0.8 * dim; ctx.fillStyle = back ? '#5e3c10' : '#8a5a14'; strip(pts, w => w / 2 + 0.7); ctx.globalCompositeOperation = 'lighter'; ctx.globalAlpha = (back ? 0.3 : 0.6) * dim; ctx.fillStyle = COL.gold[0]; strip(pts, w => w / 2); if(!back){ for(const e of [0.36, 0.24, 0.13]){ ctx.globalAlpha = 0.17 * dim; ctx.fillStyle = COL.gold[1]; strip(pts, w => w * e, 0.08); } ctx.globalAlpha = 0.75 * dim; ctx.fillStyle = '#fff4dc'; strip(pts, w => 0.12 + w * 0.05, 0.27); } ctx.restore(); } }
F1.waterLook = {deep: 'rgba(0,0,0,0)', tint: 'rgba(0,0,0,0)', surf: ['#ffffff', '#e4f2ea', '#b4d8d4']};
// a phone's buttons fade while there's a scene to watch, and he isn't the player's to move
F1.play.watching = () => { const S = F1_S; return S.show === 1 || S.show === 2 || S.end > 0 || S.epic > 0 || S.lake > NT.SIT || S.two > 0 && S.two < L2.FREE && !S.fresh || S.three > 0 && S.three < L3.FREE && !S.fresh || S.four > 0 && S.four < L4.FREE && !S.fresh4; };
// ── a very wide screen (engine/core.js, fitView) ──
// Standing at a shut door he never sees its bud: "sought", not spotted. Past about 436 across he would, so there the view leans toward the door while he's at it.
const F1_SIGHT = 218;                                       // as far behind him as he may see from a door
function f1Lean(){ const over = VW / 2 - F1_SIGHT; if(over <= 0) return 0; const m = l1Mid(); let k = 0;
  for(const b of F1_C.buds){ const g = F1_C.gates[b.gate]; if(!g || b.pressed || g.x - b.x < 200 || g.x - b.x > 280) continue; k = Math.max(k, 1 - TK.ease(l3Clamp((Math.abs(m - g.x) - 50) / 90))); }
  return over * k; }
{ const camx = F1.play.camX; F1.play.camX = function(){ return camx.call(this) + f1Lean(); }; }

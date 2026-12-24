// ═══ Level 5: Reeds, the rough version (LEVEL_05.md) ═══
// The far bank, a little later. It's level 4's lake still (S.four is on, and all that goes with it: the water, the current, the skim, the logs), with S.five counting frames as well.
// "Moon frees him, Barnes doesn't notice, and call it Reeds" (Scott). The first time the son saves the father, and nobody says thank you.
//   Moon       calls to her, and she doesn't come. So he does it himself
//   Barnes     feels something snap at him, turns round, and tells Moon off for poking the plants
//   the player finds out what the prodding's for
// THE RULE   prod the weed and it lets go of whatever it has. It has to open, to snap at Moon
// THE WEED   lives in the reeds, a knot of it at a time (F5.snares), a brighter green than what's harmless. It stiffens (its tell); then it has him, or a log. One thing at a time: its hands
//            are full. It never hurts him or pulls him under. Skimming, he's too quick for it; but the reeds stop a skim
// THE PROD   Down (Action), whenever it has him, or has a log he's near. Moon hops over and jabs it. It snaps, and he's slung on, the way he's holding (or else the way he's facing). So it's how he
//            gets over: the current would take him back, and the weed's the only thing out there that holds still
// NO TRAPS   if nobody prods, Moon does it himself after a while. He's loose, but not slung, and the current takes him back. A log that's been left behind is let go, and goes home
//   S.snag  {s, t}: what's got him, and for how long    S.sling  frames of being thrown    S.jab  {s, own}: what Moon's off to prod; own: his idea    S.told  frames of being told off
const L5 = {BLACK: 20, UP: 110, FREE: 70, TELL: 16, R: 30, LIMP: 260, AUTO: 330, PUSH: 30, V: 3.3, HOP: 5.4, REACH: 124, CALL: 22, TUG: 92, FIRST: 158, END: 430};
const l5On = () => CUR && CUR.L === F1 && CUR.num === 5, L5_END = F5.marks.far + 74, L5_SN = F5.snares, L5_BIG = L5_SN.find(s => s.big);
const l5InBed = x => F5.beds.some(b => x > b.a && x < b.b);
// what Moon could get at from here: what has his father; or one that has a log, if they're on it, or near it and standing still
function l5Reach(){ const S = F1_S, m = l1Mid(); if(!S.five || S.over || S.told) return null; if(S.snag) return S.snag.s; const L = l4Riding(); if(L) return L.held; if(P.skim || P.slide || P.crouch || P.grnd && Math.abs(P.vx) > 1.3) return null;
  return L5_SN.find(s => s.has && s.has !== 'him' && Math.abs(s.x - m) < L5.REACH) || null; }

Object.assign(F1_C.moonDoes, {
  // up on his father's shoulder: a call, and he listens. Nothing
  calls5(M, px0, py0){ const S = F1_S; if(M.t === 8){ SND.sfx('moonNear', {gain: 1.4}); S.note = 46; l4Ring(px0, 1); } M.x += (px0 + 3 - M.x) * 0.4; M.y += (py0 - 9 - (M.t < 26 ? 3 * Math.abs(Math.sin(M.t / 6)) : 0) - M.y) * 0.4; return M.t < 34 ? -4 : 4 * Math.sin(M.t / 11); },
  // off, a jab, and back
  jab(M, px0, py0){ const J = F1_S.jab; if(!J){ F1K.moon('pack'); return 0; } const m = l1Mid(), s = J.s, him = J.him, tx = him ? s.x + P.dir * 17 : s.x + Math.max(-26, Math.min(26, m - s.x)), ty = him ? LK.Y - 3 : LK.Y - 8, t = M.t, k = t <= 10 ? TK.ease(t / 10) : 1 - TK.ease((t - 13) / 14);
    if(t <= 10){ M.x = M.fx + (tx - M.fx) * k; M.y = M.fy + (ty - M.fy) * k - Math.sin(k * Math.PI) * 12; } else { M.x = px0 + (tx - px0) * k; M.y = py0 + (ty - py0) * k - Math.sin(k * Math.PI) * 14; }
    if(t === 10) l5Snap(s, J.own); if(t > 28){ F1_S.jab = null; F1K.moon('pack'); } return Math.sign(tx - px0) * (t < 14 ? 5 : -2); },
  // down on the ground behind his father, being told; and he gets smaller
  told(M, px0, py0){ const x = M.at ?? (M.at = l1Mid() - 25), k = TK.ease(M.t / 18); M.x = M.fx + (x - M.fx) * k; M.y = M.fy + (f1y(x) - 1 - M.fy) * k - Math.sin(k * Math.PI) * 8 + 2 * TK.ease((M.t - 30) / 40); return 3 - 6 * TK.ease((M.t - 34) / 40); },
  // his father's walked on. He looks at the water. He doesn't call
  left(M, px0, py0){ const t = M.t, go = TK.ease((t - 118) / 34); if(go >= 1){ F1K.moon('pack'); return 0; } const x = M.fx, y = f1y(x) - 1; M.x = x + (px0 - x) * go; M.y = y + (py0 - y) * go - Math.abs(Math.sin(t / 5)) * 6 * (go > 0 ? 1 : 0); return t < 34 ? 4 : go > 0 ? 4 : -4; },
});
const l5Moon = mode => { F1_S.moon.at = undefined; F1K.moon(mode); };
function l5Jab(s, own){ const S = F1_S; if(S.jab) return; S.jab = {s, own, him: !!S.snag}; if(!own) S.jabs++; l5Moon('jab'); }

// it snaps, at Moon; and so it isn't holding on to anything
function l5Snap(s, own){ const S = F1_S, had = s.has, m = l1Mid(); s.snap = 24; MUSIC.tap('podLeaf', 1); MUSIC.tap('podOpen', 0.7); l4Ring(s.x, 1.2); burst(s.x, LK.Y - 2, '#eaf6f0', 9); if(!had) return;
  if(had !== 'him'){ had.held = null; had.wait = 0; s.has = null; s.limp = L5.LIMP * 1.6; return; }
  if(s.big && --s.hp > 0){ S.snag.t = 40; S.snag.jerk = 14; burst(m, LK.Y - 2, '#eaf6f0', 8); return; }                                                 // (all of it's here, at the last: one's not enough)
  s.has = null; s.limp = L5.LIMP; S.snag = null; if(s.big) viewHome(110); if(own && !s.first) return;
  const dir = K.ArrowLeft || K.KeyA ? s.big ? 1 : -1 : K.ArrowRight || K.KeyD || s.big || s.first ? 1 : P.dir; P.dir = dir; P.push = L5.PUSH; P.pushV = dir * L5.V; P.vy = -L5.HOP; S.sling = L5.PUSH + 6; S.lit = 1; S.slung++; if(s.first) S.owed = 1; if(s.big) S.freed = 1; SND.sfx('splash'); burst(m, LK.Y - 1, '#eaf6f0', 16); }

function l5Snares(){ const S = F1_S, m = l1Mid(), prod = !!(K.ArrowDown || K.KeyS), press = prod && !S.prod; S.prod = prod; if(S.sling > 0) S.sling--;
  // reeds: they stop him skimming, dead
  if(P.skim && l5InBed(m) && P.y + P.h > LK.Y - 70){ P.skimV *= 0.84; if(S.five % 3 === 0) burst(m + P.dir * 5, LK.Y - 8, '#6fae86', 2); }
  for(const s of L5_SN){ if(s.limp > 0) s.limp--; if(s.snap > 0) s.snap--; s.g += ((s.has ? 1 : 0) - s.g) * (s.has ? 0.16 : 0.3); if(s.has || s.limp > 0){ s.tell = 0; continue; }
    // a log, if there's one going by
    const L = s.log && L4_LOGS.find(L => Math.abs(L.x - s.x) < 1.6); if(L){ s.has = L; L.held = s; L.lost = 0; L.x = s.x; L.v = 0; if(l4See(s.x)) MUSIC.tap('podLeaf', 0.6); continue; }
    if(P.wet && !P.skim && P.push <= 0 && !S.sling && !S.snag && !S.over && Math.abs(m - s.x) < L5.R){ if(++s.tell === 1) SND.sfx('tell'); if(s.tell > L5.TELL){ s.has = 'him'; s.tell = 0; S.snag = {s, t: 0, jerk: 0}; S.snags++; P.vx = 0; P.vy = Math.max(P.vy, 0.5); MUSIC.tap('podLeaf', 0.9); SND.sfx('splash'); l4Ring(m, 1.3); burst(m, LK.Y - 1, '#eaf6f0', 12); if(s.big){ s.hp = 3; viewTo(0.72, {frames: 50}); } } }
    else s.tell = Math.max(0, s.tell - 1); }
  for(const L of L4_LOGS) if(L.held){ L.lost = Math.abs(L.x - m) > 210 && Math.abs(L.x - L.from) > 4 ? (L.lost || 0) + 1 : 0; if(L.lost > 150){ L.held.has = null; L.held.limp = 500; L.held = null; L.way = -1; L.wait = 0; } }          // (he's gone, and it's no use to him there: it goes home)
  const G = S.snag; if(G){ const s = G.s, t = ++G.t, go = K.ArrowRight || K.KeyD ? 1 : K.ArrowLeft || K.KeyA ? -1 : 0, yank = Math.max(0, Math.sin(t / 9)); if(G.jerk > 0) G.jerk--;
    if(go) P.dir = go; P.x += (s.x + go * 7 * (1 - yank) - go * 3 * yank + (G.jerk ? Math.sin(G.jerk * 1.7) * 6 : 0) - m) * 0.18; P.vx = 0; P.skim = 0; P.vy = Math.max(P.vy, -0.8); P.swim = Math.min(P.swim, go ? 0.6 : 0.2); if(t % 28 === 0){ l4Ring(m, 0.7); burst(m + 4, LK.Y - 1, '#eaf6f0', 3); }
    if(s.first && !S.scene){ P.dir = 1; if(t === L5.CALL) l5Moon('calls5'); if(t === L5.TUG) l5Moon('tug'); if(t === L5.FIRST){ S.scene = 1; l5Jab(s, true); } }                 // nobody comes. He hauls at him. Then he stops hauling
    else if(press) l5Jab(s, false); else if(t > L5.AUTO) l5Jab(s, true); }
  else if(press && !S.jab){ const s = l5Reach(); if(s) l5Jab(s, false); } }

// ── told off ── on the bank. Something snapped at him, and there's Moon, poking at the plants again
const l5Wag = (t, a, b) => t > a && t < b ? ((t - a) / 9 | 0) % 2 ? 1 : 2 : 0;
function l5Told(){ const S = F1_S; if(!S.told){ if(!S.owed || !P.grnd || P.wet || l1Mid() < F5.waters[0].b + 26) return; S.owed = 0; S.told = 1; } l2Hold(); const t = ++S.told; S.wag = l5Wag(t, 44, 106); if(t < 24) P.dir = 1; else if(t < 122) P.dir = -1; else P.dir = 1; if(t === 26) l5Moon('told'); if(t === 128) l5Moon('pack'); if(t > 150){ S.told = 0; S.wag = 0; } }
// ── the end ── told off again, and longer. Then Barnes walks on, and doesn't look round
function l5Over(){ const S = F1_S; if(!S.over){ if(l1Mid() < L5_END || !P.grnd) return; S.over = 1; } l2Hold(); const t = ++S.over; S.wag = l5Wag(t, 60, 142); if(t < 34) P.dir = 1; else if(t < 164) P.dir = -1; else P.dir = 1; if(t === 36) l5Moon('told'); if(t === 176) l5Moon('left'); if(t > 176 && t < 232) K.ArrowRight = true;
  if(t > L5.END && !gameover){ gameover = win = true; overAt = frame; P.vx = 0; } }

// words, for the button only, and only till he's used it
function l5Say(){ const S = F1_S, G = S.snag, L = l5Reach(), b = TOUCH ? 'ACTION' : 'DOWN'; if(G && (!G.s.first || S.scene) && !S.jab && (S.jabs < 1 ? G.t > 40 : G.t > 170)) showToast(b + ': MOON PRODS IT', 20); else if(!G && L && !S.jab && S.jabs < 4 && (S.near5 = (S.near5 || 0) + 1) > 170) showToast(b + ': MOON PRODS IT', 20); else if(!L) S.near5 = 0; }
function l5Guide(){ const S = F1_S, m = l1Mid(), at = (x, y = f1y(x) - 34) => ({x, y}); if(S.over || S.told || S.snag || S.idle < 480) return null; const L = L4_LOGS.find(L => L.water === l4Water(m) || m > L.water.a - 200 && m < L.water.a + 40); if(P.y + P.h < LK.Y - 30) return at(m + 90, P.y); if(L && L.from > F4.end){ if(!l4Riding()) return at(L.x, LK.Y - 40); if(L.water.log.to && L.held && L.x > L.from + 20) return at(L.x + 88, LK.Y - 76); }
  return at(Math.min(F5.end - 20, m + 90), Math.min(LK.Y - 20, f1y(m + 90) - 30)); }

{ const play = F1.play, start = play.start, tick = play.tick, hud = play.drawHUD, world = play.drawWorld, front = play.drawWorldFront, back = play.drawBackground, guide = F1.guide, pose = F1.pose, now = F1.musicNow, watching = play.watching;
  play.start = function(){ start.call(this); const S = F1_S, on = l5On(); Object.assign(S, {five: on ? 1 : 0, snag: null, sling: 0, jab: null, jabs: 0, snags: 0, slung: 0, scene: 0, owed: 0, told: 0, wag: 0, prod: false, freed: 0, near5: 0}); for(const s of L5_SN) Object.assign(s, {has: null, g: 0, limp: 0, tell: 0, snap: 0, hp: 1}); L4.wall.x = on ? F4.marks.far - 40 : LK.SHORE - 550; if(!on) return;
    S.four = L4.FREE + 1; for(const c of F1_C.crumbs) c.got = c.x < F5.marks.a - 200; F1K.moon('pack'); S.moon.placed = false; };
  play.tick = function(){ const S = F1_S; if(S.five && (S.five < L5.FREE)) l2Hold(); tick.call(this); if(!S.five) return; S.five++; l5Told(); l5Over(); l5Snares(); l5Say(); };
  F1.guide = () => F1_S.five ? l5Guide() : guide();
  F1.pose = () => { const S = F1_S; return S.five && P.grnd && S.wag ? S.wag === 1 ? 'b_idle' : 'reach0' : S.five && (S.told > 26 && S.told < 122 || S.over > 36 && S.over < 164) ? 'b_idle' : pose(); };
  F1.musicNow = () => { const S = F1_S, m = l1Mid(), M = F5.marks; return !S.five ? now() : S.over > 150 || S.snag && S.snag.s.first ? 'still' : S.snag && S.snag.s.big ? 'chase' : m > M.e ? 'trail2' : m > M.d ? 'view' : m > M.b ? 'walk' : 'water'; };          // (level 1's, lent)
  play.watching = () => F1_S.five > 0 && (F1_S.told > 0 || F1_S.over > 0) || watching();
  play.drawHUD = function(){ const S = F1_S, t = S.five; hud.apply(this, arguments); if(!t) return; const a = 1 - TK.ease((t - L5.BLACK) / (L5.UP - L5.BLACK)); if(a > 0){ ctx.globalAlpha = a; ctx.fillStyle = '#000'; ctx.fillRect(0, 0, VW, VH); ctx.globalAlpha = 1; } if(t > 30 && t < 230) l2Card(t - 30); };
  play.drawBackground = function(cx, cy){ back.call(this, cx, cy); if(F1_S.five) l5Giant(cx, cy); };
  play.drawWorld = function(){ world.call(this); if(!F1_S.five) return; l5Reeds(false); for(const s of L5_SN) l5SnareDraw(s, false); };
  play.drawWorldFront = function(){ front.call(this); if(!F1_S.five) return; for(const s of L5_SN) l5SnareDraw(s, true); l5Reeds(true); }; }

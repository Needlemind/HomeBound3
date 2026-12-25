// ═══ Level 5: Ridge, the rough version (LEVEL_05.md) ═══
// The far bank, a little later. It's level 4's lake still (S.four is on, and all that goes with it: the water, the current, the slide, the skim), with S.five counting frames as well.
// THE RIDGE  is in the way, so they go over it. It breathes. It's rock: no face, no limbs. It's a mountain that's asleep
//   Moon       has been quiet since the lake. He puts himself flat to the ground, and listens. There's a slow thud in it. He thinks it's her
//   Barnes     wants the view, and a sight of the ship. The ground's shaky, that's all
//   the player works out what they're standing on, by climbing it
// THE SWIM   comes first: game/level-05-swim.js
// THE BREATH one, for all of it: S.br goes round once every L5.T frames, and gets to each plate a bit later than the one below (L5.LAG). Air comes out of the cracks as it breathes out
// THE SIGH   with a stone stuck in it (level-05-stone.js) it holds its breath, and then lets go a great one, and the stone goes up like a cork; with him on it, if he's got the idea
// THE WAY DOWN nothing new: run, slide, leap, skim
// NO TRAPS   nothing hurts him. Miss, and he's a step or three down, and it comes round again
// ONE VIEW   draws back, in all of it: as the stone goes up with him on it (Scott: "There are too many zooms in level 5. We only need it for the boulder launch (with Barnes on top)")
//   S.br  frames of breath    S.off  how far each plate is from its middle, now    S.over  frames of the end    S.out  how far it's all sunk, at the end
const L5 = {BLACK: 20, UP: 110, FREE: 230, T: 230, LAG: 1 / 3, FALL5: 0.12, OUT: 56, END: 540};
const l5On = () => CUR && CUR.L === F1 && CUR.num === 5, L5_END = F5.marks.far + 40;
const l5Breath = (p, br) => p.A * Math.sin((br / L5.T - p.n * L5.LAG) * Math.PI * 2);
// the top of it, in the world, where it is now; or, off it, somewhere under everything
const g5y = x => { const u = Math.round(x - G5.X); if(u < 0 || u > G5.W) return 1e6; let y = LK.Y - Math.round(G5.h[u] + (F1_S.off ? F1_S.off[G5.at[u]] : 0)); if(F1_S.cw) F5.cracks.forEach((c, i) => { const d = F1_S.cw[i] / 2 - Math.abs(x - c.x); if(d > 0) y += Math.round(Math.min(11, d * 1.4)); }); return y; };          // (a crack's a dip in it, choked with rubble: he can walk through)
const l5SlabY = s => LK.Y - Math.round(s.up + (s.off || 0));
const l5Foot = () => { let y = 1e6; for(let x = Math.floor(P.x); x < P.x + P.w - 0.01; x++) y = Math.min(y, g5y(x)); return y; };
const l5OnIt = () => P.grnd && Math.abs(P.y + P.h - l5Foot()) < 3;
const l5Over5 = s => P.x + P.w > s.x && P.x < s.x + s.w;
const l5OnSlab = () => P.grnd && F5.slabs.find(s => l5Over5(s) && Math.abs(P.y + P.h - l5SlabY(s)) < 3) || null;
const l5Plate = () => { const u = Math.round(l1Mid() - G5.X); return u < 0 || u > G5.W ? null : F5.plates[G5.at[u]]; };
const l5Ground = x => Math.min(f1y(x), g5y(x));
// it's ground wherever he is: a few columns of it, a pixel wide, that go along under him; and the ledges
const L5_COL = Array.from({length: 48}, () => ({x: 0, y: -9999, w: 1, h: 400, t: 'g', slope: true})); for(const c of L5_COL) F1.colliders.push(c);
for(const s of F5.slabs){ s.c = {x: s.x, y: -9999, w: s.w, h: 13, t: 'g'}; F1.colliders.push(s.c); }

Object.assign(F1_C.moonDoes, {
  // down off his father's shoulder, and flat to the ground, listening. The thud comes up through it; he starts, and stays. S.hear is how long he's got
  listen5(M, px0, py0){ const S = F1_S, t = M.t, x = M.at ?? (M.at = l1Mid() + P.dir * 17), g = l5Ground(x) - 1, n = S.hear || 150, k = TK.ease(t / 18), back = TK.ease((t - n) / 18), hop = S.thud > 0 ? Math.sin(S.thud / 14 * Math.PI) * 2.5 : 0; if(back >= 1){ F1K.moon('pack'); return 0; }
    M.x = M.fx + (x - M.fx) * k; M.y = M.fy + (g + 2 - hop - M.fy) * k - Math.sin(k * Math.PI) * 12; if(back > 0){ M.x = x + (px0 - x) * back; M.y = g + (py0 - g) * back - Math.sin(back * Math.PI) * 12; } return t < 18 ? P.dir * 4 : 0; },
  // on the far bank, behind his father's back: he looks round at it, while it breathes out; and he goes after him
  look5(M, px0, py0){ const t = M.t, x = M.at ?? (M.at = l1Mid() - 14), k = TK.ease(t / 20), go = TK.ease((t - 350) / 50); if(go >= 1){ F1K.moon('pack'); return 0; }
    const y = f1y(x) - 1; M.x = M.fx + (x - M.fx) * k; M.y = M.fy + (y - M.fy) * k - Math.sin(k * Math.PI) * 6; if(go > 0){ M.x = x + (px0 - x) * go; M.y = f1y(M.x) - 1 + (py0 - f1y(px0) + 1) * go - Math.abs(Math.sin(t / 5)) * 5; } return go > 0 ? 4 : t < 40 ? 2 : -5; },
});
const l5Moon = (mode, hear) => { F1_S.moon.at = undefined; F1_S.hear = hear; F1K.moon(mode); };

// ── it breathes ── before he moves: everything goes to where it is this frame, and whatever he's standing on takes him with it
function l5Move(){ const S = F1_S, on = l5OnIt() ? l5Plate() : null, slab = l5OnSlab(), y0 = l5Foot(), s0 = slab && l5SlabY(slab), hush = S.gulp ? 0 : 1;
  S.pace += (hush - S.pace) * 0.05; if(l1Mid() < G5.X - 60) S.br += l5Late();          // (before it's in sight, it just goes to where the music is)
  S.br += S.pace * (1 + l5InTime()); const G = S.gulp, sh = G ? Math.sin(G.t * 1.7) * Math.min(2, G.t / 50) : 0;
  for(const p of F5.plates) S.off[p.i] = l5Breath(p, S.br) + (G && Math.abs(p.i - G.c.i) < 2 ? sh : 0) + (S.bump && p.i === S.bumpAt ? 20 * Math.sin(S.bump / 40 * Math.PI) : 0) - S.out * Math.min(1, p.h / 160);
  for(const s of F5.slabs){ s.off = l5Breath(s, S.br); s.c.y = l5SlabY(s); }
  if(slab) P.y += l5SlabY(slab) - s0; else if(on && P.vy >= 0) P.y += l5Foot() - y0;
  // (a ledge coming down on his head takes him down with it; it can't be in him)
  for(const s of F5.slabs){ const y = l5SlabY(s); if(l5Over5(s) && P.y < y + 13 && P.y > y + 2 && !slab){ P.y = y + 13; if(P.vy < 0.5) P.vy = 0.5; } } }
// it breathes in time with its music: a bar's a breath. If they've slipped (he paused; a phone was busy), it goes a shade quicker or slower till they haven't
function l5InTime(){ return Math.max(-0.08, Math.min(0.08, l5Late() / L5.T)); }
function l5Late(){ const bar = F1_S.pace < 0.9 ? null : SND.bar(); if(bar === null) return 0; const d = bar + L5.FALL5 - F1_S.br / L5.T; return (d - Math.round(d)) * L5.T; }          // (in frames)
// what it sounds like: in, and out; and a slow thud, under everything, that he feels more than hears. Louder the higher he goes
function l5Sound(){ const S = F1_S, p = l5Plate(), m = l1Mid(); if(S.thud > 0) S.thud--; const high = l3Clamp((LK.Y - P.y) / 1200), near = l3Clamp((m - G5.X + 200) / 300) * l3Clamp((F5.marks.far + 200 - m) / 400), q = Math.floor((S.br / L5.T - (p ? p.n : 0) * L5.LAG) * 2 + 0.5); if(near <= 0 || S.pace < 0.3 && !S.over) return;
  if(q !== S.half){ const first = S.half === null; S.half = q; if(!first && S.br - S.said > L5.T * 0.3){ S.said = S.br; SND.hit(q % 2 ? 'breathOut' : 'breathIn', (0.1 + 0.2 * high) * near); } }
  const fall = Math.floor(S.br / L5.T - (p ? p.n : 0) * L5.LAG - L5.FALL5); if(fall !== S.fall){ if(S.fall !== null && S.br - S.fell > L5.T * 0.6){ S.beat = 1; S.fell = S.br; } S.fall = fall; }          // (the big one: the next step's as low as it gets, or just about to be)
  if(S.beat){ if(S.beat === 1 || S.beat === 19){ SND.hit(S.beat === 1 ? 'ridgeFall' : 'ridgeAfter', (0.7 + 0.5 * high) * near); S.thud = 14; l5Grit(); } if(++S.beat > 20) S.beat = 0; } }
// the air in the cracks: out it comes as a plate goes down
function l5Air(){ const S = F1_S; for(const p of S.air){ p.t++; p.x += p.vx; p.y += p.vy; p.vx *= 0.97; p.vy *= 0.98; } S.air = S.air.filter(p => p.t < p.n); if(frame % 3) return;
  for(const p of F5.plates){ if(!p.i || p.A < 3 && !S.out) continue; const x = G5.X + p.u, d = Math.cos((S.br / L5.T - p.n * L5.LAG) * Math.PI * 2), hard = S.out > 1 ? 1 : S.pace < 0.3 ? 0 : l3Clamp(-d * 1.4 - 0.2) * Math.min(1, p.A / 12); if(!l4See(x, 60) || Math.random() > hard * 0.8 || S.air.length > 140) continue;
    const lo = Math.max(g5y(x - 2), g5y(x + 2)); S.air.push({x: x + (Math.random() - 0.5) * 4, y: lo - 1 - Math.random() * 5, vx: (p.down ? 1 : -1) * (0.3 + Math.random() * 0.7), vy: -0.15 - Math.random() * 0.35, t: 0, n: 44 + Math.random() * 40, s: 3 + Math.random() * 4}); } }

// ── the top ── he's come for the view. Moon's come for the other thing
function l5Top(){ const S = F1_S; if(S.top) S.top++; else if(Math.abs(l1Mid() - F5.marks.top) <= 14 && l5OnIt() && !S.over){ S.top = 1; l5Moon('listen5', 230); } }
// ── the end ── he walks on. Behind them, all of it breathes out, and the breath comes to them over the water
function l5Over(){ const S = F1_S; if(!S.over){ if(l1Mid() < L5_END || !P.grnd) return; S.over = 1; } l2Hold(); const t = ++S.over; P.dir = 1; if(t === 40) l5Moon('look5'); if(t > 60 && t < 130) K.ArrowRight = true;
  S.out = L5.OUT * TK.ease((t - 160) / 190); if(t === 160){ SND.hit('ridgeOut'); SND.sfx('drop'); } if(t === 340 || t === 360){ SND.hit('ridgeFall', 0.8); S.thud = 14; }
  if(t > 175 && t < 340 && t % 3 === 0) S.air.push({x: camX - 30 + Math.random() * VW * 0.75, y: LK.Y - 2 - Math.random() * 70, vx: 1.6 + Math.random() * 2, vy: -0.05 - Math.random() * 0.15, t: 0, n: 90 + Math.random() * 60, s: 2 + Math.random() * 4});
  if(t > L5.END && !gameover){ gameover = win = true; overAt = frame; P.vx = 0; } }
// words, for the buttons only: the slide, if he's come to the way down without one
function l5Say(){ const S = F1_S, p = l5Plate(); if(S.over || S.five < L5.FREE) return; if(P.slide) S.slid5 = true; if(p && p.down && !S.slid5 && p.i > F5.plates.findIndex(q => q.top) + 1 && p.i < F5.plates.length - 3) showToast(TOUCH ? 'RUN, AND HOLD ACTION' : 'RUN, AND HOLD DOWN', 20); }
// the arrow, for a player who's stood still eight seconds: the next step up
function l5Guide(){ const S = F1_S, m = l1Mid(), p = l5Plate(), at = x => ({x, y: l5Ground(x) - 34}); if(S.over || S.idle < 480) return null; if(!p) return at(Math.min(F5.end - 20, m + 90));
  if(p.rest){ const s = l5OnSlab(), n = F5.slabs[s ? F5.slabs.indexOf(s) + 1 : 0]; if(n) return {x: n.x + n.w / 2, y: l5SlabY(n) - 34}; } if(p.stone){ const s = F5.stones[0], x = G5.X + p.u + p.w - 26; return Math.abs(s.x - x) < 14 ? at(x + 40) : {x: s.x, y: s.y - 40}; } if(p.flat){ const s = F5.stones[1], [a, b] = F5.cracks, y = {x: s.x, y: l5StoneTop(s) - 13}, up = s.x > G5.X + F5.plates[b.i].u; if(s.in === b || s.fly) return y; if(p.i === b.i || !up) return Math.abs(s.x - m) > 60 ? y : at((up ? b : a).x); } const q = F5.plates[p.i + 1]; return at(q ? G5.X + q.u + 24 : F5.marks.shore); }

{ const play = F1.play, start = play.start, tick = play.tick, hud = play.drawHUD, world = play.drawWorld, front = play.drawWorldFront, camy = play.camY, before = play.beforeStep, guide = F1.guide, pose = F1.pose, now = F1.musicNow, watching = play.watching;
  play.start = function(){ start.call(this); const S = F1_S, on = l5On(); Object.assign(S, {five: on ? 1 : 0, br: 0, pace: 1, off: new Float32Array(F5.plates.length), out: 0, half: null, said: -999, fall: null, fell: -999, beat: 0, thud: 0, air: [], top: 0, slid5: false, heard5: false, still5: 0, cam5: 0, hear: 0, foot5: 0, snag: 0});
    for(const c of L5_COL) c.y = -9999; for(const s of F5.slabs){ s.off = 0; s.c.y = -9999; } l5StonesStart(false); L4.wall.x = on ? F5.marks.start - 86 : LK.SHORE - 550; F1.top = on ? -260 : 0; if(!on) return;
    l5StonesStart(true); l5SwimStart(); S.four = L4.FREE + 1; for(const c of F1_C.crumbs) c.got = c.x < F5.marks.a - 100; F1K.moon('pack'); S.moon.placed = false; };
  // it's under his feet: the columns go along with him; and running uphill he's lifted to the next of them, or a steep bit would stop him like a wall
  play.beforeStep = function(){ if(before) before.call(this); if(!F1_S.five) return; l5Move(); l5Stones(); const x0 = Math.floor(P.x) - 19; L5_COL.forEach((c, i) => { c.x = x0 + i; const y = g5y(c.x); c.y = y > 1e5 ? -9999 : y; }); if(P.vy < 0) return; const f = P.y + P.h; let y = 1e6; for(let x = Math.floor(P.x + P.vx); x <= P.x + P.vx + P.w; x++) y = Math.min(y, g5y(x)); if(y < f && f - y < 7) P.y = y - P.h; };
  play.tick = function(){ const S = F1_S; if(S.five && S.five < L5.FREE) l2Hold(); tick.call(this); if(!S.five) return; S.five++; l5Warm(S.five); l5SwimTick(); if(S.five === 60) l5Moon('back5', 120); if(!S.foot5 && P.grnd && l1Mid() > G5.X - 30 && S.moon.mode === 'pack'){ S.foot5 = 1; l5Moon('listen5', 170); }
    // stood still on it, Moon's down there again
    const p = l5Plate(); S.still5 = p && !p.down && Math.abs(P.vx) < 0.1 && P.grnd ? S.still5 + 1 : 0; if(S.still5 === 110 && S.moon.mode === 'pack' && !S.top && p.rest) l5Moon('listen5', 170);
    l5Sound(); l5Air(); l5Top(); l5Over(); l5Say(); l5Ride(); };
  play.drawWorldFront = function(){ front.call(this); if(F1_S.five) l5SwimDraw(true); };
  play.camY = function(){ const S = F1_S, y = camy.call(this); if(!S.five) return y; const p = l5Plate(), to = !p ? 0 : p.down ? 34 : p.top ? 0 : P.vy > 3 ? 14 : -16; if(P.vy > 3) S.cam5 += (to - S.cam5) * 0.05; S.cam5 += (to - S.cam5) * 0.03; return y + S.cam5; };                                                     // (going up he looks up; going down, down)
  F1.guide = () => F1_S.five ? l5Guide() : guide();
  F1.pose = () => { const S = F1_S; if(S.five && S.pushing > 26 && P.grnd) return 'push' + (Math.floor(S.rolled / 9) & 3); return pose(); };          // (his shoulder to a boulder)
  F1.musicNow = () => { const S = F1_S, p = l5Plate(); return !S.five ? now() : S.over ? 'out' : S.sw.on && !S.sw.end ? 'weed' : l1Mid() < F5.marks.out ? 'bank' : (!p || !p.down && !p.top || l5OnStone()) && (F5.stones[1].in === F5.cracks[1] || F5.stones[1].fly && F5.stones[1].fly.up) ? 'sigh' : !p ? l1Mid() > G5.X ? 'down' : 'foot' : p.down ? 'down' : p.top ? 'top' : p.i > F5.plates.findIndex(q => q.rest) ? 'shoulder' : p.i > 2 ? 'climb' : 'foot'; };          // (its own: game/score-ridge.js)
  play.watching = () => F1_S.five > 0 && (F1_S.five < L5.FREE || F1_S.over > 0) || watching();
  play.drawHUD = function(){ const S = F1_S, t = S.five; hud.apply(this, arguments); if(!t) return; const a = 1 - TK.ease((t - L5.BLACK) / (L5.UP - L5.BLACK)); if(a > 0){ ctx.globalAlpha = a; ctx.fillStyle = '#000'; ctx.fillRect(0, 0, VW, VH); ctx.globalAlpha = 1; } if(t > 30 && t < 230) l2Card(t - 30); };
  play.drawWorld = function(){ if(F1_S.five) l5Ridge(); world.call(this); if(F1_S.five){ l5SwimDraw(); l5StonesDraw(); l5AirDraw(); } }; }

// ═══ Level 5: the stone in its throat (LEVEL_05.md) ═══
// Two loose boulders on the shoulder, and Barnes can roll them: he walks into one, and it goes.
//   the first   is a step. The ledge past it's too high, even at the best of the breath; off the top of the stone it isn't
//   the second  wants taking up with him. It'll only roll on to the next plate while that's no higher than this one. Then there's a crack in the rock (F5.cracks). It drops in, and the mountain can't
//               breathe out: it holds it, and shudders, and coughs the stone up on to the next ledge, that it could never have been rolled up to. So he's seen what happens to a stone in a crack
//   the last    crack's under a wall far too high for anything. This time it goes straight up, higher than the wall; and down it comes, back in the crack, and up again. He has to be standing on it
//               (Scott: "I think we should have to stand on the little boulder as it fires into the air, and that's the only way we can get to the highest ridge")
// NO TRAPS  a stone that's gone over the edge, another comes down in its place. Rolled right up to a wall, it settles back off it, so there's always room to get behind it. Coming down, it goes by him
//   s: {x, y (its foot), rot, in (a crack), fly, lost}    S.gulp {s, c, t}: one's stuck    S.cw: how wide each crack is now    S.shots: how often it's gone up    S.wide5: the view's drawn back
const R5 = {W: 24, H: 27, V: 0.72, COUGH: 100, HOLD: 170, DEEP: 11, UP: 222, AIR: 150};
const l5StoneTop = s => s.y - R5.H, l5StoneOver = s => P.x + P.w > s.x - R5.W / 2 && P.x < s.x + R5.W / 2;
const l5OnStone = () => P.grnd && F5.stones.find(s => l5StoneOver(s) && Math.abs(P.y + P.h - l5StoneTop(s)) < 3) || null;
for(const s of F5.stones){ s.c = {x: s.home, y: -9999, w: R5.W, h: R5.H - 1, t: 'g'}; F1.colliders.push(s.c); }
const l5CrackWide = (c, br) => 25 + 6 * Math.sin((br / L5.T - F5.plates[c.i].n * L5.LAG) * Math.PI * 2);
function l5StonesStart(on){ Object.assign(F1_S, {gulp: null, rolled: 0, bump: 0, bumpAt: 0, shots: 0, wide5: 0, pushing: 0, cw: on ? F5.cracks.map(() => 25) : null}); for(const s of F5.stones){ Object.assign(s, {x: s.home, rot: 0, vy: 0, in: null, fly: null, lost: 0}); s.y = on ? g5y(s.x) : 0; s.c.y = -9999; } }
const l5Fly = (s, x1, n, h) => { s.fly = {t: 0, n, h, x0: s.x, y0: s.y, x1}; s.in = null; };
const l5Joy = () => { F1_S.moon.bud = {}; l5Moon('joy'); };

// once a frame, after the plates have moved, and before he does
function l5Stones(){ const S = F1_S, on = l5OnStone(), right = K.ArrowRight || K.KeyD, left = K.ArrowLeft || K.KeyA, d = right && !left ? 1 : left && !right ? -1 : 0; S.rolling = 0;
  F5.cracks.forEach((c, i) => { S.cw[i] += ((S.gulp && S.gulp.c === c ? 30 : l5CrackWide(c, S.br)) - S.cw[i]) * 0.3; });
  for(const s of F5.stones){ const x0 = s.x, y0 = s.y;
    if(s.fly){ const f = s.fly, k = ++f.t / f.n; if(f.up){ s.x = f.c.x; s.y = f.y0 - f.up * Math.sin(k * Math.PI); s.rot += 0.02; } else { s.x = f.x0 + (f.x1 - f.x0) * k; s.y = f.y0 + (g5y(f.x1) - f.y0) * k * k - f.h * 4 * k * (1 - k); s.rot += Math.sign(f.x1 - f.x0) * 0.13; }
      s.y = Math.round(s.y); if(k >= 1){ s.fly = null; s.vy = 0; if(f.up){ s.in = f.c; s.sunk = R5.DEEP; s.y = l5Seat(s); } else s.y = g5y(f.x1); SND.hit('stoneLand'); burst(s.x, s.y - 2, '#b8c4ca', 10); }
      // up, it takes whoever's on it, or over it, along; and coming down it only holds him if he's on top
      const top = l5StoneTop(s), feet = P.y + P.h; if(on === s || P.vy >= 0 && s.y < y0 && l5StoneOver(s) && feet <= y0 - R5.H + 4 && feet > top){ P.x += s.x - x0; P.y = top - P.h; P.vy = 1; } s.c.x = s.x - R5.W / 2; s.c.y = P.y + P.h <= top + 4 ? top : -9999; continue; }
    if(s.in){ s.x += (s.in.x - s.x) * 0.3; s.sunk = Math.min(R5.DEEP, s.sunk + 1.5); s.y = l5Seat(s); }
    else { const feet = P.y + P.h, by = d && P.grnd && on !== s && feet > s.y - 18 && feet < s.y + 12 && Math.abs(d > 0 ? P.x + P.w - s.x + R5.W / 2 : P.x - s.x - R5.W / 2) < 2.3;
      let v = by ? d * R5.V : 0; if(v && g5y(s.x + Math.sign(v) * 11 + v) < s.y - 5) v = 0; if(by) S.pushing = 30; s.x += v; if(v){ S.rolling = 1; S.idle = 0; }
      for(const q of [1, -1]) if(g5y(s.x + q * 11) < s.y - 6) s.x -= q * 0.9;                          // (the next plate's come up against it, and it's turned back)
      if(!by && g5y(s.x + 25) < s.y - 20) s.x -= 0.5;                                                   // (and it settles back off a wall)
      const g = Math.min(g5y(s.x - 4), g5y(s.x), g5y(s.x + 4)); if(s.y < g - 3 || s.vy > 0){ s.vy += 0.5; s.y += s.vy; if(s.y >= g){ if(s.vy > 2){ SND.hit('stoneLand', Math.min(1, s.vy / 6)); burst(s.x, g - 2, '#b8c4ca', 6); } s.y = g; s.vy = 0; } } else s.y = g;
      for(const c of F5.cracks) if(!s.vy && Math.abs(s.x - c.x) < 7){ s.in = c; s.sunk = 0; SND.hit('stoneIn'); burst(c.x, s.y - 3, '#b8c4ca', 12); if(!c.last && S.moon.mode === 'pack') l5Moon('listen5', 60); }
      const u = Math.round(s.x - G5.X), at = G5.at[Math.max(0, Math.min(G5.W, u))]; s.lost = at < s.from || at > s.to ? s.lost + 1 : 0; if(s.lost > 70){ s.x = s.home + 190; s.y = g5y(s.home) - 260; s.lost = 0; l5Fly(s, s.home, 80, 0); } }          // (another one, from further up)
    s.rot += (s.x - x0) / 13; if(s.fly) continue; s.c.x = s.x - R5.W / 2; s.c.y = l5StoneTop(s);
    if(on === s){ P.x += s.x - x0; P.y += l5StoneTop(s) - (y0 - R5.H); } else if(ov(P.x, P.y, P.w, P.h, s.c.x, s.c.y, R5.W, R5.H - 1)){ if(P.y + P.h < s.c.y + 9){ P.y = s.c.y - P.h; } else P.x = P.x + P.w / 2 < s.x ? s.c.x - P.w : s.c.x + R5.W; } }
  if(S.pushing > 0) S.pushing--; if(S.rolling && ++S.rolled % 16 === 1) SND.hit('stoneRoll'); if(S.rolling && S.rolled % 7 === 0){ const s = F5.stones.find(s => Math.abs(s.x - l1Mid()) < 40); if(s) burst(s.x + P.dir * 5, s.y - 1, S.rolled % 2 ? '#86c79c' : '#a6b2b6', 2); } l5Gulp(); l5View(); }
const l5Seat = s => LK.Y - Math.round(G5.h[s.in.x - G5.X] + F1_S.off[s.in.i]) + Math.min(R5.DEEP, s.sunk);
// it's stuck. No breath out; it shudders, with the air whistling out round it; and up it goes. The last one goes when the bar comes round, if there's music. Once he's up on the top, it's let be
function l5Gulp(){ const S = F1_S, s = F5.stones[1], p = l5Plate(), c = s.in; if(S.bump > 0) S.bump--; if(!c || c.last && p && p.i > c.i && !l5OnStone()){ S.gulp = null; return; }
  if(!S.gulp) S.gulp = {s, c, t: 0, bar: 0}; const q = S.gulp, t = ++q.t, full = l3Clamp(t / R5.HOLD), bar = SND.bar(), round = bar === null || bar < q.bar; q.bar = bar || 0;
  if(Math.random() < 0.1 + 0.5 * full) S.air.push({x: c.x + (Math.random() < 0.5 ? -13 : 13), y: s.y - 9, vx: (Math.random() - 0.5) * 0.8, vy: -0.4 - 1.6 * full * Math.random(), t: 0, n: 26 + Math.random() * 20, s: 2 + Math.random() * 3}); if(t % 30 === 0) burst(c.x + (Math.random() - 0.5) * 24, s.y - 12, '#b8c4ca', 3);
  if(t < (c.last ? R5.HOLD : R5.COUGH) || c.last && !round && t < 420) return;
  S.gulp = null; S.shots++; S.bump = 40; S.bumpAt = c.i; burst(c.x, s.y - 14, '#e6eef2', 26); for(let i = 0; i < 34; i++) S.air.push({x: c.x + (Math.random() - 0.5) * 14, y: s.y - 8, vx: (Math.random() - 0.5) * 2.4, vy: -1 - Math.random() * 3.4, t: 0, n: 50 + Math.random() * 40, s: 4 + Math.random() * 5});
  if(c.last){ SND.hit('ridgeSigh'); s.in = null; s.fly = {t: 0, n: R5.AIR, up: R5.UP, c, y0: s.y}; if(S.moon.mode === 'ride5') l5Joy(); } else { SND.hit('ridgeCough'); l5Fly(s, G5.X + F5.plates[F5.cracks[1].i].u + 58, 84, 120); l5Joy(); } }
// up he goes on it, and the view draws back, to see how far; and it comes in again once he's stood on something else. (The only time it does, in this level)
function l5View(){ const S = F1_S, c = F5.cracks[1], f = F5.stones[1].fly, on = l5OnStone() === F5.stones[1]; if(!S.wide5){ if(on && f && f.up && f.t < f.n / 3){ S.wide5 = 1; viewTo(0.55, {frames: 50, x: c.x, y: g5y(c.x), at: [0.5, 0.88]}); } } else if(P.grnd && !on){ S.wide5 = 0; viewHome(70); } }
// ── Moon helps ── he's seen what it did. He's up on top of it, running along as his father rolls it; and when it's stuck in the last one he jumps up and down on it, and looks round for him: here! Stand here!
Object.assign(F1_C.moonDoes, {
  ride5(M, px0, py0){ const S = F1_S, s = F5.stones[1], k = TK.ease(M.t / 18), stuck = !!s.in, hop = Math.abs(Math.sin(M.t / (stuck ? 7 : 4))) * (stuck ? 13 : S.rolling ? 4 : 1), y = l5StoneTop(s) - 1; if(l5OnStone() === s || s.fly || Math.abs(s.x - l1Mid()) > 120){ l5Joy(); return 0; }
    M.x = M.fx + (s.x - M.fx) * k; M.y = M.fy + (y - M.fy) * k - Math.sin(k * Math.PI) * 14 - (k >= 1 ? hop : 0); if(stuck ? M.t % 88 === 30 : M.t === 20) SND.sfx('moonYes', {gain: 0.8}); return stuck ? Math.sign(l1Mid() - s.x) * 5 : 4; },
});
function l5Ride(){ const S = F1_S, s = F5.stones[1]; if(S.moon.mode === 'pack' && !s.fly && P.grnd && !l5OnStone() && Math.abs(s.x - l1Mid()) < 70 && Math.abs(s.y - P.y - P.h) < 30 && (s.in ? s.in.last && S.gulp && S.gulp.t > 20 : S.pushing && s.x > G5.X + F5.plates[F5.cracks[1].i].u)) l5Moon('ride5'); }

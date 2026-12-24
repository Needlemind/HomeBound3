// ═══ Level 5: the stone in its throat (LEVEL_05.md) ═══
// Two loose boulders on the shoulder, and Barnes can roll them: he walks into one, and it goes.
//   the first   is a step. The ledge past it's too high, even at the best of the breath; off the top of the stone it isn't
//   the second  wants taking up with him. It'll only roll on to the next plate while that's no higher than this one. And there are cracks in the rock (F5.cracks), that open and shut as it breathes:
//               shut, it rolls straight over; open, it drops in. Then the mountain can't breathe out. It holds it, and shudders; and it coughs the stone out
//   the last    crack does the same, and that's the way up: it takes a bigger breath to shift it, and the sigh lifts him to the top (S.blown)
// NO TRAPS  a stone that's gone over the edge, another comes down in its place. Rolled right up to a wall, it settles back off it, so there's always room to get behind it
//   s: {x, y (its foot), rot, in (a crack), fly, gone}    S.gulp {s, c, t}: one's stuck    S.cw: how wide each crack is now    S.tug: frames of Moon helping
const R5 = {W: 24, H: 27, V: 0.72, FIT: 27, COUGH: 85, BLOW: 210, DEEP: 11};
const l5StoneTop = s => s.y - R5.H, l5StoneOver = s => P.x + P.w > s.x - R5.W / 2 && P.x < s.x + R5.W / 2;
const l5OnStone = () => P.grnd && F5.stones.find(s => !s.fly && !s.gone && l5StoneOver(s) && Math.abs(P.y + P.h - l5StoneTop(s)) < 3) || null;
for(const s of F5.stones){ s.c = {x: s.home, y: -9999, w: R5.W, h: R5.H - 1, t: 'g'}; F1.colliders.push(s.c); }
const l5CrackWide = (c, br) => 6 + 28 * l3Clamp(0.5 + 0.9 * Math.sin((br / L5.T - F5.plates[c.i].n * L5.LAG) * Math.PI * 2));
function l5StonesStart(on){ Object.assign(F1_S, {gulp: null, blown: 0, tug: 0, tugged: false, rolled: 0, bump: 0, bumpAt: 0, cw: on ? F5.cracks.map(() => 6) : null}); for(const s of F5.stones){ Object.assign(s, {x: s.home, rot: 0, vy: 0, in: null, fly: null, gone: 0, lost: 0}); s.y = on ? g5y(s.x) : 0; s.c.y = -9999; } }
const l5Fly = (s, x1, n, h, end) => { s.fly = {t: 0, n, h, x0: s.x, y0: s.y, x1, end}; s.in = null; s.c.y = -9999; };

// once a frame, after the plates have moved, and before he does
function l5Stones(){ const S = F1_S, on = l5OnStone(), right = K.ArrowRight || K.KeyD, left = K.ArrowLeft || K.KeyA, d = right && !left ? 1 : left && !right ? -1 : 0; S.rolling = 0;
  F5.cracks.forEach((c, i) => { const to = S.gulp && S.gulp.c === c ? 30 : l5CrackWide(c, S.br); S.cw[i] += (to - S.cw[i]) * 0.3; });
  for(const s of F5.stones){ if(s.gone) continue; const x0 = s.x, y0 = s.y;
    if(s.fly){ const f = s.fly, k = ++f.t / f.n, y1 = f.end ? LK.Y : g5y(f.x1); s.x = f.x0 + (f.x1 - f.x0) * k; s.y = f.y0 + (y1 - f.y0) * k * k - f.h * 4 * k * (1 - k); s.rot += Math.sign(f.x1 - f.x0) * 0.16; if(k >= 1){ s.fly = null; if(f.end) s.gone = 1; else { s.y = y1; s.vy = 0; SND.hit('stoneLand'); burst(s.x, s.y - 2, '#b8c4ca', 10); } } continue; }
    if(s.in){ const c = s.in; s.x += (c.x - s.x) * 0.3; s.y = LK.Y - Math.round(G5.h[c.x - G5.X] + S.off[c.i]) + Math.min(R5.DEEP, s.sunk += 1.5); }
    else { const feet = P.y + P.h, by = d && P.grnd && on !== s && feet > s.y - 18 && feet < s.y + 12 && Math.abs(d > 0 ? P.x + P.w - s.x + R5.W / 2 : P.x - s.x - R5.W / 2) < 2.3;
      const slow = S.tug > 20 && S.tug < 170 ? (S.tug % 40 < 12 ? -0.35 : 0.3) : S.tug >= 170 ? 1.5 : 1; let v = by ? d * R5.V * slow : 0; if(v && g5y(s.x + Math.sign(v) * 11 + v) < s.y - 5) v = 0; if(by) S.pushing = 6; s.x += v; if(v){ S.rolling = 1; S.idle = 0; }
      for(const q of [1, -1]) if(g5y(s.x + q * 11) < s.y - 6) s.x -= q * 0.9;                          // (the next plate's come up against it, and it's turned back)
      if(!by && g5y(s.x + 25) < s.y - 20) s.x -= 0.5;                                                   // (and it settles back off a wall)
      const g = Math.min(g5y(s.x - 4), g5y(s.x), g5y(s.x + 4)); if(s.y < g - 3 || s.vy > 0){ s.vy += 0.5; s.y += s.vy; if(s.y >= g){ if(s.vy > 2){ SND.hit('stoneLand', Math.min(1, s.vy / 6)); burst(s.x, g - 2, '#b8c4ca', 6); } s.y = g; s.vy = 0; } } else s.y = g;
      F5.cracks.forEach((c, i) => { if(!S.gulp && !s.vy && Math.abs(s.x - c.x) < 6 && S.cw[i] >= R5.FIT){ s.in = c; s.sunk = 0; S.gulp = {s, c, t: 0}; SND.hit('stoneIn'); burst(c.x, s.y - 3, '#b8c4ca', 12); if(c.last && ['pack', 'tug5'].includes(S.moon.mode)){ S.tug = 0; l5Moon('listen5', 170); } } });
      const u = Math.round(s.x - G5.X), at = G5.at[Math.max(0, Math.min(G5.W, u))]; s.lost = at < s.from || at > s.to ? s.lost + 1 : 0; if(s.lost > 70){ s.x = s.home + 190; s.y = g5y(s.home) - 260; s.lost = 0; l5Fly(s, s.home, 80, 0); } }          // (another one, from further up)
    s.rot += (s.x - x0) / 13; if(s.fly) continue; s.c.x = s.x - R5.W / 2; s.c.y = l5StoneTop(s);
    if(on === s){ P.x += s.x - x0; P.y += l5StoneTop(s) - (y0 - R5.H); } else if(ov(P.x, P.y, P.w, P.h, s.c.x, s.c.y, R5.W, R5.H - 1)){ if(P.y + P.h < s.c.y + 9){ P.y = s.c.y - P.h; } else P.x = P.x + P.w / 2 < s.x ? s.c.x - P.w : s.c.x + R5.W; } }
  if(S.pushing > 0) S.pushing--; if(S.rolling && ++S.rolled % 16 === 1) SND.hit('stoneRoll'); l5Gulp(); l5Tug(); }
// it's stuck. No breath out; it shudders; and out it comes
function l5Gulp(){ const S = F1_S, q = S.gulp; if(S.bump > 0) S.bump--; if(!q) return; const t = ++q.t, last = q.c.last; if(t % 30 === 0) burst(q.c.x + (Math.random() - 0.5) * 24, q.s.y - 12, '#b8c4ca', 3); if(t < (last ? R5.BLOW : R5.COUGH)) return;
  S.gulp = null; if(l5OnStone() === q.s){ P.vy = -8; P.grnd = false; } burst(q.c.x, q.s.y - 14, '#e6eef2', 26); for(let i = 0; i < 34; i++) S.air.push({x: q.c.x + (Math.random() - 0.5) * 14, y: q.s.y - 8, vx: (Math.random() - 0.5) * 2.4, vy: -1 - Math.random() * 3.4, t: 0, n: 50 + Math.random() * 40, s: 4 + Math.random() * 5});
  if(last){ S.blown = 1; S.sigh = L5.HUSH - 1; l5Fly(q.s, q.s.x - 900, 170, 330, true); SND.hit('ridgeSigh'); S.moon.bud = {}; l5Moon('joy'); } else { S.bump = 40; S.bumpAt = q.c.i; SND.hit('ridgeCough'); l5Fly(q.s, q.s.home, 75, 110); } }
// ── Moon helps ── the first time it's on the last plate he can't keep still: he's off, and round the far side of it, shoving with all he's got. The wrong way. Then he sees; and he's round behind his father, shoving him
function l5Tug(){ const S = F1_S, s = F5.stones[1]; if(S.tug){ if(++S.tug > 300 || S.gulp){ S.tug = 0; if(S.moon.mode === 'tug5') l5Moon('pack'); } return; }
  if(!S.tugged && S.pushing && S.moon.mode === 'pack' && !s.fly && !s.in && s.x > G5.X + F5.plates[s.to].u + 14){ S.tugged = true; S.tug = 1; l5Moon('tug5'); SND.sfx('moonYes'); } }
Object.assign(F1_C.moonDoes, {
  tug5(M, px0, py0){ const S = F1_S, s = F5.stones[1], t = M.t, there = t < 170, x = there ? s.x + 20 : l1Mid() - 10, y = l5Ground(x) - 1, k = there ? TK.ease(t / 20) : TK.ease((t - 170) / 24), hop = Math.abs(Math.sin(t / 4)) * (there ? 5 : 3); if(!S.tug){ F1K.moon('pack'); return 0; }
    if(there){ M.x = M.fx + (x - M.fx) * k; M.y = M.fy + (y - M.fy) * k - Math.sin(k * Math.PI) * 26 - (k >= 1 ? hop : 0); } else { const a = s.x + 20; M.x = a + (x - a) * k; M.y = y - Math.sin(k * Math.PI) * 44 - (k >= 1 ? hop : 0); } if(t === 80 || t === 125 || t === 200) SND.sfx('moonYes', {gain: 0.8}); return there ? -5 : 5; },
});

// ═══ The snowball ═══ level 7's one new thing (LEVEL_07.md), and the Playground's room for it (study-step.js)
// He walks into it, and it rolls; and on fresh snow it grows as it goes. The question's always how big
//   the snow    a ball takes the snow it rolls over, and leaves bare ground, so he can see where it's been. It fills in again after a while
//   the ball    rolls down a slope by itself. Whoever's stood below it, touching it, holds it there; he can hop over it and it's off
//   on top      he can stand on it, and it stays put while he does
//   a lump      o.lump = {x, every, from}: a small one that comes off a tree and rolls down by itself, growing at the same rate as his, and bursts on the first thing it meets. It goes by behind
//               him, touching nothing: it's only there to be seen
// NO TRAPS  it never leaves o.from to o.wall, and there's always room to get behind it. It never hurts. The snow comes back, so he can't run out
//
// snowKit(L, o): o.ground(x); o.from, o.wall: how far each way it can go; o.at, o.size: where it starts, and how big; o.enough: how big does it. It gives back
// {S, reset, tick, on(), top(), snow(x), draw, W (its figures)}.   S {x, d (how big), v, rot, lumps}
const SNOW = {GROW: 0.12, MAX: 46, PUSH: 0.95, UP: 0.8, ROLL: 0.085, FAST: 2.5, HEAL: 1 / 1500};
function snowKit(L, o){
  const W = SNOW, S = {}, c = {x: 0, y: -9999, w: 10, h: 10, t: 'g'}, n = o.wall + 1, depth = new Float32Array(n).fill(1), thin = new Float32Array(n);   // (thin: what a lump's taken. It's back at once, and never costs him anything)
  L.colliders.push(c);
  const half = () => Math.max(6, S.d * 0.38), top = () => Math.round(o.ground(S.x) - S.d + 1), over = () => P.x + P.w > S.x - half() && P.x < S.x + half(), on = () => P.grnd && over() && Math.abs(P.y + P.h - top()) < 3;
  const slope = x => (o.ground(x + 6) - o.ground(x - 6)) / 12, held = (...k) => k.some(q => K[q]);
  const place = () => { const h = half(); Object.assign(c, {x: S.x - h, w: h * 2, y: top(), h: Math.max(4, S.d - 2)}); };
  function reset(){ depth.fill(1); thin.fill(0); Object.assign(S, {x: o.at, d: o.size, v: 0, rot: 0, still: 0, lumps: [], pushed: 0, rolled: 0, big: false, t: 0}); S.wait = 40; place(); }
  // from x0 to x1 it takes what snow there is
  function take(x0, x1){ const a = Math.max(0, Math.floor(Math.min(x0, x1))), b = Math.min(n - 1, Math.floor(Math.max(x0, x1))); for(let x = a; x < b; x++){ S.d = Math.min(W.MAX, S.d + depth[x] * W.GROW); depth[x] = 0; } }
  function puff(x, y, k){ burst(x, y, '#f2f8ff', Math.round(k)); burst(x, y, '#c4d6e8', Math.round(k / 2)); }
  function lumpTick(){ const m = o.lump; if(!m) return;
    // his is lying there, too small, and he's not doing anything about it: here's how
    if(!S.lumps.length && l1Mid() > m.from && S.still > 100 && S.d < o.enough && --S.wait <= 0){ S.lumps.push({x: m.x, y: o.ground(m.x) - m.up, d: 7, v: 0, vy: 0, rot: 0}); S.wait = m.every; }
    for(const q of S.lumps){ const g = o.ground(q.x); if(q.y < g - 1){ q.vy += 0.3; q.y = Math.min(g, q.y + q.vy); if(q.y === g){ puff(q.x, g, 5); q.v = 0.7; } continue; }
      const x0 = q.x; q.v = Math.min(1.9, q.v + slope(q.x) * 0.06 + (slope(q.x) < 0.04 ? -0.002 : 0)); q.x += q.v; q.y = o.ground(q.x); q.rot += q.v / (q.d / 2); q.d = Math.min(W.MAX, q.d + (q.x - x0) * W.GROW); for(let x = Math.floor(x0); x <= q.x && x < n; x++) thin[x] = 1;
      const his = S.x > q.x && S.x - half() < q.x + q.d * 0.38, wall = q.x + q.d / 2 >= o.wall; if(his || wall){ q.gone = true; puff(q.x + q.d * 0.3, q.y - q.d / 2, 26); SND.hit('crumble', 0.8); if(wall) S.mark = q.d; } }
    S.lumps = S.lumps.filter(q => !q.gone); }
  // before he moves
  function tick(){ S.t++; const x0 = S.x, y0 = top(), his = on(), feet = P.y + P.h, d = (held('ArrowRight', 'KeyD') ? 1 : 0) - (held('ArrowLeft', 'KeyA') ? 1 : 0), side = l1Mid() < S.x ? 1 : -1;
    for(let x = 0; x < n; x++){ if(depth[x] < 1) depth[x] = Math.min(1, depth[x] + W.HEAL); if(thin[x] > 0) thin[x] = Math.max(0, thin[x] - 1 / 150); }
    const beside = !his && feet > y0 + 5 && P.y < o.ground(S.x), gap = side > 0 ? S.x - half() - P.x - P.w : P.x - S.x - half(), touch = beside && gap < 2.6, push = touch && P.grnd && d === side, s = slope(S.x);
    if(push){ S.v = side * (s * side < -0.05 ? W.UP : W.PUSH); S.pushed++; } else if(his) S.v = 0; else { S.v += s * W.ROLL; S.v *= Math.abs(s) < 0.04 ? 0.95 : 0.995; S.v = Math.max(-W.FAST, Math.min(W.FAST, S.v)); if(Math.abs(s) < 0.02 && Math.abs(S.v) < 0.04) S.v = 0; }
    // he's in its way: he holds it
    let x1 = S.x + S.v; if(!push && beside && S.v){ const lim = side > 0 ? P.x + P.w + half() : P.x - half(); if(side > 0 ? S.v < 0 && x1 < lim : S.v > 0 && x1 > lim){ if(Math.abs(S.v) > 1.2) puff(l1Mid(), feet - 8, 4); x1 = side > 0 ? Math.max(lim, Math.min(S.x, lim + 1)) : Math.min(lim, Math.max(S.x, lim - 1)); if(Math.abs(x1 - S.x) > 3) x1 = S.x; S.v = 0; } }
    const lo = o.from + half(), hi = o.wall - S.d / 2; if(x1 > hi){ if(S.v > 1){ puff(o.wall, o.ground(S.x) - S.d / 2, 6); SND.hit('crumble', 0.4); } x1 = hi; S.v = push ? 0 : -S.v * 0.2; } if(x1 < lo){ x1 = lo; S.v = 0; }
    S.x = x1; take(x0, S.x); S.rot += (S.x - x0) / (S.d / 2); const went = Math.abs(S.x - x0); S.still = went > 0.05 || his ? 0 : S.still + 1;
    if(went > 0.2){ S.rolled += went; if(S.rolled > 13){ S.rolled = 0; SND.hit('crumble', 0.16 + S.d / 200); burst(S.x - Math.sign(S.x - x0) * half() * 0.6, o.ground(S.x) - 1, '#e6f0fa', 2); } }
    if(!S.big && S.d >= o.enough){ S.big = true; if(o.onBig) o.onBig(); }
    place(); if(his){ P.x += S.x - x0; if(!d) P.x += (S.x - P.w / 2 - P.x) * 0.12; P.y = top() - P.h; }          // (it's round: stood still, he ends up in the middle)
   
    else if(ov(P.x, P.y, P.w, P.h, c.x, c.y, c.w, c.h)){ if(P.y + P.h < c.y + 7) P.y = c.y - P.h; else { P.x = side > 0 ? c.x - P.w : c.x + c.w; if(P.x + P.w > o.wall){ P.x = o.wall - P.w; S.x = P.x - half(); place(); } if(P.x < 0){ P.x = 0; S.x = P.w + half(); place(); } } }          // (it's grown into him, or come up against him)
    lumpTick(); }
  // ── how it looks ── packed snow: cool white, lit from up on the left, a blue edge so it shows against the snow; and a few bits it's picked up, that go round with it
  const pics = new Map(), pic = d => { d = Math.max(6, Math.round(d)); if(!pics.has(d)){ const T = new Pix(d, d), C = (d - 1) / 2, R = d / 2; for(let y = 0; y < d; y++) for(let x = 0; x < d; x++){ const dx = (x - C) / R, dy = (y - C) / R, a = Math.atan2(dy, dx), r = Math.hypot(dx, dy) + Math.sin(a * 5 + 1) * 0.5 / R; if(r > 1) continue;
      const lit = -dx * 0.5 - dy * 0.75 + Math.sqrt(Math.max(0, 1 - r * r)) * 0.55; T.set(x, y, r > 1 - 1.15 / R ? (lit > 0.35 ? '#a9bfd8' : '#5f7a9c') : lit > 0.75 ? '#fbfdff' : lit > 0.3 ? '#e8f1fa' : lit > -0.1 ? '#c9d9ea' : '#a3b9d3'); } pics.set(d, T.done()); } return pics.get(d); };
  function ball(q, foot){ const p = pic(q.d), x = Math.round(q.x - p.width / 2), y = Math.round(foot - p.height + 1); ctx.fillStyle = 'rgba(40,62,94,0.32)'; ctx.fillRect(Math.round(q.x - q.d * 0.36), Math.round(foot), Math.round(q.d * 0.8), 2); ctx.drawImage(p, x, y);
    for(let i = 0; i < 6; i++){ const r = q.d / 2 * (0.3 + 0.13 * (i % 4)), a = q.rot + i * 2.4, X = Math.round(q.x + Math.cos(a) * r), Y = Math.round(foot + 1 - q.d / 2 + Math.sin(a) * r); if(q.d < 12 && i > 2) break; ctx.fillStyle = i % 3 === 0 ? '#5d6a6c' : '#8aa3c0'; ctx.fillRect(X, Y, i % 3 === 0 ? 2 : 3, 1); } }
  const draw = () => { for(const q of S.lumps) ball(q, q.y); }, drawBall = () => ball(S, o.ground(S.x));
  return {S, W, reset, tick, on, top, half, snow: x => { x = Math.max(0, Math.min(n - 1, x | 0)); return Math.max(0, depth[x] - thin[x]); }, draw, drawBall, slope};
}

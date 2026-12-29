// ═══ The snowball ═══ level 7's one new thing (LEVEL_07.md; level-07.js)
// He walks into it, and it rolls; and on fresh snow it grows as it goes. The question's always how big
//   the snow    a ball takes the snow it rolls over, and leaves bare ground, so he can see where it's been. It fills in again after a while
//   the ball    rolls down a slope by itself. Whoever's stood below it, touching it, holds it there; he can hop over it and it's off
//   on top      he can stand on it, and it stays put while he does
// NO TRAPS  it never leaves o.from to o.wall, and there's always room to get behind it. It never hurts. The snow comes back, so he can't run out
//
//   a gap       o.gap = {x, to, fits}: rock with a low way through it. This side of it, the ball never gets bigger than o.gap.fits: it can always go through. Once through, it doesn't come back
//   low         strip(a, b): he's sliding or crawling, and takes the snow off too
//   held        seize(): something's got it, off the ground, and it's theirs to move (S.x, S.hy: where its foot is) till letGo(), or smash(). again(): another, where the first one was
//   loose       chase(): it breaks away and comes down after him, till it bursts on o.wall. While he keeps running it's always just behind; if it catches him he's bowled over, once, and it goes on by
//
// snowKit(L, o): o.ground(x); o.from, o.wall: how far each way it can go; o.at, o.size: where it starts, and how big; o.enough: how big does it. (Optional) o.fresh(x): how deep the snow lies there, 0 to 1; o.heal: how much comes back a frame;
// o.onSmash(x), o.onHit(). It gives back
// {S, reset, tick, on(), top(), snow(x), strip, chase, seize, letGo, smash, again, draw, W (its figures)}.   S {x, d (how big), v, rot, thru (it's through the gap), gone (frames since it burst), loose, pin (it's held where it is), held, hy}
const SNOW = {GROW: 0.12, MAX: 46, PUSH: 0.95, UP: 0.8, ROLL: 0.085, FAST: 2.5, HEAL: 1 / 1500};
function snowKit(L, o){
  const W = SNOW, S = {}, c = {x: 0, y: -9999, w: 10, h: 10, t: 'g'}, B = Math.floor(o.from) - 40, n = o.wall + 1 - B, full = Float32Array.from({length: n}, (_, i) => o.fresh ? o.fresh(i + B) : 1), depth = full.slice(), HEAL = o.heal || W.HEAL, G = o.gap;
  L.colliders.push(c);
  const half = () => Math.max(6, S.d * 0.38), top = () => Math.round(o.ground(S.x) - S.d + 1), over = () => P.x + P.w > S.x - half() && P.x < S.x + half(), on = () => P.grnd && over() && Math.abs(P.y + P.h - top()) < 3;
  const slope = x => (o.ground(x + 6) - o.ground(x - 6)) / 12, held = (...k) => k.some(q => K[q]);
  const place = () => { const h = half(); Object.assign(c, {x: S.x - h, w: h * 2, y: top(), h: Math.max(4, S.d - 2)}); };
  function fresh(){ Object.assign(S, {x: o.at, d: o.size, v: 0, rot: 0, still: 0, rolled: 0, big: false, thru: false, gone: 0, loose: 0, held: 0, hy: 0, hit: false, pin: false}); }
  function reset(){ depth.set(full); fresh(); S.pushed = S.t = 0; place(); }
  const strip = (a, b) => { let k = 0; for(let x = Math.max(0, Math.floor(Math.min(a, b)) - B); x <= Math.min(n - 1, Math.floor(Math.max(a, b)) - B); x++){ k += depth[x]; depth[x] = 0; } return k; };
  const away = () => { S.gone = 1; S.loose = 0; S.v = 0; c.y = -9999; };
  const boom = y => { puff(S.x, y, 34); puff(S.x + S.d * 0.3, y - S.d * 0.3, 16); SND.hit('stoneLand', 0.7); SND.hit('crumble', 0.9); };
  function puff(x, y, k){ burst(x, y, '#f2f8ff', Math.round(k)); burst(x, y, '#c4d6e8', Math.round(k / 2)); }
  const seize = () => { S.held = 1; S.hy = o.ground(S.x); S.v = 0; c.y = -9999; }, letGo = () => { S.held = 0; place(); }, smash = () => { boom(S.held ? S.hy - S.d / 2 : o.ground(S.x) - S.d / 2); S.held = 0; away(); }, again = () => { fresh(); place(); };
  const park = () => { S.gone = 9999; S.loose = S.held = 0; c.y = -9999; };          // (none of it's there: another level's on)
  // it's away, and he's in front of it
  function chase(){ if(!S.loose && !S.gone){ S.loose = 1; S.pin = false; S.hit = false; } }
  function run(){ S.loose++; c.y = -9999; const x0 = S.x, gap = P.x - S.x - half(), by = S.hit || l1Mid() < S.x, want = by || gap > 66 ? 2.6 : gap > 26 ? 1.7 : Math.abs(P.vx) > 0.9 ? Math.abs(P.vx) * 0.97 : 1.5;
    S.v += (want * Math.min(1, S.loose / 70) - S.v) * 0.07;          // (slow to start: he's time to see it, and go)
    S.x += S.v; S.rot += S.v / (S.d / 2); take(x0, S.x); if(S.loose % 9 === 0){ SND.hit('stoneRoll', 0.5); burst(S.x - half(), o.ground(S.x) - 2, '#e6f0fa', 4); }
    if(!S.hit && Math.abs(l1Mid() - S.x) < half() + 4 && P.y + P.h > o.ground(S.x) - S.d + 8 && P.x < o.wall){ S.hit = true; Object.assign(P, {push: 15, pushV: 2.7, vy: -3.6, grnd: false}); puff(l1Mid(), P.y + 14, 14); SND.hit('stoneLand', 0.5); if(o.onHit) o.onHit(); }
    if(S.x + S.d * 0.42 >= o.wall){ boom(o.ground(S.x) - S.d / 2); away(); if(o.onSmash) o.onSmash(S.x); } }
  // from x0 to x1 it takes what snow there is
  function take(x0, x1){ const a = Math.max(0, Math.floor(Math.min(x0, x1)) - B), b = Math.min(n - 1, Math.floor(Math.max(x0, x1)) - B); for(let x = a; x < b; x++){ S.d = Math.min(G && !S.thru ? G.fits : W.MAX, S.d + depth[x] * W.GROW); depth[x] = 0; } }
  // before he moves
  function tick(){ S.t++; const x0 = S.x, y0 = top(), his = on(), feet = P.y + P.h, d = (held('ArrowRight', 'KeyD') ? 1 : 0) - (held('ArrowLeft', 'KeyA') ? 1 : 0), side = l1Mid() < S.x ? 1 : -1;
    for(let x = 0; x < n; x++){ if(depth[x] < full[x]) depth[x] = Math.min(full[x], depth[x] + HEAL); }
    if(S.gone){ S.gone++; return; } if(S.held) return;
    if(S.loose) return run();
    const beside = !his && feet > y0 + 5 && P.y < o.ground(S.x), gap = side > 0 ? S.x - half() - P.x - P.w : P.x - S.x - half(), touch = beside && gap < 2.6, push = touch && P.grnd && d === side, s = slope(S.x);
    if(push){ S.v = side * (s * side < -0.05 ? W.UP : W.PUSH); S.pushed++; } else if(his || S.pin) S.v = 0; else { S.v += s * W.ROLL; S.v *= Math.abs(s) < 0.04 ? 0.95 : 0.995; S.v = Math.max(-W.FAST, Math.min(W.FAST, S.v)); if(Math.abs(s) < 0.02 && Math.abs(S.v) < 0.04) S.v = 0; }
    if(!push && !his && S.x > o.wall - half() - P.w - 2) S.v = Math.min(S.v, -0.3);          // up against the wall, it settles back: room for him to get in behind it, however big it is
    if(!push && !his && !S.pin && S.x < (S.thru ? G.to : o.from) + half() + P.w + 2) S.v = Math.max(S.v, 0.3);          // (and the same at the other end)
    // he's in its way: he holds it
    let x1 = S.x + S.v; if(!push && beside && S.v){ const lim = side > 0 ? P.x + P.w + half() : P.x - half(); if(side > 0 ? S.v < 0 && x1 < lim : S.v > 0 && x1 > lim){ if(Math.abs(S.v) > 1.2) puff(l1Mid(), feet - 8, 4); x1 = side > 0 ? Math.max(lim, Math.min(S.x, lim + 1)) : Math.min(lim, Math.max(S.x, lim - 1)); if(Math.abs(x1 - S.x) > 3) x1 = S.x; S.v = 0; } }
    const lo = (S.thru ? G.to : o.from) + half(), hi = o.wall - S.d / 2; if(x1 > hi){ if(S.v > 1){ puff(o.wall, o.ground(S.x) - S.d / 2, 6); SND.hit('crumble', 0.4); } x1 = hi; S.v = push ? 0 : -S.v * 0.2; } if(x1 < lo){ x1 = lo; S.v = 0; }
    if(G && !S.thru && x1 - half() > G.to) S.thru = true;
    S.x = x1; take(x0, S.x); S.rot += (S.x - x0) / (S.d / 2); const went = Math.abs(S.x - x0); S.still = went > 0.05 || his ? 0 : S.still + 1;
    if(went > 0.2){ S.rolled += went; if(S.rolled > 13){ S.rolled = 0; SND.hit('crumble', 0.16 + S.d / 200); burst(S.x - Math.sign(S.x - x0) * half() * 0.6, o.ground(S.x) - 1, '#e6f0fa', 2); } }
    if(!S.big && S.d >= o.enough){ S.big = true; if(o.onBig) o.onBig(); }
    place(); if(his){ P.x += S.x - x0; if(!d) P.x += (S.x - P.w / 2 - P.x) * 0.12; P.y = top() - P.h; }          // (it's round: stood still, he ends up in the middle)
   
    else if(ov(P.x, P.y, P.w, P.h, c.x, c.y, c.w, c.h)){ if(P.y + P.h < c.y + 7) P.y = c.y - P.h; else { P.x = side > 0 ? c.x - P.w : c.x + c.w; if(P.x + P.w > o.wall){ P.x = o.wall - P.w; S.x = P.x - half(); place(); } if(P.x < o.from){ P.x = o.from; S.x = P.x + P.w + half(); place(); } } }          // (it's grown into him, or come up against him)
  }
  // ── how it looks ── packed snow: cool white, lit from up on the left, a blue edge so it shows against the snow; and a few bits it's picked up, that go round with it
  const pics = new Map(), pic = d => { d = Math.max(6, Math.round(d)); if(!pics.has(d)){ const T = new Pix(d, d), C = (d - 1) / 2, R = d / 2; for(let y = 0; y < d; y++) for(let x = 0; x < d; x++){ const dx = (x - C) / R, dy = (y - C) / R, a = Math.atan2(dy, dx), r = Math.hypot(dx, dy) + Math.sin(a * 5 + 1) * 0.5 / R; if(r > 1) continue;
      const lit = -dx * 0.5 - dy * 0.75 + Math.sqrt(Math.max(0, 1 - r * r)) * 0.55; T.set(x, y, r > 1 - 1.15 / R ? (lit > 0.35 ? '#a9bfd8' : '#5f7a9c') : lit > 0.75 ? '#fbfdff' : lit > 0.3 ? '#e8f1fa' : lit > -0.1 ? '#c9d9ea' : '#a3b9d3'); } pics.set(d, T.done()); } return pics.get(d); };
  function ball(q, foot, low = foot){ const p = pic(q.d), x = Math.round(q.x - p.width / 2), y = Math.round(foot - p.height + 1); ctx.fillStyle = 'rgba(40,62,94,0.32)'; ctx.fillRect(Math.round(q.x - q.d * 0.36), Math.round(low), Math.round(q.d * 0.8), 2); ctx.drawImage(p, x, y);
    for(let i = 0; i < 6; i++){ const r = q.d / 2 * (0.3 + 0.13 * (i % 4)), a = q.rot + i * 2.4, X = Math.round(q.x + Math.cos(a) * r), Y = Math.round(foot + 1 - q.d / 2 + Math.sin(a) * r); if(q.d < 12 && i > 2) break; ctx.fillStyle = i % 3 === 0 ? '#5d6a6c' : '#8aa3c0'; ctx.fillRect(X, Y, i % 3 === 0 ? 2 : 3, 1); } }
  const draw = () => { if(!S.gone) ball(S, S.held ? S.hy : o.ground(S.x), o.ground(S.x)); };
  return {S, W, reset, tick, on, top, half, snow: x => { x = Math.max(0, Math.min(n - 1, (x | 0) - B)); return depth[x]; }, park, strip, chase, seize, letGo, smash, again, draw, slope, from: o.from, wall: o.wall};
}

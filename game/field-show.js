// ═══ The two at the door: how it's done (LEVEL_01.md) ═══
// Scott, 2026-12-22: "Perhaps Barnes should see how it works first, before having to do it himself... something in game and in world
// that needs to get past the first vine door... we show it standing still, crouching, and touching the eye-plant bud".
// The bible has no animals, only plants and rock, so they're a plant: a seedling that gets about on its roots, with an offshoot
// growing from its back. One carries, the little one presses: Barnes and Moon, seen from outside. Nobody says so.
//   wait     at the shut door, looking at it, until Barnes is near enough to watch
//   turn     it looks round, and the bud's gone (as it goes for Barnes)
//   still    it stands quite still. The bud comes up, closer, closer
//   crouch   it sinks on its roots, and the little one leans out and presses
//   through  the roots lift just far enough for something its size. They scuttle under, and the roots come down again
//   watch    from the other side it looks back at him. When the bud's right behind him they bob down: now! Once he's done it they're off
// Barnes moving about close by sends the bud down, and the two stand still again: so watching means standing still, too.
//
// fieldShow(K, q, S) runs it on the hide and seek game q (kind 'behind') whose door it is: S = {x (where it stands), g, past, off}.
// While it's on, q waits (q.held). It gives back {s, reset, tick, draw}.

function fieldShow(K, q, S){
  const s = {}, b = q.bud, gate = S.gate;
  function reset(){ Object.assign(s, {st: 'wait', t: 0, x: S.x, dir: 1, low: 0, reach: 0, k: 0, hop: 0, step: 0, moved: 0, look: 1}); q.held = true; b.up = 0; b.x = S.x - 70; }
  const to = st => { s.st = st; s.t = 0; };
  const duck = () => { if(b.up > 0.3){ burst(b.x, b.g - 2, COL.wood[2], 5); SND.sfx('budDuck'); } s.step = 0; s.sink = true; };
  const NEAR = [72, 46, 26, 12];
  function tick(){
    const mid = l1Mid(), d = Math.abs(mid - s.x); s.t++;
    s.moved = Math.abs(P.vx) > 0.05 || !P.grnd ? 14 : Math.max(0, s.moved - 1);
    const busy = d < 74 && s.moved > 0;                                                                      // he's blundering about beside them
    const walk = (x, v) => { const e = x - s.x; if(Math.abs(e) <= v){ s.x = x; s.hop = 0; return true; } s.x += Math.sign(e) * v; s.dir = Math.sign(e); s.hop = Math.abs(Math.sin(s.t / 3)) * 2.5; return false; };
    if(s.st !== 'gone' && s.st !== 'watch' && s.st !== 'off' && mid > gate.x + 20) to('off');                // (somehow he's past them already)
    if(s.st === 'wait'){ s.dir = 1; s.hop = s.t % 70 < 12 ? Math.sin((s.t % 70) / 12 * Math.PI) * 4 : 0;       // hopping at the door
      if(d < 165 && Math.abs(P.y + P.h - S.g) < 60){ s.hop = 0; b.x = s.x - NEAR[0]; b.up = 0; to('turn'); } }
    else if(s.st === 'turn'){ b.look = 1; b.rise = 14;
      if(s.t < 40) b.up = Math.min(1, b.up + (s.t > 14 ? 0.1 : 0)); if(s.t === 15){ burst(b.x, b.g - 2, COL.wood[2], 5); SND.sfx('budPeek'); }
      if(s.t === 58){ s.dir = -1; duck(); } if(s.t > 110){ s.dir = 1; if(s.t > 135) to('still'); } if(s.t > 58) b.up = Math.max(0, b.up - 0.25); }
    else if(s.st === 'still'){ b.look = 1; b.rise = 14;                                                      // each pop is a little nearer; then it has its look
      if(busy){ duck(); s.t = 0; }
      const n = s.t % 62; if(s.sink || n > 46 && s.step < 3){ b.up = Math.max(0, b.up - 0.2); if(b.up === 0){ if(!s.sink) s.step++; s.sink = false; b.x = s.x - NEAR[s.step]; s.t = 0; } }
      else if(n > 10){ if(b.up === 0){ burst(b.x, b.g - 2, COL.wood[2], 4); SND.sfx('budPeek'); } b.up = Math.min(1, b.up + 0.15); }
      if(s.step === 3 && b.up === 1 && s.t > 50) to('crouch'); }
    else if(s.st === 'crouch'){ s.low = Math.min(1, s.t / 16); b.rise += (2 - b.rise) * 0.15; s.reach = Math.max(0, Math.min(1, (s.t - 30) / 14));
      if(s.t === 46){ burst(b.x, b.g - 8, COL.cold[1], 8); SND.sfx('moonYes', {gain: 0.6}); b.open = 1; } if(s.t > 46) s.k = Math.min(0.32, s.k + 0.02);
      if(s.t > 84){ s.reach = 0; s.low = 0; to('through'); } }
    else if(s.st === 'through'){ if(walk(S.past, 1.5)){ s.dir = -1; to('watch'); SND.sfx('drop'); } }
    else if(s.st === 'watch'){ s.dir = -1; s.k = Math.max(0, s.k - 0.04); if(s.t < 30){ b.open *= 0.85; b.up = Math.max(0, b.up - 0.1); }
      if(s.t === 30){ q.held = false; q.st = 'gone'; q.t = 0; b.up = 0; }                                    // and now it's his turn
      s.hop = s.t % 150 < 24 ? Math.abs(Math.sin((s.t % 150) / 24 * Math.PI * 2)) * 4 : 0;
      const now = b.up > 0.9 && Math.abs(b.x - mid) < 24 && !P.crouch;                                      // it's right behind him: down, down, they show him. Now!
      if(now){ s.hop = 0; s.now = (s.now || 0) + 1; } else s.now = 0; s.low += ((now && s.now % 40 < 24 ? 1 : 0) - s.low) * 0.3;
      if(b.pressed && s.t > 30) { s.low = 0; to('off'); }; }
    else if(s.st === 'off'){ s.k = 0; if(q.held){ q.held = false; q.st = 'gone'; q.t = 0; b.up = 0; }
      if(s.t < 50){ s.dir = -1; s.hop = Math.abs(Math.sin(s.t / 8)) * 7; s.y0 = 0; } else if(walk(S.off, 2.5)) to('gone'); }
    if(!b.pressed) gate.show = s.k;                                                                          // (how far the roots have lifted: never enough for him)
  }
  // two sprouts, upright: a bulb for a head with one dark seed to see with, a stalk, leaves for arms, two long roots for legs. The
  // little one's a green bud, high on the big one's back
  const px = (x, y, f) => (c, X, Y, w, q) => { ctx.fillStyle = c; ctx.fillRect(Math.round(x) + (f > 0 ? X : 1 - X - w), Math.round(y) + Y, w, q); };
  const blob = (F, c, rows, top) => rows.forEach(([X, w], i) => F(c, X, top + i, w, 1));
  const HEAD = [[-1, 3], [-3, 6], [-3, 7], [-3, 7], [-3, 7], [-2, 5]], RIM = [[-2, 5], [-4, 8], [-4, 9], [-4, 9], [-4, 9], [-3, 7], [-1, 3]], L = PL_LEAF[0];
  function big(x, y, low, f, stride, wave){ const F = px(x, y, f), d = Math.round(low * 4), sw = Math.round(Math.sin(frame / 24) * 0.8);
    F(COL.wood[1], -2 - stride, -5 + d, 1, 5 - d); F(COL.wood[1], 2 + stride, -5 + d, 1, 5 - d); F(COL.wood[1], -3 - stride, -1, 1, 1); F(COL.wood[1], 3 + stride, -1, 1, 1);
    F(L[1], -1, -10 + d, 3, 6); F(L[2], 0, -10 + d, 1, 5); F(L[2], 2, -8 + d - wave, 3, 1); F(L[1], 4, -9 + d - wave, 2, 1); F(L[1], -4, -8 + d, 3, 1);
    blob(F, COL.wood[0], RIM, -17 + d); blob(F, '#d8b27a', HEAD, -16 + d); F('#f0dcae', -2, -15 + d, 3, 3); F(COL.wood[0], 1, -14 + d, 1, 2);
    F(L[2], 0, -20 + d, 1, 4); F(L[2], -3 - sw, -21 + d, 3, 1); F(L[1], 1 + sw, -20 + d, 3, 1); F(L[1], -4 - sw, -20 + d, 1, 1); }
  function little(x, y, f, wave){ const F = px(x, y, f); F(L[1], -1, 0, 1, 2); F(L[1], 1, 0, 1, 2);
    blob(F, COL.wood[0], [[-1, 3], [-3, 6], [-3, 7], [-3, 6], [-1, 3]], -5); blob(F, L[2], [[-1, 3], [-2, 5], [-1, 3]], -4); F('#e4f0a0', -1, -4, 2, 1); F(COL.wood[0], 1, -3, 1, 1); F(L[2], 0, -7, 1, 2); F(L[2], 1, -8, 2, 1); if(wave) F(L[2], 3, -5 - wave, 1, 2); }
  function draw(){
    if(s.st === 'gone' || s.x < camX - 20 || s.x > camX + VW + 20) return;
    const y = S.ground(s.x) - s.hop, run = s.st === 'through' || s.st === 'off' && s.t >= 50, r = s.reach, d = Math.round(s.low * 4);
    const bx = s.x - 6 * s.dir, eager = s.st === 'still' && b.up > 0.9;                                      // the little one looks behind, as Moon does, and leans out to press
    big(s.x, y, s.low, s.dir, run ? Math.round(Math.sin(s.t / 2)) : 0, s.st === 'watch' && s.hop > 0 ? 2 : 0);
    little(bx + (b.x + 2 - bx) * r * 0.7, y - 8 + d + r * 1 - (eager ? Math.abs(Math.sin(frame / 6)) : 0), run ? s.dir : -s.dir, eager ? 1 : 0); }
  reset();
  return {s, reset, tick, draw};
}

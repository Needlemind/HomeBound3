// ═══ Phase 3 study: the grass (the planet's first attack) ═══
// Scott, 2026-12-21: "Level 2 is where the first [attacks] should happen. Almost unexpectedly. Perhaps a blades attack,
// where he's walked through the grass unhurt in the previous level." Two meadows, one after the other, drawn exactly
// alike. In both the grass parts round him, and in both a patch ahead leans one way as if a wind had come (the Blades'
// tell, with the planet's low sound).
//   LEVEL 1   it leans, holds, and stands up again. Nothing comes of it
//   LEVEL 2   it leans just the same, then snaps flat and flicks him back (the Lost Ground cap: lgHit). A second patch
//             further on does it again, for the player who now knows. Stopping short, or jumping the snap, avoids it
// A patch is spent once it has moved; walk back out of the meadow's near end and it's ready again. A study, not art.

// A meadow can also have:  tall (blades that much longer)   wild [x, half as wide]: a patch that isn't spent; it wakes whenever he's near, and rests a while after
//   strip: a narrow one, that roams: nothing beside it is ever struck
//   once: spent, it stays spent   roam: all of it strikes, wherever he is in it, as often as the Lost Ground window lets it   gap [x, r]: no blades there   push(x): how hard something else is leaning on them, and which way
const GR = {tell: 40, reach: [16, 100], ground: 300,                       // frames of lean; the patch, from him, in px
  meadows: [{x0: LB_GR + 40, x1: LB_GR + 320, label: 'LEVEL 1', strikes: false, at: [130]},
            {x0: LB_GR + 380, x1: LB_GR + 730, label: 'LEVEL 2', strikes: true, at: [110, 240]}]};
// The blades that strike are a slightly lighter green, always: before they move, as they snap, and after.
// Scott, 2026-12-23: "a slightly lighter shade of green anyway (to make it visually different to the placid grass), so it doesn't need to flash but it
// does read as 'danger' after you've learned that the different colour matters"
// (mixed from the grass's own colours, whatever the hour has made of them)
const grPale = (() => { let from = '', out; return () => { const L = PL_LEAF[0]; if(L.join() !== from){ from = L.join();
  out = L.map((c, i) => '#' + [1, 3, 5].map((k, n) => Math.round(parseInt(c.slice(k, k + 2), 16) * 0.6 + [148, 216, 96][n] * [0.3, 0.42, 0.55][i]).toString(16).padStart(2, '0')).join('')); } return out; }; })();
function grSow(m){
  m.patches = m.at.map(at => ({x: m.x0 + at, t: 0, spent: false, a: 0, b: 0, dir: 1}));
  if(m.wild) m.patches.push({x: m.wild[0], half: m.wild[1], wild: true, cool: 0, t: 0, spent: false, a: 0, b: 0, dir: 1});
  if(m.roam) m.patches.push({x: m.x0, half: 44, wild: true, roam: true, cool: 0, t: 0, spent: false, a: 0, b: 0, dir: 1});
  m.blades = [];
  for(let x = m.x0; x < m.x1; x += 2) if(!m.gap || Math.abs(x - m.gap[0]) > m.gap[1]) m.blades.push({x: x + (hash2(x, 3) * 2 | 0), h: 9 + (m.tall || 0) + (hash2(3, x) * 8 | 0), lean: 0, front: hash2(x, 7) < 0.4, bow: m.tall ? (hash2(x, 9) - 0.42) * 11 : 0});
  for(const b of m.blades){ const x = b.x + hash2(b.x, 11) * 10 - 5; b.pale = m.strikes && m.patches.some(p => p.roam || (p.wild ? Math.abs(x - p.x) < p.half : x > p.x + GR.reach[0] && x < p.x + GR.reach[1])); }   // (ragged at its edges)
  // and they stand stiff: straighter than the rest, and a little taller, so their shape gives them away to someone who can't tell the two greens apart
  for(const b of m.blades) if(b.pale){ b.h += 4; b.bow *= 0.15; }
  return m;
}
GR.meadows.forEach(grSow);
const grMid = () => P.x + P.w / 2, grLow = m => P.y + P.h > grAt(m, grMid()) - 6;   // (in the grass, not over it)

const grAt = (m, x) => m.gy ? m.gy(x) : m.g ?? GR.ground;                      // (gy: a meadow on rolling ground)
function grTick(m){
  if(P.x < m.x0 - 12 && !m.once) for(const p of m.patches){ p.spent = false; p.t = 0; }
  for(const p of m.patches){
    if(p.roam){ if(!p.t){ p.x = Math.max(m.x0, Math.min(m.x1, grMid())); if(P.y + P.h > grAt(m, p.x) - 26 && P.y + P.h < grAt(m, p.x) + 3 && grMid() > m.x0 && grMid() < m.x1 && LG_S.win < GR.tell - 3){ p.t = 1; p.a = p.x - p.half; p.b = p.x + p.half; if(m.strip){ p.a = m.x0 - 2; p.b = m.x1 + 2; } p.dir = Math.sign(P.vx) || P.dir; (m.tell || plTell)(); } } }
    else if(p.wild){ if(p.cool > 0) p.cool--; if(!p.t && !p.cool && P.grnd && Math.abs(grMid() - p.x) < p.half + 8){ p.t = 1; p.a = p.x - p.half; p.b = p.x + p.half; p.dir = Math.sign(p.x - grMid()) || 1; (m.tell || plTell)(); } }
    else if(!p.spent && !p.t && P.grnd && grMid() > p.x && grMid() < m.x1){
      p.t = 1; p.spent = true; p.dir = 1; p.a = grMid() + GR.reach[0]; p.b = Math.min(m.x1, grMid() + GR.reach[1]); (m.tell || plTell)(); }
    if(p.t){ p.t++;
      if(m.strikes && p.t === GR.tell + 2 && grMid() > p.a && grMid() < p.b && (grLow(m) || p.roam && Math.abs(P.y + P.h - grAt(m, p.x) + 13) < 16)) lgHit(grMid() + (p.wild ? p.dir : P.vx || P.dir), true);
      if(p.t > GR.tell + (p.roam ? 18 : 50)){ p.t = 0; if(p.wild && !p.roam) p.cool = 150; } } }
  for(const b of m.blades){
    const p = m.patches.find(p => p.t && b.x > p.a && b.x < p.b), d = grMid() - b.x;
    let want = Math.sin(frame / 40 + b.x * 0.06) * (b.pale ? 0.15 : 0.8), k = 0.12;
    if(Math.abs(d) < 8 && grLow(m)){ want = -Math.sign(d) * 4; k = 0.25; }                                  // it parts as he passes
    if(p && p.t < GR.tell){ want = p.dir * (m.tall ? 11 : 4); k = 0.2; }                                                    // the tell: the same both times
    else if(p && m.strikes && p.t < GR.tell + 16){ want = -p.dir * 11; k = 0.7; }                          // the snap, back at him
    if(m.push){ const q = m.push(b.x); if(q){ want += q * 9; k = 0.2; } }                                // (the echo washing over it)
    b.lean += (want - b.lean) * k; }
}
function grBlades(m, front){
  const pale = grPale();
  for(const b of m.blades){ if(b.front !== front || b.x < camX - 20 || b.x > camX + VW + 20) continue;
    const L = b.pale ? pale : PL_LEAF[0], g = grAt(m, b.x);
    if(m.tall){ const l = b.lean + b.bow, up = b.h - Math.abs(b.lean) * 0.7 - Math.abs(b.bow) * 0.15, n = Math.max(6, b.h);                       // long blades: thick at the foot, bending over more the higher they go
      for(let i = 0; i <= n; i++){ const k = i / n; ctx.fillStyle = L[k > 0.72 ? 2 : b.front || k > 0.4 ? 1 : 0]; ctx.fillRect(Math.round(b.x + l * k * k), Math.round(g - 1 - up * (k + 0.25 * k * (1 - k))), k < 0.45 ? 2 : 1, 2); } continue; }
    const top = g - 1 - b.h + Math.abs(b.lean) * 0.6;
    plLine(b.x, g - 1, Math.round(b.x + b.lean), Math.round(top), front ? L[1] : L[0]);
    ctx.fillStyle = L[2]; ctx.fillRect(Math.round(b.x + b.lean), Math.round(top), 1, 1); }
}
const grSeen = () => camX < LB_GR + LB_GR_W + 20;

PG_SIGNS.push([LB_GR + 40, 'THE GRASS']);
{ const tick0 = PG.play.tick, world0 = PG.play.drawWorld, front0 = PG.play.drawWorldFront;
  PG.play.tick = function(){ if(tick0) tick0.call(this); if(P.x < LB_GR + LB_GR_W + 40) for(const m of GR.meadows) grTick(m); };
  PG.play.drawWorld = function(){ world0.call(this); if(!grSeen()) return;
    for(const m of GR.meadows){
      ctx.fillStyle = PL_LEAF[0][0]; ctx.fillRect(m.x0 - 6, GR.ground, m.x1 - m.x0 + 12, 4);                 // turf
      ctx.fillStyle = PL_LEAF[0][1]; ctx.fillRect(m.x0 - 6, GR.ground, m.x1 - m.x0 + 12, 1);
      grBlades(m, false); px(m.label, Math.round((m.x0 + m.x1 - textW(m.label)) / 2), GR.ground + 12, '#8aa8d0'); } };
  PG.play.drawWorldFront = function(){ if(front0) front0.call(this); if(grSeen()) for(const m of GR.meadows) grBlades(m, true); };
}

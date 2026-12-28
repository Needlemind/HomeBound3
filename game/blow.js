// ═══ The blow ═══ level 6's one new thing (LEVEL_06.md), and the Playground's rooms for it (study-blow.js)
// Scott, 2026-12-26: "Steady beat, and yes, build the boulder room first". Far off something comes down, on a steady beat, for ever, and moves whatever's loose. The boulders are too heavy to push
//   the blow     bounces a boulder. On level ground it goes straight up, high, and down again. On a slab that's tipping, it goes over to the next place that way that's free
//   the slabs    rock on a stone, under Barnes's weight. So where he stands is where it goes: it comes right over his head. In its middle, up on the boulder, he tips nothing
//   and he       has till the next blow to get round to the far side of it, or he's sent it back again
//   a door       a bud lifts it, slowly. Moon can work the bud, but every blow shakes him off, long before there's room to get under. A boulder's heavier: it goes on the bud, in its hollow, and stays
//   a see-saw    R.saw = {x, y, half, cell, pebs}: a long slab, and the boulder comes down on one end of it by itself, every second blow (from a shelf that leans that way: a cell's 4th figure, lean, is
//                which way it always goes from there). Whoever's out on the other end is flung, and the nearer the end the further. The pebbles on it go first, and show him
//                And the other way about, R.sink = {cell}: he comes down hard on the end that's up (off something high: SINK), and it's the boulder that's flung, to that cell, and there it stays
//   a sluice   door.sluice: a gate in a wall, that lets water in. Its bud's on a hump: a boulder sent there opens it, but the next blow has it off again. door.float: the water's holding it up
//   a lob      R.lob: its slab and its see-saw are a way apart, and the boulder goes over high, and slow. Time to beat it there, at a run
// NO TRAPS  a boulder only ever goes from place to place, and never off the ends. What comes down on him knocks him back (level 2's 48 pixels)
//
// blowKit(L, K, o): L the level, K its fieldKit (for Moon). o.rooms, each {start: [which cells its boulders start in], cells: [[x, does it rock, y]], door}. door: {x, up, bud (the cell that's
// its bud's hollow), at (the first cell past it), b (the bud)}. o.T, frames from blow to blow. o.ground(x), how high the ground is. o.late(), how much quicker (or slower) to go, to keep to
// the music. o.slow: how fast Moon lifts a door. It gives back {S, slabs, stones, doors, reset, tick, step, on(stone), top(stone), wedged(door), sit, shaken}. sit and shaken are Moon's
//   S.t  frames    S.u  since the last blow    S.jolt  the ground's still shaking
const BLOW = {TELL: 74, R: 16, H: 31, UP: 122, AIR: 92, OVER: 66, HOP: 42, HALF: 40, TIP: 5, SLOW: 0.045, SAW: 10, FLING: [6.5, -12.2], REACH: 0.6, SINK: 90, OFF: 26, LOB: [120, 156]};
function blowKit(L, K, o){
  const B = BLOW, S = {t: 0, f: 0, u: 0, T: o.T, jolt: 0, blows: 0}, slabs = [], stones = [], doors = [], saws = [];
  for(const [r, R] of o.rooms.entries()){ R.cells = R.cells.map(([x, rock, y, lean = 0]) => { const c = {x, y, lean, rock: !!rock, tip: 0, want: 0, bits: []}; if(rock){ for(let i = 0; i < 10; i++) c.bits.push({x: x - B.HALF + i * 8, y, w: 8, h: 9, t: 'g', slope: true, u: (i - 4.5) / 4.5}); slabs.push(c); } return c; });
    R.stones = R.start.map(i0 => { const s = {room: R, r, i0, c: {x: 0, y: -9999, w: B.R * 2, h: B.H - 1, t: 'g'}}; stones.push(s); return s; });
    if(R.saw){ const W = R.saw, n = W.half / 4; Object.assign(W, {room: R, tip: 0, hit: 0, bits: Array.from({length: n}, (_, i) => ({x: W.x - W.half + i * 8, y: W.y, w: 8, h: 9, t: 'g', slope: true, u: (i - (n - 1) / 2) / ((n - 1) / 2)})), loose: []}); saws.push(W); }
    if(R.door){ const D = R.door; Object.assign(D, {room: R, g: o.ground(D.x), h: 0, v: 0, c: {x: D.x - 4, y: 0, w: 8, h: 300, t: 'g'}}); doors.push(D); } }
  L.colliders.push(...slabs.flatMap(c => c.bits), ...saws.flatMap(W => W.bits), ...stones.map(s => s.c), ...doors.map(D => D.c));
  const top = s => s.y - B.H, over = s => P.x + P.w > s.x - B.R && P.x < s.x + B.R, on = s => P.grnd && over(s) && Math.abs(P.y + P.h - top(s)) < 3, near = x => Math.max(0, 1 - Math.abs(x - l1Mid()) / 420);
  const floor = c => { let y = 1e6; for(const b of c.bits) if(P.x + P.w > b.x && P.x < b.x + b.w) y = Math.min(y, b.y); return y; };
  const wedged = D => D.room.stones.some(s => s.i === D.bud && !s.fly), stuck = s => !!s.room.door && !s.room.door.sluice && s.i === s.room.door.bud || !!s.room.sink && s.i === s.room.sink.cell;
  // off: none of it's there (another level's on)
  function place(off){ for(const D of doors){ D.c.y = off || D.sluice ? -9999 : D.g - 300 - Math.round(D.h); } for(const s of stones){ s.c.x = s.x - B.R; s.c.y = off || s.fly && !(P.y + P.h <= top(s) + 4) ? -9999 : top(s); } if(off) for(const c of [...slabs, ...saws]) for(const b of c.bits) b.y = -9999; }
  function reset(off){ Object.assign(S, {t: 0, f: 0, u: 0, jolt: 0, blows: 0, fling: 0, fall: null, hard: 0}); for(const W of saws){ W.tip = W.hit = 0; W.drip = null; for(const b of W.bits) b.y = W.y; W.loose = Array.from({length: W.pebs || 0}, (_, i) => ({x: W.x + W.half - 7 - i * 11, y: 0, vx: 0, vy: 0, go: 0})); } for(const D of doors) Object.assign(D, {h: 0, v: 0, float: false}); for(const c of slabs){ c.tip = c.want = 0; for(const b of c.bits) b.y = c.y; } for(const s of stones){ const c = s.room.cells[s.i0]; Object.assign(s, {i: s.i0, x: c.x, y: c.y, rot: 0, fly: null}); } place(off); }
  // he's stood on one, left or right of its middle: down goes that end
  function tips(){ const m = l1Mid(), up = stones.some(on); for(const c of slabs){ if(Math.abs(c.x - m) > 700 && !c.tip) continue; const at = P.grnd && !up && P.x + P.w > c.x - B.HALF && P.x < c.x + B.HALF && Math.abs(P.y + P.h - floor(c)) < 2.5; c.want = at && Math.abs(m - c.x) > 7 ? Math.sign(m - c.x) : 0;
      c.tip += (c.want - c.tip) * 0.16; if(Math.abs(c.tip) < 0.001) c.tip = 0; for(const b of c.bits) b.y = c.y + Math.round(B.TIP * c.tip * b.u); if(at) P.y = floor(c) - P.h; } }
  // the see-saw: down on the boulder's end while it's there; or his; and when it comes down, up goes the other
  const sawTop = (W, x) => W.y + B.SAW * W.tip * Math.max(-1, Math.min(1, (x - W.x) / W.half)), onSaw = W => P.grnd && P.x + P.w > W.x - W.half && P.x < W.x + W.half && Math.abs(P.y + P.h - floor(W)) < 3;
  // he's come down on it. Not hard enough, and the boulder only hops
  function stomp(W){ const s = W.room.stones.find(s => s.i === W.cell && (!s.fly || s.fly.soft)), k = W.room.sink, u = (l1Mid() - W.x) / W.half * Math.sign(W.x - W.room.cells[W.cell].x); if(!s || !k || u < 0.25) return; const c = W.room.cells[k.cell], go = S.hard >= B.SINK || S.down >= B.OFF; burst(s.x, s.y - 2, '#b8c4ca', 6); SND.hit('stoneLand', 0.6);
    s.fly = go ? {t: 0, n: 62, h: 84, x0: s.x, y0: s.y, x1: c.x, y1: c.y} : {t: 0, n: 18 + S.hard * 0.2 | 0, h: S.hard * 0.4, x0: s.x, y0: s.y, x1: s.x, y1: s.y, soft: true}; if(go){ s.i = k.cell; W.hit = 12; S.jolt = Math.max(S.jolt, 10); SND.sfx('jump'); } }
  // R.sink.drop: how high up. Nothing's said about what to do with the end that's up, so it's shown: each blow shakes a stone loose, it comes down on that end, and the boulder hops towards its hole, and
  // not far enough. A stone's not heavy enough. He is. (None comes down while he's under it)
  const dropX = W => W.x - Math.sign(W.room.cells[W.cell].x - W.x) * (W.half - 12);
  function drip(W){ const p = W.drip, k = W.room.sink; if(!p) return; if(++p.t < 0) return; p.vy += 0.36; p.y += p.vy; p.x += p.vx; const s = W.room.stones.find(s => s.i === W.cell);
    if(!p.hit && p.y >= sawTop(W, p.x)){ p.hit = 1; p.y = sawTop(W, p.x); p.vy = -3.4; p.vx = 1.1 * Math.sign(p.x - W.x); W.hit = 12; burst(p.x, p.y, '#d6e0e4', 9); SND.hit('stoneLand', 0.8 * near(p.x)); if(s && (!s.fly || s.fly.soft)) s.fly = {t: 0, n: 44, h: 40, x0: s.x, y0: s.y, x1: W.room.cells[W.cell].x, y1: W.room.cells[W.cell].y, soft: true, lean: 20 * Math.sign(W.room.cells[k.cell].x - W.x)}; }
    if(p.hit && p.y > o.ground(p.x)){ burst(p.x, p.y - 6, '#eaf6f0', 6); W.drip = null; } }
  function saw(W){ drip(W); if(S.hard > 14 && onSaw(W)) stomp(W); const s = W.room.stones.find(s => s.i === W.cell && !s.fly), c = W.room.cells[W.cell], side = Math.sign(c.x - W.x), at = onSaw(W), u = (l1Mid() - W.x) / W.half, want = s ? side : at ? Math.max(-1, Math.min(1, u * 1.7)) : 0;
    W.tip += (want - W.tip) * (W.hit > 0 ? 0.55 : 0.13); if(Math.abs(W.tip - want) < 0.002) W.tip = want; if(W.hit > 0) W.hit--; for(const b of W.bits) b.y = W.y + Math.round(B.SAW * W.tip * b.u); if(at && !S.fling) P.y = floor(W) - P.h; if(s) s.y = sawTop(W, s.x);
    for(const p of W.loose) if(p.go === 1){ p.vy += 0.5; p.x += p.vx; p.y += p.vy; const g = o.ground(p.x); if(p.y > g){ p.y = g; p.go = 2; burst(p.x, g, '#b8c4ca', 5); SND.hit('stoneLand', 0.25 * near(p.x)); } } else if(!p.go) p.y = sawTop(W, p.x); }
  function slam(W){ const c = W.room.cells[W.cell], side = Math.sign(c.x - W.x), at = onSaw(W), u = -side * (l1Mid() - W.x) / W.half; W.hit = 12; S.jolt = Math.max(S.jolt, 12); SND.hit('stoneLand', near(W.x)); burst(W.x - side * (W.half - 4), W.y - 4, '#f4efe6', 10);
    const k = Math.min(1.12, u / B.REACH), fl = (q, k) => { q.vx = -side * B.FLING[0] * k; q.vy = B.FLING[1] * (0.55 + 0.45 * Math.min(1, k)); };
    if(at && u > 0.12){ const q = {}; fl(q, k); Object.assign(P, {push: 90, pushV: q.vx, vy: q.vy, grnd: false, jumped: true, y: P.y - 3}); setCrouch(false); S.fling = 1; SND.sfx('jump'); burst(l1Mid(), P.y + P.h, '#f4efe6', 12); return; }
    const p = W.loose.find(p => !p.go); if(p && Math.abs(l1Mid() - W.x) < 260){ p.go = 1; fl(p, 1.06); } }
  // where it'd go: the next place that way that's free, if there's no shut door between, and it isn't up on a ledge
  function next(s, d){ const C = s.room.cells, D = s.room.door; for(let j = s.i + d; C[j]; j += d){ if(D && D.h < 80 && (s.i < D.at) !== (j < D.at)) return -1; if(C[j].y < C[s.i].y - 40 && !C[s.i].lean) return -1; if(!s.room.stones.some(q => q !== s && q.i === j)) return j; } return -1; }
  function blow(){ S.jolt = 26; S.blows++; const k = o.loud ? o.loud() : 1; if(k > 0){ SND.hit('ridgeFall', k); SND.hit('stoneLand', 0.7 * k); } for(let i = 0; i < 12; i++){ const x = camX + Math.random() * VW; burst(x, o.ground(x) - 1, o.dust ? o.dust() : '#6a80a4', 1); }
    for(const s of stones){ if(s.fly || stuck(s)) continue; const c = s.room.cells[s.i], d = c.lean || (Math.abs(c.tip) > 0.5 ? Math.sign(c.tip) : 0), j = d ? next(s, d) : -1, to = s.room.cells[j];          // (down in a bud's hollow, it isn't loose any more)
      const low = !to && s.room.sink && s.room.saw && s.i === s.room.saw.cell;          // (wedged on the end of its slab, it only hops: so there's no wrong moment to come down on the other)
      s.fly = low ? {t: 0, n: 20, h: 12, x0: s.x, y0: s.y, x1: s.x, y1: c.y, soft: true} : to ? {t: 0, n: s.room.lob ? B.LOB[0] : Math.max(B.HOP, Math.round(Math.abs(to.x - s.x) * 0.375)), h: s.room.lob ? B.LOB[1] : B.OVER, x0: s.x, y0: s.y, x1: to.x, y1: to.y} : {t: 0, n: d ? 24 : B.AIR, h: d ? 14 : B.UP, x0: s.x, y0: c.y, x1: s.x, y1: c.y}; if(to){ const D = s.room.door; if(D && D.sluice && s.i === D.bud && !D.float){ if(o.off) o.off(D.b); else D.b.pressed = false; } s.i = j; } if(near(s.x) > 0) burst(s.x, s.y - 2, '#b8c4ca', 6); }
    for(const W of saws){ const k = W.room.sink; if(k && k.drop && !W.drip && W.room.stones.some(s => s.i === W.cell) && Math.abs(l1Mid() - dropX(W)) > 26 && Math.abs(l1Mid() - W.x) < 420) W.drip = {x: dropX(W), y: W.y - k.drop, vx: 0, vy: 0, t: -6}; }
    const M = K.S.moon; if(M.mode === 'sit' && doors.some(D => D.b === M.bud)) shake(M); }
  function shake(M){ if(o.off) o.off(M.bud); else M.bud.pressed = false; SND.sfx('moonNear', {gain: 0.7}); burst(M.x, M.y, '#ff7a40', 5); K.moon('shaken'); }
  // up, slowly, while Moon's on the bud; let go, and it drops. With a boulder on it, up it goes, and it stays up
  function door(D){ const M = K.S.moon, h0 = D.h, w = wedged(D), his = M.bud === D.b; if(w){ if(!D.b.pressed){ D.b.pressed = true; SND.sfx('drop'); } if(his && (M.mode === 'press' || M.mode === 'sit')) K.moon('shaken'); }
    if(D.float){ D.b.pressed = true; if(his && (M.mode === 'press' || M.mode === 'sit')) K.moon('shaken'); }
    if(w || D.float || M.mode === 'sit' && his){ D.v = 0; D.h = Math.min(D.up, D.h + (w || D.float ? D.up / 56 : o.slow || B.SLOW)); if(!h0) SND.hit('stoneRoll', 0.8); if(h0 < D.up && D.h === D.up) SND.hit('stoneLand', 0.8); return; }
    if(!D.h) return; D.v += 0.1; D.h -= D.v; if(D.h <= 0){ if(h0 > 1){ SND.hit('stoneLand', 0.8 * near(D.x)); burst(D.x, D.g, '#b8c4ca', 6); } D.h = D.v = 0; } }
  function stone(s){ const his = on(s), x0 = s.x, y0 = s.y, f = s.fly; if(f){ const k = ++f.t / f.n; s.x = f.x0 + (f.x1 - f.x0) * k + (f.lean || 0) * Math.sin(k * Math.PI); s.y = f.y0 + (f.y1 - f.y0) * k - f.h * 4 * k * (1 - k); s.rot += Math.sign(f.x1 - f.x0) * 0.12;
      if(k >= 1){ s.fly = null; s.x = f.x1; s.y = f.y1; if(near(s.x) > 0){ SND.hit('stoneLand', 0.3 + 0.7 * near(s.x)); burst(s.x, s.y - 2, '#b8c4ca', 8); } const W = s.room.saw; if(W && s.i === W.cell && !f.soft) slam(W); if(s.room.sink && s.i === s.room.sink.cell && !f.soft){ S.jolt = 14; SND.sfx('splash'); burst(s.x, s.y - 6, '#eaf6f0', 26); } } }
    const t = top(s), feet = P.y + P.h;
    if(his || s.fly && s.y < y0 && P.vy >= 0 && over(s) && feet <= y0 - B.H + 4 && feet > t){ P.x += s.x - x0; P.y = t - P.h; P.vy = Math.max(0, P.vy); return; }        // (whoever's on it goes with it)
    if(!ov(P.x, P.y, P.w, P.h, s.x - B.R, t, B.R * 2, B.H - 1)) return;
    if(s.fly){ if(s.y > y0) lgHit(s.x, true); return; }
    if(feet < t + 9) P.y = t - P.h; else P.x = P.x + P.w / 2 < s.x ? s.x - B.R - P.w : s.x + B.R; }
  function tick(){ S.f += 1 + (o.late ? o.late() : 0); const t0 = S.t, T = S.T; S.t = Math.floor(S.f + 1e-6); S.u = S.t % T; if(S.jolt > 0) S.jolt--;
    const a = T - B.TELL, q = t => Math.floor((t - a) / 18), u0 = t0 % T; if(S.u >= a && S.t !== t0 && (u0 < a || q(u0) !== q(S.u))){ const k = o.loud ? o.loud() : 1; if(k > 0) SND.hit('stoneRoll', (0.4 + 0.6 * (S.u - a) / B.TELL) * k); }
    S.hard = S.down = 0; if(!P.grnd) S.fall = Math.min(S.fall ?? 1e9, P.y); else if(S.fall !== null){ S.hard = P.y - S.fall; S.down = P.y - (S.stood ?? P.y); S.fall = null; } if(P.grnd) S.stood = P.y;          // (how far he's just come down. A hop on the spot is 72)
    if(S.fling && ++S.fling > 4 && (P.grnd || P.wet || !P.push)){ S.fling = 0; P.push = 0; }
    tips(); saws.forEach(saw); if(Math.floor(S.t / T) > Math.floor(t0 / T)) blow(); stones.forEach(stone); }
  // a tipped slab's low end is a little below what's next to it: he walks up that, and doesn't catch on it. (Before he moves)
  function step(){ if(!P.grnd || P.push > 0 || Math.abs(P.vx) < 0.1) return; const x = P.x + P.vx, feet = P.y + P.h; if(!slabs.some(c => Math.abs(c.x - x) < 80 && Math.abs(c.y - feet) < 12) && !saws.some(W => Math.abs(W.x - x) < W.half + 12 && Math.abs(W.y - feet) < 16)) return; const up = saws.some(W => Math.abs(W.x - x) < W.half + 12) ? 13 : 7; let y = Math.min(o.ground(x), o.ground(x + P.w)); if(y < feet - up) return;
    for(const c of [...slabs, ...saws]) for(const b of c.bits) if(x + P.w > b.x && x < b.x + b.w && b.y >= feet - up) y = Math.min(y, b.y); if(y < feet) P.y = y - P.h; }
  return {S, slabs, stones, doors, saws, onSaw, reset, place, step, on, top, wedged, floor, near, next,
    tick(){ tick(); }, after(){ doors.forEach(door); place(); },
    // on the bud, till a blow has him off it; and he's shaking before it does
    sit(M){ const w = S.u > S.T - B.TELL * 0.6 ? (frame >> 1 & 1) * 2 - 1 : 0; M.x += (M.bud.x + w - M.x) * 0.5; M.y = M.bud.g - 7 - Math.abs(Math.sin(M.t / 14)); return w * 2; },
    shaken(M, px0, py0){ const k = TK.ease(M.t / 26); M.x = M.fx + (px0 - M.fx) * k; M.y = M.fy + (py0 - M.fy) * k - Math.sin(k * Math.PI) * 26; if(M.t >= 26) K.moon('pack'); return -4 * Math.cos(M.t / 3); }};
}

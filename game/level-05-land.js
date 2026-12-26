// ═══ Level 5: its ground (LEVEL_05.md) ═══
// The far bank of level 4's lake, and on east: a ridge, and it's in the way. level-01.js adds this to its own and builds all five; what happens on it is game/level-05.js.
// Heights are from the water, up is dry.
// THE POND   first (game/level-05-swim.js): three stretches of deep water, with two low rises between them, and the weed after him all the way over
// THE RIDGE  isn't ground: it moves. It's plates of rock, one against the next (F5.plates), and it breathes. A breath starts at the bottom and goes up it, plate by plate, like a swell. So
//            the step up to the next one's always changing: ride the swell up, and jump while the next is still low
//   the foot      a hill. It hardly stirs
//   the flank     one step at a time, each a bit too high, till it isn't
//   the wall      ledges, out over a drop
//   the shoulder  the same, but deeper breaths, and less room
//   the stones    two boulders, and what to do with them: game/level-05-stone.js
//   the top       up on a stone, on its sigh
//   the far side  down, all of it on the soles of his boots: run, slide, leap, and a skim at the bottom
const F5 = (() => {
  const W = LK.Y, land = [], crumbs = [], waters = [], plates = [], slabs = [], marks = {}, dry = []; let x = F4.end, y = -30, u = 0, h = 14, n = 0;
  const go = (dx, up) => { x += dx; y = -up; land.push([x, W + y]); }, crumb = (X, up) => crumbs.push([X, W - up]);
  marks.start = F4.marks.far + 74;                                           // (exactly where level 4 ends: Scott)
  go(90, 22); go(80, 9); dry.push([F4.end, x]); marks.in = x; go(60, -18); go(36, -62); go(350, -62); go(40, -18); go(36, 5); marks.one = x + 26; go(52, 7); go(36, -18); go(40, -62); const two = x; go(360, -62); go(40, -18); go(32, 4); marks.two = x + 16; go(32, 4); go(32, -18); go(40, -62); const three = x;
  go(430, -62); go(36, -18); go(62, 7); marks.out = x; waters.push({a: marks.in + 26, b: x - 18, flow: 1}); const trips = [two + 215, three + 150, three + 335];          // (trips: where the weed comes up ahead of him)
  go(110, 16); marks.a = x + 60; go(220, 14); dry.push([marks.out, x]);
  const X = marks.ridge = x;
  // a plate: this much higher (or lower) than the last one's end, this wide, going up (or down) this much along it; and A, how far it goes either way as it breathes
  const plate = (step, w, along, A, more) => { h += step; const p = {i: plates.length, u, w, h, along, A, n: n++, ...more}; plates.push(p); u += w; h += along; return p; };
  const slab = (back, up, w, A) => slabs.push({x: X + u - back, w, up, A, n: n++});
  plate(0, 240, 50, 0); plate(54, 160, 10, 3); plate(60, 150, 12, 5); crumb(X + 320, 190);
  plate(79, 130, 8, 10); plate(86, 124, 8, 14); crumb(X + 740, 420); plate(90, 120, 8, 15);
  const rest = plate(85, 360, 0, 6, {rest: true}), R = rest.h; slab(226, R + 60, 66, 4); slab(146, R + 136, 60, 13); slab(72, R + 214, 58, 14); crumb(X + u - 200, R + 214);
  plate(290, 140, 8, 5); plate(89, 108, 6, 20); plate(100, 104, 6, 22); crumb(X + u - 50, h + 82); const step = plate(86, 250, 0, 6, {stone: true}), first = plate(115, 210, 0, 18, {flat: true}), crack = plate(26, 270, 0, 18, {flat: true}), last = plate(76, 250, 0, 5, {flat: true});
  const stones = [{home: X + step.u + 92, from: step.i, to: step.i}, {home: X + first.u + 84, from: first.i, to: last.i}], cracks = [{i: crack.i, x: X + crack.u + 160}, {i: last.i, x: X + last.u + 214, last: true}];          // (level-05-stone.js)
  const top = plate(196, 340, 0, 5, {top: true}); marks.top = X + top.u + 170;
  const N = 11, lips = {4: 32, 8: 34}, each = (h - 14 + 32 + 34) / N; for(let i = 0; i < N; i++){ const k = lips[i], step = k || -Math.round(each * 0.34), w = 236 + 40 * hash2(i, 810); if(i === 4 || i === 8) crumb(X + Math.round(u) + 24, h + 74); plate(step, Math.round(w), i === N - 1 ? 14 - h - step : -Math.round(each * 0.66), i > N - 3 ? 0 : 7, {down: true}); }
  marks.foot = X + u; x = X + u; land.push([x, W - 14]); y = -14;
  go(120, 9); marks.shore = x; go(60, -18); go(36, -62); go(440, -62); go(36, -18); go(62, 7); marks.far = x; waters.push({a: marks.shore + 34, b: x - 36, flow: 1}); go(110, 16); go(300, 26); go(320, 40); dry.push([marks.foot, marks.shore], [marks.far, x]);
  const clear = Q => dry.some(([a, b]) => Q > a + 12 && Q < b - 12), along = (every, seed) => { const o = []; for(let Q = F4.end + 20, i = 0; Q < x - 30; Q += every * (0.6 + 0.8 * hash2(i, seed)), i++) if(clear(Math.round(Q))) o.push(Math.round(Q)); return o; };
  return {land, boxes: [], crumbs, waters, pads: [], plates, slabs, stones, cracks, trips, marks, end: x, W: u, flowers: along(70, 601), rocks: along(300, 602)};
})();
const F5_W = F5.end;                                                          // where the world ends
const LKS = {waters: [...F4.waters, ...F5.waters], pads: F4.pads};            // the lake, all of it: level 4's and level 5's
// how high it is along it, breathing apart; and which plate that is. Worn: no plate's quite flat; its lip's rounded off, and there's scree piled up at the foot of the next (no hard square edges: Scott)
const G5 = {X: F5.marks.ridge, W: F5.W, at: new Uint8Array(F5.W + 1), h: new Float32Array(F5.W + 1)};
for(const p of F5.plates) for(let q = 0; q <= p.w; q++){ const k = q / p.w, e = Math.min(q, p.w - q), dome = p.top ? 18 * Math.sin(k * Math.PI) : 0, wave = p.i && !p.flat && p.i < F5.plates.length - 1 ? 2.2 * Math.sin(q / 19 + p.i * 2) * Math.min(1, e / 24) : 0; if(p.u + q <= F5.W && q < p.w + (p.i === F5.plates.length - 1)){ G5.at[p.u + q] = p.i; const nx = F5.plates[p.i + 1], pv = F5.plates[p.i - 1], up = nx && nx.h > p.h + p.along + 8, down = nx && nx.h < p.h + p.along - 8, from = pv && pv.h + pv.along < p.h - 8, under = pv && pv.h + pv.along > p.h + 8, soft = nx && nx.flat && p.flat && nx.h - p.h < 40 ? 0 : 1, sq = (d, n) => Math.pow(Math.max(0, 1 - d / n), 2); G5.h[p.u + q] = p.h + p.along * k + dome + wave + (up && soft ? 7 * sq(p.w - q, 26) : 0) + (under ? 7 * sq(q, 26) : 0) - (from && !(p.flat && pv.flat && p.h - pv.h < 40) ? 10 * sq(q, 20) : 0) - (down ? 9 * sq(p.w - q, 20) : 0); } }

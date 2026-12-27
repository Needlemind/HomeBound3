// ═══ Level 6: its ground (LEVEL_06.md) ═══
// Up out of the lakes' valley and into the foot of the mountains: it climbs all the way to the brow, and then it's down the far side. level-01.js adds this to its own and builds all six; what
// happens on it is game/level-06.js, and how a blow moves things is game/blow.js. Heights are from the lake's water.
//   the first  a boulder, by itself, that jumps. Nothing to do about it but see it
//   1 step     over a slab, and up off the top of it.     1 thrown  the same, but the ledge is out of reach of that, too
//   2 door     Moon can't stay on the bud. A boulder can
//   3 pool     too far to jump, and the current's against him till he's halfway: he skims. And then the slabs, the first of them clear to land on, and a boulder, over the water
//   4 both     two boulders: one down in the pit; and one up on the bank, that he's walked right past. The bud wants one of them, and the ledge the other. Whichever he does first, it comes right
//   the brow   the giants, near to
//   the ride   down, on the slab they were stood on to watch (game/ride.js: it's a long way, well below the lake)
// Every wall is a rock with a lip of its own: he can't jump it from the ground
const F6 = (() => {
  const W = LK.Y, land = [], rocks = [], boxes = [], rooms = [], crumbs = [], marks = {}; let x = F5.end, h = 40;
  const go = (dx, up = h) => { x += dx; h = up; land.push([x, W - h]); }, crumb = (X, up) => crumbs.push([X, W - up]), y = up => W - up;
  // the hollow under the slabs, from here to there; and a wall of rock, up so far, with a lip
  const trough = (to, deep = 18) => { go(1, h - deep); go(to - x); go(1, h + deep); }, wall = (X, up) => { const g = h; go(X + 40 - x); rocks.push([X, y(g + up), 74, up + 14, 0, 0]); boxes.push([X - 15, y(g + up), 30, 12]); go(6, g + up); go(60); };
  const room = (X, start, cells, more) => { const R = {x: X, g: h, start, cells: cells.map(([dx, rock, dy = 0]) => [X + dx, rock, y(h) + dy]), ...more}; rooms.push(R); return R; };
  marks.start = F5.marks.far + 140;                                          // (exactly where level 5 leaves him)
  go(110, 48); go(130); room(x - 60, [0], [[0, 0]]); marks.first = x - 60; go(60); go(180, 74); go(60);
  // 1 step
  marks.step = x; { const X = x; go(100); room(X, [1], [[126, 1], [214, 1], [302, 0]]); trough(X + 268); wall(X + 344, 84); crumb(X + 180, h + 40); } go(110); go(150, h + 10); go(40);
  //   thrown
  marks.thrown = x; { const X = x; go(60); room(X, [1], [[86, 1], [174, 1], [262, 1]]); trough(X + 292); wall(X + 304, 142); crumb(X + 262, h + 56); } go(100); go(140, h - 12); go(90, h - 6); go(60);
  // 2 the door
  marks.door = x; { const X = x, g = h; go(120); const R = room(X, [0], [[150, 1], [240, 0, 7]], {door: {x: X + 345, up: 56, bud: 1, at: 2}}); trough(X + 188); go(X + 222 - x); go(3, g - 9); go(30); go(3, g); go(X + 420 - x); rocks.push([X + 325, y(g + 268), 44, 212, 20, 13]); marks.doorway = R.door.x; crumb(X + 400, h + 30); }
  // 3 a hill to run at it from; and the pool, with the current coming down it
  go(90, h + 16); go(70); go(230, h - 40); go(130, h - 4); marks.pool = x; { const X = x, g = h, w = {a: X + 8, y: y(g - 16)}; go(26, g - 30); go(40, g - 62); const S = X + 330; room(S, [1], [[0, 1], [112, 1], [224, 1]]); rooms.at(-1).g = g; for(const c of rooms.at(-1).cells) c[2] = y(g); go(S + 236 - x); h = g; land.push([x, y(g - 62)]);
    rocks.push([S + 266, y(g + 142), 80, 142 + 76, 0, 0]); boxes.push([S + 251, y(g + 142), 30, 12]); land.push([S + 300, y(g - 62)]); x = S + 306; h = g + 142; land.push([x, y(h)]); go(60); w.b = S + 266; w.slabs = S - 40; marks.water = w; marks.slabs = S; crumb(X + 170, g + 34); }
  go(130); go(120, h + 8); go(70);
  // 4 both. He's up on the bank of it; the pit's below
  marks.both = x; { const X = x, g = h, low = h - 78; go(60); go(1, g - 18); go(100); const u = X + 100, R = room(u, [0, 2], []); go(u + 57 - x, g - 18); go(3, low); rocks.push([u + 42, y(g), 32, 98, 0, 9]); h = low; const c = u + 104;
    R.g = low; R.cells = [[u, 1, y(g)], [c, 0, y(low) + 7], [c + 90, 1, y(low)], [c + 178, 1, y(low)], [c + 300, 1, y(low)], [c + 388, 1, y(low)]]; R.door = {x: c + 238, up: 112, bud: 1, at: 4}; marks.pit = u + 74; marks.bud = c;
    go(c - 18 - x); go(3, low - 9); go(30); go(3, low); go(c + 52 - x); trough(c + 214); go(c + 262 - x); trough(c + 418); rocks.push([c + 219, y(low + 270), 44, 270 - 112, 18, 14]); wall(c + 430, 142); crumb(c + 70, low + 60); }
  // the brow; and down
  go(120); go(170, h + 14); marks.brow = x; crumb(x - 70, h + 60); marks.browY = y(h) - 120; marks.ride = x - 230; marks.run = marks.ride + RIDE.FLAT; { const X = marks.ride, g = h; for(const [px, py] of RIDE.WAY) if(px >= RIDE.FLAT) land.push([X + px, y(g) + py]); x = land.at(-1)[0]; } marks.end = marks.ride + RIDE.END + 420;
  const clear = (X, r) => X > marks.brow + 120 && (X < marks.run || [...RIDE.ROCKS, ...RIDE.LOGS].some(q => Math.abs(marks.ride + q - X) < 50)) ? false : X < marks.water?.a - 20 || X > marks.water?.b + 100 ? !rooms.some(R => R.cells.some(c => Math.abs(c[0] - X) < 56 + r)) && !rocks.some(k => X > k[0] - r - 8 && X < k[0] + k[2] + r) : false;
  const along = (every, r, seed) => { const o = []; for(let X = F5.end + 20, i = 0; X < x - 30; X += every * (0.6 + 0.8 * hash2(i, seed)), i++) if(clear(Math.round(X), r)) o.push(Math.round(X)); return o; };
  const doors = rooms.filter(R => R.door), buds = doors.map(R => ({x: R.cells[R.door.bud][0], hold: true}));
  return {land, rocks, boxes, rooms, crumbs, marks, buds, end: x, flowers: along(110, 8, 801), rocks2: along(330, 20, 802).filter(X => X < marks.brow), h: Math.max(...land.map(p => p[1])) + 240};
})();

// ═══ Level 4: its ground (LEVEL_04.md) ═══
// Morning, and the same lake they slept beside, carried on east from level 3's shore. level-01.js adds this to its own and builds all four. What happens on it is
// game/level-04.js. Every height here is from the water: up is dry.
// Each water is one question, and the answer is always a run-up. What changes is where it is:
//   1 the shore       behind him: the last hill of level 3, that he's already come down
//   2 the hill        a door shuts it off at the bottom. What opens it is at the top, so when it opens that's where he is
//   3 the drift       a rock too small to run on. This water's going his way: let it
//   4 the shallows    nowhere dry to run. The dry place is over his head, and he's just waded under it
//   5 the open lake   the whole hill, and all of it
const F4 = (() => {
  const W = LK.Y, land = [], doors = [], buds = [], boxes = [], roads = [], crumbs = [], waters = [], pads = [], marks = {}, dry = []; let x = LK.SHORE + 80, y = 12, from = 0;
  const go = (dx, h) => { x += dx; y = -h; land.push([x, W + y]); }, mark = n => marks[n] = x;                                       // (h: how high above the water it's got to)
  const into = () => { dry.push([from, x]); mark('w' + (waters.length + 1)); go(60, -18); go(36, -62); from = x - 62; }, out = (n, flow) => { go(n, -62); waters.push({a: from, b: x + 62, flow}); go(36, -18); go(62, 7); from = x; };
  const ledge = (dx, up, w) => boxes.push([x + dx, W - up, w, 12]), crumb = (dx, up) => crumbs.push([x + dx, W - up]);
  // 1 the first water: right where the morning finds them. (Its near side's as it was for the night)
  go(140, -56); from = LK.SHORE + 104; x = LK.SHORE + 300; land.push([x, W + 58]); waters.push({a: LK.SHORE + 74, b: x + 56, flow: 0}); go(34, -18); go(60, 7); from = x; mark('a');
  crumb(70, 92); ledge(50, 58, 46); go(170, 14); go(50, 6);
  // the shallows: he wades. The first time something touches his legs
  mark('shoal'); go(26, -11); crumb(120, 44); go(190, -12); go(40, 7); mark('b');
  // 2 the hill, and the door at the foot of it. The eye-plant's on the way up, over his head: look high
  go(70, 14); go(290, 84); mark('top'); ledge(-150, 108, 44); ledge(-84, 152, 56); ledge(-22, 196, 84); buds.push({x: x + 34, g: W - 196, gate: 11, fuse: 46, look: true}); crumb(-190, 168);
  go(110, 88); go(330, 10); doors.push([x, W - 8]); go(80, 8); go(28, 7); into(); out(360, 0);
  // 3 a rock, and the drift
  mark('c'); go(34, 8); into(); mark('drift'); crumb(210, 74); out(330, 1);
  // 4 the wide shallows, with a long root over them, dry
  mark('d'); go(50, 8); go(24, -11); go(330, -12); go(34, 7); mark('strip'); ledge(-2, 50, 42); roads.push([x - 450, W - 94, 442, 12]); crumb(-440, 128); go(84, 7); into(); out(370, 0);
  // 5 the last hill, the best there is, and the open lake. This water's kind: wherever he stops, it takes him on
  mark('e'); go(90, 16); go(330, 98); go(120, 126); mark('last'); crumb(-20, 186); go(110, 126); go(400, 12); go(90, 7); into(); { const at = x; for(const d of [330, 610, 890]) pads.push({x: at + d, y: W - 1, w: 64, h: 4, t: 'p', k: 0}); } out(1240, 1);
  mark('far'); go(110, 16); go(260, 24); go(260, 30);
  const clear = X => dry.some(([a, b]) => X > a + 12 && X < b - 12) && !doors.some(([d]) => X > d - 16 && X < d + 60) && !buds.some(b => Math.abs(b.x - X) < 30); dry.push([marks.far, x]);
  const along = (every, seed) => { const o = []; for(let X = marks.a, i = 0; X < x - 30; X += every * (0.6 + 0.8 * hash2(i, seed)), i++) if(clear(Math.round(X))) o.push(Math.round(X)); return o; };
  return {land, doors, buds, boxes, roads, crumbs, waters, pads, marks, end: x, flowers: along(70, 501), rocks: along(300, 502)};
})();
const F4_W = F4.end;                                                          // where the world ends

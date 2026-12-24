// ═══ Level 4: its ground (LEVEL_04.md) ═══
// Morning, and the same lake they slept beside, carried on east from level 3's shore. level-01.js adds this to its own and builds all four. What happens on it is
// game/level-04.js. Every height here is from the water: up is dry.
// One new thing at a time (Scott: "build it up gradually"), and nothing after him till the last:
//   1 the shore       a skim, and a run-up for it: the last hill of level 3
//   2 the log         no room to run, and a log that goes over and back by itself. Get on
//   3 the ledge       both: the log's the way up to a stone, and the stone to a long ledge, and that's the run-up. Then the first lily pad, that bounces a skim on
//   4 the open lake   all of it, off the last hill. And the weed
// The ledges are solid, underneath as well: he bangs his head on them, as he does in level 1
const F4 = (() => {
  const W = LK.Y, land = [], doors = [], buds = [], boxes = [], roads = [], crumbs = [], waters = [], pads = [], marks = {}, dry = []; let x = LK.SHORE + 80, y = 12, from = 0;
  const go = (dx, h) => { x += dx; y = -h; land.push([x, W + y]); }, mark = n => marks[n] = x;                                       // (h: how high above the water it's got to)
  const into = () => { dry.push([from, x]); mark('w' + (waters.length + 1)); go(60, -18); go(36, -62); from = x - 62; }, out = (n, flow, more) => { go(n, -62); waters.push({a: from, b: x + 62, flow, ...more}); go(36, -18); go(62, 7); from = x; };
  const crumb = (dx, up) => crumbs.push([x + dx, W - up]);
  // 1 the first water: right where the morning finds them. (Its near side's as it was for the night)
  go(140, -56); from = LK.SHORE + 104; x = LK.SHORE + 300; land.push([x, W + 58]); waters.push({a: LK.SHORE + 74, b: x + 56, flow: 0}); go(34, -18); go(60, 7); from = x; mark('a');
  crumb(-190, 56); go(26, 9);
  // 2 not enough dry land to run on; and a log
  mark('b'); into(); { const e = marks.w2 + 24; crumbs.push([e + 210, W - 62]); } out(290, 0, {log: {w: 112}});
  // 3 the same; but this one's log only goes as far as the stone. Up, and up again, and along
  mark('c'); go(70, 16); crumb(0, 60); go(50, 14); into(); { const e = marks.w3 + 24; boxes.push([e + 250, W - 50, 40, 12], [e + 304, W - 98, 400, 12]); crumbs.push([e + 500, W - 132]); pads.push({x: e + 850, y: W - 1, w: 64, h: 4, t: 'p', k: 0}); }
  out(880, 0, {turn: 0.92, log: {w: 104, to: 232}});
  // 4 the last hill, the best there is, and the open lake. This water's kind: wherever he stops, it takes him on
  mark('e'); go(130, 14); crumb(20, 60); go(330, 98); go(120, 126); mark('last'); crumb(-20, 186); go(110, 126); go(400, 12); go(90, 7); into(); { const at = x; for(const d of [330, 610, 890]) pads.push({x: at + d, y: W - 1, w: 64, h: 4, t: 'p', k: 0}); } out(1240, 1);
  mark('far'); go(110, 16); go(260, 24); go(260, 30);
  const clear = X => dry.some(([a, b]) => X > a + 12 && X < b - 12) && !doors.some(([d]) => X > d - 16 && X < d + 60) && !buds.some(b => Math.abs(b.x - X) < 30); dry.push([marks.far, x]);
  const along = (every, seed) => { const o = []; for(let X = marks.a, i = 0; X < x - 30; X += every * (0.6 + 0.8 * hash2(i, seed)), i++) if(clear(Math.round(X))) o.push(Math.round(X)); return o; };
  return {land, doors, buds, boxes, roads, crumbs, waters, pads, marks, end: x, flowers: along(70, 501), rocks: along(300, 502)};
})();
const F4_W = F4.end;                                                          // where the world ends

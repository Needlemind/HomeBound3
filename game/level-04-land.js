// ═══ Level 4: its ground (LEVEL_04.md) ═══
// Morning, and the same lake they slept beside, carried on east from level 3's shore. level-01.js adds this to its own and builds all four. What happens on it is
// game/level-04.js. Every height here is from the water: up is dry.
// Every water but the last is choked with weed, and weed kills a skim. It comes to Moon when he calls. So each water's a question: where does he call from?
//   1 the shore       from the edge. It climbs out and heaps up round his feet, and all the water's clear
//   2 the ledge       it brings a fallen log with it, and the log's the way up to a long dry ledge, and that's the run-up
//   3 the lily pads   from the far side. They'll hold him, and not his father, who comes over on the log
//   4 the open lake   it's clear already. Off the last hill, and all the way
const F4 = (() => {
  const W = LK.Y, land = [], doors = [], buds = [], boxes = [], roads = [], crumbs = [], waters = [], pads = [], lilies = [], marks = {}, dry = []; let x = LK.SHORE + 80, y = 12, from = 0;
  const go = (dx, h) => { x += dx; y = -h; land.push([x, W + y]); }, mark = n => marks[n] = x;                                       // (h: how high above the water it's got to)
  const into = () => { dry.push([from, x]); mark('w' + (waters.length + 1)); go(60, -18); go(36, -62); from = x - 62; }, out = (n, flow, more) => { go(n, -62); waters.push({a: from, b: x + 62, flow, thick: !flow, ...more}); go(36, -18); go(62, 7); from = x; };
  const crumb = (dx, up) => crumbs.push([x + dx, W - up]);
  // 1 the first water: right where the morning finds them. (Its near side's as it was for the night)
  go(140, -56); from = LK.SHORE + 104; x = LK.SHORE + 300; land.push([x, W + 58]); waters.push({a: LK.SHORE + 74, b: x + 56, flow: 0, thick: true, heap: 10, ashore: true}); go(34, -18); go(60, 7); from = x; mark('a');
  crumb(-190, 56); go(26, 9);
  // 2 not enough dry land to run on. Over his head there's a long ledge, out over the water, and under the end of it a stone he can't reach from here
  mark('b'); into(); { const e = marks.w2 + 24; roads.push([e - 240, W - 98, 430, 12]); boxes.push([e + 128, W - 50, 34, 12]); crumbs.push([e - 216, W - 130]); }
  out(400, 0, {heap: 64, log: {home: marks.w2 + 254, w: 128}});
  // 3 as small, and nothing overhead. Lily pads, all the way over
  mark('c'); go(56, 12); crumb(-30, 70); into(); { const e = marks.w3 + 24; for(let i = 0; i < 5; i++) lilies.push({x: e + 158 + i * 68 + [0, 7, -5, 6, -4][i], w: [30, 24, 34, 26, 32][i], k: 0}); crumbs.push([e + 436, W - 58]); }
  out(330, 0, {heap: 60, over: true, log: {home: marks.w3 + 92, w: 104, wait: 170}});
  // 4 the last hill, the best there is, and the open lake. This water's kind: wherever he stops, it takes him on
  mark('e'); go(130, 14); crumb(20, 60); go(330, 98); go(120, 126); mark('last'); crumb(-20, 186); go(110, 126); go(400, 12); go(90, 7); into(); { const at = x; for(const d of [330, 610, 890]) pads.push({x: at + d, y: W - 1, w: 64, h: 4, t: 'p', k: 0}); } out(1240, 1);
  mark('far'); go(110, 16); go(260, 24); go(260, 30);
  const clear = X => dry.some(([a, b]) => X > a + 12 && X < b - 12) && !doors.some(([d]) => X > d - 16 && X < d + 60) && !buds.some(b => Math.abs(b.x - X) < 30); dry.push([marks.far, x]);
  const along = (every, seed) => { const o = []; for(let X = marks.a, i = 0; X < x - 30; X += every * (0.6 + 0.8 * hash2(i, seed)), i++) if(clear(Math.round(X))) o.push(Math.round(X)); return o; };
  return {land, doors, buds, boxes, roads, crumbs, waters, pads, lilies, marks, end: x, flowers: along(70, 501), rocks: along(300, 502)};
})();
const F4_W = F4.end;                                                          // where the world ends

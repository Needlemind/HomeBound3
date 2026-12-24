// ═══ Level 5: its ground (LEVEL_05.md) ═══
// The far bank of level 4's lake, and on east: one more water, with something very big lying in it, held down in the reeds. level-01.js adds this to its own and builds all five; what happens
// on it is game/level-05.js. Heights are from the water, up is dry.
// THE SHAPE  isn't ground: it moves. It lies on the bed from G5.X on, and G5_H says how high every bit of it is, four times over: held by three knots, by two, by one, and free
// Three knots, three different things to work out:
//   1 the knees      a log held under. Get over it and prod: it throws him up to a ledge he can't jump to
//   2 the shoulder   the weed can only hold one thing. Give it a log, and it hasn't a hand left for him
//   3 the head       it's got him, and it won't let go for less. So Moon goes on without him
const F5 = (() => {
  const W = LK.Y, land = [], boxes = [], crumbs = [], waters = [], beds = [], marks = {}, dry = []; let x = F4.end, y = -30;
  const go = (dx, h) => { x += dx; y = -h; land.push([x, W + y]); }, crumb = (X, up) => crumbs.push([X, W - up]), box = (X, up, w) => boxes.push([X, W - up, w, 12]), bed = (a, b) => beds.push({a, b});
  go(110, 16); go(60, 12); go(110, 15); dry.push([F4.end, x]); marks.shore = x; marks.a = x - 76; go(60, -18); go(36, -62);
  const D = marks.deep = x, G = marks.giant = D + 250;                                             // where the deep water starts; where the shape does
  const under = [{x: D + 30, w: 62, n: 0}, {x: G + 600, w: 62, n: 1}, {x: G + 785, w: 58, n: 0, give: true}], arms = [{x: G + 850, r: 60, up: 215}, {x: G + 1370, r: 72, up: 190, last: true}], knots = [{x: G + 130, w: 74}, {x: G + 990, w: 84}, {x: G + 1590, w: 120, far: true}];
  box(D - 72, 122, 44); box(D + 52, 128, 238); box(G + 622, 128, 133);
  bed(D + 84, D + 214); bed(G + 676, G + 900); bed(G + 1236, G + 1500); bed(G + 1520, G + 1670);
  crumb(marks.a + 34, 92); crumb(D - 70, 160); crumb(D + 200, 166); crumb(G + 480, 104); crumb(G + 735, 168); crumb(G + 1150, 116);
  waters.push({a: D - 62, b: G + 70, flow: 0, turn: 0.82}, {a: G + 70, b: G + 960, flow: 0, turn: 0.787}, {a: G + 1100, b: G + 1620, flow: 0, turn: 1.1}, {a: G + 1620, b: G + 1852, flow: 1});
  go(2040, -62); go(36, -18); go(62, 7); marks.far = x; go(110, 16); go(260, 26); go(300, 40); dry.push([marks.far, x]);
  const clear = X => dry.some(([a, b]) => X > a + 12 && X < b - 12), along = (every, seed) => { const o = []; for(let X = F4.end + 20, i = 0; X < x - 30; X += every * (0.6 + 0.8 * hash2(i, seed)), i++) if(clear(Math.round(X))) o.push(Math.round(X)); return o; };
  return {land, boxes, crumbs, waters, pads: [], beds, under, arms, knots, marks, end: x, flowers: along(70, 601), rocks: along(300, 602)};
})();
const F5_W = F5.end;                                                          // where the world ends
const LKS = {waters: [...F4.waters, ...F5.waters], pads: F4.pads};            // the lake, all of it: level 4's and level 5's
// how high the shape is above the water, along it: [how far along, held by three knots, by two, by one, free]. Knees, hip, shoulder, head. No step in it's more than a pixel, so it's all walkable
const G5 = {X: F5.marks.giant, W: 1810, UP: 150};
const G5_KEYS = [[0, -58, -58, -58, -58], [72, 8, 12, 16, 16], [130, 24, 30, 34, 36], [200, 14, 38, 44, 46], [270, -22, 54, 58, 62], [330, -34, 78, 84, 88], [400, -30, 88, 94, 100], [470, -38, 62, 80, 90], [530, -46, 18, 56, 68], [600, -58, -36, 38, 54], [660, -58, -54, 30, 48], [780, -58, -54, 28, 50],
  [860, -56, -48, 38, 62], [920, -26, -22, 62, 82], [975, 12, 14, 82, 100], [1040, 20, 22, 98, 116], [1100, 10, 12, 98, 118], [1160, -34, -32, 72, 108], [1220, -58, -56, 26, 94], [1290, -58, -58, -32, 82], [1360, -58, -58, -54, 80], [1440, -58, -58, -56, 92], [1510, -48, -46, -44, 112], [1590, -36, -34, -32, 124], [1650, -44, -42, -40, 112], [1710, -56, -56, -56, 66], [1770, -58, -58, -58, 14], [1810, -58, -58, -58, -20]];
const G5_H = [1, 2, 3, 4].map(k => { const raw = new Float32Array(G5.W + 1); for(let i = 1; i < G5_KEYS.length; i++){ const A = G5_KEYS[i - 1], B = G5_KEYS[i]; for(let u = A[0]; u <= B[0]; u++) raw[u] = A[k] + (B[k] - A[k]) * (u - A[0]) / (B[0] - A[0]); }
  return raw.map((_, u) => { let s = 0; for(let d = -12; d <= 12; d++) s += raw[Math.max(0, Math.min(G5.W, u + d))]; return s / 25; }); });

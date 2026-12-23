// ═══ Level 3: its ground (LEVEL_03.md) ═══
// Dusk, the same day, and the same ground carried on again, from level 2's last crest to the lake. level-01.js adds this to its own and builds all three.
// The level itself, what happens on it, is game/level-03.js.
// Scott: "I want this level to be long, to be a sprint, to be something the player enjoys, that freedom at speed." And: "The snappers force him down the
// path, the path itself tries to catch him out." So the snappers never beat him; the ground does: boulders to jump, ditches, and one pit he can't clear on foot.
// It's laid out along the way he runs, a stretch at a time, each with one idea. Uphill never steeper than 1 in 4: at full tilt that's all he can run up.
const F3 = (() => {
  let x = 13380, y = 634; const land = [[x, y]], jaws = [], stones = [], ditches = [], boxes = [], slabs = [], crumbs = [], marks = {};
  const go = (dx, dy = 0) => { x += dx; y += dy; land.push([x, y]); };
  const row = (n, gap, from = 0) => { for(let i = 0; i < n; i++) jaws.push({x: x + from + i * gap}); };         // snappers, along what comes next
  const stop = (from = 0) => jaws.push({x: x + from, stop: true});                                             // a Stop Point: it opens only to a tap of its own
  const stone = (from, w = 34, h = 26) => stones.push([x + from, w, h]);                                       // a boulder to jump
  const ditch = (w = 76, d = 42) => { ditches.push([x, x + w]); land.push([x + 14, y + d], [x + w - 14, y + d]); x += w; land.push([x, y]); };       // too wide for a run on foot; he can climb out either side
  const ledge = (from, up, w) => boxes.push([x + from, y - up, w, 12]), crumb = (from, up) => crumbs.push([x + from, y - up]), mark = n => marks[n] = x;

  // ── on foot ──
  go(140, 6); row(1, 0, 40); go(200, 0);                                    // one, right across the way: he has to stop, and let Moon have a go
  ledge(150, 72, 54); crumb(177, 100); go(260, -8); row(5, 66, 20); go(400, -14);           // five: his tap runs on ahead of them
  stone(90, 30, 18); go(220, 0); ditch(46, 26); go(160, -10); row(4, 66, 30); go(290, -14); stop(20); go(150, 0);     // things in the way, small. Then one that won't open till he stops
  go(220, 26); row(3, 66, 0); go(260, 10); stone(60, 34, 24); go(190, 0); row(3, 66, 0); go(250, 8); ledge(30, 66, 60); crumb(60, 94); go(170, 0); stone(40, 40, 28); go(150, 0); stop(30); go(170, -10);
  go(200, -34); row(7, 66, 10); go(500, 6); go(400, 0);                     // seven, and a clear run at it
  // ── the pit ── its far lip is 80 away. At his fastest on foot he covers 56 and his own width; in the boots, 97 and more. A step to climb back out by, on this side only
  const pit = {x, y, w: 80, d: 108, step: [x, y + 56, 22, 12]}; mark('pit');
  land.push([x - 16, y], [x - 15, y + pit.d], [x + pit.w + 7, y + pit.d], [x + pit.w + 8, y]);
  slabs.push([x - 30, y, 30, pit.d + 6, 0, 5], [x + pit.w, y, 30, pit.d + 6, 5, 0]); boxes.push(pit.step); x += pit.w + 32; land.push([x, y]);

  // ── in the boots ──
  mark('free'); go(200, 0); row(14, 100, 0); go(420, 40); go(160, 0); go(110, 66); go(360, 8); go(420, -40); go(180, 14);           // 1 nothing in the way at all
  mark('stones'); go(120, 0); for(const [h, d] of [[24, 300], [28, 300], [24, 190], [30, 330], [34, 300]]){ stone(60, 34, h); row(1, 0, 180); go(d, -8); }       // 2 boulders
  crumb(60, 90); go(160, 0); row(5, 100, 0); go(520, -70); go(160, 0); go(90, 54); go(200, 4);
  mark('ditches'); for(const d of [260, 190, 340, 190, 190]){ ditch(); row(d > 200 ? 2 : 1, 90, 80); go(d, 0); }                       // 3 ditches: a rhythm, and a change in it
  go(200, -30); stop(40); go(220, 0);
  mark('high'); go(260, 20); row(4, 100, 0); go(420, 30); go(180, -40); go(60, 0);                                               // 4 two ways: up over the top on the ledges, or along the bottom, over what's in it
  for(let i = 0; i < 5; i++){ boxes.push([x + 40 + i * 236, y - 44 - [0, 14, 0, 18, 4][i], 160, 12]); } crumbs.push([x + 40 + 236 + 80, y - 88], [x + 40 + 3 * 236 + 80, y - 92]);
  go(130, 66); stone(140, 36, 28); go(330, 0); ditch(); go(200, 0); stone(60, 34, 30); go(300, 6); ditch(); go(330, 0);
  row(6, 100, 0); go(600, -30);
  mark('hill'); go(740, -160); row(8, 100, -500); go(240, -10); crumb(-60, 60); go(160, 0); go(90, 60); go(170, 4); go(84, 56); go(180, 4); go(70, 46); go(320, 0);          // 5 a long climb, and off the top of it: three drops, flying
  row(3, 100, 0); go(330, -20); stop(20); go(220, 0);
  mark('all'); go(200, 10); for(const [a, b] of [[24, 210], [30, 200], [28, 230]]){ stone(70, 34, a); row(1, 0, 180); go(260, -4); ditch(); row(1, 0, 90); go(b, -4); }         // 6 all of it together
  go(160, -20); ditch(); go(170, 0); ditch(); go(260, 0); row(4, 100, 0); go(480, -60); go(160, 0); go(100, 66); go(280, 4);
  mark('last'); row(27, 104, 0); go(500, -60); go(420, -70); go(200, 0); go(130, 86); go(420, 6); go(300, -40); go(90, 58); go(360, 22);           // 7 the last of it: nothing in the way, and nowhere to stop
  const shoreY = 700; go(420, Math.round((shoreY - 4 - y) * 0.7)); go(320, shoreY - 4 - y); go(140, 4); mark('shore');
  land.push([x + 80, shoreY + 16], [x + 220, shoreY + 60], [x + 460, shoreY + 90]);
  // what grows along it
  const clear = (X, r) => !jaws.some(j => Math.abs(j.x - X) < r) && !stones.some(s => Math.abs(s[0] - X) < r + 16) && !ditches.some(([a, b]) => X > a - 12 && X < b + 12) && !(X > pit.x - 34 && X < pit.x + pit.w + 34);
  const along = (from, every, r, seed) => { const out = []; for(let X = from, i = 0; X < x - 30; X += every * (0.6 + 0.8 * hash2(i, seed)), i++) if(clear(Math.round(X), r)) out.push(Math.round(X)); return out; };
  return {land, jaws, stones, ditches, boxes, slabs, crumbs, marks, pit, shore: x, flowers: [13120, 13190, 13250, 13330, ...along(13410, 66, 12, 401)], rocks: along(13290, 330, 26, 402), snappers: [[13210, 0]], vines: along(13360, 640, 24, 403)};
})();
const LK = {SHORE: F3.shore, Y: 704};                                       // the lake: its edge, and its surface
const F3_W = LK.SHORE + 460;                                                // where the world ends

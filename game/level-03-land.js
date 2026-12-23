// ═══ Level 3: its ground (LEVEL_03.md) ═══
// Dusk, the same day, and the same ground carried on again, from level 2's last crest to the lake. level-01.js adds this to its own and builds all three.
// The level itself, what happens on it, is game/level-03.js.
// Scott: "I want this level to be long, to be a sprint, to be something the player enjoys, that freedom at speed." And: "The snappers force him down the
// path, the path itself tries to catch him out." So the snappers never beat him; the ground does: boulders to jump, ditches, and one pit he can't clear on foot.
// First, though, a climb through what the last two levels taught (Scott: "to ease the transition"), and one fall; and then it's downhill all the way.
// It's laid out along the way he runs, a stretch at a time, each with one idea. Uphill never steeper than 1 in 4: at full tilt that's all he can run up.
const F3 = (() => {
  let x = 13380, y = 634; const land = [[x, y]], jaws = [], stones = [], ditches = [], boxes = [], slabs = [], crumbs = [], marks = {}, meadows = [], doors = [], buds = [];
  const go = (dx, dy = 0) => { x += dx; y += dy; land.push([x, y]); };
  const row = (n, gap, from = 0) => { for(let i = 0; i < n; i++) jaws.push({x: x + from + i * gap}); };         // snappers, along what comes next
  const stop = (from = 0) => jaws.push({x: x + from, stop: true});                                             // a Stop Point: it opens only to a tap of its own
  const stone = (from, w = 34, h = 26) => stones.push([x + from, w, h]);                                       // a boulder to jump
  const ditch = (w = 76, d = 42) => { ditches.push([x, x + w]); land.push([x + 14, y + d], [x + w - 14, y + d]); x += w; land.push([x, y]); };       // too wide for a run on foot; he can climb out either side
  const crumb = (from, up) => crumbs.push([x + from, y - up]), mark = n => marks[n] = x;
  const ledge = (from, up, w) => (boxes.push([x + from, y - up, w, 12]), [x + from, y - up, w]);
  const grass = (from, to, at = []) => meadows.push({x0: x + from, x1: x + to, strikes: at.length > 0, at});     // the tall grass: where a patch of it wakes, if any does

  // ── grass and eye-plants ── the last two levels, once more, climbing all the way. Scott: "Could the first half of the level be a bit more like level 1 & 2, grass
  // and eyeball plant (plus one vine-door)? Just to ease the transition from level to level"
  go(60, 2); grass(0, 330, [120]); go(330, -26); go(190, -52);              // down off the crest into it: all of it harmless but one patch
  // the door. Its eye-plant is back over the rise he's just come up, too high to see from the ground; and the grass is up there too, right across the way to it
  mark('eye'); go(60, -8); ledge(40, 46, 44); ledge(104, 94, 40); const perch = ledge(168, 142, 236); crumb(-90, 96);
  meadows.push({x0: perch[0] + 92, x1: perch[0] + 122, strikes: true, at: [], roam: true, strip: true, top: perch[1]}); buds.push({x: perch[0] + 204, g: perch[1], gate: 10, fuse: 46, look: true});
  go(420, 0); go(200, -14); doors.push([x, y]); go(70, 0); mark('door');
  go(90, -8); grass(0, 420, [80, 270]); crumb(215, 88); go(420, -62); go(130, -24); stone(90, 30, 18); go(200, 0); ditch(46, 26); go(150, -30);      // and more of it, two patches, one after the other
  // ── the snappers, on foot ──
  mark('snap'); go(100, 0); row(1, 0, 60); go(240, 0);                       // one, right across the way: he has to stop, and let Moon have a go
  row(5, 66, 20); go(400, -14); stone(80, 34, 22); go(200, 0); stop(30); go(170, 0);         // five: his tap runs on ahead of them. Then one that won't open till he stops
  go(120, -22); row(6, 66, 10); go(440, 0); go(340, 0);                     // six, and a clear run at it
  // ── the pit ── its far lip is 80 away. At his fastest on foot he covers 56 and his own width; in the boots, 97 and more. Once is all it takes: he's given the
  // boots at the bottom of it. (The step's to climb back out by, on this side only, should he ever be down there again)
  const pit = {x, y, w: 80, d: 108, step: [x, y + 56, 22, 12]}; mark('pit');
  land.push([x - 16, y], [x - 15, y + pit.d], [x + pit.w + 7, y + pit.d], [x + pit.w + 8, y]);
  slabs.push([x - 30, y, 30, pit.d + 6, 0, 5], [x + pit.w, y, 30, pit.d + 6, 5, 0]); boxes.push(pit.step); x += pit.w + 32; land.push([x, y]);

  // ── in the boots ── downhill, all the way to the water, and not one Stop Point. Scott: "gain the boots... and then really, really hammer it... should probably be
  // downhill too, heading down to water level". It drops more than nine hundred, and hardly ever climbs
  mark('free'); go(200, 2); row(15, 100, 0); go(500, 40); go(260, 6); go(420, 60); go(240, 4); go(150, 0);                         // 1 nothing in the way at all
  mark('stones'); go(100, 0); for(const [h, d] of [[24, 300], [28, 300], [24, 190], [30, 330], [34, 300]]){ stone(60, 34, h); row(1, 0, 180); go(d, 12); }       // 2 boulders
  crumb(60, 90); go(140, 0); row(4, 100, 0); go(400, 62); go(140, 0);
  mark('ditches'); for(const d of [260, 190, 340, 190, 190]){ ditch(); row(d > 200 ? 2 : 1, 90, 80); go(d, 10); }                       // 3 ditches: a rhythm, and a change in it
  go(120, -16); go(150, 0); go(100, 58); go(260, 4);                        // (over the edge of it, flying)
  mark('high'); go(120, 0); row(4, 100, 0); go(420, 26);                                               // 4 two ways: over the top on the ledges, or along the bottom, over what's in it
  for(let i = 0; i < 5; i++){ boxes.push([x + 40 + i * 236, y - 44 - [0, 14, 0, 18, 4][i], 160, 12]); } crumbs.push([x + 40 + 3 * 236 + 80, y - 92]);
  go(130, 40); stone(140, 36, 28); go(330, 0); ditch(); go(200, 0); stone(60, 34, 30); go(300, 6); ditch(); go(330, 0);
  row(5, 100, 0); go(500, 30);
  mark('drops'); go(220, -26); go(120, 0); go(90, 60); go(190, 4); go(84, 58); go(210, 4); go(80, 56); crumb(-150, 62); go(300, 6);          // 5 up on a brow, and off it: three drops, each a flight
  row(4, 100, 0); go(420, 20);
  mark('all'); go(160, 0); for(const [a, b] of [[24, 210], [30, 200], [28, 230]]){ stone(70, 34, a); row(1, 0, 180); go(260, 6); ditch(); row(1, 0, 90); go(b, 8); }         // 6 all of it together
  go(120, 0); ditch(); go(170, 0); ditch(); go(240, 0); crumb(-60, 84); go(150, -14); go(100, 0); go(100, 60); go(260, 6);
  const shoreY = 1330, left = shoreY - 4 - y;                               // 7 the last of it: nothing in the way, nowhere to stop, and one long hill, all the way down
  mark('last'); row(27, 104, 0); go(300, Math.round(left * 0.05)); go(900, Math.round(left * 0.34)); go(260, Math.round(left * 0.03)); go(900, Math.round(left * 0.38)); go(420, Math.round(left * 0.12)); go(380, shoreY - 4 - y); go(140, 4); mark('shore');
  land.push([x + 80, shoreY + 16], [x + 220, shoreY + 60], [x + 460, shoreY + 90]);
  // what grows along it
  const clear = (X, r) => !jaws.some(j => Math.abs(j.x - X) < r) && !stones.some(s => Math.abs(s[0] - X) < r + 16) && !ditches.some(([a, b]) => X > a - 12 && X < b + 12) && !(X > pit.x - 34 && X < pit.x + pit.w + 34) && !doors.some(([d]) => X > d - 16 && X < d + 60) && !meadows.some(m => X > m.x0 - 8 && X < m.x1 + 8);
  const along = (from, every, r, seed) => { const out = []; for(let X = from, i = 0; X < x - 30; X += every * (0.6 + 0.8 * hash2(i, seed)), i++) if(clear(Math.round(X), r)) out.push(Math.round(X)); return out; };
  return {land, jaws, stones, ditches, boxes, slabs, crumbs, marks, pit, meadows, doors, buds, perch, shore: x, flowers: [13120, 13190, 13250, 13330, ...along(13410, 66, 12, 401)], rocks: along(13290, 330, 26, 402), snappers: [[13210, 0]], vines: along(13360, 640, 24, 403)};
})();
const LK = {SHORE: F3.shore, Y: 1334};                                       // the lake: its edge, and its surface
const F3_W = LK.SHORE + 460;                                                // where the world ends

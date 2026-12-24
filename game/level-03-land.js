// ═══ Level 3: its ground (LEVEL_03.md) ═══
// Dusk, the same day, and the same ground carried on again, from level 2's last crest to the lake. level-01.js adds this to its own and builds all three.
// The level itself, what happens on it, is game/level-03.js.
// Scott: "I want this level to be long, to be a sprint, to be something the player enjoys, that freedom at speed." And: "The snappers force him down the
// path, the path itself tries to catch him out." So the snappers never beat him; the ground does: boulders to jump, ditches, and one pit he can't clear on foot.
// First, though, a climb through what the last two levels taught (Scott: "to ease the transition"), and one fall; and then it's downhill all the way.
// It's laid out along the way he runs, a stretch at a time, each with one idea. Uphill never steeper than 1 in 4: at full tilt that's all he can run up.
const F3 = (() => {
  let x = 13380, y = 634; const land = [[x, y]], jaws = [], stones = [], ditches = [], boxes = [], slabs = [], crumbs = [], marks = {}, meadows = [], doors = [], buds = [], arches = [], leaves = [], roads = [], gives = [];
  const go = (dx, dy = 0) => { x += dx; y += dy; land.push([x, y]); };
  const row = (n, gap, from = 0) => { for(let i = 0; i < n; i++) jaws.push({x: x + from + i * gap}); };         // snappers, along what comes next
  const stop = (from = 0) => jaws.push({x: x + from, stop: true});                                             // a Stop Point: it opens only to a tap of its own
  const stone = (from, w = 34, h = 26) => stones.push([x + from, w, h]);                                       // a boulder to jump
  const ditch = (w = 76, d = 42) => { ditches.push([x, x + w]); land.push([x + 14, y + d], [x + w - 14, y + d]); x += w; land.push([x, y]); };       // too wide for a run on foot; he can climb out either side
  const crumb = (from, up) => crumbs.push([x + from, y - up]), mark = n => marks[n] = x;
  const ledge = (from, up, w) => (boxes.push([x + from, y - up, w, 12]), [x + from, y - up, w]);
  const grass = (from, to, at = []) => meadows.push({x0: x + from, x1: x + to, strikes: at.length > 0, at});     // the tall grass: where a patch of it wakes, if any does

  // what the run's made of (level-03-run.js). A height up is from the ground here, where it's written
  // the high road's solid, so it hangs higher than it's written (66 to 86, or 148 for the one above it): no jump from the low road ever meets the underside of it
  const H = up => up > 140 ? H(74) + 74 : Math.round(110 + (up - 66) * 0.2), hi = g => g === undefined ? g : y - H(y - g);
  const arch = (from, w, g) => arches.push({x: x + from, w, g: hi(g)}), leaf = (from, up, g) => leaves.push({x: x + from, up, g: hi(g)});             // roots to slide under (g: on the high road, at that height); a leaf that flings him up
  const road = (from, up, w) => roads.push([x + from, y - H(up), w, 12]), give = (from, up, n) => gives.push({x: x + from, y: y - H(up), n});       // the high road; and a stretch of it, in pieces, that drops out behind him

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
  row(5, 66, 20); go(400, -14); stone(80, 34, 22); go(370, 0);         // five: his tap runs on ahead of them
  go(120, -22); row(6, 66, 10); go(440, 0); stop(230); go(340, 0);          // six more, and he's flat out, with the pit coming; and the one that won't open till he stops is right there, where he'd be taking his run at it (Scott: "the most inconvenient place to stop")
  // ── the pit ── its far lip is 80 away. At his fastest on foot he covers 56 and his own width; in the boots, 97 and more. Once is all it takes: he's given the
  // boots at the bottom of it. (The step's to climb back out by, on this side only, should he ever be down there again)
  const pit = {x, y, w: 80, d: 108, step: [x, y + 56, 22, 12]}; mark('pit');
  land.push([x - 16, y], [x - 15, y + pit.d], [x + pit.w + 7, y + pit.d], [x + pit.w + 8, y]);
  slabs.push([x - 30, y, 30, pit.d + 6, 0, 5], [x + pit.w, y, 30, pit.d + 6, 5, 0]); boxes.push(pit.step); x += pit.w + 32; land.push([x, y]);

  // ── in the boots ── downhill, all the way to the water, and not one Stop Point. Scott: "gain the boots... and then really, really hammer it... should probably be
  // downhill too, heading down to water level". And "we should try and up the challenge the further right Barnes gets... mix it up a little". So each thing it's made of
  // (level-03-run.js) comes on its own first, then with the last, then quicker. At full tilt he sees about 80 frames ahead; nothing's ever nearer to the thing before
  // it than 45. Snappers only where there's one road: they'd bar the high one as well
  const flat = n => go(n, 0), over = (n, h = 28) => { stone(50, 34, h); flat(n); }, under = (n, w = 40) => { arch(40, w); flat(n); }, gap = n => { ditch(); flat(n); };
  mark('free'); go(200, 2); row(12, 100, 0); go(500, 40); go(260, 6); go(340, 50); go(120, 2);                                // 1 nothing in the way at all
  mark('stones'); flat(100); for(const [h, d] of [[24, 280], [28, 260], [30, 190], [32, 260]]){ stone(60, 34, h); row(1, 0, 180); go(d, 10); } gap(200);     // 2 OVER: what he knows
  crumb(-60, 90); row(3, 100, 0); go(360, 52); flat(120);
  mark('under'); flat(180); under(300, 56); go(130, 18); flat(60); under(230, 44); go(120, 16); flat(60); under(330, 130);                           // 3 UNDER, on its own; the last one long
  row(3, 100, 0); go(340, 48); flat(140);
  mark('both'); for(const [a, n] of ['o250', 'u220', 'o220', 'd200', 'u210', 'u190', 'o200', 'u180', 'd190'].map(q => [q[0], +q.slice(1)])){ if(a === 'o') over(n); if(a === 'u') under(n); if(a === 'd') gap(n); go(40, 6); }      // 4 over, or under?
  row(3, 100, 0); go(340, 54); flat(100);
  mark('leaves'); leaf(80); road(140, 84, 420); road(620, 76, 330); crumb(790, H(76) + 46); flat(180); over(270); go(100, 14); gap(200); over(260, 30); flat(120);            // 5 THE LEAF: up onto a road with nothing wrong with it
  row(3, 100, 0); go(340, 50); flat(120);
  mark('gives'); leaf(80); road(140, 84, 130); give(270, 84, 7); road(480, 84, 130); give(670, 74, 9); road(940, 74, 170); flat(200); gap(230); go(80, 10); flat(40); under(230, 50); over(280); flat(180);       // 6 GROUND THAT GIVES, on the way to a crumb
  crumb(-130, H(74) + 16);
  mark('drops'); go(220, -26); go(120, 0); go(90, 60); go(190, 4); go(84, 58); go(210, 4); go(80, 56); go(300, 6);          // 7 up on a brow, and off it: three drops, each a flight. A breath
  row(4, 100, 0); go(420, 20); flat(80);
  // 8 two ways, all the way. Up: gaps, a slide, ground that gives, and a leaf up to a higher one still. Down: everything he's learnt, and a leaf back up halfway
  mark('high'); leaf(80); road(140, 86, 250); road(450, 80, 340); arch(620, 40, y - 80); give(855, 74, 7); road(1065, 74, 190); leaf(1165, 11, y - 74); road(1235, 148, 230); crumb(1350, H(148) + 42);
  flat(220); over(230); gap(210); under(220); go(120, 14); over(200, 30); gap(180); flat(120);
  leaf(60); road(120, 80, 220); give(395, 74, 5); road(545, 74, 120); give(725, 66, 5); road(875, 66, 330); arch(1040, 40, y - 66); flat(220); under(230); go(100, 12); gap(200); under(180); over(250, 30); flat(160);
  row(4, 100, 0); go(420, 56); flat(100);
  // 9 all of it, and quick
  mark('all'); over(190); under(170); gap(190); under(170, 50); over(200, 30); leaf(60); give(125, 80, 8); road(420, 74, 200); arch(560, 34, y - 74); give(675, 66, 7); road(885, 66, 70); flat(170); gap(130); gap(150); over(240); flat(180);
  under(170); gap(180); over(180, 30); under(170); gap(190); row(2, 100, 0); go(150, -14); go(100, 0); go(100, 60); go(260, 6);
  const shoreY = 1560, left = shoreY - 4 - y;                               // 7 the last of it: nothing in the way, nowhere to stop, and one long hill, all the way down
  mark('last'); row(27, 104, 0); go(300, Math.round(left * 0.05)); go(900, Math.round(left * 0.34)); go(260, Math.round(left * 0.03)); go(900, Math.round(left * 0.38)); go(420, Math.round(left * 0.12)); go(380, shoreY - 4 - y); go(140, 4); mark('shore');
  land.push([x + 80, shoreY + 16]);                                         // (and on out under the lake: level-04-land.js)
  // what grows along it
  const clear = (X, r) => !jaws.some(j => Math.abs(j.x - X) < r) && !stones.some(s => Math.abs(s[0] - X) < r + 16) && !ditches.some(([a, b]) => X > a - 12 && X < b + 12) && !(X > pit.x - 34 && X < pit.x + pit.w + 34) && !arches.some(a => !a.g && X > a.x - 18 && X < a.x + a.w + 18) && !leaves.some(l => Math.abs(l.x - X) < 34) && !doors.some(([d]) => X > d - 16 && X < d + 60) && !meadows.some(m => X > m.x0 - 8 && X < m.x1 + 8);
  const along = (from, every, r, seed) => { const out = []; for(let X = from, i = 0; X < x - 30; X += every * (0.6 + 0.8 * hash2(i, seed)), i++) if(clear(Math.round(X), r)) out.push(Math.round(X)); return out; };
  return {land, jaws, stones, ditches, boxes, slabs, crumbs, marks, pit, meadows, doors, buds, perch, arches, leaves, roads, gives, shore: x, flowers: [13120, 13190, 13250, 13330, ...along(13410, 66, 12, 401)], rocks: along(13290, 330, 26, 402), snappers: [[13210, 0]], vines: along(13360, 640, 24, 403)};
})();
const LK = {SHORE: F3.shore, Y: 1564};                                       // the lake: its edge, and its surface

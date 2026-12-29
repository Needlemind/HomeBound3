// ═══ Level 7: its ground (LEVEL_07.md) ═══
// Up again, from the valley the Ride left him in, to a ridge over against the mountains that are at war. level-01.js adds this to its own; what happens on it is game/level-07.js
//   1 the step        a ledge too high; a snowball that grows
//   2 under           the same again, and it isn't: what he needs is under the snow
//   3 the squeeze     the ball's here, and he needs it over there
//   4 the gully       the Creepers
//   5 the pool        under the ice: too wide to skim
//   6 the edge        and what's across from it
// Each of them's a hollow he drops into, so there's a wall behind for the ball to stop against; and between them it climbs
// The other levels' ground has its corners rubbed smooth (level-01.js). This hasn't: a room's to the pixel, so it's a height for every x (Y), and only the slopes are eased
const F7 = (() => {
  const X0 = F6.end, G0 = F6.land.at(-1)[1], Y = [], rocks = [], boxes = [], crumbs = [], marks = {}, zones = []; let y = G0;
  const X = () => X0 + Y.length, crumb = (dx, up) => crumbs.push([X() + dx, y - up]);
  const go = (dx, up = 0) => { const a = y; for(let i = 1; i <= dx; i++){ const t = i / dx; Y.push(Math.round(a - up * (t * 0.5 + t * t * (3 - 2 * t) * 0.5) + (dx > 60 ? Math.sin(i / 23) * 1.6 * Math.sin(t * Math.PI) : 0))); } y = a - up; }, step = up => { y -= up; };
  // a room, from its own drawing: points [x, y], and where on the drawing he comes in. It gives back how far to shift the drawing
  const room = (id, pts, drop = 44) => { step(-drop); const d = {x: X() - pts[0][0], y: y - pts[0][1]}; for(let k = 1; k < pts.length; k++){ const [a, p] = pts[k - 1], [b, q] = pts[k]; for(let x = a; x < b; x++) Y.push(Math.round(p + (q - p) * (x - a) / (b - a)) + d.y); } y = pts.at(-1)[1] + d.y; marks[id] = d; return d; };
  // up, a shelf at a time: each a different height and depth, and none too high for him
  const stairs = hs => { for(const [up, w] of hs){ step(up); go(w, w > 80 ? 5 : 2); } };

  marks.start = X0 - 330; go(120); go(330, 74); crumb(-40, 48); go(120, 8);
  { const d = room('step', [[34, 224], [60, 228], [330, 298], [350, 300], [443, 300], [465, 293]]); marks.stepWall = 465 + d.x; zones.push([34 + d.x, marks.stepWall]); step(93); }
  go(150, 6); stairs([[38, 74], [46, 58], [42, 96]]); crumb(-60, 86); go(260, 58); stairs([[48, 64], [40, 120]]);
  { const d = room('under', [[13, 223], [60, 228], [330, 298], [350, 300], [443, 300], [465, 293], [650, 293]]); marks.underWall = 465 + d.x; marks.underEnd = 650 + d.x; zones.push([13 + d.x, marks.underWall]); rocks.push([marks.underWall, 172 + d.y, 185, 81, 0, 0]); }
  go(90); stairs([[44, 52], [48, 60], [46, 54], [50, 70]]); crumb(-150, 118); go(300, 66); go(60);
  { const d = room('squeeze', [[13, 250], [230, 250], [374, 290], [430, 290], [490, 300], [738, 300], [760, 293]]); marks.gap = 390 + d.x; marks.sqWall = 760 + d.x; zones.push([13 + d.x, marks.sqWall]); rocks.push([marks.gap, 270 - 330 + d.y, 40, 330, 0, 0]); step(93); }
  go(200, 40); stairs([[46, 70], [36, 48], [50, 110]]); crumb(-90, 90); go(280, 60); go(70);
  { const d = room('gully', [[13, 224], [60, 228], [330, 298], [350, 300], [932, 300]]); zones.push([13 + d.x, 680 + d.x]); marks.gullyIn = 600 + d.x; step(-42); go(20); step(-42); go(68); step(84); marks.over = X(); }
  go(170); go(240, 52); stairs([[44, 66], [50, 60], [40, 54], [48, 58], [44, 120]]); crumb(-170, 128); go(260, 58); go(60);
  // the pool. The water's a hand's breadth under the bank; a rock stands up in it, not quite to the top; and the ice hangs low, all across
  { const d = room('pool', [[13, 232], [60, 234], [260, 286], [300, 288], [420, 288], [560, 312]]); const w = marks.water = {a: X() - 4, y: y + 6}; zones.push([13 + d.x, X()]); marks.fir5 = 316 + d.x; step(-26); go(14, -18); go(116, -8); w.rock = X() + 34; go(18, 36); step(2); go(32); step(-2); go(18, -36); go(484, 0); go(26, 22); step(28); w.b = X() + 2; marks.water.end = X();
    rocks.push([w.a + 70, w.y - 36 - 300, w.b - w.a - 130, 300, 0, 0]); }
  go(150, 8); crumb(-40, 44); stairs([[46, 58], [40, 64], [48, 50], [42, 66], [50, 58], [38, 110]]); go(300, 66); crumb(-120, 60); stairs([[44, 90]]); go(160, 26); go(40);
  // the edge: the snowfield, the ravine, and the far side of it
  { const d = room('edge', [[13, 223], [60, 228], [330, 298], [350, 300], [478, 300]]); marks.lip = X(); zones.push([13 + d.x, marks.lip]); marks.rim = y; step(-50); go(34); step(-52); go(36); step(-54); go(350); marks.far = X(); marks.floor = y; step(156); }
  go(200); go(300, 24); go(1000, 34); marks.end = X() - 420; const end = X();
  // where nothing's lying but what the balls roll in (level-07.js draws it), and he's to be let alone
  const inZone = (x, r = 0) => zones.some(([a, b]) => x > a - r && x < b + r), at = x => Y[x - X0];
  const flat = x => Math.abs(at(x - 14) - at(x + 14)) < 9 && !inZone(x, 40) && !(x > marks.gullyIn - 60 && x < marks.over + 40) && !(x > marks.water.a - 40 && x < marks.water.b + 40) && !(x > marks.lip - 20 && x < marks.far + 30), rocks2 = []; for(let x = X0 + 40, i = 0; x < end - 40; x += 150 + Math.round(200 * hash2(i, 803)), i++) if(flat(x)) rocks2.push(x);
  // the sheer faces [x, its top, its foot, which way it looks]; and how far in from the open air a place is, by the nearest of them (so the rock's no darker one side of a step than the other)
  const faces = []; for(let i = 1; i < Y.length; i++){ const a = Y[i - 1], b = Y[i]; if(a - b > 20) faces.push([X0 + i, b, a, -1]); else if(b - a > 20) faces.push([X0 + i, a, b, 1]); }
  const deep = (x, v, d) => { for(const [fx, , low, s] of faces){ const h = s < 0 ? x - fx : fx - 1 - x; if(h < 0 || h > 260) continue; d = Math.min(d, h + Math.max(0, v - low)); } return d; };
  const plant = {x: 172 + marks.under.x, g: at(172 + marks.under.x), buried: true, up: 0, rise: 0, look: 0, steep: 8, fuse: 45}, door = {x: marks.underWall + 1, y: 253 + marks.under.y, h: 40};
  return {X0, Y, at, land: [[end, y]], rocks, boxes, crumbs, marks, zones, inZone, rocks2, faces, deep, plant, door, end, h: F6.h};
})();

// ═══ Level 5: its ground (LEVEL_05.md) ═══
// The far bank of level 4's lake, and on east. level-01.js adds this to its own and builds all five; what happens on it is game/level-05.js. Heights are from the water, up is dry.
// One new thing at a time:
//   1 the first reeds   the weed has him, nobody comes, and Moon does it himself. Nothing to know; this water's kind, and takes him on
//   2 prod              the player's go. The current would take him back, the weed holds him still, and the prod slings him on: two of them, one after the other
//   3 the held log      it holds other things too
//   4 the last hill     a skim, as far as the reeds, and then the weed
//   5 the ledge         a log that's only any use while it's held; up, along, off the end; and the last of the weed, the most of it
// REEDS  stop a skim dead. So he's quick in open water, and slow in the reeds, and the weed lives where he's slow
const F5 = (() => {
  const W = LK.Y, land = [], boxes = [], crumbs = [], waters = [], pads = [], beds = [], snares = [], marks = {}, dry = []; let x = F4.end, y = -30, from = F4.end;
  const go = (dx, h) => { x += dx; y = -h; land.push([x, W + y]); }, mark = n => marks[n] = x, crumb = (dx, up) => crumbs.push([x + dx, W - up]);
  const into = () => { dry.push([from, x]); mark('w' + (waters.length + 1)); go(60, -18); go(36, -62); from = x - 62; }, out = (n, flow, more) => { go(n, -62); waters.push({a: from, b: x + 62, flow, ...more}); go(36, -18); go(62, 7); from = x; };
  const bed = (a, b) => beds.push({a: x + a, b: x + b}), snare = (dx, o) => snares.push({x: x + dx, ...o});                          // (from where the deep water starts)
  marks.a = F4.marks.far + 74; crumb(-120, 92); go(110, 16); go(60, 8);
  into(); bed(-6, 236); snare(120, {first: true}); out(250, 1);
  mark('b'); go(70, 14); crumb(-10, 74); go(60, 8); into(); crumb(150, 74); bed(-40, 292); snare(-14, {}); snare(100, {}); out(300, 0, {turn: 0.62});
  mark('c'); go(80, 16); crumb(-30, 66); go(50, 9); into(); bed(-14, 66); bed(262, 372); snare(14, {log: true}); snare(318, {log: true}); out(560, 0, {turn: 0.93, log: {w: 112, from: 14, stop: 318}});
  mark('d'); go(130, 16); go(330, 98); go(110, 122); mark('last'); crumb(-20, 182); go(100, 122); go(390, 12); go(80, 7);
  into(); pads.push({x: x + 250, y: W - 1, w: 64, h: 4, t: 'p', k: 0}); bed(410, 640); snare(430, {}); snare(540, {}); out(660, 0, {turn: 0.8});
  mark('e'); go(70, 14); go(50, 9);
  into(); bed(-10, 66); bed(276, 366); snare(14, {log: true}); snare(320, {log: true}); boxes.push([x + 388, W - 50, 40, 12], [x + 442, W - 98, 400, 12]); crumbs.push([x + 640, W - 134]);
  marks.giant = x + 640; bed(610, 812); bed(1130, 1340); snare(1236, {big: true}); out(1370, 0, {turn: 0.8, log: {w: 104, from: 14, stop: 320, to: 640}});
  mark('far'); go(110, 16); go(260, 26); go(300, 40); dry.push([marks.far, x]);
  const clear = X => dry.some(([a, b]) => X > a + 12 && X < b - 12), along = (every, seed) => { const o = []; for(let X = F4.end + 20, i = 0; X < x - 30; X += every * (0.6 + 0.8 * hash2(i, seed)), i++) if(clear(Math.round(X))) o.push(Math.round(X)); return o; };
  return {land, boxes, crumbs, waters, pads, beds, snares, marks, end: x, flowers: along(70, 601), rocks: along(300, 602)};
})();
const F5_W = F5.end;                                                          // where the world ends
const LKS = {waters: [...F4.waters, ...F5.waters], pads: [...F4.pads, ...F5.pads]};          // the lake, all of it: level 4's and level 5's

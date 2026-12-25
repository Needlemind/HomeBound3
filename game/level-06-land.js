// ═══ Level 6: its ground (LEVEL_06.md) ═══
// Up out of the lakes' valley, over a brow, and down the other side towards the mountains. level-01.js adds this to its own and builds all six; what happens on it is game/level-06.js.
// Heights are from the lake's water. Everything's walked or run: nothing to climb
//   the climb   the one they trust, and three more, each by itself
//   the run     from the brow, downhill: the jaws open one after another ahead of him, in a wave, at the pace of a good run (lag: how long after the first each one opens)
//   the clamp   shut, and stays shut. It only ever opens to a tap of its own
//   the last    the longest row, steeper, off that one tap
//   the look    where the valley opens out, and the mountains are
const F6 = (() => {
  const W = LK.Y, land = [], jaws = [], stones = [], crumbs = [], marks = {}, V = 3.15; let x = F5.end, y = -40, lag = 0, at = 0;
  const go = (dx, up) => { x += dx; y = -up; land.push([x, W + y]); }, by = dx => go(dx, -y), crumb = (from, up) => crumbs.push([x + from, W + y - up]);
  const jaw = (from, more) => jaws.push({x: x + from, lag: 0, ...more}), stone = (from, w = 34, h = 24) => stones.push([x + from, w, h]);
  const wave = (from, late = 0) => { lag += (x + from - at) / V - late; at = x + from; jaw(from, {lag}); };          // (late: how many frames less than a run it's given him since the last. Those add up, and then he has to go under it)
  marks.start = F5.marks.far + 140; marks.one = F5.marks.far + 590; jaws.push({x: marks.one, lag: 0, first: true});                                                        // (exactly where level 5 leaves him)
  go(160, 52); jaw(70); by(150); crumb(40, 60); go(260, 96); jaw(60, {lag: 60}); by(150); go(280, 146); jaw(60, {lag: 20}); jaw(150, {lag: 70}); by(250); crumb(-20, 74); go(330, 214); by(60);
  marks.brow = x; at = x + 130; by(90); go(150, 200);
  wave(-110); for(let i = 0; i < 3; i++){ wave(30); go(140, 200 - i * 4 - 4); } crumb(0, 70); go(200, 170); by(60);                                   // 1 keep up, and they open for him like they used to
  stone(60); by(150); wave(0); by(110); wave(0); go(170, 152); crumb(-60, 76); stone(50, 34, 28); by(160); wave(0, 4); by(120);                                                                       // 2 and something to jump, on the way
  for(let i = 0; i < 5; i++){ wave(20, i ? 11 : 0); go(125, 150 - i * 3); } crumb(-40, 66); go(190, 116); by(70); lag += 46;                                                                  // 3 quicker than he is: each a little lower as he gets to it, and the last he has to slide. (Then it waits for him)
  stone(40); by(140); for(let i = 0; i < 3; i++){ wave(0, i ? 8 : 0); by(130); } stone(20, 34, 26); by(130); wave(10); by(180);
  marks.clamp = x + 70; jaw(70, {stop: true}); at = x + 70; lag = 0; by(150); jaws.last = jaws.length;                                                                      // the clamp; and off it, the last row
  for(let i = 0; i < 9; i++){ wave(20, i < 2 ? 0 : 7); go(118, Math.max(24, 112 - i * 10)); if(i === 5) crumb(0, 70); } go(160, 22);
  marks.look = x + 90; go(300, 26); go(420, 30);
  const clear = (X, r) => !jaws.some(j => Math.abs(j.x - X) < r) && !stones.some(s => Math.abs(s[0] - X) < r + 16), along = (every, r, seed) => { const o = []; for(let X = F5.end + 20, i = 0; X < x - 30; X += every * (0.6 + 0.8 * hash2(i, seed)), i++) if(clear(Math.round(X), r)) o.push(Math.round(X)); return o; };
  return {land, jaws, stones, crumbs, marks, end: x, flowers: along(80, 14, 701), rocks: along(310, 28, 702)};
})();

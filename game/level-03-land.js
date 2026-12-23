// ═══ Level 3: its ground (LEVEL_03.md) ═══
// Dusk, the same day, and the same ground carried on again, from level 2's last crest to the lake. level-01.js adds this to its own and builds all three.
// The level itself, what happens on it, is game/level-03.js.
// The rows of jaws. n jaws, gap apart, from x; v: how fast they shut, one after another, in pixels a frame (on foot he runs 1.65; in the boots, up to 2.86);
// lead: frames from Moon's prod to the first of them shutting
const F3_ROWS = [
  {id: 'one', x: 13560, n: 1, gap: 0, v: 1, lead: 60},                      // just the one: what they do
  {id: 'short', x: 13860, n: 4, gap: 62, v: 1.75, lead: 74},                // he can beat this on foot, just: what the rule is
  {id: 'long', x: 14420, n: 10, gap: 60, v: 2.15, lead: 80},                // and not this. They catch him up, and go on without him
  {id: 'lean', x: 15420, n: 10, gap: 84, v: 2.3, lead: 74},                 // the boots on: Barnes leans, so that Moon can reach
  {id: 'leap', x: 16640, n: 8, gap: 88, v: 2.3, lead: 80, skip: [3]},       // with a ditch in it, to be cleared at a run
  {id: 'leaps', x: 17700, n: 11, gap: 88, v: 2.35, lead: 80, skip: [3, 7]}, // with two
  {id: 'last', x: 19060, n: 15, gap: 88, v: 2.5, lead: 84},                 // all the way down to the lake
];
const LK = {SHORE: 20640, Y: 704};                                          // the lake: its edge, and its surface
const F3_W = 21100;                                                         // where the world ends
// a ditch, between two jaws of a row: too wide for a walk's jump, easy for the boots; and he can climb out of it either side
const f3Ditch = (row, i, y) => { const r = F3_ROWS.find(r => r.id === row), m = r.x + i * r.gap; return [[m - 38, y], [m - 24, y + 42], [m + 24, y + 42], [m + 38, y]]; };
const F3 = {
  land: [[13380, 634], [13520, 640], [13700, 640], [13800, 632], [14080, 624], [14200, 600], [14300, 596], [14380, 600], [14700, 612], [15000, 618], [15100, 610], [15240, 584], [15330, 580], [15420, 584],
    [15700, 640], [15900, 652], [16100, 616], [16260, 586], [16400, 576], [16560, 582], [16700, 590], ...f3Ditch('leap', 3, 596), [17080, 600], [17260, 606], [17420, 590], [17560, 584], [17720, 590], ...f3Ditch('leaps', 3, 598), [18140, 606],
    ...f3Ditch('leaps', 7, 602), [18460, 596], [18640, 580], [18800, 560], [18960, 552], [19080, 556], [19400, 606], [19640, 622], [19860, 616], [20120, 654], [20360, 688], [20500, 696], [LK.SHORE, 700], [20720, 716], [20860, 760], [F3_W, 790]],
  boxes: [[14176, 548, 54, 12], [15180, 540, 60, 12], [16290, 540, 56, 12], [16356, 500, 56, 12]],                       // a stone or two, for a crumb
  crumbs: [[13740, 612], [14203, 520], [15210, 512], [16384, 472], [17470, 540], [18880, 508]],                         // six again: his whole tune
  flowers: [13120, 13190, 13250, 13330, 13410, 13470, 13630, 13690, 13770, 14110, 14160, 14260, 14330, 14450, 14510, 14570, 14630, 14690, 14750, 14810, 14870, 14930, 14990, 15050, 15110, 15160, 15260, 15340, 15480, 15630, 15800, 15980, 16150, 16230, 16330, 16440, 16510, 16590, 16770, 17120, 17330, 17400, 17500, 17560, 17630, 17830, 18170, 18420, 18570, 18690, 18780, 18920, 19000, 19200, 19380, 19560, 19740, 19920, 20100, 20290, 20430, 20540],
  rocks: [13290, 13650, 14130, 14290, 15080, 15290, 16200, 16480, 17360, 17590, 18520, 18740, 18990, 20470], snappers: [[13210, 0], [13440, 30], [14350, 60], [15360, 15]], vines: [13360, 13720, 14240, 15140, 16260, 17440, 18620],
};

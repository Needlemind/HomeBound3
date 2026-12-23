// ═══ Level 2: its ground (LEVEL_02.md) ═══
// Level 2 begins where level 1 ends, on the same hilltop, so it's the same ground carried on: level-01.js adds this to its own and builds both.
// The level itself, what happens on it, is game/level-02.js.
const F2_W = 13240;                                                        // where its ground ends, and level 3's begins (level-03-land.js)
// The hollow: one Moon, three doors (LEVEL_02.md: The puzzle). A long rock with a passage under it, a door at each end; a shelf high over the way in; and a last door
const HO = {G: 626, B: 11470, SHELF: [11528, 508, 96, 12], C: 11566, A: 11630, ROCK: [11648, 496, 154, 80, 26, 22], D1: 11662, D2: 11780, D3: 11998};
// The field: a bank of the grass that strikes, too thick to wade and too wide to jump; and the way under it (LEVEL_02.md: The field). Its top, its two
// slabs with the hole between, the floor beneath, the bare island round the hole, and the roots across the way out;
// and the way in: roots across that too, and the ledge its plant is on, back the way he came and too high to see from the ground
const FI = {TOP: 612, FLOOR: 670, A: [12262, 612, 230, 28, 6, 4], B: [12532, 612, 268, 28, 4, 8], HOLE: 12512, BUD: 12468, GATE: 12760, IN: 12266, PERCH: [12022, 440, 64, 12], UP: 12050, END: 12800, W: [12286, 12444], E: [12548, 12792]};
const F2 = {
  // down off the hilltop; a dip, with the tall grass in it; up over a hill and down; a rise, with a door on it; the hollow; a ditch, and the field that strikes; and a last crest
  land: [[8400, 690], [8480, 695], [8580, 692], [8720, 685], [8880, 694], [9020, 690], [9110, 680], [9260, 680],
    [9350, 670], [9470, 630], [9590, 600], [9700, 596], [9820, 610], [9960, 650], [10100, 664], [10240, 642], [10370, 592], [10480, 562], [10600, 556], [10720, 562], [10860, 572], [11020, 570], [11160, 566],
    [11260, 580], [11370, 616], [11440, HO.G], [11860, HO.G], [12110, HO.G], [12176, 622], [12196, FI.FLOOR], [12260, FI.FLOOR], [12808, FI.FLOOR], [12900, 630], [12970, 596], [13020, 586], [13100, 588], [F2_W, 612]],
  doors: [[9160, 680], [10986, 570], [HO.D3 - 16, HO.G]],                  // each shut by roots, in a tall rock
  slabs: [HO.ROCK, FI.A, FI.B], gates: [[HO.D1, HO.G - 50], [HO.D2, HO.G - 50], [FI.GATE, 640, 30], [FI.IN, 640, 30]],       // the long rock, and the roots at either end of its passage; the field's, and the roots under it
  boxes: [[9632, 552, 60, 12], [9716, 510, 74, 12],                        // over the first hill, for a crumb
    [10010, 612, 54, 12], [10088, 570, 90, 12], [10204, 530, 60, 12],      // over the dip after it
    HO.SHELF, [11814, HO.G - 88, 46, 12], [11870, HO.G - 44, 58, 12],      // the hollow: the shelf; and, only from beyond the long rock, the way up onto it
    [12206, 612, 34, 12],                                                  // over the ditch
    [12114, 578, 42, 12], [12050, 532, 44, 12], [12110, 486, 40, 12], FI.PERCH],    // and up, behind him, to the plant that opens the way in. From the ground only the first two show
  // hold: it springs up again, and its door shuts, as soon as Moon gets off; so he has to stay. done: with Barnes past here, he's needed no longer, and comes after him
  buds: [{x: 8444, gate: 3}, {x: 10862, gate: 4, hold: true, done: 11034},
    {x: HO.B, gate: 7, hold: true}, {x: HO.A, gate: 6, hold: true}, {x: HO.C, g: HO.SHELF[1], gate: 5, hold: true, done: 12050, fuse: 44},
    {x: FI.BUD, g: FI.TOP, gate: 8, hold: true, done: 12850, fuse: 44},
    {x: FI.UP, g: FI.PERCH[1], gate: 9, hold: true, done: 12300, under: 636, fuse: 44}],     // (under: he's past it only once he's down there, not up on the bank)
  crumbs: [[9390, 634], [9755, 482], [10236, 500], [10560, 528], [11240, 548], [12420, 654]],     // six again: his whole tune
  flowers: [7850, 7905, 7990, 8075, 8130, 8180, 8420, 8505, 8610, 8665, 8745, 8800, 8850, 8915, 8990, 9050, 9105, 9225, 9300, 9365, 9440, 9540, 9600, 9680, 9790, 9870, 9930, 10020, 10130, 10190, 10290, 10350, 10450, 10520, 10610, 10690, 10780, 10930, 11080, 11150, 11230, 11330, 11420, 11520, 11890, 11985, 12100, 12150, 12860, 12920, 12990],
  rocks: [8150, 8185, 9240, 9420, 9560, 9905, 10060, 10310, 10660, 10760, 11120, 11310, 11990, 12130, 12950],
  snappers: [[9500, 10], [10160, 50], [11200, 30], [12880, 60]], vines: [9290, 9850, 10400, 11290, 11970, 12935],
  // the tall grass: he hid in it, and then, once, it strikes. `at`: where a patch of it wakes, from its near end; `once`: and never again; `roam`: all of it, wherever he is in it
  meadows: [{x0: 8530, x1: 9070, strikes: false, at: []}, {x0: FI.W[0], x1: FI.W[1], strikes: true, at: [], roam: true, top: FI.TOP},
    {x0: 8205, x1: 8405, strikes: true, at: [42], once: true},             // and a small patch, very early, to learn it from: Moon isn't there to warn him
    {x0: FI.E[0], x1: FI.E[1], strikes: true, at: [], roam: true, top: FI.TOP},
    {x0: 12188, x1: 12244, strikes: false, at: []}],                       // and the harmless kind, in the ditch
  spots: [8720, 8975, 8590],                                               // where he hides: always these, in this order
};

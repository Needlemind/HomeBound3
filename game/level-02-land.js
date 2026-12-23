// ═══ Level 2: its ground (LEVEL_02.md) ═══
// Level 2 begins where level 1 ends, on the same hilltop, so it's the same ground carried on: level-01.js adds this to its own and builds both.
// The level itself, what happens on it, is game/level-02.js.
const F2_W = 14000;                                                        // where the world ends
const F2 = {
  // down off the hilltop; a hollow, with the tall grass in it; up over a hill and down; the meadow that strikes, on a rise; two more; and a last crest
  land: [[8400, 690], [8480, 695], [8580, 692], [8720, 685], [8880, 694], [9020, 690], [9110, 680], [9260, 680],
    [9350, 670], [9470, 630], [9590, 600], [9700, 596], [9820, 610], [9960, 650], [10100, 664], [10240, 642], [10370, 592], [10480, 562], [10600, 556], [10720, 562], [10860, 572], [11020, 570], [11160, 566], [11260, 572],
    [11380, 598], [11480, 606], [11620, 600], [11760, 592], [11900, 600], [12020, 628], [12130, 640], [12320, 642], [12500, 640], [12600, 634], [12700, 630], [12860, 630],
    [12970, 622], [13080, 612], [13210, 606], [13340, 600], [13460, 582], [13560, 556], [13680, 550], [13800, 560], [F2_W, 600]],
  doors: [[9160, 680], [12760, 630]],
  boxes: [[9632, 552, 60, 12], [9716, 510, 74, 12],                        // over the first hill, for a crumb
    [10010, 612, 54, 12], [10088, 570, 90, 12], [10204, 530, 60, 12]],     // over the dip after it
  buds: [{x: 8444, gate: 3}, {x: 12360, gate: 4}],
  crumbs: [[9390, 634], [9755, 482], [10236, 500], [10560, 528], [11570, 574], [12660, 606]],     // six again: his whole tune
  flowers: [7850, 7905, 7990, 8075, 8130, 8240, 8330, 8395, 8505, 8610, 8665, 8745, 8800, 8850, 8915, 8990, 9050, 9105, 9225, 9300, 9365, 9440, 9540, 9600, 9680, 9790, 9870, 9930, 10020, 10130, 10190, 10290, 10350, 10450, 10520, 10610, 10690, 11230, 11290, 11340, 11940, 12010, 12080, 12700, 12850, 12930, 12985, 13030, 13510, 13640, 13720],
  rocks: [8210, 8300, 9240, 9420, 9560, 9905, 10060, 10310, 10660, 11310, 11970, 12640, 12880, 13490],
  snappers: [[9500, 10], [10160, 50], [11250, 30], [12060, 5], [13000, 60]], vines: [9290, 9850, 10400, 11330, 12060, 13475],
  // the tall grass: he hid in it, and then it strikes. `at`: where a patch of it wakes, from its near end; `wild`: [x, half as wide], a patch that wakes whenever he's near it
  meadows: [{x0: 8530, x1: 9070, strikes: false, at: []},                  // he's in here
    {x0: 10770, x1: 11180, strikes: true, at: [150]},                      // the first time
    {x0: 11400, x1: 11900, strikes: true, at: [80, 260, 372]},             // one; then two close together
    {x0: 12130, x1: 12600, strikes: true, at: [40], wild: [12360, 58]},    // and one with an eye-plant in the middle of it
    {x0: 13060, x1: 13450, strikes: false, at: []}],                       // and the last does nothing at all
  spots: [8720, 8975, 8590],                                               // where he hides: always these, in this order
};

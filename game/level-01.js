// ═══ Level 1: Kestrel, the rough version (LEVEL_01.md) ═══
// The whole level, start to finish, to be walked and argued with: the ground, the scenes and the pace are what's being
// tried. The art is a stand-in (phase 4), and so is the music, which is the Playground's piece. Nothing here hurts him.
// Scott: "The whole level should be about three things: What happens to Moon, what happens to Barnes, what happens to the
// Player." Moon learns to hide. Barnes loses his ship, then for a minute his son. The player learns to look, and to be looked at.
//   1 landing        the dell. Moon pings, and something answers. The way up climbs beside the ship and over it
//   2 the Kestrel    taken, the moment he's too far off to get back to it, wherever he is
//   3 the trail      slowly: she's gone, but the ground she was dragged through is torn, and he follows it. She isn't seen again till the chase; only
//                    the ground stirring, somewhere ahead. Doors of root have closed across the trail behind her, and each has to be opened
//                    Scott: "look high, Barnes, look low. Look back at where you've been, to find out where to go". A door comes first,
//                    and its eye-plant is never beside it. It never moves; its button's underneath
//                      BACK  on a ledge he's passed. A brown creeper beside it pokes its eye and pushes the button: that's how
//                      HIGH  up out of sight, over the way he came. Barnes pokes, Moon presses
//                      LOW   down a hole he has just jumped over
//   4 the chase      at pace: behind the last door, there she is. He keeps up; the echo calls and she's away; she snags, and he all but has her; it calls again
//   5 the hilltop    he runs out of hill, and sees her a long way off, dragged away (field-end.js). (Moon's first runaway was here till 2026-12-23:
//                    now it's level 2's)

const F1 = newLevel(F7.end, 1690, {x: F7.end - 10, y: -999});                // (no way out to walk to: it ends by itself, field-end.js. The ground past 8,320 is level 2's, past 13,240 level 3's, and from the lake levels 4's and 5's and 6's: level-02-land.js to level-07-land.js)
// the lie of the land: [x, y] points, gently curved between. Scott: "I want the ground to be sloping, no hard square edges". Uphill,
// about 1 in 2 is all he can walk. The one cliff is out of the dell, so he climbs beside the ship: sheer to him, craggy to look at
const F1_LAND = [[0, 590], [130, 632], [290, 640], [560, 640], [560, 492], [640, 480], [860, 401], [930, 400], [1060, 400], [1170, 388], [1290, 398], [1430, 408], [1560, 404], [1690, 394], [1790, 402], [1870, 410],
  [1970, 418], [2080, 410], [2170, 410], [2320, 426], [2470, 410], [2548, 410], [2664, 462], [2776, 462], [2798, 410],
  [2900, 406], [2990, 442], [3064, 414], [3110, 416], [3225, 460], [3400, 460], [3500, 450], [3580, 458], [3710, 440], [3850, 440], [4100, 480], [4225, 500], [4428, 570], [4545, 582], [4764, 660], [4881, 682], [4990, 700],
  [5070, 700], [5230, 652], [5400, 610], [5560, 596], [5700, 600], [5860, 640], [6020, 668], [6200, 660], [6380, 610], [6560, 590], [6720, 600], [6900, 640], [7040, 652], [7220, 628], [7370, 636], [7520, 590], [7680, 536],
  [7790, 510], [7880, 506], [7960, 520], [8080, 570], [8200, 630], [8320, 670], ...F2.land, ...F3.land, ...F4.land, ...F5.land, ...F6.land, ...F7.land];
const F1_CLIFF = 560;
const F1_Y = (() => { const out = new Float32Array(F1.w), R = 14;
  for(let k = 1; k < F1_LAND.length; k++){ const [ax, ay] = F1_LAND[k - 1], [bx, by] = F1_LAND[k];
    for(let x = ax; x < bx; x++){ const t = (x - ax) / (bx - ax); out[x] = Math.round(ay + (by - ay) * (t * 0.5 + t * t * (3 - 2 * t) * 0.5)); } }
  return Int16Array.from(out, (_, x) => { if(x >= F7.X0) return F7.at(x) ?? F7.at(F7.end - 1); let s = 0; const lo = x < F1_CLIFF ? 0 : F1_CLIFF, hi = x < F1_CLIFF ? F1_CLIFF - 1 : F1.w - 1, e = x - F1_CLIFF; for(let d = -R; d <= R; d++) s += out[Math.max(lo, Math.min(hi, x + d))];
    return Math.round(s / (2 * R + 1) + (e >= 0 && e < 13 ? 13 - Math.sqrt(169 - (13 - e) * (13 - e)) : 0)); }); })();   // (every corner rubbed smooth, and the cliff's brow worn round. But level 7's is as it's drawn: level-07-land.js)
const f1y = x => F1_Y[Math.max(0, Math.min(F1.w - 1, Math.round(x)))];
LEVEL = F1;
for(let x = 0, a = 0; x <= F1.w; x++) if(x === F1.w || F1_Y[x] !== F1_Y[a]){ F1.solids.push({x: a, y: F1_Y[a], w: x - a, h: Math.max(F1.h, F1_Y[a] + 200) - F1_Y[a], t: 'g', slope: true}); a = x; }
// what stands on it: rocks, their corners worn round [x, y, w, h, how round on the left, on the right]. A door is a tall one with a
// low opening, shut by roots until its button is pressed
const F1_DOORS = [[2110, 410], [2510, 410], [3790, 440], ...F2.doors];
const F1_ROCKS = [[482, 604, 78, 38, 13, 0],                              // the first step out of the dell, against its bank
  [950, 262, 100, 118, 34, 44],                             // a boulder to crawl under (Down, learnt here)
  [2680, 410, 114, 30, 16, 0],                                             // the roof of a little tunnel, with a crumb in it, level with the bank behind
  [3300, 410, 12, 50, 8, 0], [3308, 410, 74, 30, 0, 16],                   // the bowl's last ledge, a hole under it, open only on its far side
  ...[...F1_DOORS, ...F3.doors, ...F4.doors].map(([x, g], i) => [x - 2, g - 190 + i % 3 * 6, 44, 140 - i % 3 * 6, [20, 14, 24][i % 3], [13, 24, 16][i % 3]]), ...F2.slabs,
  ...F3.slabs, ...F3.stones.map(([x, w, h]) => [x - w / 2, f1y(x) - h, w, h + 12, 12, 14]), ...F6.rocks, ...F7.rocks];
const f1Top = ([x, y, w, , a, b], X) => { const l = X - x, r = x + w - 1 - X, c = (R, e) => e < R ? R - Math.sqrt(R * R - (R - e) * (R - e)) : 0; return Math.round(y + c(a, l) + c(b, r)); };
// (what he stands on is that, but at the lip of a wall no step's more than a pixel, so he can always walk back up onto it. Steeper, the last of the curve caught
// his heel at the edge of level 3's pit, and held him there)
const f1Stand = (k, X) => { let y = f1Top(k, X); if(k[0] > 13380 && k[3] > 60) for(let d = 1; d < 9; d++) for(const q of [X - d, X + d]) if(q >= k[0] && q < k[0] + k[2]) y = Math.min(y, f1Top(k, q) + d); return y; };
for(const k of F1_ROCKS) for(let x = k[0], a = x; x <= k[0] + k[2]; x++) if(x === k[0] + k[2] || f1Stand(k, x) !== f1Stand(k, a)){ const y = f1Stand(k, a); F1.solids.push({x: a, y, w: x - a, h: k[1] + k[3] - y, t: 'g', slope: true}); a = x; }
// and the ledges, which are ledges
const F1_BOX = [
  [418, 570, 66, 12], [290, 532, 118, 12], [434, 494, 100, 12],   // back over the top of it, and out of the dell
  [1546, 345, 70, 12], [1615, 290, 80, 12],                                // over the meadow, for a crumb
  [3120, 360, 160, 14],                                                    // in the bowl
  [1850, 354, 84, 14],                                                     // the first eye-plant's, back from its door
  [2220, 290, 130, 14], [2412, 366, 60, 14], [2364, 328, 40, 12], ...F2.boxes, ...F3.boxes, ...F3.roads, ...F4.boxes, ...F5.boxes, ...F6.boxes, ...F7.boxes, ...F4.roads.map(b => [...b, 'p'])];         // the shelf the second lives on, and the way up to it
for(const b of F1_BOX) b[4] ? F1.solids.push({x: b[0], y: b[1], w: b[2], h: 6, t: 'p'}) : solid(...b);          // ('p': stood on from above, and jumped up through. Ledges are never that: he bangs his head on them)
LEVEL = null;
F1.colliders = [...F1.solids];
F1.spawn = {x: 400, y: 616};
F1.dust = '#8aa860';
F1.pace = {run: RUN_MAX};
F1.footing = 3;                                                             // with less than this of him on an edge, he slips off it (engine/ground.js)
F1.music = [[0, 'dawn', ['trail']], [590, 'trail'], [1980, 'trail2']];

const F1_RUN = [3880, 8320];                                               // the long run: he goes faster the further down he gets
const F1_C = {
  ship: 360, shipG: 640, take: 300, far: true,
  buds: [{x: 1867, g: 354, gate: 0, fuse: 46}, {x: 2286, g: 290, gate: 1}, {x: 3302, g: 460, gate: 2}, ...[...F2.buds, ...F3.buds, ...F4.buds, ...F6.buds.map(b => ({...b, gate: F1_DOORS.length + F2.gates.length + F3.doors.length + F4.doors.length}))].map(b => ({g: f1y(b.x), ...b})), F7.plant],
  gates: [...F1_DOORS.map(([x, g]) => [x + 16, g - 50]), ...F2.gates, ...F3.doors.map(([x, g]) => [x + 16, g - 50]), ...F4.doors.map(([x, g]) => [x + 16, g - 50]), [-900, 0], [F7.door.x, F7.door.y, F7.door.h]].map(([x, y, h = 50]) => ({x, y, h})),
  crumbs: [[318, 516], [1643, 226], [2236, 212], [2760, 450], [3480, 446], [4506, 472], ...F2.crumbs, ...F3.crumbs, ...F4.crumbs, ...F5.crumbs, ...F6.crumbs, ...F7.crumbs].map(([x, y]) => ({x, y})),   // six: his whole tune
  hides: [{x: 3195, g: 360}],                                              // (nobody hides here now: level 2)
  rocks: [{x: 2300, g: 426}, {x: 3064, g: 415}, {x: 3195, g: 360}, {x: 3342, g: 410}, {x: 3510, g: f1y(3510) + 1},
    ...[230, 850, 1255, 1840, 2950, 3950, 4090, 4194, 4319, 4412, 4514, 4646, 4740, 4849, 4943, 5205, 5330, 5470, 5760, 5890, 6165, 6330, 6455, 6600, 6780, 7010, 7120, 7290, 7420, 7610, 7740, ...F2.rocks, ...F3.rocks, ...F4.rocks, ...F5.rocks, ...F6.rocks2, ...F7.rocks2].map((x, i) => ({x, g: f1y(x) + 1, small: i % 3 !== 0}))],
  flowers: [...[205, 262, 436, 474, 610, 880, 1130, 1225, 1805, 1830, 2215, 2360, 2470, 2935, 2965, 3002, 3120, 3150, 3270, 3410, 3450, 3550, 3580, 3700, 3920, 4040, 4147, 4365, 4584, 4693, 4818, 5030, 5085, 5190, 5300, 5450, 5600, 5745, 5880, 6000, 6190, 6330, 6470, 6590, 6780, 6920, 7030, 7130, 7250, 7340, 7450, 7560, ...F2.flowers, ...F3.flowers, ...F4.flowers, ...F5.flowers, ...F6.flowers].map(x => ({x})),
    ...[7650, 7682, 7715, 7738, 7766, 7790].map((x, i) => ({x, late: 24 + (i * 7) % 22}))]
    .map(f => ({g: f1y(f.x), turn: 0, ...f})),
};
const F1K = fieldKit(F1, F1_C), F1_S = F1K.S;
F1_C.seek = [{kind: 'still', bud: F1_C.buds[0], poker: {x: 1891, door: 2060, mates: [1903, 1914, 1927]}}, {kind: 'still', sought: true, bud: F1_C.buds[1]}, {kind: 'still', sought: true, bud: F1_C.buds[2], low: 6}, ...F1_C.buds.slice(3).filter(b => !b.buried).map(bud => ({kind: 'still', bud, sought: bud.g !== f1y(bud.x)}))];
F1_C.ground = f1y; F1_C.tangles = [[772, 782, 793], [3560, 3571]].map(x => ({x, k: 1}));                                    // more of them, at it elsewhere
const F1Q = fieldSeek(F1K, F1_C);
const F1E = fieldEcho(F1K, {from: 4020, runs: [[4600, 5200], [6950, 9999]], snag: 5200, end: 8180, chase: true, ground: f1y, every: 1080, hush: () => F1E.R.on && l1Mid() > 3820 && !F1E.R.broke});
// (where she was dragged before that, and what's come off her: field-trail.js)
// Now and then it stirs again, just ahead of him. Nothing to see
const F1_STIRS = [1130, 2200, 2960, 3420].map(x => ({x, t: 0}));
// the ground the ship throws up behind it as it runs: heaps to jump. Running into one costs him his speed, nothing more
const F1_HEAPS = [4230, 4345, 4460, 4575, 4690, 4805, 4930, 5090, 5230, 5410, 5520, 5575, 5700, 5820, 5930, 6060, 6112, 6250, 6370, 6500, 6640, 6694, 6830, 6950, 7070, 7190, 7310, 7364, 7490].map((x, i) => ({x, h: 13 + i % 3 * 3, k: 0, c: {x: x - 9, y: -999, w: 18, h: 40, t: 'g'}}));
for(const m of F1_HEAPS) F1.colliders.push(m.c);
const F1_GRASS = grSow({x0: 1290, x1: 1760, gy: f1y, strikes: false, at: [370], tell: () => SND.sfx('tell'), push: x => F1E.pull(x)});
const F1_SNAP = [{x: 1230, s: 0}, {x: 2970, s: 40}, {x: 3280, s: 20}, {x: 3850, s: 70}, ...[...F2.snappers, ...F3.snappers].map(([x, s]) => ({x, s}))].map(j => ({...j, g: f1y(j.x)}));    // off the path, breathing
const F1_VINES = [322, 346, 380, 402, 915, 2840, ...F2.vines, ...F3.vines].map(x => ({x, g: f1y(x), k: 0.8, soil: x < 500}));   // twitching; they shrink from him. The first four only once the ship's gone

// while the ship's there, and a moment after, the view holds them both if they'll fit
const f1Hold = () => (F1_S.take < 1 || F1_S.watched > 0) && Math.abs(l1Mid() - F1_C.ship) < 320 && P.y + P.h > 380;
// the controls, one at a time as each is needed, and each stays until he's done it
const f1Teach = () => !F1_S.walked ? (TOUCH ? 'THE ARROWS MOVE HIM' : 'LEFT AND RIGHT TO WALK')
  : !F1_S.jumped && l1Mid() > 455 ? (TOUCH ? 'JUMP TO CLIMB' : 'UP OR SPACE TO JUMP') : !F1_S.crawled && l1Mid() > 890 && l1Mid() < 1045 ? (TOUCH ? 'HOLD ACTION TO CRAWL' : 'HOLD DOWN TO CRAWL')
  : F1_S.beside > 100 ? (TOUCH ? 'ACTION TO POKE IT' : 'DOWN TO POKE IT') : '';                                                            // (only if he's stood there wondering)

function f1Tick(){
  F1_S.run += ((F1E.R.on && l1Mid() > 3900 && F1E.R.x - l1Mid() < 330 && F1E.R.x > l1Mid() - 60 ? 1 : 0) - F1_S.run) * 0.04;
  F1_S.ahead += ((F1E.R.broke && F1E.R.on && F1E.R.x - l1Mid() < 330 ? 1 : 0) - F1_S.ahead) * 0.03;           // (the view goes on ahead a little, to see her go)
  F1E.tick(); F1Q.tick(); F1K.tick(); grTick(F1_GRASS);
  for(const m of F1_HEAPS){ if(m.k < 1 && F1E.R.x > m.x + 62 && (F1E.R.on || F1E.R.gone)){ if(!m.k) burst(m.x, f1y(m.x) - 4, COL.wood[2], 6); m.k = Math.min(1, m.k + 0.08); }
    if(m.k >= 1 && m.c.y < 0 && (P.x + P.w < m.c.x - 1 || P.x > m.c.x + m.c.w + 1 || P.y + P.h < f1y(m.x) - m.h)) m.c.y = f1y(m.x) - m.h; }
  if(F1_S.take >= 1) for(const s of F1_STIRS) if(l1Mid() > s.x && s.t < 80){ if(!s.t++) SND.sfx('drop'); const x = s.x + 60 + s.t * 3.4; if(s.t % (s.x < 2000 ? 6 : s.x < 2900 ? 3 : 2) === 1) burst(x, f1y(x) - 2, COL.wood[2], 2); }
  if(F1_S.take >= 1 && F1_S.watched > 0) F1_S.watched--;
  if(Math.abs(P.x - F1.spawn.x) > 30) F1_S.walked = true; if(!P.grnd && P.vy < -1) F1_S.jumped = true; if(P.crouch && l1Mid() > 960) F1_S.crawled = true;
  const say = f1Teach(); if(say) showToast(say, 20);
  const u = Math.max(0, Math.min(1, (l1Mid() - F1_RUN[0]) / 700)) * (l1Mid() < F1_RUN[1] && !F1_S.two ? 1 : 0);
  F1.pace.run += (RUN_MAX + 0.55 * u - F1.pace.run) * 0.03;
  for(const c of F1_C.tangles){ const near = Math.abs(l1Mid() - c.x[1]) < 44 && Math.abs(P.y + P.h - f1y(c.x[1])) < 60; c.k += ((near ? 0.3 : 1) - c.k) * (near ? 0.2 : 0.02); }
  for(const v of F1_VINES){ const near = Math.abs(l1Mid() - v.x) < 38 && Math.abs(P.y + P.h - v.g) < 60; v.k += ((near ? 0.25 : 0.8) - v.k) * (near ? 0.2 : 0.02); }
  const eye = F1_C.buds[1]; F1_S.beside = !eye.pressed && !F1Q.games[1].down && P.grnd && Math.abs(P.y + P.h - eye.g) < 3 && Math.abs(l1Mid() - eye.x) < 24 ? (F1_S.beside || 0) + 1 : 0;
  const still = P.grnd && Math.abs(P.vx) < 0.05 && !P.crouch; F1_S.idle = still ? (F1_S.idle || 0) + 1 : 0;
}

// the hint arrow: only for a player who has stood still for eight seconds, and never while Moon is missing (listen for him)
const F1_WAY = [[530, 604], [445, 570], [350, 532], [490, 494], [1240, 400], [1890, 354], [2150, 410], [2440, 366], [2286, 290], [2560, 410], [3335, 460], [3815, 440], [7860, 506]];
F1.guide = () => {
  if(F1_S.idle < 480 || F1K.away() || F1Q.games[0].show && F1Q.games[0].show < 260) return null;
  const B = F1_C.buds, m = l1Mid(), y = P.y + P.h;
  const i = m < 560 ? (y > 606 ? 0 : y > 572 ? 1 : y > 534 ? 2 : y > 496 ? 3 : 4) : m < 1200 ? 4 : !B[0].pressed ? 5 : m < 2130 ? 6 : !B[1].pressed ? (y > 370 ? 7 : 8) : m < 2550 ? 9 : !B[2].pressed ? 10 : m < 3800 ? 11 : 12;
  return {x: F1_WAY[i][0], y: F1_WAY[i][1] - 14};
};

// ── drawing ──
function f1Heap(m){                                                         // turf split and thrown up: broken earth, and two slabs of it tipped together (field-ridge.js)
  const torn = rgStrip(1), h0 = m.h * m.k; for(let d = -15; d <= 15; d++){ const x = m.x + d, h = Math.round((h0 - 3) * Math.pow(1 - d * d / 240, 0.7) * (0.8 + hash2(x >> 1, 31) * 0.3)); if(h > 0) ctx.drawImage(torn, x % RG.W, 0, 1, h + 2, x, f1y(x) - h, 1, h + 2); }
  const g = f1y(m.x); rgSlab(m.x + 7, g - h0 * 0.62, 17, 9, 0.75 * m.k); rgSlab(m.x - 6, g - h0 * 0.7, 19, 10, -0.65 * m.k); rgSlab(m.x - 15, f1y(m.x - 15) - 3 * m.k, 11, 6, -0.3 * m.k); }
function f1Snapper(j){                                                      // two jaws on a stalk, opening and closing as if asleep
  const L = PL_LEAF[0], hy = j.g - 16, a = 0.35 + 0.22 * Math.sin((frame + j.s) / 38), f = l1Mid() >= j.x ? 1 : -1;
  ctx.fillStyle = L[0]; ctx.fillRect(j.x, hy, 2, 16); ctx.fillStyle = L[1]; ctx.fillRect(j.x - 3, j.g - 6, 3, 2); ctx.fillRect(j.x + 2, j.g - 9, 3, 2);
  for(const s of [-1, 1]) for(let k = 1; k <= 11; k++){ const cx = j.x + 1 + f * Math.cos(s * a) * k, cy = hy - Math.sin(s * a) * k;
    for(let q = 0; q < (k < 3 ? 2 : 3); q++){ ctx.fillStyle = q ? L[1] : L[2]; ctx.fillRect(Math.round(cx), Math.round(cy + s * q), 1, 1); }
    if(k % 2 && k > 2){ ctx.fillStyle = PL_TIPS[1]; ctx.fillRect(Math.round(cx), Math.round(cy - s), 1, 1); } }
}
function f1Vine(v){
  if(v.soil && F1_S.take < 1) return;
  const h = 24 * v.k; let lx = v.x, ly = v.g;
  for(let i = 1; i <= 9; i++){ const t = i / 9, tw = hash2(frame >> 5, v.x) < 0.2 ? Math.sin(frame * 1.3) * t : 0, nx = v.x + Math.sin(t * 3.4 + v.x) * 4 * t + tw, ny = v.g - h * t;
    ctx.strokeStyle = COL.wood[i & 1 ? 1 : 2]; ctx.lineWidth = i < 5 ? 2 : 1; ctx.beginPath(); ctx.moveTo(lx, ly); ctx.lineTo(nx, ny); ctx.stroke();
    if(i % 3 === 0){ ctx.fillStyle = COL.wood[0]; ctx.fillRect(Math.round(nx) + 1, Math.round(ny), 1, 1); } lx = nx; ly = ny; }
}
// the ground: bright turf, deeper greens, then earth; the same for the rocks and ledges, which are stone below their turf
const F1_TURF = ['#8cc84e', '#5a9a3a', '#3a7a2a', '#2e6a22', '#1e4a18'], F1_EARTH = ['#1a120c', '#2a1e14', '#3c2c1c', '#4c3a26'];
// the dark behind the tunnel, and under the bowl's last ledge; the mouth of each a curve [left, top, right, bottom, how far its mouth curves in: + on the left, - on the right]
const F1_CAVES = [[2684, 414, 2794, 464, 14], [3306, 424, 3380, 460, -12]];

// the first door's a good way from its button, so the view goes to see what's been opened, and comes back. Only that once (and once in level 3)
function f1Glance(){ const b = F1_C.buds.find((b, i) => (!i || b.look && !b.buried) && b.pressed && b.lit && b.lit < b.fuse + 80); if(!b) return null;
  const k = Math.min(1, b.lit / b.fuse, (b.fuse + 80 - b.lit) / 28); return {g: F1_C.gates[b.gate], k: k * k * (3 - 2 * k)}; }

F1.play = {
  start(){ F1K.reset(); F1Q.reset(); F1E.reset(); for(const c of F1_C.crumbs) c.got = false; for(const m of F1_HEAPS){ m.k = 0; m.c.y = -999; } for(const s of F1_STIRS) s.t = 0; F1_S.ahead = F1_S.run = 0; F1.pace.run = RUN_MAX; F1_S.idle = 0; F1_S.watched = 0; F1_S.walked = F1_S.jumped = F1_S.crawled = false; for(const f of F1_C.flowers){ f.seen = 0; f.turn = f.late ? -2.5 : 0; }
    for(const p of F1_GRASS.patches){ p.spent = false; p.t = 0; } for(const v of F1_VINES) v.k = 0.8; },
  tick: f1Tick,
  camX(){ const m = l1Mid(), at = f1Glance(), x0 = m - VW / 2 + (F1.pace.run - RUN_MAX) * 90 + F1_S.ahead * 72;                          // (on the long run he sees further ahead)
    const x = x0 + (at ? (at.g.x - VW / 2 - x0) * at.k : 0);
    return f1Hold() ? Math.max(Math.min(64, m - 30), Math.min(Math.max(F1_C.ship - 98, m - 296), x)) : x; },
  camY(){ const at = f1Glance(), g = f1y(l1Mid()), R = F1E.R, k = F1_S.run,                      // (on the chase it keeps to the ground, not his jumps, and leans to where she is, below him or above)
      y0 = P.y - VH * 0.55 + (g - 26 + Math.max(-48, Math.min(34, (f1y(R.x) - g) / 2)) - P.y) * k, y = y0 + (at ? (at.g.y + at.g.h - VH * 0.6 - y0) * at.k : 0); return f1Hold() ? Math.max(y, Math.min(446, P.y)) : y; },
  drawBackground(cx, cy){ faBackground(cx, cy); ctx.save(); ctx.translate(-cx, -cy); F1E.drawBack(); ctx.restore(); },
  drawWorld(){ F1Q.draw(); F1K.draw(); F1E.draw(); for(const m of F1_HEAPS) if(m.k > 0 && m.x > camX - 30 && m.x < camX + VW + 30) f1Heap(m); for(const j of F1_SNAP) if(j.x > camX - 20 && j.x < camX + VW + 20) f1Snapper(j);
    for(const v of F1_VINES) if(v.x > camX - 20 && v.x < camX + VW + 20) f1Vine(v); grBlades(F1_GRASS, false); },
  drawWorldFront(){ F1K.drawFront(); F1Q.drawFront(); grBlades(F1_GRASS, true); },
};

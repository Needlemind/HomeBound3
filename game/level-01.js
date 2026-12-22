// ═══ Level 1: Field 1, the rough version (LEVEL_01.md) ═══
// The whole level, start to finish, to be walked and argued with: the ground, the scenes and the pace are what's being
// tried. The art is a stand-in (phase 4), and so is the music, which is the Playground's piece. Nothing here hurts him.
// Scott: "The whole level should be about three things: What happens to Moon, what happens to Barnes, what happens to the
// Player." Moon learns to hide. Barnes loses his ship, then for a minute his son. The player learns to look, and to be looked at.
//   1 landing        the dell. Moon pings, and something answers. The way up climbs beside the ship and over it
//   2 the Kestrel    taken, the moment he's too far off to get back to it, wherever he is
//   3 the ridge      it heaves up ahead of him on the hilltop, walks off through the meadow, and goes under
//   4 hide and seek  a bud that peeks over the grass; a bud that won't be caught, so it's his turn to hide
//   5 the runaway    Moon hears the call, and hides, in a bowl of rocks and flowers; a bud that shuts without him
//   6 the chase      the ship comes up again and runs, downhill, throwing up the ground behind it
//   7 the way out    up out of the field, the flowers turning to watch them go; and the echo, further off

const F1 = newLevel(6460, 800, {x: 6390, y: 540});
// the lie of the land: [x, y] points, gently curved between; two at the same x make a cliff
const F1_LAND = [[0, 590], [150, 640], [560, 640], [560, 490], [690, 490], [690, 460], [740, 460], [740, 430], [790, 430], [790, 400], [2060, 400], [2140, 410], [2880, 410], [2880, 460], [3050, 460], [3050, 410],
  [3180, 410], [3340, 460], [3980, 460], [4060, 440], [4240, 440], [4480, 480], [4640, 500], [4900, 570], [5050, 582], [5330, 660], [5480, 682], [5620, 700],
  [5780, 700], [5780, 655], [5860, 655], [5860, 610], [5940, 610], [5940, 565], [6000, 565], [6200, 540], [6460, 540]];
const F1_Y = (() => { const out = new Int16Array(F1.w);
  for(let k = 1; k < F1_LAND.length; k++){ const [ax, ay] = F1_LAND[k - 1], [bx, by] = F1_LAND[k];
    for(let x = ax; x < bx; x++){ const t = (x - ax) / (bx - ax); out[x] = Math.round(ay + (by - ay) * (t * 0.5 + t * t * (3 - 2 * t) * 0.5)); } }
  return out; })();
const f1y = x => F1_Y[Math.max(0, Math.min(F1.w - 1, Math.round(x)))];
LEVEL = F1;
for(let x = 0, a = 0; x <= F1.w; x++) if(x === F1.w || F1_Y[x] !== F1_Y[a]){ F1.solids.push({x: a, y: F1_Y[a], w: x - a, h: F1.h - F1_Y[a], t: 'g', slope: true}); a = x; }
// what stands on it. A door is a tall rock with a low opening, shut by roots until its bud is pressed
const F1_DOORS = [[2380, 410], [2780, 410], [4170, 440]];
const F1_BOX = [
  [495, 604, 65, 36], [418, 570, 66, 12], [290, 532, 118, 12], [434, 494, 100, 12],   // up beside the ship, back over the top of it, and out of the dell
  [960, 270, 80, 110],                                                     // a rock to crawl under (Down, learnt here)
  [1690, 345, 70, 12], [1800, 290, 80, 12],                                // over the meadow, for a crumb
  [2650, 350, 90, 14],                                                     // over the second bud, for another
  [2950, 410, 100, 30],                                                    // the roof of a little tunnel, with one in it
  [3400, 410, 80, 50], [3500, 360, 160, 14], [3680, 410, 80, 50],          // the bowl's ledges
  ...F1_DOORS.map(([x, g]) => [x, g - 190, 40, 140])];
for(const b of F1_BOX) solid(...b);
LEVEL = null;
F1.colliders = [...F1.solids];
F1.spawn = {x: 400, y: 616};
F1.dust = '#8aa860';
F1.pace = {run: RUN_MAX};
F1.music = [[0, 'dawn', ['walk']], [720, 'walk'], [2250, 'water'], [3180, 'walk'], [4215, 'view'], [5700, 'dawn', ['walk']]];

const F1_RUN = [4260, 5600];                                               // the long run: he goes faster the further down he gets
const F1_C = {
  ship: 360, shipG: 640, take: 300, far: true,
  buds: [{x: 2270, g: 410, gate: 0}, {x: 2680, g: 410, gate: 1, runaway: true}, {x: 4115, g: 440, gate: 2}],
  gates: F1_DOORS.map(([x, g]) => ({x: x + 16, y: g - 50, h: 50})),
  runAt: 2850, mouth: {x: 2900, g: 410},
  crumbs: [[318, 516], [1845, 226], [2695, 268], [3030, 450], [3590, 274], [5000, 472]].map(([x, y]) => ({x, y})),   // six: his whole tune. The one in the tunnel he passes with nobody to fetch it
  hides: [{x: 3575, g: 360}],                                              // always the same rock, up on the middle ledge
  rocks: [{x: 2570, g: 410}, {x: 3440, g: 410}, {x: 3575, g: 360}, {x: 3722, g: 410}, {x: 3890, g: 460},
    ...[230, 850, 1255, 2110, 3260, 4330, 4470, 4600, 4760, 4880, 5010, 5180, 5300, 5440, 5560].map((x, i) => ({x, g: f1y(x) + 1, small: i % 3 !== 0}))],
  flowers: [...[205, 262, 436, 474, 610, 880, 1130, 1225, 2075, 2100, 2440, 2470, 2755, 3230, 3290, 3365, 3385, 3500, 3530, 3650, 3790, 3830, 3930, 3960, 4080, 4300, 4420, 4540, 4820, 5100, 5240, 5400].map(x => ({x})),
    ...[5660, 5690, 5725, 5750, 5800, 5835, 5880, 5915, 5960, 5990, 6030, 6075, 6120, 6170, 6215, 6260, 6300].map((x, i) => ({x, late: 24 + (i * 7) % 22}))]
    .map(f => ({g: f1y(f.x), turn: 0, ...f})),
};
const F1K = fieldKit(F1, F1_C), F1_S = F1K.S;
F1_C.seek = [{kind: 'sneak', bud: F1_C.buds[0], spots: [2270, 2185, 2350], grass: [2142, 2372]},
  {kind: 'bait', bud: F1_C.buds[1], at: 2680, rock: F1_C.rocks[0], range: [2452, 2768]}, {kind: 'friend', bud: F1_C.buds[2]}];
const F1Q = fieldSeek(F1K, F1_C);
const F1E = fieldEcho(F1K, {from: 1090, end: 2070, ground: f1y, every: 1080, hush: () => F1K.away() || F1_S.call || F1_S.moon.mode === 'hear' || F1E.R.on && l1Mid() > 4200,
  next: {from: 4400, end: 5590, chase: true}});
// the ground the ship throws up behind it as it runs: heaps to jump. Running into one costs him his speed, nothing more
const F1_HEAPS = [4640, 4770, 4895, 5040, 5165, 5290, 5410].map((x, i) => ({x, h: 13 + i % 3 * 3, k: 0, c: {x: x - 9, y: -999, w: 18, h: 40, t: 'g'}}));
for(const m of F1_HEAPS) F1.colliders.push(m.c);
const F1_GRASS = grSow({x0: 1290, x1: 2030, g: 400, strikes: false, at: [370], tell: () => SND.sfx('tell'), push: x => F1E.pull(x)});
const F1_TALL = grSow({x0: 2142, x1: 2372, g: 410, strikes: false, at: [], push: x => F1E.pull(x)});   // the first bud's, to crawl through
const F1_SNAP = [{x: 1230, s: 0}, {x: 3300, s: 40}, {x: 3660, s: 20}, {x: 4230, s: 70}].map(j => ({...j, g: f1y(j.x)}));    // off the path, breathing
const F1_VINES = [322, 346, 380, 402, 915, 2168, 3110].map(x => ({x, g: f1y(x), k: 0.8, soil: x < 500}));   // twitching; they shrink from him. The first four only once the ship's gone

// while the ship's there, and a moment after, the view holds them both if they'll fit
const f1Hold = () => (F1_S.take < 1 || F1_S.watched > 0) && Math.abs(l1Mid() - F1_C.ship) < 320 && P.y + P.h > 380;
// the controls, one at a time as each is needed, and each stays until he's done it
const f1Teach = () => !F1_S.walked ? (TOUCH ? 'THE ARROWS MOVE HIM' : 'LEFT AND RIGHT TO WALK')
  : !F1_S.jumped && l1Mid() > 455 ? (TOUCH ? 'JUMP TO CLIMB' : 'UP OR SPACE TO JUMP') : !F1_S.crawled && l1Mid() > 890 && l1Mid() < 1045 ? 'HOLD DOWN TO CRAWL' : '';

function f1Tick(){
  F1E.tick(); F1Q.tick(); F1K.tick(); grTick(F1_GRASS); grTick(F1_TALL);
  for(const m of F1_HEAPS){ if(m.k < 1 && F1E.R.x > m.x + 62 && (F1E.R.on || F1E.R.gone)){ if(!m.k) burst(m.x, f1y(m.x) - 4, COL.wood[2], 6); m.k = Math.min(1, m.k + 0.08); }
    if(m.k >= 1 && m.c.y < 0 && (P.x + P.w < m.c.x - 1 || P.x > m.c.x + m.c.w + 1 || P.y + P.h < f1y(m.x) - m.h)) m.c.y = f1y(m.x) - m.h; }
  if(!F1_S.last && l1Mid() > 6130){ F1_S.last = true; F1E.call(); }                                       // and it calls once more, further off
  if(F1_S.take >= 1 && F1_S.watched > 0) F1_S.watched--;
  if(Math.abs(P.x - F1.spawn.x) > 30) F1_S.walked = true; if(!P.grnd && P.vy < -1) F1_S.jumped = true; if(P.crouch && l1Mid() > 960) F1_S.crawled = true;
  const say = f1Teach(); if(say) showToast(say, 20);
  const u = Math.max(0, Math.min(1, (l1Mid() - F1_RUN[0]) / 700)) * (l1Mid() < F1_RUN[1] ? 1 : 0);
  F1.pace.run += (RUN_MAX + 0.55 * u - F1.pace.run) * 0.03;
  for(const v of F1_VINES){ const near = Math.abs(l1Mid() - v.x) < 38 && Math.abs(P.y + P.h - v.g) < 60; v.k += ((near ? 0.25 : 0.8) - v.k) * (near ? 0.2 : 0.02); }
  const still = P.grnd && Math.abs(P.vx) < 0.05 && !P.crouch; F1_S.idle = still ? (F1_S.idle || 0) + 1 : 0;
}

// the hint arrow: only for a player who has stood still for eight seconds, and never while Moon is missing (listen for him)
const F1_WAY = [[530, 604], [445, 570], [350, 532], [490, 494], [1240, 400], [2270, 410], [2400, 410], [2570, 410], [2800, 410], [4115, 440], [4190, 440], [6390, 540]];
F1.guide = () => {
  if(F1_S.idle < 480 || F1K.away()) return null;
  const B = F1_C.buds, m = l1Mid(), y = P.y + P.h;
  const i = m < 560 ? (y > 606 ? 0 : y > 572 ? 1 : y > 534 ? 2 : y > 496 ? 3 : 4) : m < 1200 ? 4 : !B[0].pressed ? 5 : m < 2420 ? 6 : !B[1].pressed ? 7 : m < 2820 ? 8 : !B[2].pressed ? 9 : m < 4210 ? 10 : 11;
  return {x: F1_WAY[i][0], y: F1_WAY[i][1] - 14};
};

// ── drawing ──
function f1Heap(m){                                                         // turf split and thrown up, earth inside
  for(let d = -13; d <= 13; d++){ const x = m.x + d, g = f1y(x), h = m.h * m.k * Math.pow(1 - d * d / 180, 0.4) * (0.86 + hash2(x, 31) * 0.2);
    for(let y = Math.round(g - h); y <= g; y++){ ctx.fillStyle = y < g - h + 3 && hash2(x >> 2, 7) < 0.6 ? F1_TURF[y < g - h + 1 ? 0 : 2] : F1_EARTH[1 + (hash2(x, y) * 3 | 0)]; ctx.fillRect(x, y, 1, 1); } }
}
function f1Snapper(j){                                                      // two jaws on a stalk, opening and closing as if asleep
  const L = PL_LEAF[0], hy = j.g - 16, a = 0.35 + 0.22 * Math.sin((frame + j.s) / 38), f = l1Mid() >= j.x ? 1 : -1;
  ctx.fillStyle = L[0]; ctx.fillRect(j.x, hy, 2, 16); ctx.fillStyle = L[1]; ctx.fillRect(j.x - 3, j.g - 6, 3, 2); ctx.fillRect(j.x + 2, j.g - 9, 3, 2);
  for(const s of [-1, 1]) for(let k = 1; k <= 11; k++){ const cx = j.x + 1 + f * Math.cos(s * a) * k, cy = hy - Math.sin(s * a) * k;
    for(let q = 0; q < (k < 3 ? 2 : 3); q++){ ctx.fillStyle = q ? L[1] : L[2]; ctx.fillRect(Math.round(cx), Math.round(cy + s * q), 1, 1); }
    if(k % 2 && k > 2){ ctx.fillStyle = '#e8e0c0'; ctx.fillRect(Math.round(cx), Math.round(cy - s), 1, 1); } }
}
function f1Vine(v){
  if(v.soil && F1_S.take < 1) return;
  const h = 24 * v.k; let lx = v.x, ly = v.g;
  for(let i = 1; i <= 9; i++){ const t = i / 9, tw = hash2(frame >> 5, v.x) < 0.2 ? Math.sin(frame * 1.3) * t : 0, nx = v.x + Math.sin(t * 3.4 + v.x) * 4 * t + tw, ny = v.g - h * t;
    ctx.strokeStyle = COL.wood[i & 1 ? 1 : 2]; ctx.lineWidth = i < 5 ? 2 : 1; ctx.beginPath(); ctx.moveTo(lx, ly); ctx.lineTo(nx, ny); ctx.stroke();
    if(i % 3 === 0){ ctx.fillStyle = COL.wood[0]; ctx.fillRect(Math.round(nx) + 1, Math.round(ny), 1, 1); } lx = nx; ly = ny; }
}
// the ground: bright turf, deeper greens, then earth; the same for the rocks and ledges, which are stone below their turf
const F1_TURF = ['#8cc84e', '#5a9a3a', '#3a7a2a', '#2e6a22', '#1e4a18'], F1_EARTH = ['#1a120c', '#2a1e14', '#3c2c1c', '#4c3a26'], F1_STONE = ['#2a2c30', '#42444a', '#5e6066', '#7c7e80'];
const F1_CAVES = [[2880, 412, 3050, 460]];                                 // the dark behind the tunnel
function f1Paint(T, x0, y0, x1, y1){
  const N = (x, y) => PG_NOISE(x * 0.05, y * 0.05);
  for(const [ax, ay, bx, by] of F1_CAVES) for(let y = Math.max(ay, y0); y < Math.min(by, y1); y++) for(let x = Math.max(ax, x0); x < Math.min(bx, x1); x++)
    T.set(x, y, ramp(['#0c0a0a', '#1a1410', '#281e16'], 0.25 + N(x, y) * 0.5, x, y));
  const turf = (x, y, d) => ramp(F1_TURF, d / 13 + N(x, y) * 0.2, x, y);
  for(let x = x0; x < x1; x++){ const g = F1_Y[x], wallL = x > 0 && Math.min(F1_Y[Math.max(0, x - 1)], F1_Y[Math.max(0, x - 5)]) > g + 8, depth = 9 + hash2(x >> 1, 4) * 6;
    for(let y = Math.max(g, y0); y < y1; y++){ const d = y - g; T.set(x, y, d < depth ? turf(x, y, d) : ramp(F1_EARTH, 0.85 - d / 170 + N(x, y) * 0.35 + (wallL ? 0.15 : 0), x, y)); }
    const tuft = hash2(x, 9) < 0.3 ? 1 + (hash2(x, 11) * 3 | 0) : 0; for(let y = Math.max(g - tuft, y0); y < Math.min(g, y1); y++) T.set(x, y, F1_TURF[1]); }
  for(const [bx, by, bw, bh] of F1_BOX) for(let x = Math.max(bx, x0); x < Math.min(bx + bw, x1); x++){ const depth = 3 + hash2(x >> 1, by) * 4;
    for(let y = Math.max(by, y0); y < Math.min(by + bh, y1); y++){ const d = y - by, e = Math.min(x - bx, bx + bw - 1 - x);
      T.set(x, y, d < depth ? turf(x, y, d) : ramp(F1_STONE, 0.72 - d / 260 + N(x * 1.6, y * 1.6) * 0.4 - (e < 2 ? 0.25 : 0) - (by + bh - y < 3 ? 0.3 : 0), x, y)); } }
}
// the sky and the hills behind, painted once each and slid past at their own speeds
const F1_BG = {};
function f1Hills(pal, base, amp, seed){ const w = 640, h = 150, cv = document.createElement('canvas'); cv.width = w; cv.height = h; const g = cv.getContext('2d'), q = 2 * Math.PI / w;
  for(let x = 0; x < w; x++){ const top = Math.round(base - amp * (0.5 * Math.sin(x * q * 2 + seed) + 0.3 * Math.sin(x * q * 5 + seed * 2) + 0.12 * Math.sin(x * q * 13 + seed)));
    for(let y = top; y < h; y++){ g.fillStyle = y === top ? pal[pal.length - 1] : ramp(pal, 0.9 - (y - top) / 90, x, y); g.fillRect(x, y, 1, 1); } }
  return cv; }
function f1Background(cx, cy){
  if(!F1_BG.sky){ const cv = document.createElement('canvas'); cv.width = VW; cv.height = VH; const g = cv.getContext('2d');
    for(let y = 0; y < VH; y++) for(let x = 0; x < VW; x++){ g.fillStyle = ramp(['#2a5088', '#3a6aa4', '#5a8ec0', '#8ab8d8', '#b8d8e4'], y / 165, x, y); g.fillRect(x, y, 1, 1); }
    F1_BG.sky = cv; F1_BG.far = f1Hills(['#3e6a78', '#4c7c84', '#5c8e8e'], 50, 26, 1); F1_BG.near = f1Hills(['#2a5a3a', '#34683c', '#447c44'], 46, 30, 4); }
  ctx.drawImage(F1_BG.sky, 0, 0);
  const lift = (cy - 420) * 0.12;
  for(const [cv, k, y] of [[F1_BG.far, 0.12, 62], [F1_BG.near, 0.3, 96]]){ const o = -Math.round(((cx * k) % 640 + 640) % 640), yy = Math.round(y - lift * (1 + k));
    ctx.drawImage(cv, o, yy); ctx.drawImage(cv, o + 640, yy); }
}

F1.play = {
  start(){ F1K.reset(); F1Q.reset(); F1E.reset(); for(const c of F1_C.crumbs) c.got = false; for(const m of F1_HEAPS){ m.k = 0; m.c.y = -999; } F1_S.last = false; F1.pace.run = RUN_MAX; F1_S.idle = 0; F1_S.watched = 0; F1_S.walked = F1_S.jumped = F1_S.crawled = false; for(const f of F1_C.flowers){ f.seen = 0; f.turn = f.late ? -2.5 : 0; }
    for(const p of F1_GRASS.patches){ p.spent = false; p.t = 0; } for(const v of F1_VINES) v.k = 0.8; },
  tick: f1Tick,
  camX(){ const m = l1Mid(), x = m - VW / 2 + (F1.pace.run - RUN_MAX) * 90;                          // (on the long run he sees further ahead)
    return f1Hold() ? Math.max(Math.min(64, m - 30), Math.min(Math.max(F1_C.ship - 40, m - 280), x)) : x; },
  camY(){ const y = P.y - VH * 0.55; return f1Hold() ? Math.max(y, Math.min(446, P.y)) : y; },
  drawBackground(cx, cy){ f1Background(cx, cy); ctx.save(); ctx.translate(-cx, -cy); F1E.drawBack(); ctx.restore(); },
  drawWorld(){ F1Q.draw(); F1K.draw(); F1E.draw(); for(const m of F1_HEAPS) if(m.k > 0 && m.x > camX - 30 && m.x < camX + VW + 30) f1Heap(m); for(const j of F1_SNAP) if(j.x > camX - 20 && j.x < camX + VW + 20) f1Snapper(j);
    for(const v of F1_VINES) if(v.x > camX - 20 && v.x < camX + VW + 20) f1Vine(v); grBlades(F1_GRASS, false); grBlades(F1_TALL, false); },
  drawWorldFront(){ F1K.drawFront(); F1Q.drawFront(); grBlades(F1_GRASS, true); grBlades(F1_TALL, true); },
};

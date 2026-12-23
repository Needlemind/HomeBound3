// Level 3, played from start to finish (game/level-03.js, level-03-night.js): the grass, the eye-plant and its door, the snappers' four rules, the one fall, the boots, the run down to the lake, and the night beside it.
// No traps: beside every snapper, on either side, standing still is enough. The pit can't be crossed on foot by any means, and can always be climbed out of.
//   node tests/level03.js        Passing: every line PASS, last line [] (no page errors).
const path = require('path'), fs = require('fs');
const { chromium } = require('playwright');
const OUT = path.join(__dirname, 'out'); fs.mkdirSync(OUT, { recursive: true });
(async () => {
  const b = await chromium.launch(), p = await b.newPage({ viewport: { width: 960, height: 600 } }), errs = []; p.on('pageerror', e => errs.push(String(e.message)));
  await p.addInitScript(() => { window.requestAnimationFrame = () => 0; });
  await p.goto('file://' + path.resolve(__dirname, '..', 'index.html')); await p.waitForTimeout(300);
  const E = f => p.evaluate(f), check = (name, ok, info) => console.log(JSON.stringify({ [name]: ok ? 'PASS' : 'FAIL', ...info }));
  const shot = async name => { await E(() => { ctx.setTransform(3, 0, 0, 3, 0, 0); ctx.globalAlpha = 1; draw(); }); await p.screenshot({ path: path.join(OUT, `l3_${name}.png`) }); };
  await E(() => {
    localStorage.clear(); beginLevel(3); window.T = { heard: [], inside: 0, read: 0 }; const sfx = SND.sfx; SND.sfx = (n, o) => { T.heard.push(n); sfx(n, o); };
    // every frame, everywhere: he's never inside a shut snapper
    const up = update; update = () => { up(); for (const j of L3_JAWS) if (j.shut && P.x + P.w > j.c.x + 1 && P.x < j.c.x + j.c.w - 1 && P.y + P.h > j.g - 140) T.inside++; };
    window.run = (keys, n) => { for (let t = 0; t < n; t++){ for (const k in K) K[k] = false; for (const k of keys) K[k] = true; update(); } };
    window.put = (x, boots) => { beginLevel(3); const S = F1_S; S.three = L3.FREE + 5; S.boots = S.flew = !!boots; for (const j of L3_JAWS) if (j.stop && j.x < x) S.awake.add(j.sec).add(j.sec + 1); P.x = x - 5; P.y = f1y(x) - 24; run([], 3); };
    // someone playing: one way, jumping what's in the way as it comes, and waiting when he's stopped. `miss`: now and then he doesn't jump
    window.keysFor = (d, miss) => { const m0 = l1Mid(), pq = F3.pit; if (d > 0 && l3InPit()) window.backUp = true; if (d < 0 || m0 < pq.x - 300 || m0 > pq.x + pq.w) window.backUp = false; if (window.backUp && (m0 < pq.x || P.y + P.h <= pq.y + 4)) return ['ArrowLeft'];
      const m = m0, v = Math.abs(P.vx), k = [d > 0 ? 'ArrowRight' : 'ArrowLeft'], q = F3.pit, y = P.y + P.h; let j = !P.grnd && P.vy < 0;
      if (l3InPit() && !F1_S.boots || l3InPit() && P.grnd) return m > q.x + 44 ? ['ArrowLeft'] : m < q.x + 34 ? ['ArrowRight'] : ['ArrowLeft', 'ArrowUp'];
      if (m > q.x && m < q.x + q.w && y > q.y + 4) return P.grnd || P.vy < 0 ? ['ArrowLeft', 'ArrowUp'] : ['ArrowLeft'];
      if (!miss && P.grnd){ for (const [x, w] of F3.stones){ const e = (x - d * w / 2 - m) * d; if (e > 0 && e < 12 + v * 7) j = true; }
        for (const [a, b] of [...F3.ditches, [q.x, q.x + q.w]]){ const e = ((d > 0 ? a : b) - m) * d; if (e > -4 && e < 5 + v * 2) j = true; if (m > a && m < b && P.vx === 0) j = true; if (m > a + 10 && m < b - 4 && a !== q.x) j = true; } }
      if (!miss && P.grnd) for (const g of L3G) for (const p of g.patches) if (!g.roam && p.t > 28 && p.t < 44 && m > p.a - 30 && m < p.b) j = true;
      if (miss && P.grnd && P.vx === 0 && !L3_JAWS.some(z => z.shut && Math.abs(z.x - m) < 40)) j = true;
      if (j) k.push('ArrowUp'); return k; };
    window.play = (x, o = {}) => { const d = x > l1Mid() ? 1 : -1; let t = 0, r = 7; for (; t < (o.max || 6000) && (x - l1Mid()) * d > 0 && !gameover && !(o.until && o.until()); t++){ if (t % 40 === 0) r = r * 16807 % 2147483647; run(keysFor(d, o.miss && r % 3 === 0), 1); if (o.each) o.each(); } return { there: (x - l1Mid()) * d <= 0, t }; };
    window.L3G = F2_GRASS.filter(m => m.x0 > 13380);
    // up onto a place (x, y), from the ground below it: run at it, and jump
    window.climb = (x, y, jumpAt, max = 200) => { let t = 0, hop = 0; for (; t < max && !(P.grnd && Math.abs(P.y + P.h - y) < 2 && Math.abs(l1Mid() - x) < 60); t++){ const d = x - l1Mid(); if (P.grnd && Math.abs(d) < jumpAt) hop = 30; run([Math.abs(d) > 3 ? d > 0 ? 'ArrowRight' : 'ArrowLeft' : 'x', ...(hop-- > 0 ? ['ArrowUp'] : [])], 1); } return t < max; };
    // the eye-plant: up the ledges behind him, over the grass that's across the way to it, and press it; then down, to the door
    window.eye = () => { const q = F3.perch, g = L3G.find(m => m.roam), b = L3_EYE, r = {}, [A, B] = F3.boxes; play(A[0] + 20, { max: 3000 }); run([], 20); r.on1 = climb(A[0] + 22, A[1], 40) || play(A[0] - 40, {max: 300}) && climb(A[0] + 22, A[1], 40); r.on2 = climb(B[0] + 20, B[1], 46); r.on3 = climb(q[0] + 30, q[1], 60); run([], 20);
      for (let i = 0; i < 300 && l1Mid() < b.x - 3; i++) run(['ArrowRight', ...(P.grnd && l1Mid() > g.x0 - 12 && l1Mid() < g.x1 || !P.grnd && P.vy < 0 ? ['ArrowUp'] : [])], 1); r.over = Math.abs(P.y + P.h - q[1]) < 2; r.hits = F1_S.hits; run([], 10); run(['ArrowDown'], 1); run(['ArrowDown'], 120); r.pressed = b.pressed; run([], 60); return r; };
    // the whole of it, from wherever he is
    window.whole = o => { if (!L3_EYE.pressed && l1Mid() < F3.marks.door){ let t0 = F1_S.three; eye(); if (o.each) for (; t0 < F1_S.three; t0++) o.each(1); } return play(LK.SHORE - 40, o); };
  });
  const open = await E(() => { const r = {}; let cards = 0; const c = frCard; frCard = t => { cards++; c(t); }; for (let i = 0; i < L3.FREE - 2; i++){ run(['ArrowRight'], 1); draw(); } frCard = c; r.cards = cards; r.held = Math.abs(l1Mid() - L3.X) < 1; r.name = FR_CARD.name; r.light = faLight().name; r.back = !play(12950, { max: 200 }).there; return r; });
  check('opening', open.cards > 60 && open.held && open.name === 'BOOTS' && open.light === 'DUSK' && open.back, open);
  // the first half: his own patch of it strikes, and can be jumped; the door's shut till its plant's pressed; the grass on the ledge is over the way to it, can be
  // jumped, never knocks him off, and never touches him beside it
  const grass = await E(() => { const S = F1_S, r = {}, g = L3G[0], q = F3.perch, k = L3G.find(m => m.roam), D = F3.doors[0][0]; put(g.x0 - 40); const n0 = S.hits; run(['ArrowRight'], 330); r.hit = S.hits - n0; put(g.x0 - 40); const n1 = S.hits; r.past = play(g.x1 + 20, { max: 900 }).there; r.clean = S.hits === n1;
    put(D - 60); play(D + 60, { max: 300 }); r.shut = l1Mid() < D + 16; put(F3.marks.eye - 60); r.eye = eye(); r.jumped = S.hits; for (let i = 0; i < 90; i++) run([], 1); r.door = play(D + 90, { max: 900 }).there;
    const on = x => { put(F3.marks.eye - 60); P.x = x - 5; P.y = q[1] - 24; run([], 3); }; r.off = 0; r.struck = 0; for (let i = 0; i < 12; i++){ on(k.x0 - 30 - i * 3); const n = S.hits; run(['ArrowRight'], 40 + i * 2); run([], 60); r.struck += S.hits - n; if (P.y + P.h > q[1] + 4 && l1Mid() < q[0] + q[2]) r.off++; }
    r.beside = 0; for (const x of [k.x0 - 10, k.x1 + 10]){ on(x); const n = S.hits; run([], 200); r.beside += S.hits - n; } return r; });
  check('grassAndDoor', grass.hit === 1 && grass.past && grass.clean && grass.shut && grass.eye.pressed && grass.jumped === 0 && grass.door && grass.struck > 5 && grass.off === 0 && grass.beside === 0, grass);
  // the first: shut, whatever he does, until he stands still; then Moon taps it. And from its other side as well
  const first = await E(() => { const r = {}, j = L3_JAWS[0], S = F1_S; put(j.x - 120); play(j.x - 26, { max: 500 }); let shut = true; for (let i = 0; i < 90; i++){ run([i % 24 < 12 ? 'ArrowRight' : 'ArrowLeft', i % 40 < 9 ? 'ArrowUp' : 'x'], 1); shut = shut && j.shut; } r.shut = shut; r.taps0 = S.taps; run([], 60); r.taps = S.taps; r.open = !j.shut; run([], 100); r.waits = !j.shut || j.o > 0; r.on = play(j.x + 40, { max: 300 }).there; run(['ArrowRight'], 14); r.behind = j.shut;
    run(['ArrowLeft'], 3); run([], 90); r.back = play(j.x - 40, { max: 300 }).there; return r; });
  check('moonOpens', first.shut && first.taps0 === 0 && first.taps === 1 && first.open && first.on && first.behind && first.back, first);
  // his tap runs on ahead of them, to the Stop Point; that won't open to anything but its own, however he comes at it
  const travels = await E(() => { const S = F1_S, r = {}, g = L3_JAWS.find(j => j.stop); put(L3_JAWS[0].x - 40); run([], 70); const n = S.taps; r.t = play(g.x - 24, { max: 2500 }).t; r.taps = S.taps - n; r.at = Math.round(g.x - l1Mid()); run(['ArrowLeft'], 40); run(['ArrowRight'], 8); r.shut = g.shut; play(g.x - 20, { max: 200 }); r.still = g.shut; run([], 60); r.opened = !g.shut; r.on = play(g.x + 300, { max: 600 }).there; return r; });
  check('tapTravels', travels.taps === 0 && travels.at < 30 && travels.shut && travels.still && travels.opened && travels.on, travels);
  // they don't respond to Barnes: with Moon off somewhere, nothing he does opens one that hasn't been tapped
  const barnes = await E(() => { put(L3_JAWS[0].x - 60); const j = L3_JAWS[0]; F1_S.moon.mode = 'quiet'; const keep = F1K.moon; F1K.moon = () => {}; let any = 0; for (let i = 0; i < 300; i++){ F1_S.moon.mode = 'quiet'; run([['ArrowRight'], ['ArrowRight', 'ArrowUp'], ['ArrowDown'], [], ['ArrowLeft']][(i / 20 | 0) % 5], 1); if (!j.shut) any++; } F1K.moon = keep; return { any }; });
  check('notBarnes', barnes.any === 0, barnes);
  // no traps: standing still beside any of them, on either side, in the boots or not, with nothing tapped yet, he's let through
  const traps = await E(() => { const bad = []; for (const j of L3_JAWS) for (const s of [-1, 1]){ put(j.x + s * 24, j.x > F3.pit.x); F1_S.awake.clear(); F1_S.lit = 1; P.dir = -s; run([], 58); if (j.shut || !play(j.x - s * 40, { max: 200 }).there) bad.push([j.i, s]); } return { bad, of: L3_JAWS.length }; });
  check('noTraps', traps.bad.length === 0, traps);
  // the pit: on foot, from any run-up and any place to jump, never; and always out again. In the boots, easily
  const pit = await E(() => { const q = F3.pit, r = { foot: 0, out: 0, tries: 0, boots: 0, bt: 0 }; for (const boots of [0, 1]) for (const back of [380, 300]) for (const at of [1, 3, 6, 9]){ put(q.x - back, boots); F1_S.fails = -99; let hop = false; for (let i = 0; i < 400 && l1Mid() < q.x + q.w + 20 && !(l3InPit() && P.grnd); i++){ const e = q.x - P.x; hop = hop || e < at; run(hop && e > -90 ? ['ArrowRight', 'ArrowUp'] : ['ArrowRight'], 1); } const over = l1Mid() > q.x + q.w; if (boots){ r.bt++; if (over) r.boots++; } else { r.tries++; if (over) r.foot++; else if (play(q.x - 60, { max: 600 }).there) r.out++; } }
    // and from the step, or the floor, every way he might try for the other side
    r.cheat = 0; for (let n = 0; n < 60; n++){ put(q.x + 8, 0); F1_S.fails = -99; P.y = q.step[1] - 24; P.x = q.x + n % 6 * 4; P.runT = 90; P.runDir = 1; run([], n % 3 ? 0 : 2); for (let i = 0; i < 140; i++) run(i >= n / 6 && i < 90 ? ['ArrowRight', 'ArrowUp'] : ['ArrowRight'], 1); if (P.x > q.x + q.w - 4 && P.y + P.h < q.y + 6) r.cheat++; } return r; });
  check('thePit', pit.foot === 0 && pit.out === pit.tries && pit.boots === pit.bt && pit.cheat === 0, pit);
  const epic = await E(() => { const S = F1_S, q = F3.pit, r = { cues: [] }; put(q.x - 380); play(q.x + 400, { max: 700, until: () => S.epic || S.down > 0 }); for (let k = 0; k < 90 && !S.epic; k++) run(['ArrowRight'], 1); r.fails = S.fails; r.epic = S.epic > 0; const x = l1Mid(), at = n => { while (S.epic && S.epic < n) run(['ArrowRight', 'Space'], 1); }, cue = () => r.cues.push(F1.musicNow());
    at(EP.BACK - 5); cue(); at(EP.BACK + 5); cue(); r.faces = F1_C.flowers.filter(f => Math.abs(f.x - S.bx) < 260).every(f => Math.sign(f.turn) === (f.x < S.bx + 14 ? 1 : -1)); r.pose = LEVEL.pose(); at(EP.OUT + 5); r.wide = +viewZ().toFixed(2);
    at(EP.LIGHT - 1); r.before = S.boots; cue(); at(EP.LIGHT + 1); r.after = S.boots; cue(); at(EP.IN); r.stars = S.stars > 0.9; at(EP.END - 5); r.gaze = S.moon.mode; r.moved = Math.abs(l1Mid() - x); for (let i = 0; S.epic && i < 50; i++) run([], 1); r.over = !S.epic && !viewWide(); play(q.x - 330, { max: 900 }); r.on = play(q.x + 300, { max: 900 }).there; r.flew = S.flew; r.cue = F1.musicNow(); return r; });
  check('theBoots', epic.fails === 1 && epic.epic && epic.faces && epic.pose === 'sit' && epic.wide === 0.2 && !epic.before && epic.after && epic.stars && epic.gaze === 'gaze' && epic.moved === 0 && epic.over && epic.on && epic.flew && epic.cues.join() === 'still,lure,lure,lure' && epic.cue === 'view', epic);
  // no button: faster the longer he runs; stopping loses it
  const fast = await E(() => { const r = {}; put(F3.marks.free + 40, 1); const v = []; for (let i = 0; i < 480; i++){ run(['ArrowRight'], 1); if (i % 60 === 59) v.push(+P.vx.toFixed(2)); } r.v = v; run([], 12); r.stopped = P.vx; run(['ArrowRight'], 5); r.slow = +P.vx.toFixed(2); return r; });
  check('theRun', fast.v.every((q, i) => !i || q >= fast.v[i - 1]) && fast.v[7] > 3.1 && fast.stopped === 0 && fast.slow < 1.2, fast);
  // every ditch can be climbed out of, either side
  const ditch = await E(() => F3.ditches.map(([a, b]) => { const x = (a + b) / 2, out = []; for (const d of [1, -1]){ put(x, a > F3.pit.x); for (const j of L3_JAWS) F1_S.awake.add(j.sec); for (let t = 0; t < 200 && Math.abs(l1Mid() - x) < 56; t++) run([d > 0 ? 'ArrowRight' : 'ArrowLeft', ...(t % 40 < 20 ? ['ArrowUp'] : [])], 1); out.push(Math.abs(l1Mid() - x) >= 56); } return out.every(q => q); }));
  check('ditches', ditch.every(q => q), { n: ditch.length });
  const lake = await E(() => { const S = F1_S, r = { cues: [], poses: [], modes: [] }; SAVE.set('sawNight', 0); put(LK.SHORE - 420, 1); play(LK.SHORE - 40, { max: 300 }); r.lake = S.lake > 0; const to = n => { while (S.lake < n && !gameover) run(['ArrowRight', 'Space'], 1); draw(); r.cues.push(F1.musicNow()); r.poses.push(LEVEL.pose()); r.modes.push(S.moon.mode); };
    to(NT.SIT - 10); r.dry = l1Mid() < NT_EDGE - 10; r.dark = S.lit < 0.1; const x = l1Mid(), cam = camX; to(NT.LAP + 20); to(NT.HOLD); r.asleep = r.poses[2] === 'doze'; r.night = nightDark(); r.short = S.moon.mode === 'nestle' && Math.abs(S.moon.x - x - 14) < 2; to(NT.LIGHT + 100); r.half = nightDay(); to(NT.DAY + 20); r.light = faLight().name; to(NT.END - 5); r.edge = NT_EDGE - S.moon.x; r.still = Math.abs(l1Mid() - x) < 0.5 && Math.abs(camX - cam) < 12; run([], 10); r.over = win;
    beginLevel(3); r.reset = faLight().name === 'DUSK' && CUR.terrain === F1_TERRAIN && !NT.day; r.seen = !!SAVE.get('sawNight', 0); put(LK.SHORE - 420, 1); play(LK.SHORE - 40, { max: 300 }); while (S.lake < NT.SIT + 60) run([], 1); LEVEL.play.key({ code: 'Space' }); run([], 1); r.skips = S.lake > NT.LIGHT; for (let i = 0; i < 500 && !gameover; i++) run([], 1); r.over2 = win; return r; });
  check('theLake', lake.lake && lake.dry && lake.dark && lake.asleep && lake.night === 1 && lake.short && lake.half > 0 && lake.half < 1 && lake.light === 'MORNING' && lake.edge > 0 && lake.edge < 12 && lake.still && lake.over && lake.reset && lake.seen && lake.skips && lake.over2 && lake.cues.join() === 'under,night,night,dawn,dawn,dawn', lake);
  // straight through: someone good, and someone who keeps missing jumps. How long each part takes, how fast he goes, how often he's stopped
  const LK_AT = await E(() => LK.SHORE - 170), all = await E(() => [false, true].map(miss => { beginLevel(3); const S = F1_S; let t = 0, tb = 0, sum = 0, n = 0, stops = 0, was = 0; const r = whole({ max: 40000, miss, each: () => { t++; if (S.boots && !S.epic && !S.lake && l1Mid() > F3.pit.x + 100){ if (!tb) tb = t; sum += Math.abs(P.vx); n++; if (was > 0.5 && P.vx === 0) stops++; was = P.vx; } } }); return { seconds: Math.round(t / 60), run: Math.round((t - tb) / 60), speed: +(sum / n).toFixed(2), stops, taps: S.taps, win, fails: S.fails, got: S.got, at: Math.round(l1Mid()) }; }));
  check('straightThrough', all.every(q => q.at > LK_AT && q.fails === 1 && q.taps < 30) && all[1].stops > all[0].stops, { all });
  const wild = await E(() => { let seed = 7; const rnd = () => (seed = seed * 16807 % 2147483647) / 2147483647; put(F3.marks.free, 1); for (let i = 0; i < 500; i++) run([rnd() < 0.6 ? 'ArrowRight' : 'ArrowLeft', ...(rnd() < 0.3 ? ['ArrowUp'] : []), ...(rnd() < 0.1 ? ['ArrowDown'] : [])], 5 + rnd() * 40 | 0); return { inside: T.inside, y: P.y < f1y(l1Mid()) + 2 }; });
  check('neverOnHim', wild.inside === 0 && wild.y, wild);
  const other = await E(() => { const r = {}; beginLevel(2); r.two = F1_S.three === 0 && L3.wall.y < 0 && L3_JAWS.every(j => j.c.y < 0); r.pace = F1.pace.run === RUN_MAX; beginLevel(1); r.one = F1_S.three === 0 && F1_S.stars === 0; return r; });
  check('othersUntouched', other.two && other.pace && other.one, other);
  console.log(JSON.stringify(errs)); await b.close();
})();

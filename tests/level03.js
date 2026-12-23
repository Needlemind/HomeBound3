// Level 3, played from start to finish (game/level-03.js): one jaw, a row he can beat, a row he can't, the boots, and the same row again; then the rest, to the lake.
// The long row can't be beaten on foot by anyone; every row can be in the boots, even from a standing start. Nothing ever shuts on him, and there's nowhere to be stuck.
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
    localStorage.clear(); beginLevel(3); window.T = { heard: [], inside: 0 }; const sfx = SND.sfx; SND.sfx = (n, o) => { T.heard.push(n); sfx(n, o); };
    // every frame, everywhere: he's never inside a shut jaw
    const up = update; update = () => { up(); for (const r of L3_ROWS) for (const j of r.jaws) if (j.shut && P.x + P.w > j.c.x + 1 && P.x < j.c.x + j.c.w - 1) T.inside++; };
    window.run = (keys, n) => { for (let t = 0; t < n; t++){ for (const k in K) K[k] = false; for (const k of keys) K[k] = true; update(); } };
    window.go = (x, o = {}) => { const d = x > l1Mid() ? 1 : -1; let t = 0; for (; t < (o.max || 900) && (x - l1Mid()) * d > 0 && !gameover; t++){ const k = [d > 0 ? 'ArrowRight' : 'ArrowLeft']; if ((o.jumps || []).some(j => (l1Mid() - j) * d > -3 && (l1Mid() - j) * d < 6) || !P.grnd && P.vy < 0) k.push('ArrowUp'); run(k, 1); } return (x - l1Mid()) * d <= 0; };
    window.put = (x, boots) => { beginLevel(3); const S = F1_S; S.three = L3.FREE + 5; S.boots = S.flew = !!boots; for (const r of L3_ROWS) if (l3End(r).x < x) r.won = true; P.x = x - 5; P.y = f1y(x) - 24; run([], 3); };
    window.jumps = r => (r.skip || []).map(i => r.x + i * r.gap - 46);
    window.row = (id, back, boots, hop) => { const r = l3Row(id), e = l3End(r); put(r.x - back, boots); const js = jumps(r); let t = 0; for (; t < 1500 && l1Mid() < e.x + 24 && r.s !== 'shut'; t++){ const m = l1Mid(), k = ['ArrowRight']; if (js.some(q => m > q - 3 && m < q + 6) || !P.grnd && P.vy < 0 || hop && P.grnd && t % 50 < 3) k.push('ArrowUp'); run(k, 1); } return { won: r.won, past: r.jaws.filter(j => j.x < l1Mid()).length, of: r.jaws.length }; };
  });
  const open = await E(() => { const r = {}; let cards = 0; const c = frCard; frCard = t => { cards++; c(t); }; for (let i = 0; i < L3.FREE - 2; i++){ run(['ArrowRight'], 1); draw(); } frCard = c; r.cards = cards; r.held = Math.abs(l1Mid() - L3.X) < 1; r.name = FR_CARD.name; r.light = faLight().name; r.back = !go(12950, { max: 200 }); return r; });
  check('opening', open.cards > 60 && open.held && open.name === 'BOOTS' && open.light === 'DUSK' && open.back, open);
  // one jaw: Moon prods it, it shuts in front of them, Barnes's hand goes out; then it opens, and they go through
  const one = await E(() => { const r = { arm: 0 }, S = F1_S, q = l3Row('one'); go(13511); let shut = 0; for (let i = 0; i < 260; i++){ run(['ArrowRight'], 1); if (S.moon.mode === 'prod') r.prod = true; if (q.jaws[0].shut) shut++; r.arm = Math.max(r.arm, S.arm); } r.shut = shut > 20; r.on = go(13700); r.again = q.won; return r; });
  check('oneJaw', one.prod && one.shut && one.arm === 1 && one.on && one.again, one);
  const short = await E(() => { const a = [50, 70, 200].map(b => row('short', b)); put(13740); run([], 5); go(13870); run([], 60); const r = l3Row('short'); run([], 200); const out = { a, stood: r.lost, fails: F1_S.fails }; out.back = go(13780); run([], 60); out.calm = r.s === 'calm' && r.jaws.every(j => !j.shut); out.then = go(14100); return out; });
  check('shortRow', short.a.every(q => q.won) && short.stood && short.fails === 0 && short.back && short.calm && short.then, short);
  const long = await E(() => [[50], [70], [120], [250], [400], [250, 0, 1], [90, 0, 1]].map(a => row('long', ...a)));
  check('longRow', long.every(q => !q.won && q.past >= 4 && q.past < q.of), { past: long.map(q => q.past).join(), of: 10 });
  // three times shut out, and each time he can walk back; never through. Then it comes, whatever he's doing
  const fail = await E(() => { const S = F1_S, r = { backs: 0, through: 0, cue: [] }; put(14340); for (let i = 0; i < 3; i++){ go(15000, { max: 420 }); if (l1Mid() > l3End(l3Row('long')).x) r.through++; if (i < 2 && go(14340)) r.backs++; run([], 40); } r.fails = S.fails; for (let i = 0; i < 300 && !S.epic; i++) run(['ArrowRight'], 1); r.epic = S.epic > 0; return r; });
  check('tryFail', fail.fails === 3 && fail.backs === 2 && !fail.through && fail.epic, fail);
  const epic = await E(() => { const S = F1_S, r = { cues: [] }, x = l1Mid(), at = n => { while (S.epic && S.epic < n) run(['ArrowRight', 'Space'], 1); }; const cue = () => r.cues.push(F1.musicNow());
    at(EP.BACK + 5); cue(); r.faces = F1_C.flowers.filter(f => Math.abs(f.x - S.bx) < 200).every(f => Math.sign(f.turn) === (f.x < S.bx + 14 ? 1 : -1)); const o = l3Row('long').jaws.map(j => j.o); run([], 20); r.stopped = l3Row('long').jaws.every((j, i) => j.o === o[i] && !j.shut); r.pose = LEVEL.pose();
    at(EP.LIGHT - 1); r.before = S.boots; cue(); at(EP.LIGHT + 1); r.after = S.boots; cue(); at(EP.IN); r.stars = S.stars > 0.9; at(EP.END - 5); r.gaze = S.moon.mode; r.moved = Math.abs(l1Mid() - x); for (let i = 0; S.epic && i < 50; i++) run([], 1); r.over = !S.epic; return r; });
  check('theBoots', epic.faces && epic.stopped && epic.pose === 'sit' && !epic.before && epic.after && epic.stars && epic.gaze === 'gaze' && epic.moved === 0 && epic.over && epic.cues.join() === 'still,still,given', epic);
  // the ones ahead are still shut, so it has to be the same row, from the same place; the way back is where he finds out what they do. Stopping loses it
  const run2 = await E(() => { const S = F1_S, r = {}; r.no = !go(15000, { max: 200 }); r.back = go(14340); r.fast = +Math.abs(P.vx).toFixed(2); r.cue = F1.musicNow(); run([], 12); r.stopped = P.vx; run(['ArrowRight'], 5); r.slow = +P.vx.toFixed(2); r.won = go(15040) && l3Row('long').won; return r; });
  check('theRun', run2.no && run2.back && run2.fast > 2.7 && run2.cue === 'view' && run2.stopped === 0 && run2.slow < 1.2 && run2.won, run2);
  const lean = await E(() => { const S = F1_S, r = {}; go(15340); let bow = 0; for (let i = 0; i < 70; i++){ run(['ArrowRight'], 1); if (LEVEL.pose() === 'b_idle') bow++; } r.bow = bow; r.won = go(16250) && l3Row('lean').won; return r; });
  check('together', lean.bow > 25 && lean.won, lean);
  // every row, in the boots: from right in front of it, and with a run; and shut out of it, he can always get back and win it
  const rows = await E(() => ['long', 'lean', 'leap', 'leaps', 'last'].map(id => { const r = l3Row(id), near = row(id, 52, 1).won, far = row(id, 130, 1).won; put(r.x - 60, 1); go(r.x + 10); run([], 720); const lost = r.lost; const js = jumps(r).map(j => j + 92); go(r.x + 200, { max: 200 }); const back = go(r.x - 90, { jumps: js }); run([], 40); const again = go(l3End(r).x + 24, { jumps: jumps(r), max: 1200 }) && r.won; return { id, near, far, lost, back, again }; }));
  check('everyRow', rows.every(r => r.near && r.far && r.lost && r.back && r.again), { rows });
  // down in a ditch, he can get out either side
  const ditch = await E(() => [['leap', 3], ['leaps', 3], ['leaps', 7]].map(([id, i]) => { const q = l3Row(id), x = q.x + i * q.gap; put(x, 1); for (const r of L3_ROWS) r.won = true; const out = []; for (const d of [1, -1]){ P.x = x - 5; P.y = f1y(x) - 24; run([], 5); for (let t = 0; t < 200 && Math.abs(l1Mid() - x) < 60; t++) run([d > 0 ? 'ArrowRight' : 'ArrowLeft', ...(t % 40 < 20 ? ['ArrowUp'] : [])], 1); out.push(Math.abs(l1Mid() - x) >= 60); } return out.join(); }));
  check('ditches', ditch.every(d => d === 'true,true'), { ditch });
  const land = await E(() => { let worst = 0; for (let x = 13300; x < F1.w; x++) worst = Math.max(worst, Math.abs(F1_Y[x] - F1_Y[x - 1])); return { worst, w: F1.w }; });
  check('ground', land.worst <= 4, land);
  const lake = await E(() => { const S = F1_S, r = {}; put(20300, 1); go(20600, { max: 300 }); r.lake = S.lake > 0; for (let i = 0; i < 260; i++) run(['ArrowRight'], 1); r.dry = l1Mid() < LK.SHORE; r.dark = S.lit < 0.1; r.cue = F1.musicNow(); return r; });
  await shot('lake'); lake.over = await E(() => { for (let i = 0; i < 300 && !gameover; i++) run([], 1); return win; });
  check('theLake', lake.lake && lake.dry && lake.dark && lake.cue === 'under' && lake.over, lake);
  // straight through, as someone who's quick would: how long it takes, and what Moon picks up on the way
  const all = await E(() => { beginLevel(3); const S = F1_S; let t = 0, dir = 1; for (; t < 30000 && !gameover; t++){ const m = l1Mid(), lost = L3_ROWS.find(r => r.s === 'shut' && r.lost); dir = lost && lost.t > 45 ? -1 : 1;
      const k = [dir > 0 ? 'ArrowRight' : 'ArrowLeft']; if (dir > 0 && L3_ROWS.some(r => jumps(r).some(q => m > q - 3 && m < q + 6)) || !P.grnd && P.vy < 0) k.push('ArrowUp'); run(k, 1); } return { seconds: Math.round(t / 60), win, fails: S.fails, got: S.got }; });
  check('straightThrough', all.win && all.fails === 3 && all.seconds < 240, all);
  const wild = await E(() => { let seed = 7; const rnd = () => (seed = seed * 16807 % 2147483647) / 2147483647; put(14340, 1); for (let i = 0; i < 700; i++) run([rnd() < 0.6 ? 'ArrowRight' : 'ArrowLeft', ...(rnd() < 0.3 ? ['ArrowUp'] : []), ...(rnd() < 0.1 ? ['ArrowDown'] : [])], 5 + rnd() * 40 | 0); return { inside: T.inside, y: P.y < f1y(l1Mid()) + 2 }; });
  check('neverOnHim', wild.inside === 0 && wild.y, wild);
  const other = await E(() => { const r = {}; beginLevel(2); r.two = F1_S.three === 0 && L3.wall.y < 0 && L3_ROWS.every(q => q.jaws.every(j => j.c.y < 0)); r.pace = F1.pace.run === RUN_MAX; beginLevel(1); r.one = F1_S.three === 0 && F1_S.stars === 0; return r; });
  check('othersUntouched', other.two && other.pace && other.one, other);
  console.log(JSON.stringify(errs)); await b.close();
})();

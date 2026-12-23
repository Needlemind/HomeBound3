// The skim (engine/player.js, LEVEL.skim; game/study-skim.js): does it cross what it should, stop when it should, and never leave him stuck?
//   NODE_PATH=$(npm root -g) node tests/skim.js
const { chromium } = require('playwright'); const path = require('path');
(async () => { const b = await chromium.launch(), p = await b.newPage(), errs = []; p.on('pageerror', e => errs.push(e.message)); await p.addInitScript(() => { window.requestAnimationFrame = () => 0; });
  await p.goto('file://' + path.join(__dirname, '..', 'index.html')); const E = (f, a) => p.evaluate(f, a); let bad = 0; const check = (n, ok, o) => { if (!ok) bad++; console.log(JSON.stringify({ [n]: ok ? 'PASS' : 'FAIL', ...o })); };
  await E(() => { window.run = (k, n) => { for (let i = 0; i < n; i++){ for (const q in K) K[q] = false; for (const q of k) K[q] = true; update(); } };
    window.at = (x, v) => { beginLevel(LEVELS.indexOf(SK_LEVEL)); P.x = x; P.y = skY(x + 5) - P.h - 1; run([], 3); if (v) { P.runT = 400; P.runDir = 1; } };
    // someone playing: down into the water, down the hill, a leap over the log, and a jump when he's stuck in the water
    window.bot = (to, o = {}) => { let f = 0, wet = 0; while (P.x < to && f < 7000 && !gameover){ const k = ['ArrowRight'], m = P.x + 5, d = SK_LOG.x - P.x - P.w; if (!o.dry && (SK_SPANS.some(([a]) => a > m && a - m < 14) || m > 1345 && m < 1640 || P.slide && skY(m + 30) > skY(m))) k.push('ArrowDown'); if (d > 0 && d < 34 || P.wet && Math.abs(P.vx) < 0.1) k.push('ArrowUp'); run(k, 1); f++; if (inLevelWater() && !P.skim) wet++; } return { f, wet, there: P.x >= to }; }; skimGo(); });
  const cross = await E(() => SK_SPANS.map(([a, b], i) => { at(i === 1 ? 1100 : a - 330); if (i === 2) { at(1100); bot(a - 200); } const r = bot(b + 20); return { px: b - a, ...r }; }));
  check('crossings', cross.length === 4 && cross.every(r => r.there && r.wet === 0), { cross });
  const hill = await E(() => { const [a, b] = SK_SPANS[1]; at(a - 330); P.x = a - 7; P.y = skY(a) - 24; P.grnd = false; P.vx = 3.25; P.runT = 400; P.runDir = 1; let far = 0; for (let i = 0; i < 30 && !P.skim; i++) run(['ArrowRight', 'ArrowDown'], 1); while (P.skim) { run(['ArrowRight'], 1); far = P.x - a; } const r = bot(b + 20); return { far: Math.round(far), px: b - a, ...r }; });
  check('hillNeeded', hill.there && hill.wet > 0, hill);                                                // (at running speed alone, he falls short, and wades the rest)
  const dry = await E(() => { at(60); return bot(5000, { dry: true }); }); check('withoutIt', dry.there && dry.wet > 500, dry);
  // the last crossing is deep: stopped out in the middle he floats, to his waist, never under; he can jump from it, and get out either way
  const deep = await E(() => { const r = {}, m = 4300; at(m); P.y = 200; let low = 0; for (let i = 0; i < 400; i++){ run([], 1); low = Math.max(low, P.y + P.h - SK_WATER); if (i === 250) r.rest = Math.round(P.y + P.h - SK_WATER); } r.low = Math.round(low); r.floor = skY(m) - SK_WATER; r.afloat = P.afloat;
    const y = P.y; run(['ArrowUp'], 1); let up = 0; for (let i = 0; i < 60; i++){ run([], 1); up = Math.max(up, y - P.y); } r.jump = Math.round(up); const x = P.x; run(['ArrowRight'], 60); r.moves = P.x - x > 20; return r; });
  check('floats', deep.floor > 40 && deep.low <= 24 && Math.abs(deep.rest - 14) <= 2 && deep.afloat && deep.jump > 12 && deep.moves, deep);
  const out = await E(() => { const bad = []; for (const [a, b] of SK_SPANS) for (let x = a + 12; x < b - 12; x += 23) for (const d of [-1, 1]){ at(x); let t = 0; while (t < 2600 && (d > 0 ? P.x < b + 10 : P.x > a - 16)){ run([d > 0 ? 'ArrowRight' : 'ArrowLeft', ...(t % 40 < 20 && Math.abs(P.vx) < 0.1 ? ['ArrowUp'] : [])], 1); t++; } if (t >= 2600) bad.push([x, d]); } return bad; });
  check('noTraps', out.length === 0, { out: out.slice(0, 5) });
  const feel = await E(() => { const r = {}, [a] = SK_SPANS[0]; at(a - 330); while (!P.skim) run(['ArrowRight', ...(P.x > a - 14 ? ['ArrowDown'] : [])], 1); r.tap = 0; run([], 30); r.tap = P.skim > 0; at(a - 330); while (P.skim < 3) run(['ArrowRight', ...(P.x > a - 14 ? ['ArrowDown'] : [])], 1); const v = P.vx; run(['ArrowLeft'], 12); r.brakes = P.vx < v * 0.7;
    at(a - 330); while (P.skim < 3) run(['ArrowRight', ...(P.x > a - 14 ? ['ArrowDown'] : [])], 1); let top = 0; run(['ArrowUp'], 1); for (let i = 0; i < 40; i++){ run([], 1); top = Math.max(top, SK_WATER - P.y - P.h); } r.leap = Math.round(top);
    at(a - 60); while (P.x < a + 60) run(['ArrowRight', 'ArrowDown'], 1); r.slow = P.skim === 0; const n = LEVELS.length; quitToTitle(); draw(); r.gone = LEVELS.length === n - 1; beginLevel(3); r.three = !LEVEL.skim; return r; });
  check('feel', feel.tap && feel.brakes && feel.leap > 36 && feel.leap < 60 && feel.slow && feel.gone && feel.three, feel);
  console.log(JSON.stringify(errs)); await b.close(); process.exit(bad || errs.length ? 1 : 0); })();

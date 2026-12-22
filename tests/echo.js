// The echo, the ridge and Moon's crumbs (game/study-echo.js, in the Playground): Moon pings and is answered,
// and the field leans towards it; the ship's taken by distance and a ridge sets off, always on or near the screen; Moon
// fetches every crumb by himself and comes back; going past it all misses nothing he needs. Screenshots: tests/out/ec_*.png
//   node tests/echo.js        Passing: every line PASS, last line [] (no page errors).
const path = require('path'), fs = require('fs');
const { chromium } = require('playwright');
const OUT = path.join(__dirname, 'out'); fs.mkdirSync(OUT, { recursive: true });
(async () => {
  const b = await chromium.launch(), p = await b.newPage({ viewport: { width: 960, height: 600 } });
  const errs = []; p.on('pageerror', e => errs.push(String(e.message)));
  await p.addInitScript(() => { window.requestAnimationFrame = () => 0; });
  await p.goto('file://' + path.resolve(__dirname, '..', 'index.html')); await p.waitForTimeout(300);
  const check = (name, ok, info) => console.log(JSON.stringify({ [name]: ok ? 'PASS' : 'FAIL', ...info }));
  const shot = async n => { await p.evaluate(() => { ctx.setTransform(3, 0, 0, 3, 0, 0); ctx.globalAlpha = 1; draw(); }); await p.screenshot({ path: path.join(OUT, `ec_${n}.png`) }); };
  await p.evaluate(() => { localStorage.clear(); beginLevel(0);
    window.T = { heard: [], ahead: 0, off: 0, on: 0, modes: new Set() }; const sfx = SND.sfx; SND.sfx = (n, o) => { if (n !== 'step') T.heard.push(n); sfx(n, o); };
    window.run = (keys, n) => { for (let t = 0; t < n; t++){ for (const k in K) K[k] = false; for (const k of keys) K[k] = true; update(); T.modes.add(ECK.S.moon.mode);
      if (ECE.R.on){ T.on++; if (ECE.R.x > camX + VW + 20 || ECE.R.x < camX - 20) T.off++; } } };
    window.go = (x, jumps = []) => { const d = x > l1Mid() ? 1 : -1; let t = 0, still = 0, last = P.x; for (; t < 900 && (x - l1Mid()) * d > 0; t++){ const k = [d > 0 ? 'ArrowRight' : 'ArrowLeft'];
      if (P.grnd && (still > 3 || jumps.some(j => Math.abs(l1Mid() - j) < 2)) || !P.grnd && P.vy < 0) k.push('ArrowUp'); run(k, 1); still = Math.abs(P.x - last) < 0.05 ? still + 1 : 0; last = P.x; } return t < 900; }; });
  const E = f => p.evaluate(f);
  await E(() => { P.x = LB_EC + 5; P.y = 270; run([], 20); go(EC_X + 30); run([], EC.hail + 45 - ECE.E.clock); }); await shot('1_hail');
  await E(() => { run([], EC.hail + EC.reply + 95 - ECE.E.clock); T.lean = Math.max(...EC_C.flowers.map(f => f.turn)); T.early = ECK.S.take; }); await shot('2_answer');
  await E(() => { T.moonLean = 0; for (let i = 0; i < 90; i++){ run([], 1); T.moonLean = Math.max(T.moonLean, ECK.S.moon.lean); } });
  await E(() => { let i = 0; for (; i < 600 && !ECK.S.take; i++) run(['ArrowRight'], 1); T.takenAt = Math.round(l1Mid() - EC_C.ship); run([], 120); }); await shot('3_taken');
  await E(() => { let i = 0; for (; i < 500 && !(ECE.R.on && ECE.R.x > l1Mid() - 60); i++) run([], 1); }); await shot('4_ridge');
  await E(() => { run([], 150); T.lead = Math.round(ECE.R.x - l1Mid()); }); await shot('5_waits');
  await E(() => { run([], 1); let i = 0; for (; i < 300 && ECK.S.moon.mode !== 'fetch'; i++) run(['ArrowRight'], 1); run([], 14); }); await shot('6_fetch');
  await E(() => { run([], 90); go(EC_X + 700, [EC_X + 632]); go(EC_X + 790, [EC_X + 722]); run([], 160); }); await shot('7_ledge');
  await E(() => { go(EC_X + 975); run([], 130); go(EC_X + 1130, [EC_X + 1078]); run([], 130); T.got = ECK.S.got; T.pack = ECK.S.moon.mode; }); await shot('8_all');
  await E(() => { go(LB_L1 - 20); run([], 60); T.gone = ECE.R.gone; });
  const r = await E(() => ({ ...T, modes: [...T.modes] })), H = r.heard;
  check('echo', H.indexOf('pingMoon') >= 0 && H.indexOf('pingFar') > H.indexOf('pingMoon') && r.lean > 4 && r.moonLean > 2 && r.early === 0, { flowersLean: +r.lean.toFixed(1), moonLeans: +r.moonLean.toFixed(1) });
  check('ridge', r.lead > 40 && r.lead < 170 && r.off < r.on * 0.15 && r.gone === 1, { takenAt: r.takenAt, waitsAhead: r.lead, framesOffScreen: r.off, of: r.on, goesUnder: r.gone });
  check('crumbs', r.got === 4 && r.pack === 'pack' && [1, 2, 3, 4].every(n => H.includes('crumb' + n)), { got: r.got, backOn: r.pack });
  // the other studies' Moon and this one never both show, and R starts it again
  const again = await E(() => { P.x = LB_EC + 200; P.y = 270; run([], 5); PG.play.key({ code: 'KeyR', repeat: false }); run([], 5); return { got: ECK.S.got, ship: ECK.S.take, ridge: ECE.R.on, crumbs: EC_C.crumbs.filter(c => c.got).length }; });
  check('again', !again.got && !again.ship && !again.ridge && !again.crumbs, again);
  console.log(JSON.stringify(errs.slice(0, 5))); await b.close();
})();

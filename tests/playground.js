// The Playground test: loads the game in headless Chromium, drives frames itself, and checks the engine works on
// its own in HOMEBOUND 3: the title draws; each stretch of the Playground does what it says; random play throws
// nothing. Screenshots go to tests/out/ (git ignores it).
//   node tests/playground.js        Passing: every line PASS, last line [] (no page errors).
const path = require('path'), fs = require('fs');
const { chromium } = require('playwright');
const PAGE = 'file://' + path.resolve(__dirname, '..', 'index.html');
const OUT = path.join(__dirname, 'out'); fs.mkdirSync(OUT, { recursive: true });

(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 960, height: 600 } });
  const errs = []; p.on('pageerror', e => errs.push(String(e.message)));
  await p.addInitScript(() => { window.requestAnimationFrame = () => 0; });   // the test drives every frame itself
  await p.goto(PAGE); await p.waitForTimeout(300);
  const shot = async name => { await p.evaluate(() => { ctx.setTransform(3, 0, 0, 3, 0, 0); ctx.globalAlpha = 1; draw(); });
    await p.screenshot({ path: path.join(OUT, `pg_${name}.png`) }); };
  const check = (name, ok, info) => console.log(JSON.stringify({ [name]: ok ? 'PASS' : 'FAIL', ...info }));

  await p.evaluate(() => { for (let i = 0; i < 60; i++) update(); }); await shot('title');
  check('title', await p.evaluate(() => mode === 'title'), {});

  // each stretch, with him put at its start; run(keys, frames) holds keys for that many frames
  const r = await p.evaluate(() => {
    localStorage.clear(); beginLevel(0);
    const run = (keys, n) => { for (let t = 0; t < n; t++){ for (const k in K) K[k] = false; for (const k of keys) K[k] = true; update(); } };
    const put = (x, y) => { P.x = x; P.y = y; P.vx = P.vy = 0; run([], 20); };
    const out = {};
    put(150, 270); run(['ArrowUp'], 1); run([], 50);
    out.ledges = { onLedge: P.grnd && P.y + P.h <= 262 };
    run(['ArrowDown'], 2); run([], 40); out.ledges.droppedThrough = P.y + P.h >= 299;
    put(440, 270); run(['ArrowRight'], 120); out.crawl = { standingStopped: P.x < 470 };
    run(['ArrowDown', 'ArrowRight'], 400); run(['ArrowRight'], 60); out.crawl.crawledThrough = P.x > 630;
    put(722, 270); run(['ArrowDown'], 10); out.hide = { hidden: isHidden() }; run([], 10);
    put(842, 300); run(['ArrowRight'], 60); out.pool = { wet: !!P.wet, y: Math.round(P.y) };
    put(1335, 270); run([], 220); out.view = { taken: VIS.k > 0.5 }; run(['ArrowRight'], 60); out.view.back = VIS.k < 0.5;
    put(PG.exit.x - 160, 270); run(['ArrowRight'], 200); out.wayOn = { won: win };
    return out;
  });
  await shot('end');
  check('ledges', r.ledges.onLedge && r.ledges.droppedThrough, r.ledges);
  check('crawl', r.crawl.standingStopped && r.crawl.crawledThrough, r.crawl);
  check('hide', r.hide.hidden, r.hide);
  check('pool', r.pool.wet, r.pool);
  check('view', r.view.taken && r.view.back, r.view);
  check('wayOn', r.wayOn.won, r.wayOn);

  // random play: nothing thrown, update or draw
  const rnd = await p.evaluate(() => {
    localStorage.clear(); beginLevel(0);
    let s = 777; const R = () => (s = (s * 16807) % 2147483647) / 2147483647; const held = {}; let err = '', maxX = 0;
    for (let t = 0; t < 3600 && !gameover; t++){
      if (t % 18 === 0){ for (const k of ['ArrowLeft', 'ArrowRight', 'Space', 'ArrowDown']) held[k] = false;
        const v = R(); if (v < 0.6) held.ArrowRight = true; else if (v < 0.8) held.ArrowLeft = true;
        if (R() < 0.4) held.Space = true; if (R() < 0.15) held.ArrowDown = true; }
      for (const k in K) K[k] = false; Object.assign(K, held); update(); maxX = Math.max(maxX, P.x);
      if (t % 30 === 0){ try { draw(); } catch (e) { err = e.message; break; } }
    }
    return { frames: frame, maxX: Math.round(maxX), drawError: err };
  });
  await shot('random');
  check('random', !rnd.drawError && errs.length === 0, rnd);
  console.log(JSON.stringify(errs.slice(0, 5)));
  await b.close();
})();

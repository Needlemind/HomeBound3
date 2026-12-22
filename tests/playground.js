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
    put(PG_O + 150, 270); run(['ArrowUp'], 1); run([], 50);
    out.ledges = { onLedge: P.grnd && P.y + P.h <= 262 };
    run(['ArrowDown'], 2); run([], 40); out.ledges.droppedThrough = P.y + P.h >= 299;
    put(PG_O + 440, 270); run(['ArrowRight'], 120); out.crawl = { standingStopped: P.x < PG_O + 470 };
    run(['ArrowDown', 'ArrowRight'], 400); run(['ArrowRight'], 60); out.crawl.crawledThrough = P.x > PG_O + 630;
    put(PG_O + 722, 270); run(['ArrowDown'], 10); out.hide = { hidden: isHidden() }; run([], 10);
    put(PG_O + 842, 300); run(['ArrowRight'], 60); out.pool = { wet: !!P.wet, y: Math.round(P.y) };
    put(PG_O + 1335, 270); run([], 220); out.view = { taken: VIS.k > 0.5 }; run(['ArrowRight'], 60); out.view.back = VIS.k < 0.5;
    // the Garden of Moods (game/lookbook-garden.js): the grab shoves him back and flashes him blue, but never stops him;
    // a fall into its pit is caught by Immortal's root and he's put back on the edge (no traps: Bible Rule #3)
    put(GM_X + 250, 270); let flashAt = null, minAfter = 1e9;
    for (let t = 0; t < 80; t++){ run(['ArrowRight'], 1); if (GM_STATE.flash > 0 && flashAt === null) flashAt = P.x; if (flashAt !== null) minAfter = Math.min(minAfter, P.x); }
    out.grab = { flashed: flashAt !== null, shovedBack: flashAt !== null && minAfter < flashAt - 15 };
    run(['ArrowRight'], 200); out.grab.gotPast = P.x > GM_X + 345;
    put(GM_PIT.x - 20, 270); run(['ArrowRight'], 40); out.fall = { caught: GM_STATE.rescue > 0 };
    run([], 140); out.fall.putBack = P.grnd && P.y + P.h <= 301 && P.x < GM_PIT.x;
    // Level 1's three new things (game/study-level1.js): the Kestrel goes under whether he watches or runs back; a bud needs him
    // crouched beside it, and Moon; the second bud's joy, the two far notes, the runaway; he's found, and the way on opens
    { const Q = out.level1 = {}, heard = [], sfx0 = SND.sfx; SND.sfx = (n, o) => { heard.push(n); sfx0(n, o); }; l1Reset();
      put(L1.top + 25, 158); let t = 0; for (; t < 900 && L1_S.take < 1; t++) run(['ArrowLeft'], 1); Q.tooLate = L1_S.take >= 1 && Math.abs(l1Mid() - L1.ship) > 40; Q.free = t > 0 && P.x < L1.top;
      const [b1, b2, b3] = L1.buds;
      put(b1.x - 14, 270); run([], 60); Q.standing = b1.pressed; run(['ArrowDown'], 50); Q.crouched = b1.pressed; run([], 60);
      run(['ArrowRight'], 100); Q.through = P.x > L1.gates[0].x;
      put(b2.x - 14, 270); run(['ArrowDown'], 60); run([], 400); Q.ranAway = L1_S.moon.mode; Q.call = heard.indexOf('call') > heard.lastIndexOf('moonYes');
      put(b3.x - 14, 270); run(['ArrowDown'], 90); Q.alone = b3.pressed; run([], 5);
      const h = L1_S.hide; put(h.x - 40, h.g - 30); for (let i = 0; i < 200 && !L1_S.found; i++) run(Math.abs(l1Mid() - h.x) > 20 ? ['ArrowRight'] : [], 1); run([], 120); Q.found = L1_S.found && L1_S.moon.mode === 'pack';
      put(b3.x - 14, 270); run(['ArrowDown'], 60); run(['ArrowRight'], 160); Q.wayOn = P.x > L1.gates[2].x; SND.sfx = sfx0; }
    // The grass (game/study-grass.js): level 1's leans and does nothing; level 2's leans the same, then strikes; he always
    // gets through; stopping when it leans, or jumping the snap, avoids it
    { const [m1, m2] = GR.meadows, G = out.grass = {}; let h = 0, told = 0;
      const step = keys => { run(keys, 1); if (GM_STATE.flash === 14) h++; if (GR.meadows.some(m => m.patches.some(p => p.t === 2))) told++; };
      put(m1.x0 - 30, 270); for (let t = 0; t < 400 && P.x < m1.x1 + 10; t++) step(['ArrowRight']);
      G.level1 = { told, hits: h, through: P.x >= m1.x1 };
      put(m2.x0 - 30, 270); h = told = 0; for (let t = 0; t < 900 && P.x < m2.x1; t++) step(['ArrowRight']);
      G.level2 = { told, hits: h, through: P.x >= m2.x1 };
      put(m2.x0 - 30, 270); h = told = 0; for (let t = 0; t < 400 && !told; t++) step(['ArrowRight']);
      for (let t = 0; t < 90; t++) step([]); G.stopped = h;
      put(m2.x0 - 30, 270); h = told = 0; for (let t = 0; t < 400 && !told; t++) step(['ArrowRight']);
      for (let t = 0; t < 26; t++) step(['ArrowRight']); for (let t = 0; t < 30; t++) step(['ArrowRight', 'Space']); G.jumped = h; run([], 200); }
    // Lost Ground (game/study-lost-ground.js): one shove is capped; a shove never takes him off his ledge; the swarm
    // strikes again and again with no window, once with it; a fall into the hollow is lifted back to the last slab
    const hits = n => { let c = 0; for (let t = 0; t < n; t++){ run([], 1); if (GM_STATE.flash === 14) c++; } return c; };
    put(LG_X + 100, 270); LG_S.ruler = null; for (let t = 0; t < 200 && !LG_S.ruler; t++) run(['ArrowRight'], 1);
    out.lost = { shove: LG_S.ruler && Math.round(Math.abs(LG_S.ruler.to - LG_S.ruler.from)) };
    { const at = LG_S.ruler.from, t0 = frame; for (let t = 0; t < 90 && P.x < at + 5; t++) run(['ArrowRight'], 1); out.lost.backIn = frame - t0; }   // (walks straight on, never caught where he was hit)
    put(LG.ledge.x + 6, LG.ledge.top - 30); run([], 200); for (let t = 0; t < 120 && !LG_S.shove; t++) run(['ArrowRight'], 1); run([], 60);
    out.lost.onLedge = P.grnd && P.y + P.h <= LG.ledge.top + 1 && P.x >= LG.ledge.x;
    put(LG.swarms[0].x0 + 30, 270); out.lost.noWindowHits = hits(240); out.lost.heldAtEarned = P.x >= LG_X + 540; run([], 300);
    put(LG.swarms[1].x0 + 30, 270); out.lost.windowHits = hits(240); run([], 300);
    put(LG_X + 1100, 180); run([], 30); run(['ArrowRight'], 45); run([], 30); out.lost.caught = LG_S.rescue > 0;
    run([], 140); out.lost.backOnSlab = P.grnd && P.y + P.h <= 211 && P.x >= LG_X + 1088 && P.x <= LG_X + 1130;
    // Panic (game/lookbook-panic.js): with Moon gone he fogs up and searches; with Moon back it clears
    put(PN.gone + 10, 270); let flips = 0, d = P.dir; for (let t = 0; t < 300; t++){ run([], 1); if (P.dir !== d){ flips++; d = P.dir; } }
    out.panic = { panicked: PN_STATE.panic > 0.9, searched: flips >= 4 };
    put(PN.back + 20, 270); run([], 150); out.panic.calmed = PN_STATE.panic === 0;
    put(PG.exit.x - 160, 270); run(['ArrowRight'], 200); out.wayOn = { won: win };
    return out;
  });
  await shot('end');
  const CAP_SHOVE = 48;
  check('ledges', r.ledges.onLedge && r.ledges.droppedThrough, r.ledges);
  check('crawl', r.crawl.standingStopped && r.crawl.crawledThrough, r.crawl);
  check('hide', r.hide.hidden, r.hide);
  check('pool', r.pool.wet, r.pool);
  check('view', r.view.taken && r.view.back, r.view);
  check('grab', r.grab.flashed && r.grab.shovedBack && r.grab.gotPast, r.grab);
  check('fall', r.fall.caught && r.fall.putBack, r.fall);
  { const q = r.level1; check('level1', q.tooLate && q.free && !q.standing && q.crouched && q.through && q.ranAway === 'hid' && q.call && !q.alone && q.found && q.wayOn, q); }
  { const g = r.grass; check('grass', g.level1.told === 1 && g.level1.hits === 0 && g.level1.through && g.level2.told === 2 && g.level2.hits >= 1 && g.level2.through && g.stopped === 0 && g.jumped === 0, g); }
  check('lostGround', r.lost.shove > 40 && r.lost.backIn < 60 && r.lost.shove <= CAP_SHOVE + 1 && r.lost.onLedge && r.lost.noWindowHits >= 3 && r.lost.heldAtEarned && r.lost.windowHits === 1 && r.lost.caught && r.lost.backOnSlab, r.lost);
  check('panic', r.panic.panicked && r.panic.searched && r.panic.calmed, r.panic);
  check('wayOn', r.wayOn.won, r.wayOn);

  // random play: nothing thrown, update or draw
  const rnd = await p.evaluate(() => {
    localStorage.clear(); beginLevel(0); P.x = LB_GR + 5;   // (past level 1's gates, which random keys can't open)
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

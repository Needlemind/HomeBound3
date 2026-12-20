// Tiled terrain (engine/terrain.js). 1: the Playground in tiles is the same picture as painted whole, at 300 camera
// places (every pixel, so no seams). 2: a level larger than HB2's Lost City (16000×4800: as one canvas 293MB, more
// than an iPhone allows), walked and fallen through by the camera: the tiles kept stay under TILE_KEEP, and no frame
// spends long painting (ahead of the camera, a tile a frame).
//   node tests/terrain.js        Passing: every line PASS, last line [].
const path = require('path');
const { chromium } = require('playwright');
const PAGE = 'file://' + path.resolve(__dirname, '..', 'index.html');
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 960, height: 600 } });
  const errs = []; p.on('pageerror', e => errs.push(String(e.message)));
  await p.addInitScript(() => { window.requestAnimationFrame = () => 0; });
  await p.goto(PAGE); await p.waitForTimeout(300);
  const check = (name, ok, info) => console.log(JSON.stringify({ [name]: ok ? 'PASS' : 'FAIL', ...info }));

  const same = await p.evaluate(() => {
    beginLevel(0); const whole = pgTerrain(PG), TT = tiledTerrain(PG, pgPaint);
    const a = document.createElement('canvas'), b2 = document.createElement('canvas'); a.width = b2.width = VW; a.height = b2.height = VH;
    const ga = a.getContext('2d'), gb = b2.getContext('2d'); let s = 7, bad = 0, n = 0;
    const R = () => (s = (s * 16807) % 2147483647) / 2147483647;
    for (let k = 0; k < 300; k++){
      const cx = Math.floor(R() * (PG.w - VW)), cy = Math.floor(R() * (PG.h - VH)), vh = VH;
      ga.clearRect(0, 0, VW, VH); gb.clearRect(0, 0, VW, VH);
      ga.drawImage(whole, cx, cy, VW, vh, 0, 0, VW, vh);
      const was = ctx; ctx = gb; try { drawTerrainTiles(TT, cx, cy, vh); } finally { ctx = was; }
      const da = ga.getImageData(0, 0, VW, VH).data, db = gb.getImageData(0, 0, VW, VH).data;
      for (let i = 0; i < da.length; i++) if (da[i] !== db[i]){ bad++; break; }
      n++; }
    return { places: n, differ: bad };
  });
  check('same picture', same.differ === 0, same);

  const big = await p.evaluate(() => {
    const L = newLevel(16000, 4800, {x: 15900, y: 4700});
    // ground in bands, with steps and ledges everywhere: painted from the place alone
    const paint = (T, x0, y0, x1, y1) => { for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++){
      const band = (y % 600) > 520 || hash2(x >> 5, y >> 6) > 0.93;
      if (band) T.set(x, y, ramp(['#14223a', '#203456', '#2e4c74'], 0.3 + 0.5 * hash2(x >> 3, y >> 3), x, y)); } };
    const TT = tiledTerrain(L, paint);
    const was = ctx, cv = document.createElement('canvas'); cv.width = VW; cv.height = VH; ctx = cv.getContext('2d');
    const run = (moves) => { let worst = 0, keptMax = 0, t0 = TT.painted;
      for (const [cx, cy] of moves){ const a = performance.now(); frame++;
        drawTerrainTiles(TT, Math.round(cx), Math.round(cy), VH); ctx.getImageData(0, 0, 1, 1);
        worst = Math.max(worst, performance.now() - a); keptMax = Math.max(keptMax, TT.tiles.size); }
      return { frames: moves.length, tilesPainted: TT.painted - t0, mostKept: keptMax, worstFrameMs: +worst.toFixed(1) }; };
    // warm up: the first view, as a level begins
    const a0 = performance.now(); frame++; drawTerrainTiles(TT, 0, 4000, VH); const firstMs = +(performance.now() - a0).toFixed(1);
    const walk = run(Array.from({length: 9000}, (_, i) => [i * 1.6, 4000]));                   // a run across: 1.6px a frame
    const fall = run(Array.from({length: 900}, (_, i) => [8000, Math.max(0, 4500 - i * 5)]));   // a fast climb: 5px a frame
    ctx = was;
    return { firstViewMs: firstMs, walk, fall, keepLimit: TILE_KEEP, mbKept: +(TT.tiles.size * TILE * TILE * 4 / 1048576).toFixed(1),
      wholeCanvasWouldBeMB: Math.round(L.w * L.h * 4 / 1048576) };
  });
  check('big level: memory', big.walk.mostKept <= big.keepLimit && big.fall.mostKept <= big.keepLimit, big);
  check('big level: smooth', big.walk.worstFrameMs < 16.7 && big.fall.worstFrameMs < 16.7, { walk: big.walk.worstFrameMs, fall: big.fall.worstFrameMs });
  console.log(JSON.stringify(errs.slice(0, 5)));
  await b.close();
})();

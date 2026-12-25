// WIDE=1068 (or 1560) before the command plays it on a widescreen (or the widest) view, 356 (or 520) across
// The view drawing back (engine/view.js): in every level, out, played in, and home again. That it's the real level, that nothing outside the drawing
// ever sees the wider numbers, and that he's where the game says he is on screen.
//   node tests/view.js        Passing: every line PASS, last line [] (no page errors).
const path = require('path'), fs = require('fs'), { chromium } = require('playwright'), OUT = path.join(__dirname, 'out'); fs.mkdirSync(OUT, { recursive: true });
(async () => {
  const b = await chromium.launch(), p = await b.newPage({ viewport: { width: +process.env.WIDE || 960, height: 600 } }), errs = []; p.on('pageerror', e => errs.push(String(e.message)));
  await p.addInitScript(() => { window.requestAnimationFrame = () => 0; });
  await p.goto('file://' + path.resolve(__dirname, '..', 'index.html')); await p.waitForTimeout(300);
  const check = (name, ok, info) => console.log(JSON.stringify({ [name]: ok ? 'PASS' : 'FAIL', ...info }));
  await p.evaluate(() => { localStorage.clear(); const er = console.error; window.bad = 0; console.error = (...a) => { bad++; er(...a); };
    window.run = (keys, n) => { for (let t = 0; t < n; t++){ for (const k in K) K[k] = false; for (const k of keys) K[k] = true; update(); } };
    window.show = () => { ctx.setTransform(3, 0, 0, 3, 0, 0); ctx.globalAlpha = 1; draw(); };
    window.hash = () => { const d = ctx.getImageData(0, 0, 960, 600).data; let h = 7; for (let i = 0; i < d.length; i += 97) h = Math.imul(h ^ d[i], 16777619); return h >>> 0; };
    window.put = (n, x) => { beginLevel(n); if (n === 1){ F1_S.take = 1; F1_S.show = 4; } if (n === 2) F1_S.two = 2000; if (n === 3) F1_S.three = 400; run([], 2); P.x = x; if (n) P.y = f1y(x) - 24; run([], 60); }; });
  for (const [n, x, z] of [[0, 300, 0.5], [1, 2700, 0.35], [2, 11300, 0.2], [3, 15200, 0.2]]){
    const r = await p.evaluate(([n, x, z]) => { const r = {}; put(n, x); show(); const h0 = hash(); r.same = (show(), hash() === h0);
      let leak = 0, off = 0, zs = [], him = null; const dp = drawPlayer; drawPlayer = () => { const m = ctx.getTransform(); him = [m.a * (P.x + 5) + m.e, m.d * (P.y + 12) + m.f, viewNow]; dp(); };
      const step = keys => { run(keys, 1); const c0 = [camX, camY]; show(); if (VW !== VIEW_W || VH !== 200 || camX !== c0[0] || camY !== c0[1] || ctx.canvas !== c) leak++; const v = him[2]; if (v){ const k = VIEW_W / (v.W * v.S), q = viewPoint(P.x + 5, P.y + 12); if (Math.abs((him[0] - v.ox) * k - q[0]) > 1 || Math.abs((him[1] - v.oy) * k - q[1]) > 1) off++; } zs.push(viewZ()); };
      viewTo(z, { wait: 20, frames: 60 }); for (let i = 0; i < 85; i++) step([]); r.out = Math.abs(viewZ() - z) < 1e-6; r.even = zs.every((q, i) => !i || q <= zs[i - 1] + 1e-9);
      const x0 = P.x; for (let i = 0; i < 90; i++) step(i % 45 < 10 ? ['ArrowRight', 'ArrowUp'] : ['ArrowRight']); r.walked = Math.round(P.x - x0); const q = viewPoint(P.x, P.y); r.seen = q[0] > 0 && q[0] < VIEW_W && q[1] > 0 && q[1] < 200;
      viewTo(0.6, { frames: 30, at: [0.3, 0.6] }); for (let i = 0; i < 35; i++) step([]); r.again = Math.abs(viewZ() - 0.6) < 1e-6;
      viewHome(40); for (let i = 0; i < 42; i++) step([]); r.home = !viewWide(); drawPlayer = dp; r.leak = leak; r.off = off; r.tiles = CUR.terrain.tiles ? CUR.terrain.tiles.size : 0; r.keep = TILE_KEEP; r.view = VIEW_W; return r; }, [n, x, z]);
    check('level' + n, r.same && r.out && r.even && r.walked > 40 && r.seen && r.again && r.home && !r.leak && !r.off && r.tiles <= r.keep + 20 + (r.view - 320) / 8, r); }
  // the distance draws back just as much as his plane, in every level (Scott: the willows "appear to grow into giants"); there's no jump as it starts; and nothing's left bare
  for (const [n, x] of [[0, 300], [1, 2700], [2, 11300], [3, 15200], [4, 0], [5, 0]]){
    const r = await p.evaluate(([n, x]) => { if (x) put(n, x); else { beginLevel(n); run([], 200); } const B = levelPlay(), back = B.drawBackground, r = { sizes: [] }, px = () => ctx.getImageData(0, 0, VIEW_W * 3, 330).data; let k = 0, bare = 0;
      show(); const A = px(); viewTo(0.5, { frames: 200 }); VIEW.t0 = frame - 4; show(); const C = px(); let d = 0; for (let i = 0; i < A.length; i += 4) d += Math.abs(A[i] - C[i]); r.jump = +(d / (A.length / 4)).toFixed(1);
      B.drawBackground = function(cx, cy){ const m = ctx.getTransform(); k = m.a / 3; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = '#ff00ff'; ctx.fillRect(0, 0, VIEW_W * 3, 600); ctx.restore(); back.call(this, cx, cy); const q = ctx.getImageData(0, 0, VIEW_W * 3, 600).data; for (let i = 0; i < q.length; i += 4) if (q[i] > 240 && q[i + 1] < 12 && q[i + 2] > 240) bare++; };
      for (const t of [60, 110, 200]){ VIEW.t0 = frame - t; show(); r.sizes.push([+viewZ().toFixed(3), +k.toFixed(3)]); } viewTo(0.2, { frames: 1 }); run([], 3); show(); r.sizes.push([+viewZ().toFixed(3), +k.toFixed(3)]); r.bare = bare; B.drawBackground = back; return r; }, [n, x]);
    check('distance' + n, r.sizes.every(([a, b]) => Math.abs(a - b) < 0.002) && r.jump < 9 && !r.bare, r); }
  // it's drawn from the level: something put down a long way off is seen from back there, and not from here; and a new level starts at the ordinary view
  const real = await p.evaluate(() => { put(3, 15200); const f = F1.play.drawWorld; let n = 0; F1.play.drawWorld = function(){ f.call(this); const x = 15800; if (x > camX && x < camX + VW) n++; }; show(); const near = n; viewTo(0.2, { frames: 1 }); run([], 3); show(); F1.play.drawWorld = f; const far = n; beginLevel(1); return { near, far, reset: !viewWide(), bad }; });
  check('realLevel', real.near === 0 && real.far === 1 && real.reset && real.bad === 0, real);
  console.log(JSON.stringify(errs)); await b.close();
})();

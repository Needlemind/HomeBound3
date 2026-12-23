// A computer, or a phone on its side: the game fills the screen while it's played, whatever its shape; the buttons lie over its bottom corners;
// the title and an upright phone are as they were; and seeing more never gives an eye-plant away from its door.
// usage: node tests/wide.js [folder for pictures]
const { chromium } = require('playwright'), path = require('path'), out = process.argv[2];
(async () => { const b = await chromium.launch(), bad = []; const ok = (n, t, x) => console.log(t ? 'PASS' : 'FAIL', n, JSON.stringify(x));
  const cx = await b.newContext({ hasTouch: true, isMobile: true, viewport: { width: 844, height: 390 } }), p = await cx.newPage(); p.on('pageerror', e => bad.push(e.message));
  await p.addInitScript(() => { window.requestAnimationFrame = () => 0; }); await p.goto('file://' + path.resolve(__dirname, '../index.html'));
  const look = () => p.evaluate(() => { draw(); const q = e => { const r = document.getElementById(e).getBoundingClientRect(); return [r.left, r.top, r.right, r.bottom].map(Math.round); }; return { VW, view: VIEW_W, paper: c.width, c: q('c'), L: q('bL'), R: q('bR'), J: q('bJ'), A: q('bA'), M: q('bM'), w: innerWidth, h: innerHeight }; });
  const t = await look(); ok('the title stays 320, clear of Jump, its middle clear of the arrows', t.VW === 320 && t.c[2] <= t.J[0] && t.R[2] < t.c[0] + (t.c[2] - t.c[0]) * 0.2, t);
  await p.evaluate(() => { window.run = (k, n = 1) => { for (let i = 0; i < n; i++){ for (const q in K) K[q] = false; for (const q of k) K[q] = true; update(); } }; beginLevel(1); run([], 30); });
  for (const [w, h] of [[844, 390], [844, 340], [932, 430], [667, 375], [740, 360], [568, 320]]){ await p.setViewportSize({ width: w, height: h }); const r = await look(); if (out) await p.screenshot({ path: `${out}/wide_${w}x${h}.png` });
    ok(`${w}x${h} fills the screen`, r.c[0] <= 3 && r.c[2] >= w - 3 && r.c[1] <= 3 && r.c[3] >= h - 3 && Math.abs((r.c[2] - r.c[0]) / (r.c[3] - r.c[1]) - r.VW / 200) < 0.02, r);
    ok(`${w}x${h} buttons low, in the corners, none touching`, r.A[3] > h - 20 && r.L[3] > h - 20 && r.L[0] < 20 && r.J[2] > w - 20 && r.J[3] <= r.A[1] && r.M[3] <= r.J[1] && r.L[2] <= r.R[0] && r.R[2] < w * 0.3 && r.A[0] > w * 0.75 && [r.L, r.R, r.J, r.A].every(q => q[2] - q[0] >= 63 && Math.abs(q[2] - q[0] - q[3] + q[1]) <= 1), [r.L, r.J, r.A]); }
  await p.setViewportSize({ width: 390, height: 844 }); const u = await look(); ok('upright: 320 again, buttons underneath', u.VW === 320 && u.paper === 960 && u.J[1] >= u.c[3], u);
  await p.setViewportSize({ width: 844, height: 325 });
  const s = await p.evaluate(() => { draw(); const r = [], see = b => b.x + 8 > camX && b.x - 8 < camX + VW && b.g - b.rise - 8 < camY + VH && b.g - b.rise + 8 > camY;
    for (const [i, lv] of [[0, 1], [1, 1], [2, 1], [3, 2], [8, 2], [9, 2], [10, 3], [11, 4]]){ beginLevel(lv); F1_S.show = 4; F1_S.take = 1; if (lv === 2) F1_S.two = L2.FREE + 200; if (lv === 3) F1_S.three = L3.FREE + 200; if (lv === 4) F1_S.four = L4.FREE + 200; const b = F1_C.buds[i], g = F1_C.gates[b.gate], s = Math.sign(g.x - b.x);
      P.x = g.x - 18; P.y = g.y + g.h - P.h - 2; P.vx = P.vy = 0; camX = P.x - VW / 2; camY = P.y - 110; const sees = []; for (let n = 0; n < 160; n++){ run([]); if (n === 159) sees.push(see(b)); } r.push([i, VW, Math.round(l1Mid() - g.x), Math.round(b.x - camX), sees[0], g.x > camX && g.x < camX + VW]); } return r; });
  ok('from its door, no eye-plant is in sight at the widest', s.every(q => !q[4] && q[1] >= 518 && Math.abs(q[2]) < 40 && q[5]), s);
  const w = await p.evaluate(() => { const o = () => { draw(); return padL.classList.contains('watch'); }; beginLevel(1); run([], 30); const r = [o()]; F1_S.show = 1; r.push(o()); paused = true; r.push(o()); paused = false; F1_S.show = 4; r.push(o()); beginLevel(3); F1_S.three = L3.FREE + 9; F1_S.epic = 300; r.push(o()); quitToTitle(); r.push(o()); return r; });
  ok('the buttons fade for a scene, and come back', w.join() === 'false,true,false,false,true,false', w);
  const tap = async (x, y) => { const r = await look(); await p.touchscreen.tap(r.c[0] + x / r.VW * (r.c[2] - r.c[0]), y / 200 * r.h); };
  await p.evaluate(() => { beginLevel(1); run([], 30); draw(); }); await tap(await p.evaluate(() => VW) - 6, 5); const a = await p.evaluate(() => paused); await tap(260, 59); const z = await p.evaluate(() => paused); ok('the pause button and its menu are where they look', a && !z, [a, z]);
  const e = await p.evaluate(() => { quitToTitle(); draw(); return [VW, mode]; }); ok('back to the title: 320', e[0] === 320 && e[1] === 'title', e);
  const d = await b.newPage({ viewport: { width: 1280, height: 720 } }); d.on('pageerror', e => bad.push(e.message)); await d.addInitScript(() => { window.requestAnimationFrame = () => 0; }); await d.goto('file://' + path.resolve(__dirname, '../index.html'));
  const size = () => d.evaluate(() => { draw(); const r = c.getBoundingClientRect(); return [VIEW_W, Math.round(r.left), Math.round(r.width), Math.round(r.height), innerWidth, innerHeight]; }), full = r => r[1] === 0 && r[2] === r[4] && r[3] === r[5];
  const t0 = await size(); if (out) await d.screenshot({ path: out + '/desk_title.png' }); await d.evaluate(() => { beginLevel(1); for (let i = 0; i < 90; i++) update(); }); const g = [];
  for (const [w, h] of [[1280, 720], [1440, 900], [1512, 860], [1920, 950], [2560, 1080]]){ await d.setViewportSize({ width: w, height: h }); g.push(await size()); if (out && w === 1280) await d.screenshot({ path: out + '/desk_play.png' }); }
  ok('a computer: the title 320, a level fills the window, whatever its shape', t0[0] === 320 && g.every(full), [t0, ...g]);
  await d.setViewportSize({ width: 800, height: 1000 }); const n = await size(); ok('a tall window: 320', n[0] === 320 && n[2] <= 800, n);
  await d.setViewportSize({ width: 1280, height: 720 }); await size(); await d.mouse.click(1280 - 20, 16); ok("a computer's pause button is on screen and works", await d.evaluate(() => paused), 0);
  ok('no errors', !bad.length, bad); await b.close(); })();

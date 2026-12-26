// Hide and seek with the buds (game/field-seek.js), in the Playground's first stretch (game/study-seek.js). Each game is played
// the old way first (walk up, crouch: it must not work), then the new way (it must). Screenshots: tests/out/sk_*.png
//   node tests/seek.js        Passing: every line PASS, last line [] (no page errors).
const path = require('path'), fs = require('fs');
const { chromium } = require('playwright');
const OUT = path.join(__dirname, 'out'); fs.mkdirSync(OUT, { recursive: true });
(async () => {
  const b = await chromium.launch(), p = await b.newPage({ viewport: { width: 960, height: 600 } });
  const errs = []; p.on('pageerror', e => errs.push(String(e.message)));
  await p.addInitScript(() => { window.requestAnimationFrame = () => 0; });
  await p.goto('file://' + path.resolve(__dirname, '..', 'index.html')); await p.waitForTimeout(300);
  const check = (name, ok, info) => console.log(JSON.stringify({ [name]: ok ? 'PASS' : 'FAIL', ...info }));
  const shot = async n => { await p.evaluate(() => { ctx.setTransform(3, 0, 0, 3, 0, 0); ctx.globalAlpha = 1; draw(); }); await p.screenshot({ path: path.join(OUT, `sk_${n}.png`) }); };
  const E = (f, a) => p.evaluate(f, a);
  await E(() => { localStorage.clear(); beginLevel(0); window.SKG = SKQ.games;
    window.run = (keys, n) => { for (let t = 0; t < n; t++){ for (const k in K) K[k] = false; for (const k of keys) K[k] = true; update(); } };
    window.go = (x, low) => { const d = x > l1Mid() ? 1 : -1; let t = 0; for (; t < 900 && (x - l1Mid()) * d > 0; t++) run([d > 0 ? 'ArrowRight' : 'ArrowLeft', ...(low ? ['ArrowDown'] : [])], 1); return t; };
    window.old = q => { for (let i = 0; i < 6; i++){ go(q.bud.x); run(['ArrowDown'], 40); run([], 40); } return q.bud.pressed; }; });
  // 1: in the grass
  await E(() => { P.x = LB_SK - 40; run([], 20); go(SK_X + 150); run([], 30); }); await shot('1a_peeking');
  await E(() => { go(SKG[0].spots[0] - 50); run([], 12); }); await shot('1b_ducks');
  const s = await E(() => ({ old: old(SKG[0]), tries: SKG[0].tries })); 
  s.frames = await E(() => { go(SK_X + 100); run([], 80); let n = go(SK_X + 172); for (let i = 0; i < 1200 && !SKG[0].bud.pressed; i++){ const d = SKG[0].bud.x - l1Mid(); run(['ArrowDown', ...(Math.abs(d) > 8 ? [d > 0 ? 'ArrowRight' : 'ArrowLeft'] : [])], 1); n++; } return SKG[0].bud.pressed && n; });
  await shot('1c_crept'); check('sneak', !s.old && s.tries >= 4 && s.frames, s);
  // 2: his turn to hide
  await E(() => { run([], 70); go(SK_X + 640); run([], 40); }); await shot('2a_keeps_away');
  const t = await E(() => ({ old: old(SKG[1]) })); await E(() => { go(SK_X + 690, true); go(SK_X + 685, true); run(['ArrowDown'], 130); }); await shot('2b_hiding');
  t.frames = await E(() => { let i = 130; for (; i < 1200 && !SKG[1].bud.pressed; i++) run(['ArrowDown'], 1); return SKG[1].bud.pressed && i; }); await shot('2c_found_him');
  check('his turn to hide', !t.old && t.frames, t);
  const w = await E(() => { run([], 80); const open = SK_C.gates.map(g => +g.k.toFixed(1)); go(SK_END + 5); return { open, past: P.x > SK_END - 20 }; }); check('the way on', w.past && w.open.every(k => k === 1), w);
  const a = await E(() => { P.x = SK_X + 90; run([], 5); PG.play.key({ code: 'KeyR', repeat: false }); run([], 5); return { pressed: SK_BUDS.filter(b => b.pressed).length, x: Math.round(P.x) }; }); check('again', !a.pressed, a);
  console.log(JSON.stringify(errs.slice(0, 5))); await b.close();
})();

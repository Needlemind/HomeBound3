// Level 1, walked from start to finish by a player who knows the way (game/level-01.js): it can be finished using only
// the keys; every scene plays, in order; nothing hits him; he can't get past a door without its bud; the Kestrel can't be
// saved by running back. Prints the seconds at each part. Screenshots go to tests/out/ (git ignores it).
//   node tests/level01.js        Passing: every line PASS, last line [] (no page errors).
const path = require('path'), fs = require('fs');
const { chromium } = require('playwright');
const PAGE = 'file://' + path.resolve(__dirname, '..', 'index.html');
const OUT = path.join(__dirname, 'out'); fs.mkdirSync(OUT, { recursive: true });

(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 960, height: 600 } });
  const errs = []; p.on('pageerror', e => errs.push(String(e.message)));
  await p.addInitScript(() => { window.requestAnimationFrame = () => 0; });
  await p.goto(PAGE); await p.waitForTimeout(300);
  const check = (name, ok, info) => console.log(JSON.stringify({ [name]: ok ? 'PASS' : 'FAIL', ...info }));
  const shot = async name => { await p.evaluate(() => { ctx.setTransform(3, 0, 0, 3, 0, 0); ctx.globalAlpha = 1; draw(); });
    await p.screenshot({ path: path.join(OUT, `l1_${name}.png`) }); };
  await p.evaluate(() => {
    localStorage.clear(); beginLevel(1);
    window.T1 = { heard: [], at: {}, flashed: 0, stuck: '' };
    const sfx = SND.sfx; SND.sfx = (n, o) => { if (n !== 'step') T1.heard.push(n); sfx(n, o); };
    window.run = (keys, n) => { for (let t = 0; t < n; t++){ for (const k in K) K[k] = false; for (const k of keys) K[k] = true; update(); if (GM_STATE.flash) T1.flashed++; } };
    // walk to x; jump if something's in the way (or at once, from the ground, if `jump`), crouch if told to
    window.go = (x, o = {}) => { const d = x > l1Mid() ? 1 : -1; let still = 0, last = P.x, t = 0;
      for (; t < (o.max || 1500) && (x - l1Mid()) * d > 0; t++){ const k = [d > 0 ? 'ArrowRight' : 'ArrowLeft'];
        if (o.crouch) k.push('ArrowDown'); else if (P.grnd && (still > 3 || (o.jumps || []).some(j => Math.abs(l1Mid() - j) < 3)) || !P.grnd && P.vy < 0) k.push('ArrowUp');
        run(k, 1); still = Math.abs(P.x - last) < 0.05 ? still + 1 : 0; last = P.x; if (gameover) break; }
      const ok = (x - l1Mid()) * d <= 0 || gameover; if (!ok && !o.mayStop && !T1.stuck) T1.stuck = 'going to ' + x + ', at ' + Math.round(l1Mid()) + ',' + Math.round(P.y + P.h); return ok; };
    window.mark = n => { T1.at[n] = +(frame / 60).toFixed(1); };
  });
  const E = f => p.evaluate(f);
  await E(() => run([], 30)); await shot('01_landing');
  await E(() => { go(1150); go(895, { jumps: [1098] }); }); await shot('02_shelf');
  await E(() => { go(790, { crouch: true }); go(640); run([], 20); mark('kestrel'); run([], 50); }); await shot('03_kestrel');
  await E(() => run([], 75)); await shot('04_sinking');
  await E(() => { run([], 150); go(735, { jumps: [655] }); go(840, { jumps: [774] }); mark('hilltop'); go(1650); run(['ArrowRight'], 1); }); await shot('05_grass');
  await E(() => { mark('meadow'); go(2165); go(2262, { crouch: true }); go(2320); run([], 30); });
  await E(() => { T1.shut1 = !go(2440, { max: 200, mayStop: true }); go(2325); run([], 30); }); await shot('06_bud1');
  await E(() => { run(['ArrowDown'], 45); run([], 50); mark('bud 1'); go(2560, { jumps: [2480] }); go(2650, { jumps: [2586] }); run(['ArrowDown'], 45); }); await shot('07_bud2');
  await E(() => { run([], 40); mark('bud 2'); go(2915); }); await shot('08_tunnel');
  await E(() => { go(3018, { crouch: true }); run(['ArrowDown'], 40); }); await shot('09_bud3');
  await E(() => { mark('bud 3'); run(['ArrowDown'], 50); T1.waits = F1_S.moon.mode; go(2900, { crouch: true }); go(2860); go(3085, { jumps: [2872] }); run([], 60); }); await shot('10_call');
  await E(() => { mark('runaway'); run([], 60); }); await shot('11_gone');
  await E(() => { run([], 100); go(3350); T1.hid = F1_S.moon.mode; go(4108, { jumps: [] }); run(['ArrowDown'], 60); T1.alone = F1_C.buds[3].pressed; run([], 5); }); await shot('12_alone');
  await E(() => { go(3870); go(3725); go(3602, { jumps: [3684] }); run([], 50); }); await shot('13_found');
  await E(() => { mark('found'); run([], 130); T1.back = F1_S.moon.mode; go(4108); run(['ArrowDown'], 45); run([], 45); mark('bud 4'); go(4900); T1.fast = +P.vx.toFixed(2); }); await shot('14_run');
  await E(() => { go(5500); mark('run'); go(5990); }); await shot('15_wayout');
  await E(() => { go(6250); }); await shot('16_flowers');
  await E(() => { go(6385); run([], 5); mark('end'); }); await shot('17_end');
  const r = await E(() => ({ ...T1, won: win, x: Math.round(P.x), buds: F1_C.buds.map(b => b.pressed) }));
  check('finished', r.won && !r.stuck, { stuck: r.stuck, x: r.x, seconds: r.at });
  check('scenes', r.heard.indexOf('call') > 0 && r.waits !== 'hear' && r.hid === 'hid' && r.back !== 'hid' && r.buds.every(Boolean), { call: r.heard.indexOf('call') > 0, hid: r.hid, back: r.back, buds: r.buds });
  check('doorsHold', r.shut1 && !r.alone, { withoutBud: r.shut1, withoutMoon: !r.alone });
  check('unhurt', r.flashed === 0, { flashed: r.flashed });
  check('longRun', r.fast > 1.8, { speed: r.fast });
  // run straight back down as soon as it starts: how far short is he when it's gone, and is that the distance's doing, or the hurry's?
  const late = await E(() => { beginLevel(1); P.x = 640; P.y = 483; run([], 3); let t = 0; for (; F1_S.take < 1 && t < 600; t++) run(['ArrowLeft'], 1); return { frames: t, short: Math.round(l1Mid() - F1_C.ship) }; });
  check('tooLate', late.short > 25, late);
  // the arrow: not at first, and after eight seconds standing still
  const arrow = await E(() => { beginLevel(1); run([], 200); const early = F1.guide(); run([], 400); return { early: !!early, later: F1.guide() }; });
  check('arrow', !arrow.early && !!arrow.later, arrow);
  // random keys: nothing thrown, and never out of the world
  const rnd = await E(() => { beginLevel(1); let s = 99, err = '', lo = 0; const R = () => (s = (s * 16807) % 2147483647) / 2147483647; let held = [];
    for (let t = 0; t < 5400 && !gameover; t++){ if (t % 16 === 0) held = [R() < 0.65 ? 'ArrowRight' : 'ArrowLeft', ...(R() < 0.4 ? ['ArrowUp'] : []), ...(R() < 0.2 ? ['ArrowDown'] : [])];
      if (t === 2700){ P.x = 3400; P.y = 300; } run(held, 1); lo = Math.max(lo, P.y); if (t % 30 === 0) try { draw(); } catch (e) { err = e.message; break; } }
    return { x: Math.round(P.x), lowest: Math.round(lo), err }; });
  check('random', !rnd.err && rnd.lowest < 800 && !errs.length, rnd);
  console.log(JSON.stringify(errs.slice(0, 5))); await b.close();
})();

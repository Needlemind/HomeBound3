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
  // the climb: is the ship on screen on every frame until it's taken? (at the top of a jump its lower half may dip out)
  await E(() => { T1.unseen = 0; const u = update; T1.off = () => { update = u; };
    T1.least = 44; T1.says = new Set();
    update = () => { u(); if (toastT > 0) T1.says.add(toast); if (F1_S.take < 0.45){ if (F1_C.ship - 20 < camX || F1_C.ship + 20 > camX + VW) T1.unseen++; T1.least = Math.min(T1.least, Math.round(camY + VH - F1_C.shipG + 44)); }
      if (F1_S.take && !T1.at.kestrel){ mark('kestrel'); T1.takenAt = [Math.round(l1Mid()), Math.round(P.y + P.h)]; } };
    go(490); go(525, { jumps: [480] }); go(446, { jumps: [500] }); });
  await E(() => { go(350, { jumps: [428] }); run([], 25); T1.over = F1_S.take; }); await shot('02_over');
  await E(() => { go(480, { jumps: [402] }); go(605, { jumps: [526] }); run([], 95); }); await shot('03_kestrel');
  await E(() => run([], 95)); await shot('04_sinking');
  await E(() => { run([], 190); go(945); mark('hilltop'); go(1060, { crouch: true }); T1.off(); go(1650); run(['ArrowRight'], 1); }); await shot('05_grass');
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
  const r = await E(() => ({ ...T1, says: [...T1.says], won: win, x: Math.round(P.x), buds: F1_C.buds.map(b => b.pressed) }));
  check('finished', r.won && !r.stuck, { stuck: r.stuck, x: r.x, seconds: r.at });
  check('scenes', r.heard.indexOf('call') > 0 && r.waits !== 'hear' && r.hid === 'hid' && r.back !== 'hid' && r.buds.every(Boolean), { call: r.heard.indexOf('call') > 0, hid: r.hid, back: r.back, buds: r.buds });
  check('doorsHold', r.shut1 && !r.alone, { withoutBud: r.shut1, withoutMoon: !r.alone });
  check('unhurt', r.flashed === 0, { flashed: r.flashed });
  check('shipInView', r.unseen === 0 && r.least >= 20 && r.over === 0, { framesOut: r.unseen, leastOfIts44Showing: r.least, takenAt: r.takenAt });
  check('controls', r.says.length === 3, { says: r.says });
  check('longRun', r.fast > 1.8, { speed: r.fast });
  // the moment it starts, from several places, he turns and runs straight back: how long after the vines have hold of it does he get there?
  const late = await E(() => [['along the ledge', 562, 468, 'ArrowRight'], ['a jump off it', 545, 440, 'ArrowRight'], ['the far side', 230, 616, 'ArrowLeft']].map(([from, x, y, k]) => {
    beginLevel(1); P.x = x; P.y = y; for (let i = 0; i < 300 && !F1_S.take; i++) run([k], 1);
    const at = Math.round(l1Mid()), back = k === 'ArrowLeft' ? 'ArrowRight' : 'ArrowLeft'; let t = 0, held = 0;
    for (; t < 900 && Math.abs(l1Mid() - F1_C.ship) > 20; t++){ run([back], 1); if (!held && F1_S.take >= 0.45) held = t; }
    return { from, startedAt: at, late: held ? t - held : -1, take: +F1_S.take.toFixed(2) }; }));
  check('tooLate', late.every(l => l.late >= 0 && l.late < 90), { late });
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

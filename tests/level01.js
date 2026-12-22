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
  await E(() => { run([], 190); go(945); mark('hilltop'); go(1000, { crouch: true }); go(1052, { crouch: true }); run([], 45); T1.up = F1E.R.on; }); await shot('05_ridge');
  await E(() => { T1.off(); go(1500); run(['ArrowRight'], 1); }); await shot('06_grass');
  // 1, look back: two sprouts show him, and he does the same. If he blunders about beside them, they wait
  await E(() => { mark('meadow'); window.sees = b => b.up > 0.1 && b.x > camX - 4 && b.x < camX + VW + 4 && b.g - b.rise - 8 < camY + VH && b.g > camY;
    const b = F1_C.buds[0], S = F1W.s; go(1990); T1.under = !F1E.R.on; T1.show = 0; T1.arrow = 0; for (; T1.show < 1500 && S.st !== 'still'; T1.show++) run([], 1);
    for (let i = 0; i < 300; i++){ run([i % 40 < 20 ? 'ArrowRight' : 'ArrowLeft'], 1); if (l1Mid() < 2035) run(['ArrowRight'], 5); } T1.waits = S.st === 'still' && S.step < 3; });
  await E(() => { const S = F1W.s; go(1990); for (; T1.show < 3000 && S.st !== 'crouch'; T1.show++){ run([], 1); if (F1.guide()) T1.arrow++; } run([], 48); }); await shot('07_show');
  await E(() => { const S = F1W.s; for (; T1.show < 3000 && S.st !== 'watch'; T1.show++) run([], 1); T1.wentUnder = S.x > 2142; T1.shut1 = !go(2300, { max: 300, mayStop: true }); T1.free = F1_C.buds[0].pressed; }); await shot('08_door1');
  await E(() => { const b = F1_C.buds[0]; T1.ups = 0; T1.caught = 0;
    for (let n = 0; n < 3; n++){ let i = 0; for (; i < 400 && b.up < 1; i++) run([], 1); if (b.up === 1) T1.ups++; if (n < 2){ run(['ArrowLeft'], 2); run([], 14); if (b.up > 0.5) T1.caught++; run(['ArrowRight'], 2); } }
    for (T1.wait = 0; T1.wait < 1200 && !(b.up === 1 && Math.abs(b.x - l1Mid()) < 17); T1.wait++) run([], 1); T1.bob = 0; for (let i = 0; i < 20; i++){ run([], 1); T1.bob = Math.max(T1.bob, F1W.s.low); } }); await shot('09_comes');
  await E(() => { run(['ArrowDown'], 40); T1.took = F1_C.buds[0].pressed; T1.stays = 0; for (let i = 0; i < 60; i++){ run([], 1); T1.stays = Math.max(T1.stays, Math.abs(camX + VW / 2 - l1Mid())); } mark('bud 1'); }); await shot('10_off');
  // 2, look high: the door first, and is there a bud anywhere on the screen?
  await E(() => { T1.shut2 = !go(2700, { max: 600, mayStop: true }); run([], 20); T1.seen2 = sees(F1_C.buds[1]); T1.gone = F1W.s.st === 'gone'; }); await shot('11_door2');
  await E(() => { const b = F1_C.buds[1]; go(2440, { jumps: [2490] }); run([], 20); go(2385, { jumps: [2428] }); go(2335, { jumps: [2376] }); run([], 20); T1.creep = 0; for (; T1.creep < 1500 && !b.pressed; T1.creep++){ const d = b.x - l1Mid(); run(['ArrowDown', ...(Math.abs(d) > 8 ? [d > 0 ? 'ArrowRight' : 'ArrowLeft'] : [])], 1); } run([], 62); T1.glance = Math.round(camX + VW / 2); }); await shot('12_glance');
  // the tunnel: Moon's still with him for the crumb in it, and goes only after; then he can be seen going
  await E(() => { run([], 90); mark('bud 2'); go(2600); go(2800, { jumps: [2604] }); run([], 40); T1.tunnel = F1_C.crumbs[3].got && F1_S.moon.mode !== 'hid' && F1_S.moon.mode !== 'go'; go(2870); });
  await E(() => { mark('runaway'); T1.sight = 0; for (let i = 0; i < 500 && F1_S.moon.mode !== 'hid'; i++){ run([], 1); const M = F1_S.moon; if (M.mode === 'go' && M.x < camX + VW) T1.sight++; if (T1.sight === 30) window.T1.half = 1; } T1.hid = F1_S.moon.mode; }); await shot('13_gone');
  // 3, look low: past it to the door, back along the root, down the hole; and it wants Moon
  await E(() => { go(3020, { jumps: [3012] }); go(3390); T1.shut3 = !go(3830, { max: 500, mayStop: true }); T1.passed = !F1_C.crumbs[4].got; run([], 20); T1.seen3 = sees(F1_C.buds[2]); }); await shot('14_door3');
  await E(() => { go(3390); go(3318, { crouch: true, max: 300, mayStop: true }); run(['ArrowDown'], 40); }); await shot('15_low');
  await E(() => { run(['ArrowDown'], 70); T1.alone = F1_C.buds[2].pressed; T1.shuts = +F1_C.buds[2].rise.toFixed(1); go(3400, { crouch: true, max: 400 }); go(3340, { jumps: [3392] }); go(3222, { jumps: [3304] }); run([], 50); }); await shot('16_found');
  await E(() => { mark('found'); run([], 180); T1.back = F1_S.moon.mode; go(3400); go(3318, { crouch: true, max: 300, mayStop: true }); for (let i = 0; i < 300 && !F1_C.buds[2].pressed; i++) run(['ArrowDown'], 1); run([], 65); }); await shot('17_glance3');
  await E(() => { mark('bud 3'); T1.lead = []; T1.off2 = 0; const u = update; T1.off = () => { update = u; };
    update = () => { u(); if (F1E.R.on){ T1.lead.push(Math.round(F1E.R.x - l1Mid())); if (F1E.R.x - 50 > camX + VW) T1.off2++; } };
    T1.hop = F1_HEAPS.map(m => m.x - 30); go(3390, { crouch: true }); go(4500, { jumps: T1.hop }); T1.fast = +P.vx.toFixed(2); }); await shot('18_chase');
  await E(() => { go(4880, { jumps: T1.hop }); T1.end = T1.lead[T1.lead.length - 1]; }); await shot('19_nearly');
  await E(() => { mark('chase'); go(5360); T1.off(); const n = T1.heard.filter(h => h === 'pingFar').length; go(5560); T1.lastCall = T1.heard.filter(h => h === 'pingFar').length > n; }); await shot('20_flowers');
  await E(() => { go(5675); run([], 5); mark('end'); });
  const r = await E(() => ({ ...T1, off: 0, says: [...T1.says], won: win, got: F1_S.got, x: Math.round(P.x), buds: F1_C.buds.map(b => b.pressed) }));
  check('finished', r.won && !r.stuck, { stuck: r.stuck, x: r.x, seconds: r.at });
  check('scenes', r.heard.indexOf('call') > 0 && r.up && r.under && r.passed && r.lastCall && r.hid === 'hid' && r.back !== 'hid' && r.buds.every(Boolean), { call: r.heard.indexOf('call') > 0, ridgeUp: r.up, andUnder: r.under, crumbNobodyFetches: r.passed, lastCall: r.lastCall, crumbs: r.got, hid: r.hid, back: r.back, buds: r.buds });
  check('seek', !r.seen2 && !r.seen3 && r.shut2 && r.shut3 && Math.abs(r.glance - 2526) < 90 && r.ups === 3 && !r.caught && r.took && r.stays < 30, { onScreenFromItsDoor: [r.seen2, r.seen3], viewGoesTo: r.glance, theDoorAt: 2526, comesUpBehind: r.ups, seenWhenHeTurns: r.caught });
  check('doorsHold', r.shut1 && !r.free && !r.alone && r.shuts < 3, { withoutBud: r.shut1, withoutMoon: !r.alone, itShuts: r.shuts });
  check('shown', r.waits && r.wentUnder && r.gone && !r.arrow && r.bob > 0.5 && r.show < 1500, { theyWaitIfHeBlunders: r.waits, wentUnder: r.wentUnder, takes: r.show, bobWhenItsBehindHim: r.bob > 0.5, thenOff: r.gone });
  check('hideAndSeek', r.creep < 1500 && r.wait < 1200, { creptUpIn: r.creep, waitedFor: r.wait });
  check('moon', r.tunnel && r.sight > 50, { withHimInTheTunnel: r.tunnel, framesSeenGoing: r.sight });
  check('unhurt', r.flashed === 0, { flashed: r.flashed });
  check('shipInView', r.unseen === 0 && r.least >= 20 && r.over === 0, { framesOut: r.unseen, leastOfIts44Showing: r.least, takenAt: r.takenAt });
  check('controls', r.says.length === 3, { says: r.says });
  check('chase', r.fast > 1.8 && r.lead.length > 200 && r.off2 < r.lead.length * 0.25, { speed: r.fast, aheadAtTheEnd: r.end, least: Math.min(...r.lead), most: Math.max(...r.lead), framesOffScreen: r.off2, of: r.lead.length });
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
      if (t === 2700){ P.x = 3030; P.y = 300; } run(held, 1); lo = Math.max(lo, P.y); if (t % 30 === 0) try { draw(); } catch (e) { err = e.message; break; } }
    return { x: Math.round(P.x), lowest: Math.round(lo), err }; });
  check('random', !rnd.err && rnd.lowest < 800 && !errs.length, rnd);
  console.log(JSON.stringify(errs.slice(0, 5))); await b.close();
})();

// Level 1, walked from start to finish by a player who knows the way (game/level-01.js): it can be finished using only
// the keys; every scene plays, in order; nothing hits him; he can't get past a door without its bud; the Kestrel can't be
// saved by running back. Prints the seconds at each part. Screenshots go to tests/out/ (git ignores it).
//   node tests/level01.js        Passing: every line PASS, last line [] (no page errors).
const path = require('path'), fs = require('fs');
// WIDE=1068 (or 1560) before the command plays it on a widescreen (or the widest) view, 356 (or 520) across
const { chromium } = require('playwright');
const PAGE = 'file://' + path.resolve(__dirname, '..', 'index.html');
const OUT = path.join(__dirname, 'out'); fs.mkdirSync(OUT, { recursive: true });

(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: +process.env.WIDE || 960, height: 600 } });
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
  await E(() => { go(480, { jumps: [402] }); go(615, { jumps: [526] }); run([], 95); }); await shot('03_kestrel');
  await E(() => run([], 95)); await shot('04_sinking');
  await E(() => { run([], 190); go(945); mark('hilltop'); go(1000, { crouch: true }); go(1052, { crouch: true }); run([], 45); T1.trail = [700, 1500, 2300, 3400].map((a, i, A) => { const b = A[i + 1] || 4000; let s = 0, n = 0; for (let x = a; x < b; x++) if (!FT.stone.some(([p, q]) => x >= p && x <= q)){ s += FT.torn[x]; n++; } return +(s / n).toFixed(2); }); T1.cue1 = LEVEL.music.filter(z => z[0] <= P.x).pop()[1]; }); await shot('05_trail');
  await E(() => { T1.off(); T1.glimpsed = 0; T1.away = 0; const u0 = update; update = () => { u0(); if (F1E.R.on && l1Mid() < 3860) T1.glimpsed++; if (CUR.num === 1 && F1K.away()) T1.away++; }; go(1500); run(['ArrowRight'], 1); }); await shot('06_grass');
  // 1, look back: he passes it, meets the door, runs back; the creeper pokes it and pushes the button, and the view shows the door open
  await E(() => { mark('meadow'); window.sees = b => b.x > camX - 8 && b.x < camX + VW + 8 && b.g - b.rise - 8 < camY + VH && b.g - b.rise > camY;
    T1.passes = false; T1.still = new Set(); const u = update; update = () => { u(); T1.still.add(F1_C.buds.map(b => b.x).join()); };
    for (let x = 1520; x < 2090; x += 10){ go(x); T1.passes = T1.passes || sees(F1_C.buds[0]); } T1.early = F1Q.games[0].show; T1.shut1 = !go(2300, { max: 300, mayStop: true }); run([], 20); T1.seen1 = sees(F1_C.buds[0]); }); await shot('07_door1');
  await E(() => { const q = F1Q.games[0]; go(1975); for (let i = 0; i < 300 && q.show < 79; i++) run([], 1); T1.sees = sees(F1_C.buds[0]); }); await shot('08_jab');
  await E(() => { const q = F1Q.games[0]; for (let i = 0; i < 300 && q.show < 130; i++) run([], 1); T1.folds = F1_C.buds[0].rise; }); await shot('09_folded');
  await E(() => { const q = F1Q.games[0]; for (let i = 0; i < 300 && q.show < 169; i++) run([], 1); }); await shot('10_pushed');
  await E(() => { run([], 80); T1.glance = Math.round(camX + VW / 2); T1.shown = F1_C.gates[0].k; }); await shot('11_glance');
  // 2, look high: the door first, and is there an eye-plant anywhere on the screen? Walking up to it does nothing; a poke does
  await E(() => { mark('bud 1'); run([], 70); T1.shut2 = !go(2700, { max: 700, mayStop: true }); run([], 20); T1.seen2 = sees(F1_C.buds[1]); }); await shot('12_door2');
  await E(() => { const b = F1_C.buds[1]; go(2440, { jumps: [2490] }); run([], 20); go(2385, { jumps: [2428] }); go(2335, { jumps: [2376] }); go(b.x + 12); run([], 60); T1.idle2 = b.pressed || F1Q.games[1].down; });
  await E(() => { run(['ArrowDown'], 8); }); await shot('13_poke');
  await E(() => { run(['ArrowDown'], 3); T1.stays = 0; T1.took = 0; for (; T1.took < 200 && !F1_C.buds[1].pressed; T1.took++) run([], 1); for (let i = 0; i < 120; i++){ run([], 1); T1.stays = Math.max(T1.stays, Math.abs(camX + VW / 2 - l1Mid())); } T1.opens2 = F1_C.gates[1].k; }); await shot('14_pressed');
  // the tunnel's crumb; then 3, look low: past it to the door, back, down the hole. Moon's with him throughout
  await E(() => { mark('bud 2'); go(2600); go(2815, { jumps: [2646] }); run([], 40); T1.tunnel = F1_C.crumbs[3].got; go(3020, { jumps: [3012] }); go(3390); T1.shut3 = !go(3830, { max: 500, mayStop: true }); run([], 20); T1.seen3 = sees(F1_C.buds[2]); }); await shot('17_door3');
  await E(() => { go(3390); go(3318, { crouch: true, max: 300, mayStop: true }); for (let i = 0; i < 300 && !F1_C.buds[2].pressed; i++) run(['ArrowDown'], 1); run([], 65); }); await shot('18_low');
  // the chase, to the top of the hill: where she is against him, and whether she's in the picture, stretch by stretch
  await E(() => { mark('bud 3'); T1.runs = []; const u = update; T1.off = () => { update = u; };
    update = () => { u(); const R = F1E.R; if (!R.on) return; T1.dirt = T1.dirt || F1.musicNow() || 'none'; const k = R.broke ? 'away' : R.free ? 'close' : R.x > 5195 ? 'snagged' : 'after', d = Math.round(R.x - l1Mid()), g = f1y(R.x);
      let s = T1.runs[T1.runs.length - 1]; if (!s || s.k !== k){ s = { k, n: 0, out: 0, least: 999, from: d, cue: F1.musicNow() }; T1.runs.push(s); } s.n++; s.to = d; s.least = Math.min(s.least, d); if (R.x - 50 > camX + VW || g - 26 > camY + VH || g - 26 < camY) s.out++; };
    T1.hop = F1_HEAPS.map(m => m.x - 30); go(3390, { crouch: true }); go(4500, { jumps: T1.hop }); T1.fast = +P.vx.toFixed(2); }); await shot('21_chase');
  await E(() => { go(6000, { jumps: T1.hop }); T1.bent = Math.max(...FL.lean.map(Math.abs)); T1.seeds = FL.seeds.length; }); await shot('22_nearly');
  // the end: he's stopped at the top; she's hauled off; his hand, Moon, the call; and the level's over by itself
  await E(() => { go(7815, { jumps: T1.hop }); for (let i = 0; i < 400 && !F1_S.end; i++) run(['ArrowRight'], 1); mark('chase'); T1.off(); T1.tally = { got: F1_S.got, buds: F1_C.buds.slice(0, 3).map(b => b.pressed) }; T1.gone = F1.musicNow(); T1.arm = 0; T1.modes = new Set(); const n = T1.heard.filter(h => h === 'pingFar').length, x = l1Mid();
    T1.bright = []; const dark = () => { draw(); const d = ctx.getImageData(0, 0, VW * SCALE, VH * SCALE).data; let m = 0; for (let i = 0; i < d.length; i += 404) m = Math.max(m, d[i], d[i + 1], d[i + 2]); return m; };
    for (let i = 0; i < 900 && CUR.num === 1; i++){ if (F1_S.et >= 645 && F1_S.et % 8 === 0) T1.bright.push(dark()); T1.lasts = F1_S.et; run(['ArrowRight', 'Space'], 1); T1.arm = Math.max(T1.arm, F1_S.arm); T1.modes.add(F1_S.moon.mode); if (i === 60) LEVEL.play.key({ code: 'Space' }); if (F1_S.et === 260) window.T1.mid = 1; }
    T1.stays0 = Math.abs(l1Mid() - x); T1.lastCall = T1.heard.filter(h => h === 'pingFar').length > n; T1.moonAfter = T1.modes.has('after') && F1_S.moon.mode === 'pack'; T1.modes = 0; mark('end');
    // and on: black still, then sunset, in the same place; and he can't go back over the hill
    T1.two = { num: CUR.num, light: faLight().name, mode, over: gameover, at: l1Mid(), bright: dark() }; run([], 215); T1.two.up = dark(); go(8000); T1.two.walks = l1Mid(); T1.two.back = !go(7600, { max: 900, mayStop: true }) && l1Mid() > 7690; });
  const r = await E(() => ({ ...T1, off: 0, says: [...T1.says], still: [...T1.still], won: CUR.num === 2, x: Math.round(P.x), ...T1.tally }));
  check('finished', r.won && !r.stuck, { stuck: r.stuck, x: r.x, seconds: r.at });
  check('scenes', r.trail[0] < 0.2 && r.trail.every((v, i, a) => !i || v > a[i - 1] + 0.1) && r.trail[3] > 0.8 && r.cue1 === 'trail' && !r.glimpsed && !r.away && r.lastCall && r.got >= 4 && r.buds.every(Boolean), { tornGroundByStretch: r.trail, cue: r.cue1, seenBeforeTheChase: r.glimpsed, moonAway: r.away, lastCall: r.lastCall, crumbs: r.got, buds: r.buds });
  check('seek', r.passes && !r.early && !r.seen1 && !r.seen2 && !r.seen3 && r.shut2 && r.shut3 && r.still.length === 1, { seenAsHePasses: r.passes, onScreenFromItsDoor: [r.seen1, r.seen2, r.seen3], everMoves: r.still.length > 1 });
  check('shown', r.sees && r.folds < 1 && Math.abs(r.glance - 2126) < 30 && r.shown > 0.4, { onScreen: r.sees, folds: r.folds < 1, viewGoesTo: r.glance, theDoorAt: 2126 });
  check('poked', !r.idle2 && r.took < 120 && r.opens2 === 1 && r.stays < 30, { justStanding: !!r.idle2, pressedAfter: r.took, doorOpens: r.opens2 === 1, viewStays: Math.round(r.stays) });
  check('doorsHold', r.shut1 && r.shut2 && r.shut3, { withoutBud: [r.shut1, r.shut2, r.shut3] });
  check('moon', r.tunnel && !r.away, { withHimInTheTunnel: r.tunnel, neverAway: !r.away });
  check('unhurt', r.flashed === 0, { flashed: r.flashed });
  check('shipInView', r.unseen === 0 && r.least >= 20 && r.over === 0, { framesOut: r.unseen, leastOfIts44Showing: r.least, takenAt: r.takenAt });
  check('controls', r.says.length === 3, { says: r.says });
  // (small life, and the music's cues)
  check('life', r.gone === 'gone' && r.dirt === 'chase' && r.bent > 1.5 && r.seeds > 0, { cues: [r.dirt, r.gone], bent: r.bent, seeds: r.seeds });
  // he keeps up; she's off; she snags, and he all but has her, for a good while; she's off again, for good. She's in the picture nearly throughout, till the last of it
  { const [a, b, c, d, e] = r.runs, order = r.runs.map(s => s.k).join() === 'after,away,snagged,close,away';
    check('chase', order && r.fast > 1.8 && b.to > b.from + 120 && c.to < 75 && d.n > 300 && d.least > 30 && d.to < 100 && e.to > 250 && [a, b, c, d].every(s => s.out < s.n * 0.25) && b.cue === 'surge' && d.cue === 'chase', { order, speed: r.fast, stretches: r.runs.map(s => `${s.k}: ${(s.n / 60).toFixed(1)}s, ahead ${s.from} to ${s.to}, off screen ${s.out}`) }); }
  // he notices the first piece of her: slows, head down; once; and he can jump out of it
  const L = await E(() => { const at = (keys, n) => { beginLevel(1); Object.assign(F1_S, { walked: true, jumped: true, crawled: true, take: 1, show: 4, settled: 0.5 }); P.x = 1075; P.y = f1y(1080) - 24; let slow = 9, bowed = 0, f = 0;
      for (; f < n && l1Mid() < 1240; f++){ run(keys(f), 1); if (F1_S.look > 0 && P.grnd){ slow = Math.min(slow, Math.abs(P.vx)); if (/^b_/.test(LEVEL.pose() || '')) bowed++; } } return { slow, bowed, f, look: F1_S.look }; };
    const a = at(() => ['ArrowRight'], 400), b = at(() => F1_S.look > 8 ? ['ArrowRight', 'Space'] : ['ArrowRight'], 400); let again = 0; P.x = 1060; P.y = f1y(1065) - 24; for (let i = 0; i < 200 && l1Mid() < 1240; i++){ run(['ArrowRight'], 1); if (F1_S.look > 0) again++; }
    return { a, b, again, sprites: ['b_idleR', 'b_run0R', 'b_run7L'].every(k => HERO[k]) }; });
  check('notices', L.a.slow < 0.75 && L.a.bowed > 40 && L.a.bowed < 160 && L.a.f < 400 && L.b.bowed < 30 && !L.again && L.sprites, { slowsTo: +L.a.slow.toFixed(2), headDownFor: +(L.a.bowed / 60).toFixed(1), jumpingOut: +(L.b.bowed / 60).toFixed(1), again: L.again });
  check('handover', r.bright.length > 4 && r.bright.every(v => v < 3) && r.two.bright < 3 && r.two.num === 2 && r.two.light === 'SUNSET' && r.two.mode === 'play' && !r.two.over && Math.abs(r.two.at - 7823) < 3 && r.two.up > 150 && r.two.walks > 7990 && r.two.back, { black: r.bright, two: r.two });
  check('ending', r.arm === 1 && r.moonAfter && r.stays0 < 14 && r.lasts > 600, { handOut: r.arm, moonGoesAndComesBack: r.moonAfter, hePullsUpIn: +r.stays0.toFixed(1), seconds: +(r.lasts / 60).toFixed(1) });
  // the scene of her taking, from several places, whatever he's holding: it plays through, he never gets to her, and he's given back to the player.
  // From the cliff: she and he are both in the picture until she's gone; he turns and reaches; the creeper stops short of him, and draws back in the picture
  const scenes = await E(() => [['along the ledge', 604, 460, 'ArrowRight'], ['a jump off it', 596, 430, 'ArrowRight'], ['turning back', 604, 460, 'ArrowRight', 'ArrowLeft'], ['the far side', 230, 616, 'ArrowLeft', 'ArrowRight']].map(([from, x, y, k, then]) => {
    localStorage.removeItem(SAVE.key('sawKestrel')); beginLevel(1); P.x = x; P.y = y; for (let i = 0; i < 300 && !F1_S.take; i++) run([k], 1);
    const S = F1_S, r = { from, near: 999, arm: 0, gap: 999, cut: 0, jumpBack: 0, unseen: 0, hurt: false }; let n = 0, last = 0;
    for (; n < 900 && S.show < 4; n++){ run([then || k, 'Space'], 1); if (n === 60 || n === 300) LEVEL.play.key({ code: 'Space' });
      if (S.take < 1) r.near = Math.min(r.near, Math.abs(l1Mid() - F1_C.ship)); r.arm = Math.max(r.arm, S.arm); r.hurt = r.hurt || P.inv > 0;
      if (n > 60 && S.show === 1 && S.take < 1 && (camX > F1_C.ship - 74 || camX + VW < Math.max(l1Mid(), F1_C.ship + 74) + 14 || camX > l1Mid() - 14 || camY + 7 > P.y - 1 || camY + VH - 7 < F1_C.shipG)) r.cut++;
      if (S.finger > 0.9) r.gap = Math.min(r.gap, Math.round(l1Mid() - S.fingerTo));
      if (last - S.finger > 0.02) r.jumpBack++; if (S.finger < last && S.finger > 0.4 && S.show !== 2) r.unseen++; last = S.finger; }
    r.secs = +(n / 60).toFixed(1); const m = l1Mid(); run(['ArrowRight'], 40); r.free = l1Mid() - m > 20; r.left = S.finger; return r; }));
  check('scene', scenes.every(s => s.near > 40 && s.free && !s.hurt && s.left === 0 && !s.jumpBack && !s.unseen && s.secs < 11) && scenes.every(s => !s.cut) && scenes.slice(0, 3).every(s => s.arm === 1 && s.gap >= 12 && s.gap < 25), { scenes });
  // seen once, a jump skips it; a jump already held as it starts doesn't
  const skip = await E(() => { beginLevel(1); P.x = 604; P.y = 460; for (let i = 0; i < 300 && !F1_S.take; i++) run(['ArrowRight'], 1); run(['Space'], 60); LEVEL.play.key({ code: 'Space', repeat: true }); const held = F1_S.show;
    LEVEL.play.key({ code: 'Space' }); let n = 0; for (; n < 300 && F1_S.show < 4; n++) run([], 1); run([], 200); return { held, after: n, gone: F1_S.take >= 1, finger: F1_S.finger }; });
  check('skip', skip.held === 1 && skip.after < 60 && skip.gone && skip.finger === 0, skip);
  // the arrow: not at first, and after eight seconds standing still
  const arrow = await E(() => { beginLevel(1); run([], 200); const early = F1.guide(); run([], 400); return { early: !!early, later: F1.guide() }; });
  check('arrow', !arrow.early && !!arrow.later, arrow);
  // the ground: no square edges (never more than a pixel or two at a time, but for the dell's cliff and the tunnel's end), and every slope can be walked up, both ways
  const land = await E(() => { const begin = () => { beginLevel(1); F1_S.take = 1; F1_S.show = 4; };   // (put down in the middle of the level: her taking's behind him)
    let worst = 0, at = 0, up = []; for (let x = 1; x < F7.X0; x++){ const d = x === F1_CLIFF ? 0 : Math.abs(F1_Y[x] - F1_Y[x - 1]); if (d > worst){ worst = d; at = x; } }
    for (const [a, b] of [[60, 450], [450, 60], [620, 930], [930, 620], [1070, 2090], [2090, 1070], [2170, 2480], [2480, 2170], [2570, 2662], [2662, 2570], [2830, 3280], [3280, 2830], [3400, 3770], [3770, 3400], [5080, 7850], [7850, 5080]]){ begin(); F1E.R.wait = -1e9; P.x = a - 5; P.y = f1y(a) - 24; run([], 5); if (!go(b, { max: 2600, mayStop: true }) || T1.jumped) up.push([a, b, Math.round(l1Mid())]); }
    begin(); P.x = 535; P.y = 610; run([], 5); const top = []; for (let i = 0; i < 900; i++){ run(['ArrowRight', ...(i % 30 < 15 ? ['ArrowUp'] : [])], 1); top.push(P.y + P.h); } const outAt = Math.round(l1Mid()); let shake = 0, lx = P.x; for (let i = 0; i < 60; i++){ run(['ArrowRight'], 1); shake += Math.abs(P.x - lx); lx = P.x; }
    begin(); P.x = 2640; P.y = f1y(2645) - 24; run([], 5); go(2750, { crouch: true, max: 400, mayStop: true }); const inside = Math.round(l1Mid()); go(2650, { crouch: true, max: 400, mayStop: true }); run([], 10); const back = Math.round(l1Mid()), stands = !P.crouch;
    return { crawlsTo: inside, andBackTo: back, stands, shake: +shake.toFixed(1), worst, at, stuck: up, bank: Math.round(Math.min(...top)) , outAt }; });
  check('ground', land.worst <= 13 && land.crawlsTo >= 2750 && land.stands && land.shake < 1 && !land.stuck.length && land.outAt < 580 && land.bank > 500, land);
  // random keys: nothing thrown, and never out of the world
  const rnd = await E(() => { beginLevel(1); let s = 99, err = '', lo = 0; const R = () => (s = (s * 16807) % 2147483647) / 2147483647; let held = [];
    for (let t = 0; t < 5400 && !gameover; t++){ if (t % 16 === 0) held = [R() < 0.65 ? 'ArrowRight' : 'ArrowLeft', ...(R() < 0.4 ? ['ArrowUp'] : []), ...(R() < 0.2 ? ['ArrowDown'] : [])];
      if (t === 2700){ P.x = 3030; P.y = 300; } run(held, 1); lo = Math.max(lo, P.y); if (t % 30 === 0) try { draw(); } catch (e) { err = e.message; break; } }
    return { x: Math.round(P.x), lowest: Math.round(lo), err }; });
  check('random', !rnd.err && rnd.lowest < 800 && !errs.length, rnd);
  console.log(JSON.stringify(errs.slice(0, 5))); await b.close();
})();

// Level 2, played from start to finish (game/level-02.js): Moon goes while Barnes stares; nobody can press a button without him; the grass gives him back;
// then doors only he can hold open, one at a time, and no wrong move that can't be undone; and a field of grass that strikes, with a way under it, never by more than the cap. Screenshots go to tests/out/.
//   node tests/level02.js        Passing: every line PASS, last line [] (no page errors).
const path = require('path'), fs = require('fs');
// WIDE=1068 (or 1560) before the command plays it on a widescreen (or the widest) view, 356 (or 520) across
const { chromium } = require('playwright');
const OUT = path.join(__dirname, 'out'); fs.mkdirSync(OUT, { recursive: true });
(async () => {
  const b = await chromium.launch(), p = await b.newPage({ viewport: { width: +process.env.WIDE || 960, height: 600 } }), errs = []; p.on('pageerror', e => errs.push(String(e.message)));
  await p.addInitScript(() => { window.requestAnimationFrame = () => 0; });
  await p.goto('file://' + path.resolve(__dirname, '..', 'index.html')); await p.waitForTimeout(300);
  const E = f => p.evaluate(f), check = (name, ok, info) => console.log(JSON.stringify({ [name]: ok ? 'PASS' : 'FAIL', ...info }));
  const shot = async name => { await E(() => { ctx.setTransform(3, 0, 0, 3, 0, 0); ctx.globalAlpha = 1; draw(); }); await p.screenshot({ path: path.join(OUT, `l2_${name}.png`) }); };
  await E(() => {
    localStorage.clear(); beginLevel(2); window.T = { heard: [] }; const sfx = SND.sfx; SND.sfx = (n, o) => { T.heard.push(n); sfx(n, o); };
    window.run = (keys, n) => { for (let t = 0; t < n; t++){ for (const k in K) K[k] = false; for (const k of keys) K[k] = true; update(); } };
    window.go = (x, o = {}) => { const d = x > l1Mid() ? 1 : -1; let still = 0, last = P.x, t = 0;
      for (; t < (o.max || 900) && (x - l1Mid()) * d > 0 && !gameover; t++){ const k = [d > 0 ? 'ArrowRight' : 'ArrowLeft']; if (P.grnd && (still > 3 || (o.jumps || []).some(j => Math.abs(l1Mid() - j) < 3)) || !P.grnd && P.vy < 0) k.push('ArrowUp');
        run(k, 1); still = Math.abs(P.x - last) < 0.05 ? still + 1 : 0; last = P.x; } return (x - l1Mid()) * d <= 0; };
    // put down past the finding, with Moon on the pack
    window.put = x => { beginLevel(2); const S = F1_S; S.two = L2.FREE + 200; Object.assign(S, { found: true, free2: true, give: 200 }); F1K.moon('pack'); P.x = x - 5; P.y = f1y(x) - 24; run([], 3); };
    // a player who's learnt to read it: Moon ducks or the grass leans, and they back off and wait until it's done
    window.careful = (x, max = 3000) => { const S = F1_S; let t = 0; for (; t < max && l1Mid() < x; t++){ const q = F2_GRASS.flatMap(m => m.strikes ? m.patches : []).find(q => q.t && q.t < GR.tell + 18); run(q ? (l1Mid() > (q.wild ? q.a : q.a - 8) - 6 ? ['ArrowLeft'] : []) : ['ArrowRight'], 1); } return l1Mid() >= x; };
  });
  // the hilltop: he doesn't look up till Moon's out of sight
  const top = await E(() => { const S = F1_S, r = { moved: 0 }; const x = l1Mid(); while (S.two < L2.UPAT){ run(['ArrowRight', 'Space'], 1); if (S.two < L2.UPAT && !/^b_/.test(LEVEL.pose())) r.looked = S.two; if (S.moon.mode === 'slip' && (S.moon.x > camX + VW + 6 || S.moon.y > camY + VH + 6) && !r.gone) r.gone = S.two; if (S.moon.mode === 'grass' && !r.gone) r.gone = S.two; }
    r.moved = Math.abs(l1Mid() - x); run([], L2.FREE - S.two + 5); r.mode = S.moon.mode; const m = l1Mid(); run(['ArrowRight'], 40); r.free = l1Mid() - m > 20; return r; });
  check('hilltop', !top.looked && top.gone < 726 && !top.moved && top.mode === 'grass' && top.free, top);
  // the small patch on the way down: it strikes a runner, once, within the cap; and it looks different from the rest, by shape as well as colour. Nothing else changes: the strike that matters is still to come
  const early = await E(() => { const S = F1_S, m = F2_GRASS[2], q = m.patches[0], r = {}, mean = (f, k) => { const a = m.blades.filter(b => b.pale === f); return +(a.reduce((s, b) => s + k(b), 0) / a.length).toFixed(1); };
    r.taller = mean(true, b => b.h) - mean(false, b => b.h); r.straighter = mean(false, b => Math.abs(b.bow)) - mean(true, b => Math.abs(b.bow)); r.harmlessHasNone = F2_GRASS[0].blades.every(b => !b.pale) && F1_GRASS.blades.every(b => !b.pale);
    while (!S.hits && l1Mid() < 8420) run(['ArrowRight'], 1); const x = LG_S.shove ? LG_S.shove.from + P.w / 2 : 0; r.flash = GM_STATE.flash > 0; let lo = x; for (let i = 0; i < 40; i++){ run([], 1); lo = Math.min(lo, l1Mid()); } r.lost = Math.round(x - lo); r.cue = F1.musicNow(); go(8420); go(8190); go(8420); r.hits = S.hits; r.struck = S.struck; return r; });
  check('early', early.hits === 1 && early.flash && early.lost > 15 && early.lost <= 48 && early.taller > 2 && early.straighter > 1 && early.harmlessHasNone && !early.struck && early.cue === 'under', early);
  // without him: the poke works, the button's bare, and nobody presses it. The door holds
  const alone = await E(() => { const b = F1_C.buds[3], r = {}; go(8438); run(['ArrowDown'], 50); r.bare = b.bare; run([], 240); r.pressed = b.pressed; r.up = b.rise > 12; T.n = T.heard.filter(n => n === 'moonNear').length;
    r.spots = []; const S = F1_S, u = update; T.off = () => { update = u; }; update = () => { u(); if (r.spots[r.spots.length - 1] !== S.spot) r.spots.push(S.spot); }; r.door = !go(9300, { max: 700 }); r.faces = F1_C.flowers.filter(f => Math.abs(f.x - 9050) < 60).map(f => +f.turn.toFixed(1)); r.cue = F1.musicNow(); r.found = S.found; T.off(); return r; });
  check('withoutHim', alone.bare && !alone.pressed && alone.up && alone.door && !alone.found && alone.spots.join() === '0,1,2' && alone.faces.every(f => f < -2) && alone.cue === 'under', alone);
  const back = await E(() => { const S = F1_S, r = { flutes: T.heard.filter(n => n === 'moonNear').length }; for (let i = 0; i < 700 && !S.give; i++) run(['ArrowLeft'], 1); const x = l1Mid(), g = F2_GRASS[0], near = () => g.blades.filter(b => Math.abs(b.x - S.moon.x) < 20); run([], 50); r.opens = near().every(b => Math.abs(b.lean) > 3); r.arm = 0; r.touch = 99;
    for (let i = 0; i < 170; i++){ run([], 1); r.arm = Math.max(r.arm, S.arm); if (S.arm === 1) r.touch = Math.min(r.touch, Math.abs(S.moon.x - l1Mid())); } r.gap = x - 8590; r.mode = S.moon.mode; r.found = S.found; r.cue = F1.musicNow(); r.hits = S.hits; return r; });
  await shot('found');
  check('givenBack', back.flutes > 3 && back.opens && back.arm === 1 && back.touch < 16 && back.mode === 'pack' && back.found && back.cue === 'walk' && back.hits === 1, back);
  const door = await E(() => { go(8452); run([], 10); run(['ArrowDown'], 14); run([], 130); const r = { pressed: F1_C.buds[3].pressed }; r.through = go(9400); go(9660, { jumps: [9612] }); run([], 10); go(9750, { jumps: [9688] }); run([], 60); go(10035, { jumps: [9995] }); go(10110, { jumps: [10058] }); go(10230, { jumps: [10172] }); run([], 80); go(10760); r.hits = F1_S.hits; r.got = F1_S.got; r.quiet = !F1_S.struck; return r; });
  check('together', door.pressed && door.through && door.hits === 1 && door.quiet && door.got === 4, door);
  // the card: up while the picture's still brightening, gone before Moon goes
  const card = await E(() => { const c = frCard, seen = []; frCard = t => { seen.push(F1_S.two); c(t); }; beginLevel(2); let still = true; const x = l1Mid(); for (let i = 0; i < 420; i++){ run([], 1); draw(); if (seen[seen.length - 1] === F1_S.two && F1_S.moon.mode !== 'pack') still = false; } frCard = c; return { from: seen[0], to: seen[seen.length - 1], name: FR_CARD.name, num: FR_CARD.num, still }; });
  check('card', card.from < 160 && card.to < 352 && card.still && card.num === 'LEVEL 2', card);
  await E(() => { window.poke = () => { run([], 8); run(['ArrowDown'], 14); }; window.B = i => F1_C.buds[i]; window.shut = i => F1_C.gates[i].c.y > 0; });
  // a door to learn it on: he stays; Barnes goes through alone; then he comes, and it shuts behind them
  const learn = await E(() => { const r = {}; put(10800); r.shut = !go(11060, { max: 200 }); go(10856); poke(); run([], 500); r.stays = F1_S.moon.mode === 'sit' && !shut(4); r.through = go(11060); run([], 160); r.back = F1_S.moon.mode; run([], 200); r.shutAfter = shut(4); return r; });
  check('learn', learn.shut && learn.stays && learn.through && learn.back === 'pack' && learn.shutAfter, learn);
  // the hollow. Each button opens its own door and no other; standing to watch, he's shut out; going at once, he's in; the shelf can't be reached from below
  const hollow = await E(() => { const r = {}, open = () => [6, 7, 5].filter(i => !shut(i)).join(); put(11380); r.none = open(); go(HO.B + 4); poke(); run([], 400); r.b = open(); go(HO.A - 5); poke(); run([], 500); r.a = open();
    go(HO.B + 4); poke(); run([], 400); r.watched = !go(11720, { max: 300 }); r.high = 999; for (const x of [11500, 11560, 11620]){ go(x, { max: 200 }); for (let i = 0; i < 50; i++){ run(['ArrowUp'], 1); if (P.grnd) r.high = Math.min(r.high, P.y + 24); } }
    run([], 60); go(HO.A - 5); poke(); run([], 400); go(HO.B + 4); poke(); let t = 0; while (l1Mid() < HO.D1 + 14 && t < 400){ run(['ArrowRight'], 1); t++; } r.race = t; r.spare = +(F1_C.gates[6].k - 0.42).toFixed(2) * 270; run([], 300); r.b2 = open(); return r; });
  check('hollow', hollow.none === '' && hollow.b === '7' && hollow.a === '6' && hollow.watched && hollow.high > 600 && hollow.race < 200 && hollow.spare > 20 && hollow.b2 === '7', hollow);
  const last = await E(() => { const r = {}, up = () => { go(HO.D2 + 188, { flat: 1 }); run([], 5); go(11900, { jumps: [11944] }); run([], 15); go(11836, { jumps: [11880] }); run([], 15); go(11760, { jumps: [11820] }); run([], 15); go(HO.C + 6, { jumps: [11656] }); run([], 10); return P.y + 24 < 515; };
    r.up = up(); poke(); run([], 330); r.opens = !shut(5) && shut(6) && shut(7) && F1_S.moon.mode === 'sit';
    // the wrong way down: shut out, with him up there. It can all be done again
    go(11500); run([], 40); r.wrong = !go(11720, { max: 200 }); go(HO.A - 5); poke(); run([], 300); r.again = !shut(6); go(HO.B + 4); poke(); r.in = go(HO.D1 + 20, { max: 300, flat: 1 }); run([], 200); r.up2 = up(); poke(); run([], 200);
    go(11750, { jumps: [11618] }); go(11840); r.out = go(12110); run([], 260); r.moon = F1_S.moon.mode; return r; });
  await shot('hollow');
  check('letGo', last.up && last.opens && last.wrong && last.again && last.in && last.up2 && last.out && ['pack', 'fetch'].includes(last.moon), last);
  // stood in a doorway as it shuts: the roots wait for him, and he can walk out
  const stuck = await E(() => { const r = { bad: [] }; for (const [x, g] of [[HO.D1 + 4, 6], [HO.D2 + 4, 7]]){ put(11400); const b = F1_C.buds.find(b => b.gate === g); b.pressed = true; F1K.moon('sit'); F1_S.moon.bud = b; run([], 80); P.x = x - 5; P.y = f1y(x) - 24; l2Up(b); F1_S.moon.mode = 'join'; run([], 400); const a = l1Mid(), y = P.y; const out = go(a < HO.D1 + 20 ? 11600 : a + 20, { max: 200, flat: 1 }); if (!out || Math.abs(y - (f1y(a) - 24)) > 3) r.bad.push([x, Math.round(a), Math.round(y), out]); } return r; });
  check('doorways', stuck.bad.length <= 0, stuck);
  // the field, on a player who only charges it, running or jumping: Moon's down before it stirs; pale; the cap; and never as far as the island
  const hit = await E(() => { const S = F1_S, q = F2_GRASS[1].patches[0], r = { struckBefore: S.struck, worst: 0, best: 0 }; put(12150); P.x = 12264; P.y = FI.TOP - 24; run([], 5); while (!q.t) run(['ArrowRight'], 1); while (!S.hits) run(['ArrowRight'], 1); r.moonFirst = +S.cower.toFixed(2); r.flash = GM_STATE.flash > 0 && COL.hit === '#e6ead6'; r.safe = LG_S.win; r.after = q.t;
    for (const jump of [0, 1]) for (let i = 0, from = null, lo = 0; i < 2400; i++){ run(jump && i % 34 < 9 ? ['ArrowRight', 'ArrowUp'] : ['ArrowRight'], 1); r.best = Math.max(r.best, l1Mid()); const s = LG_S.shove; if (s){ if (from !== s.from){ from = s.from; lo = P.x; } lo = Math.min(lo, P.x); r.worst = Math.max(r.worst, Math.round(from - lo)); } } r.hits = S.hits; r.cue = F1.musicNow(); r.hint = !!F1.guide(); return r; });
  await shot('struck');
  check('charge', !hit.struckBefore && hit.moonFirst > 0.5 && hit.flash && hit.safe >= 88 && hit.after < 45 && hit.worst > 15 && hit.worst <= 48 && hit.best < 12420 && hit.hits > 10 && hit.cue === 'trail2' && hit.hint, hit);
  // from the far bank it's no better: nobody crosses from the island on foot
  const far = await E(() => { const S = F1_S, r = { best: 0 }; put(12150); P.x = 12536; P.y = FI.TOP - 24; run([], 5); for (let i = 0; i < 2400; i++){ run(i % 34 < 9 ? ['ArrowRight', 'ArrowUp'] : ['ArrowRight'], 1); r.best = Math.max(r.best, l1Mid()); } r.hits = S.hits; return r; });
  check('farBank', far.best < 12700 && far.hits > 3, far);
  // the way in is shut, and what opens it is behind him, off the top of the view; two flowers look back at it. Up there Moon must stay. Come out again too soon, and it's shut, and can all be done again; nobody's trapped
  const wayIn = await E(() => { const S = F1_S, b = F1_C.buds[9], r = {}; window.climb = () => { go(12090, { flat: 1 }); run([], 4); go(12130, { jumps: [12100] }); run([], 15); go(12072, { jumps: [12112] }); run([], 15); go(12130, { jumps: [12088] }); run([], 15); go(12056, { jumps: [12112] }); run([], 15); return Math.abs(P.y + 24 - FI.PERCH[1]) < 4; };
    put(12080); run([], 90); draw(); r.unseen = b.g < camY; r.covered = S.cover > 0.9; r.shut = !go(12340, { max: 400 }); run([], 90); r.look = F1_C.flowers.filter(f => f.x > 12090 && f.x < 12180).every(f => f.turn < -3.5); run([], 700); r.early = !!F1.guide(); run([], 300); const a = F1.guide(); r.arrow = !!a && a.x < 12160;
    P.x = 12100; P.y = f1y(12105) - 24; run([], 5); r.up = climb(); poke(); run([], 330); r.sits = S.moon.mode === 'sit' && F1_C.gates[9].k === 1; r.on = P.y; P.x = FI.A[0] + 60; P.y = FI.TOP - 24; run([], 60); r.bank = S.moon.mode === 'sit';
    P.x = 12230; P.y = f1y(12235) - 24; P.vx = 0; run([], 100); r.in = go(12306, { max: 300, flat: 1 }); go(12236, { max: 200, flat: 1 }); run([], 400); r.shutAgain = !go(12340, { max: 200, flat: 1 }); r.pack = ['pack', 'fetch'].includes(S.moon.mode); P.x = 12100; P.y = f1y(12105) - 24; run([], 5); r.up2 = climb(); poke(); run([], 200); r.again = go(12340, { max: 700, flat: 1 }); run([], 300); r.moon = S.moon.mode; r.closed = F1_C.gates[9].k < 0.1; r.open = S.cover < 0.05; return r; });
  await shot('wayIn');
  check('wayIn', wayIn.unseen && wayIn.covered && wayIn.shut && wayIn.look && !wayIn.early && wayIn.arrow && wayIn.up && wayIn.sits && wayIn.bank && wayIn.in && wayIn.shutAgain && wayIn.pack && wayIn.up2 && wayIn.again && wayIn.closed && wayIn.open && ['pack', 'fetch'].includes(wayIn.moon), wayIn);
  // the way: under it, unhurt; the roots shut; up the hole; Moon stays in the middle of it, untouched; down, and out; and he comes over the top
  const under = await E(() => { const S = F1_S, b = F1_C.buds[8], r = {}; put(12330); r.in = P.y > 636; run([], 90); r.open = S.cover < 0.05; r.shut = !go(12860, { max: 500, flat: 1 }); go(12500, { flat: 1 }); run([], 20);
    run(['ArrowUp'], 14); run(['ArrowUp', 'ArrowLeft'], 22); run([], 20); r.up = P.y < FI.TOP; go(FI.BUD + 6, { flat: 1 }); run([], 20); poke(); run([], 330); r.left = S.moon.mode === 'sit' && b.pressed; go(12512, { flat: 1 }); run([], 50); r.out = go(12860, { max: 900, flat: 1 }); r.unhurt = !S.hits; r.after = S.moon.mode; run([], 260); r.moon = S.moon.mode; return r; });
  await shot('under');
  check('under', under.in && under.open && under.shut && under.up && under.left && under.out && under.unhurt && ['pack', 'fetch'].includes(under.moon), under);
  const early2 = await E(() => { put(8190); return { read: careful(8420) && !F1_S.hits }; });
  check('read', early2.read, { ...early2 });
  const out = await E(() => { put(12880); const S = F1_S, r = {}; for (let i = 0; i < 400 && !S.out; i++) run(['ArrowRight'], 1); run([], 150); r.dir = P.dir; r.sees = FI.E[1] - Math.round(camX); r.over = gameover || F1_S.out > 280; run([], 130); return r; });
  await shot('back');
  // and on into level 3 by itself, with nothing pressed
  // with no cut and no black (Scott: "there's no time passing between 2 & 3"): he, the view, the light and the doors he's opened are all where they were, and it goes on into dusk as he walks
  const on = await E(() => { put(12880); const S = F1_S, q = {}, lum = () => { draw(); const d = ctx.getImageData(0, 0, 960, 600).data; let n = 0; for (let i = 0; i < d.length; i += 404) n += d[i] + d[i + 1] + d[i + 2]; return n / (d.length / 404) / 3; };
    for (const b of F1_C.buds) if (b.gate === 9){ b.pressed = true; b.lit = 999; F1_C.gates[9].k = 1; } for (let i = 0; i < 400 && !S.out; i++) run(['ArrowRight'], 1); let was = null, jump = 0, dark = 99, light = null, moved = 0, dusk = []; for (let i = 0; i < 420; i++){ const a = [P.x, P.y, camX, camY]; run(CUR.num === 3 ? ['ArrowRight'] : [], 1); if (CUR.num === 3 && !q.at){ q.at = i; q.gate = F1_C.gates[9].k; q.dusk = S.dusk; q.sun = faLight().name; } moved = Math.max(moved, Math.abs(P.x - a[0]), Math.abs(P.y - a[1]), Math.abs(camX - a[2]), Math.abs(camY - a[3])); if (i > 180 && i % 4 === 0 || q.at === i){ const l = lum(); dark = Math.min(dark, l); if (light !== null) jump = Math.max(jump, Math.abs(l - light)); light = l; } dusk.push(S.dusk); }
    q.moved = +moved.toFixed(2); q.dark = Math.round(dark); q.jump = +jump.toFixed(1); q.on = CUR.num === 3 && mode === 'play' && !gameover && S.three > 0 && !S.two; q.free = !S.epic && l1Mid() > 12995; for (let i = 0; i < 900 && S.fresh; i++) run(['ArrowRight', ...(i % 60 < 20 ? ['ArrowUp'] : [])], 1); q.end = [S.dusk, faLight().name, S.fresh].join(); q.up = dusk.every((v, i) => !i || v >= dusk[i - 1] - 1e-9);
    beginLevel(3); draw(); q.title = S.fresh === 0 && ctx.getImageData(400, 300, 1, 1).data[0] < 4; return q; }); out.ends = on.on;
  check('noCut', on.on && on.gate === 1 && on.dusk > 0.1 && on.dusk < 0.7 && on.moved < 9 && on.dark > 25 && on.jump < 6 && on.up && on.free && on.end === '1,DUSK,0' && on.title, on);
  check('out', out.dir === -1 && out.sees > 80 && !out.over && out.ends, out);
  const skip = await E(() => { beginLevel(2); run([], 360); LEVEL.play.key({ code: 'Space' }); run([], 70); const r = { two: F1_S.two, mode: F1_S.moon.mode }; run([], 700); r.arrowWhileLost = !!F1.guide(); return r; });
  check('skip', skip.two > 750 && skip.mode === 'grass' && !skip.arrowWhileLost, skip);
  const land = await E(() => { let worst = 0; for (let x = 8300; x < 13380; x++) worst = Math.max(worst, Math.abs(F1_Y[x] - F1_Y[x - 1])); const stuck = []; for (const [a, z] of [[7850, 8520], [8520, 7850], [9240, 10760], [10760, 9240], [11040, 11640], [11640, 11060], [12060, 12250], [12250, 12060], [12300, 12740], [12740, 12300], [12800, 12960]]){ put(a); if (!go(z, { max: 1500 })) stuck.push([a, z, Math.round(l1Mid())]); } return { worst, stuck }; });
  check('ground', land.worst <= 3 && !land.stuck.length, land);
  const rnd = await E(() => { let s = 7, err = '', lo = 0; const R = () => (s = (s * 16807) % 2147483647) / 2147483647; let held = []; beginLevel(2);
    for (let t = 0; t < 6000 && !gameover; t++){ if (t % 16 === 0) held = [R() < 0.65 ? 'ArrowRight' : 'ArrowLeft', ...(R() < 0.4 ? ['ArrowUp'] : []), ...(R() < 0.2 ? ['ArrowDown'] : [])]; if (t === 1500) put(10800); if (t === 2500) put(11400); if (t === 5000) put(12200); run(held, 1); lo = Math.max(lo, P.y); if (t % 40 === 0) try { draw(); } catch (e) { err = e.message; break; } } return { x: Math.round(P.x), lowest: Math.round(lo), err }; });
  check('random', !rnd.err && rnd.lowest < 800, rnd);
  // back to level 1: nothing of this left behind
  const one = await E(() => { beginLevel(1); run([], 30); return { two: F1_S.two, wall: L2.wall.y, light: faLight().name, crumbs: F1_C.crumbs.filter(c => c.got).length, mode: F1_S.moon.mode, cue: F1.musicNow() }; });
  check('levelOne', !one.two && one.wall < 0 && one.light === 'MORNING' && !one.crumbs && one.mode === 'pack' && !one.cue, one);
  console.log(JSON.stringify(errs.slice(0, 5))); await b.close();
})();

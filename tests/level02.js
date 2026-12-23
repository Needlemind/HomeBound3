// Level 2, played from start to finish (game/level-02.js): Moon goes while Barnes stares; nobody can press a button without him; the grass gives him back;
// it strikes, never by more than the cap; it can be read and got past unhurt; the last meadow does nothing. Screenshots go to tests/out/.
//   node tests/level02.js        Passing: every line PASS, last line [] (no page errors).
const path = require('path'), fs = require('fs');
const { chromium } = require('playwright');
const OUT = path.join(__dirname, 'out'); fs.mkdirSync(OUT, { recursive: true });
(async () => {
  const b = await chromium.launch(), p = await b.newPage({ viewport: { width: 960, height: 600 } }), errs = []; p.on('pageerror', e => errs.push(String(e.message)));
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
  const top = await E(() => { const S = F1_S, r = { moved: 0 }; const x = l1Mid(); while (S.two < L2.UPAT){ run(['ArrowRight', 'Space'], 1); if (S.two < L2.UPAT && !/^b_/.test(LEVEL.pose())) r.looked = S.two; if (S.moon.mode === 'slip' && S.moon.x > camX + VW + 6 && !r.gone) r.gone = S.two; if (S.moon.mode === 'grass' && !r.gone) r.gone = S.two; }
    r.moved = Math.abs(l1Mid() - x); run([], L2.FREE - S.two + 5); r.mode = S.moon.mode; const m = l1Mid(); run(['ArrowRight'], 40); r.free = l1Mid() - m > 20; return r; });
  check('hilltop', !top.looked && top.gone < 626 && !top.moved && top.mode === 'grass' && top.free, top);
  // without him: the poke works, the button's bare, and nobody presses it. The door holds
  const alone = await E(() => { const b = F1_C.buds[3], r = {}; go(8438); run(['ArrowDown'], 50); r.bare = b.bare; run([], 240); r.pressed = b.pressed; r.up = b.rise > 12; T.n = T.heard.filter(n => n === 'moonNear').length;
    r.spots = []; const S = F1_S, u = update; T.off = () => { update = u; }; update = () => { u(); if (r.spots[r.spots.length - 1] !== S.spot) r.spots.push(S.spot); }; r.door = !go(9300, { max: 700 }); r.faces = F1_C.flowers.filter(f => Math.abs(f.x - 9050) < 60).map(f => +f.turn.toFixed(1)); r.cue = F1.musicNow(); r.found = S.found; T.off(); return r; });
  check('withoutHim', alone.bare && !alone.pressed && alone.up && alone.door && !alone.found && alone.spots.join() === '0,1,2' && alone.faces.every(f => f < -2) && alone.cue === 'under', alone);
  const back = await E(() => { const S = F1_S, r = { flutes: T.heard.filter(n => n === 'moonNear').length }; for (let i = 0; i < 700 && !S.give; i++) run(['ArrowLeft'], 1); const x = l1Mid(), g = F2_GRASS[0], near = () => g.blades.filter(b => Math.abs(b.x - S.moon.x) < 20); run([], 50); r.opens = near().every(b => Math.abs(b.lean) > 3); r.arm = 0; r.touch = 99;
    for (let i = 0; i < 170; i++){ run([], 1); r.arm = Math.max(r.arm, S.arm); if (S.arm === 1) r.touch = Math.min(r.touch, Math.abs(S.moon.x - l1Mid())); } r.gap = x - 8590; r.mode = S.moon.mode; r.found = S.found; r.cue = F1.musicNow(); r.hits = S.hits; return r; });
  await shot('found');
  check('givenBack', back.flutes > 3 && back.opens && back.arm === 1 && back.touch < 16 && back.mode === 'pack' && back.found && back.cue === 'walk' && !back.hits, back);
  const door = await E(() => { go(8452); run([], 10); run(['ArrowDown'], 14); run([], 130); const r = { pressed: F1_C.buds[3].pressed }; r.through = go(9400); go(9660, { jumps: [9612] }); run([], 10); go(9750, { jumps: [9688] }); run([], 60); go(10035, { jumps: [9995] }); go(10110, { jumps: [10058] }); go(10230, { jumps: [10172] }); run([], 80); go(10880); r.hits = F1_S.hits; r.got = F1_S.got; r.quiet = !F1_S.struck; return r; });
  check('together', door.pressed && door.through && !door.hits && door.quiet && door.got === 4, door);
  // the first strike, on a player who only runs: Moon's down before it stirs; blue; the cap; and nothing more for a second and a half
  const hit = await E(() => { const S = F1_S, q = F2_GRASS[1].patches[0], r = {}; while (!q.t) run(['ArrowRight'], 1); r.moonFirst = +S.cower.toFixed(2); while (!S.hits && S.two < 9e4) run(['ArrowRight'], 1); const x = LG_S.shove.from + P.w / 2; r.after = q.t; r.flash = GM_STATE.flash > 0; r.safe = LG_S.win; let lo = x; for (let i = 0; i < 40; i++){ run([], 1); lo = Math.min(lo, l1Mid()); } r.lost = Math.round(x - lo); r.cue = F1.musicNow(); return r; });
  await shot('struck');
  check('strike', hit.moonFirst > 0.5 && hit.after < 45 && hit.flash && hit.safe >= 88 && hit.lost > 15 && hit.lost <= 48 && hit.cue === 'trail2', hit);
  // read it: all three meadows without a scratch. And a player who never learns still gets through
  const read = await E(() => { const r = {}; put(10700); r.first = careful(11300); r.hits1 = F1_S.hits; put(11350); r.second = careful(11980); r.hits2 = F1_S.hits;
    put(11350); r.runner = go(12740, { max: 2500 }); r.runnerHits = F1_S.hits; return r; });
  check('canBeRead', read.first && read.second && !read.hits1 && !read.hits2 && read.runner && read.runnerHits >= 3 && read.runnerHits < 9, read);
  // the eye-plant in the grass: wait for the snap, then in. The door holds till then
  const eye = await E(() => { put(12700); const r = { shut: !go(12900, { max: 300 }) }, S = F1_S, q = F2_GRASS[3].patches[1]; run([], 5); for (let i = 0; i < 600 && !q.t; i++) run(['ArrowLeft'], 1); go(12440); while (q.t) run([], 1); go(12368); run(['ArrowDown'], 14); run([], 70); r.pressed = F1_C.buds[4].pressed; r.hits = S.hits; go(12460); r.out = go(13000); return r; });
  check('eyeInTheGrass', eye.shut && eye.pressed && !eye.hits && eye.out, eye);
  // the last meadow does nothing, with all its reasons to; he looks back, and that's the level
  const out = await E(() => { const S = F1_S, r = {}; const n = S.hits, h = T.heard.length; go(13460); r.did = S.hits - n; r.tells = T.heard.slice(h).filter(n => n === 'tell').length; for (let i = 0; i < 400 && !S.out; i++) run(['ArrowRight'], 1); run([], 150); r.dir = P.dir; r.sees = 13450 - Math.round(camX); r.over = gameover; run([], 200); r.ends = gameover && win; return r; });
  await shot('back');
  check('out', !out.did && !out.tells && out.dir === -1 && out.sees > 100 && !out.over && out.ends, out);
  const skip = await E(() => { beginLevel(2); run([], 260); LEVEL.play.key({ code: 'Space' }); run([], 70); const r = { two: F1_S.two, mode: F1_S.moon.mode }; run([], 700); r.arrowWhileLost = !!F1.guide(); return r; });
  check('skip', skip.two > 650 && skip.mode === 'grass' && !skip.arrowWhileLost, skip);
  const land = await E(() => { let worst = 0; for (let x = 8300; x < F1.w; x++) worst = Math.max(worst, Math.abs(F1_Y[x] - F1_Y[x - 1])); const stuck = []; for (const [a, z] of [[7850, 8520], [8520, 7850], [9240, 10760], [10760, 9240], [11200, 11390], [11990, 12120], [12120, 11920], [12880, 13500], [13500, 12880]]){ put(a); if (!go(z, { max: 1500 })) stuck.push([a, z, Math.round(l1Mid())]); } return { worst, stuck }; });
  check('ground', land.worst <= 3 && !land.stuck.length, land);
  const rnd = await E(() => { let s = 7, err = '', lo = 0; const R = () => (s = (s * 16807) % 2147483647) / 2147483647; let held = []; beginLevel(2);
    for (let t = 0; t < 6000 && !gameover; t++){ if (t % 16 === 0) held = [R() < 0.65 ? 'ArrowRight' : 'ArrowLeft', ...(R() < 0.4 ? ['ArrowUp'] : []), ...(R() < 0.2 ? ['ArrowDown'] : [])]; if (t === 2500) put(10700); if (t === 4200) put(12200); run(held, 1); lo = Math.max(lo, P.y); if (t % 40 === 0) try { draw(); } catch (e) { err = e.message; break; } } return { x: Math.round(P.x), lowest: Math.round(lo), err }; });
  check('random', !rnd.err && rnd.lowest < 800, rnd);
  // back to level 1: nothing of this left behind
  const one = await E(() => { beginLevel(1); run([], 30); return { two: F1_S.two, wall: L2.wall.y, light: faLight().name, crumbs: F1_C.crumbs.filter(c => c.got).length, mode: F1_S.moon.mode, cue: F1.musicNow() }; });
  check('levelOne', !one.two && one.wall < 0 && one.light === 'MORNING' && !one.crumbs && one.mode === 'pack' && !one.cue, one);
  console.log(JSON.stringify(errs.slice(0, 5))); await b.close();
})();

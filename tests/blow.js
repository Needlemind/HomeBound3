// The Playground's blow rooms (game/study-blow.js): solves each as it's meant to be, tries the ways round, and mashes.
//   node tests/blow.js        Passing: every line PASS, last line [] (no page errors). Screenshots in tests/out/bl_*.png
const path = require('path'), fs = require('fs'), { chromium } = require('playwright');
const PAGE = 'file://' + path.resolve(__dirname, '..', 'index.html'), OUT = path.join(__dirname, 'out'); fs.mkdirSync(OUT, { recursive: true });
(async () => {
  const b = await chromium.launch(), p = await b.newPage({ viewport: { width: +process.env.WIDE || 960, height: 600 } }), errs = []; p.on('pageerror', e => errs.push(String(e.message)));
  await p.addInitScript(() => { window.requestAnimationFrame = () => 0; }); await p.goto(PAGE); await p.waitForTimeout(300);
  const E = (f, a) => p.evaluate(f, a), check = (n, ok, info) => console.log(JSON.stringify({ [n]: ok ? 'PASS' : 'FAIL', ...info }));
  const shot = async n => { await E(() => { ctx.setTransform(3, 0, 0, 3, 0, 0); ctx.globalAlpha = 1; draw(); }); await p.screenshot({ path: path.join(OUT, `bl_${n}.png`) }); };
  await E(() => { localStorage.clear(); beginLevel(0);
    window.b_run = (keys, n) => { for (let t = 0; t < n; t++) { for (const k in K) K[k] = false; for (const k of keys) K[k] = true; update(); } };
    window.b_until = (f, keys, n = 900) => { let t = 0; while (!f() && t++ < n) b_run(typeof keys === 'function' ? keys() : keys, 1); return t < n; };
    window.b_room = i => { P.x = BL_ROOMS[i].at; P.y = BL_ROOMS[i].y - 24; P.vx = P.vy = 0; PG.play.key({ code: 'KeyR' }); b_run([], 10); };
    window.b_u = () => BL_S.u;
    // to x, hopping whatever's in the way: the boulder, or a gap
    window.b_go = (x, n = 600) => b_until(() => P.grnd && Math.abs(l1Mid() - x) < 2.5, () => { const d = Math.sign(x - l1Mid()), s = BL_STONES.find(s => !s.fly && (s.x - l1Mid()) * d > 0 && Math.abs(s.x - l1Mid()) < 34 && Math.abs(x - l1Mid()) > 20), gap = P.x > 960 && P.grnd && !BL_SLABS.some(c => Math.abs(l1Mid() + d * 9 - c.x) < 40); return [d > 0 ? 'ArrowRight' : 'ArrowLeft', ...(P.grnd && (s || gap) || P.afloat ? ['ArrowUp'] : [])]; }, n);
    // stands past the boulder's middle, and waits for it to go over
    window.b_send = (s, d) => { const i = s.i; if (b_u() > 170) b_until(() => b_u() < 5 && b_u() > 0, []); b_go(s.x + d * 32); b_until(() => s.fly, [], 300); b_until(() => !s.fly, [], 200); return s.i === i + d; };
    // up on top of it
    window.b_up = s => { b_until(() => b_u() > 95 && b_u() < 110, [], 400); b_go(s.x - 34); b_until(() => BLW.on(s) && Math.abs(l1Mid() - s.x) < 9, () => P.grnd && !BLW.on(s) ? ['ArrowUp', 'ArrowRight'] : l1Mid() < s.x - 3 ? ['ArrowRight'] : l1Mid() > s.x + 3 ? ['ArrowLeft'] : [], 120); return BLW.on(s); };
    b_run([], 30); });
  const s = r => E(r => { const s = BL_STONES[r]; return { i: s.i, x: Math.round(s.x), him: Math.round(l1Mid()), feet: Math.round(P.y + P.h) }; }, r);
  check('too heavy to push', await E(() => { b_run(['ArrowRight'], 150); return BL_STONES[0].i === 1 && l1Mid() < 210; }), await s(0));
  check('the ledge is on the screen', await E(() => camX + VW > 358 + 14), await E(() => ({ right: Math.round(camX + VW) })));
  check('the first blow does something', await E(() => { b_until(() => BL_STONES[0].fly, []); b_until(() => !BL_STONES[0].fly, []); return BL_STONES[0].i === 0; }), await s(0));
  check('and back over him', await E(() => b_send(BL_STONES[0], 1)), await s(0)); await E(() => { b_go(258); b_run([], 15); }); await shot('1_tip');
  check('it goes over him', await E(() => { const s = BL_STONES[0]; b_until(() => s.fly && s.fly.t > 14, [], 400); return LG_S.win === 0; })); await shot('1_over');
  check('too high without it', await E(() => { b_room(0); b_go(330); let top = 999; for (let t = 0; t < 400; t++) { b_run(t % 60 < 30 ? ['ArrowRight', 'ArrowUp'] : ['ArrowRight'], 1); top = Math.min(top, P.y + P.h); } window.b_top = top; return P.x < 358 && top > 225; }), await E(() => ({ top: b_top })));
  check('STEP', await E(() => { b_room(0); const s = BL_STONES[0], a = b_send(s, 1); b_go(280); b_until(() => b_u() > 95 && b_u() < 110, []); b_up(s); b_run(['ArrowRight', 'ArrowUp'], 20); b_run(['ArrowRight'], 30); return a && P.y + P.h === 219; }), await s(0)); await shot('1_up');
  check('THROWN: too high even off it', await E(() => { b_room(1); const s = BL_STONES[1]; const a = b_send(s, 1); b_up(s); let top = 999; for (let t = 0; t < 40; t++) { b_run(['ArrowRight', 'ArrowUp'], 1); top = Math.min(top, P.y + P.h); } window.b_top = top; return a && top > 180; }), await s(1));
  check('THROWN', await E(() => { b_room(1); const s = BL_STONES[1], a = b_send(s, 1), u = b_up(s); window.b_i = [a, u, b_u()]; b_until(() => s.fly && s.fly.t > 40, [], 400); return a && u && BLW.on(s); }), await E(() => ({ i: b_i, feet: P.y + P.h }))); await shot('2_up');
  check('and off', await E(() => { b_run(['ArrowRight', 'ArrowUp'], 4); b_run(['ArrowRight'], 56); return P.y + P.h === 160 && P.x > 838; }), await s(1));
  check('ACROSS', await E(() => { b_room(2); const s = BL_STONES[2], a = [b_send(s, 1), b_send(s, 1), b_send(s, 1)], u = b_up(s); window.b_i = [a, u, b_u()]; b_until(() => s.fly && s.fly.t > 40, [], 400); return u && s.i === 3; }), await E(() => ({ i: b_i }))); await shot('3_up');
  check('and away', await E(() => { b_run(['ArrowRight', 'ArrowUp'], 4); b_run(['ArrowRight'], 56); return P.y + P.h === 160 && P.x > 1388; }), await s(2));
  // the door
  await E(() => { b_room(3); window.b_ask = () => { b_until(() => BL_STONES[3].fly, []); b_until(() => !BL_STONES[3].fly, []); b_go(1748); b_until(() => b_u() < 3, [], 400); return b_until(() => BLK.S.moon.mode === 'sit', ['ArrowDown'], 90); }; });
  check('DOOR: with Moon on the bud, not room enough, even crawling', await E(() => { const a = b_ask(); let top = 0; b_until(() => { top = Math.max(top, BL_DOOR.h); return b_u() === 239; }, []); b_run([], 60); setCrouch(true); const h = P.h; setCrouch(false); window.b_i = [a, top, h]; return a && top > 7 && top < h - 2 && BL_DOOR.h === 0 && BLK.S.moon.mode === 'pack'; }), await E(() => ({ i: b_i }))); 
  check('DOOR: nor flat out, from the bud', await E(() => { b_room(3); b_ask(); b_until(() => b_u() === 238, ['ArrowRight', 'ArrowDown']); b_run(['ArrowRight', 'ArrowDown'], 60); return P.x + P.w <= 1846; }), await s(3));
  await E(() => { b_room(3); b_go(1692); b_run([], 15); }); await shot('4_tip');
  check('DOOR: one move, and it is on the bud', await E(() => { b_room(3); return b_send(BL_STONES[3], 1) && BLW.wedged(BL_DOOR); }), await s(3)); await E(() => b_run([], 70)); await shot('4_open');
  check('DOOR: it stays there, and the door stays up', await E(() => { b_run([], 700); return BLW.wedged(BL_DOOR) && !BL_STONES[3].fly && BL_DOOR.h === 56; }), await s(3));
  check('DOOR: and out', await E(() => b_go(1920, 400)), await s(3));
  check('DOOR: and Moon on the bud when it comes', await E(() => { b_room(3); b_ask(); b_go(1692, 200); b_until(() => BLW.wedged(BL_DOOR), [], 900); b_run([], 90); return BLW.wedged(BL_DOOR) && BLK.S.moon.mode === 'pack' && BL_DOOR.h === 56; }), await E(() => ({ m: BLK.S.moon.mode, h: BL_DOOR.h })));
  check('DOOR: again, it is shut', await E(() => { b_room(3); return BL_DOOR.h === 0 && !BL_C.buds[0].pressed && BL_STONES[3].i === 0; }));
  check('no catching on the slabs', await E(() => { b_room(0); const s = BL_STONES[0]; let c = 0; b_send(s, -1); b_go(180); b_until(() => b_u() === 100, []); for (let t = 0; t < 14; t++) { const x = P.x; b_run(['ArrowRight'], 1); if (P.x - x < 0.4 && t > 4) c++; } window.b_c = c; return !c; }), await E(() => ({ c: b_c, him: l1Mid() })));
  await E(() => { b_room(2); b_go(1040); b_until(() => BL_STONES[2].fly && BL_STONES[2].fly.t > 20, []); }); await shot('3_over');
  check('out of the water', await E(() => { b_room(2); b_until(() => P.afloat, ['ArrowRight', 'ArrowUp'], 900); const w = P.afloat; return w && b_until(() => P.grnd && P.y + P.h < 308, () => frame % 40 < 20 ? ['ArrowRight', 'ArrowUp'] : ['ArrowRight'], 500); }), await s(2));
  // the see-saw: the pebbles go before he does; out at the end he's flung to the ledge, nearer the middle he's short; and out of the pit he can always get back
  await E(() => { window.b_saw = x => { b_room(4); const s = BL_STONES[4]; b_until(() => s.i === 1 && !s.fly, [], 900); b_until(() => s.i === 0 && !s.fly, [], 900); b_go(x); let f = 0; b_until(() => (f = f || BL_S.fling) && P.grnd, [], 500); b_run([], 20); return [!!f, Math.round(l1Mid()), Math.round(P.y + P.h)]; }; });
  check('SEE-SAW: the pebbles show him', await E(() => { b_room(4); b_go(2262); b_until(() => BLW.saws[0].loose.some(p => p.go === 2), [], 900); return BLW.saws[0].loose[0].x > 2620 && LG_S.win === 0; }), await E(() => ({ x: BLW.saws[0].loose.map(p => Math.round(p.x)) })));
  { const r = await E(() => [2366, 2372, 2380, 2384].map(b_saw)); check('SEE-SAW: flung over', r.every(q => q[0] && q[1] > 2612 && q[2] === 230), { r }); }
  { const r = await E(() => [2320, 2331, 2344, 2350].map(b_saw)); check('SEE-SAW: and not from nearer in', r.every(q => q[2] >= 298), { r }); }
  check('SEE-SAW: back out of the pit', await E(() => { b_room(4); b_go(2262); P.x = 2560; P.y = 340; b_run([], 20); return P.y + P.h === 372 && b_until(() => P.grnd && P.y + P.h < 316, () => frame % 40 < 12 ? ['ArrowLeft', 'ArrowUp'] : ['ArrowLeft'], 700); }), await s(4));
  check('SEE-SAW: the ledge is too high from the pit, and the gap too wide to jump', await E(() => { let top = 999, far = 0; b_room(4); P.x = 2570; P.y = 340; for (let t = 0; t < 400; t++) { b_run(t % 60 < 30 ? ['ArrowRight', 'ArrowUp'] : ['ArrowRight'], 1); top = Math.min(top, P.y + P.h); } b_room(4); b_until(() => BL_S.u > 20 && BL_S.u < 30, []); b_until(() => P.x > 2374, ['ArrowRight']); b_run(['ArrowRight', 'ArrowUp'], 70); window.b_top = [top, Math.round(P.x)]; return top > 240 && P.y + P.h > 230; }), await E(() => ({ i: b_top })));
  // two and a half minutes of mashing in each: the boulder's always on one of its slabs, he's never held anywhere, and nothing's got past without it
  const bad = await E(() => { let q = 11; const rnd = () => (q = q * 16807 % 2147483647) / 2147483647, bad = [], hits = []; for (let r = 0; r < 5; r++) { b_room(r); let keys = [], n = 0, h = 0, still = 0, lx = 0, w = 0; for (let t = 0; t < 9000; t++) { if (--n <= 0) { n = 4 + rnd() * 50; keys = [rnd() < 0.12 ? 'ArrowDown' : rnd() < 0.55 ? 'ArrowRight' : 'ArrowLeft']; if (rnd() < 0.4) keys.push('ArrowUp'); } b_run(keys, 1);
      const s = BL_STONES[r]; if (LG_S.win > w) h++; w = LG_S.win; still = Math.abs(P.x - lx) < 0.5 ? still + 1 : 0; lx = P.x; const c = LEVEL.colliders.some(c => c.t === 'g' && ov(P.x + 2, P.y + 3, P.w - 4, P.h - 7, c.x, c.y, c.w, c.h)); if (!s.fly && s.x !== s.room.cells[s.i].x || c || still > 600 || !Number.isFinite(P.x + P.y)) { bad.push([r, t, Math.round(P.x), Math.round(P.y), c, still]); break; } if (P.x > (r === 3 ? 1950 : 1500)) break; } hits.push(h); } return { bad, hits }; });
  check('no traps', !bad.bad.length, bad);
  check('back in the Playground', await E(() => { P.x = LB_SK; P.y = 270; b_run([], 20); return PG.water === 315 && P.grnd; }));
  console.log(JSON.stringify(errs)); await b.close();
})();

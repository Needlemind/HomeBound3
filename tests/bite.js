// The Playground's Snapper rooms (game/study-bite.js): solves each as it's meant to be, and tries the ways round it.
//   node tests/bite.js        Passing: every line PASS, last line [] (no page errors). Screenshots in tests/out/bt_*.png
const path = require('path'), fs = require('fs'), { chromium } = require('playwright');
const PAGE = 'file://' + path.resolve(__dirname, '..', 'index.html'), OUT = path.join(__dirname, 'out'); fs.mkdirSync(OUT, { recursive: true });
(async () => {
  const b = await chromium.launch(), p = await b.newPage({ viewport: { width: +process.env.WIDE || 960, height: 600 } }), errs = []; p.on('pageerror', e => errs.push(String(e.message)));
  await p.addInitScript(() => { window.requestAnimationFrame = () => 0; }); await p.goto(PAGE); await p.waitForTimeout(300);
  const E = f => p.evaluate(f), check = (n, ok, info) => console.log(JSON.stringify({ [n]: ok ? 'PASS' : 'FAIL', ...info }));
  const shot = async n => { await E(() => { ctx.setTransform(3, 0, 0, 3, 0, 0); ctx.globalAlpha = 1; draw(); }); await p.screenshot({ path: path.join(OUT, `bt_${n}.png`) }); };
  await E(() => { localStorage.clear(); beginLevel(0);
    window.b_run = (keys, n) => { for (let t = 0; t < n; t++) { for (const k in K) K[k] = false; for (const k of keys) K[k] = true; update(); } };
    window.b_to = (x, n = 900) => { let t = 0; while (Math.abs(l1Mid() - x) > 1.5 && t++ < n) b_run([l1Mid() < x ? 'ArrowRight' : 'ArrowLeft'], 1); b_run([], 8); return t < n; };
    window.b_until = (f, keys, n = 900) => { let t = 0; while (!f() && t++ < n) b_run(typeof keys === 'function' ? keys() : keys, 1); return t < n; };
    window.b_room = i => { P.x = BT_ROOMS[i].at; P.y = BT_ROOMS[i].y - 24; P.vx = P.vy = 0; PG.play.key({ code: 'KeyR' }); b_run([], 30); };
    window.b_over = () => { b_run(['ArrowRight', 'ArrowUp'], 2); b_until(() => 0, ['ArrowRight'], 34); };
    b_run([], 30); });
  await shot('1_start');
  // walking, running and jumping at an open jaw: always put out on the side he came in
  check('bites', await E(() => { let max = 0, n = 0; for (let t = 0; t < 2400; t++) { const s = BT_JAWS[0].shut; b_run(t % 50 < 3 ? ['ArrowRight', 'ArrowUp'] : ['ArrowRight'], 1); if (BT_JAWS[0].shut > s) n++; max = Math.max(max, l1Mid()); } window.b_max = max; return n > 5 && max < 400; }), await E(() => ({ max: b_max })));
  check('room1', await E(() => { b_room(0); b_to(150); b_run(['ArrowRight', 'ArrowUp'], 3); b_run(['ArrowRight'], 40); return P.y + P.h === 262; })); await shot('1_ledge');
  check('room1 rolled in', await E(() => { b_until(() => BT_STONES[0].x > 250, () => P.grnd && P.x < 172 ? ['ArrowRight', 'ArrowUp'] : ['ArrowRight'], 600); b_run([], 40); const ok = b_until(() => BT_JAWS[0].hold, ['ArrowRight'], 1500); b_run([], 20); return ok; }), await E(() => ({ x: P.x, stone: BT_STONES[0].x }))); await shot('1_jammed');
  check('room1 through', await E(() => { b_over(); b_run(['ArrowRight'], 30); return l1Mid() > 414; }), await E(() => ({ x: P.x })));
  check('comes out his side', await E(() => { b_to(436); b_run(['ArrowDown'], 4); b_run([], 90); return !BT_JAWS[0].hold && BT_STONES[0].x > 430; }), await E(() => ({ stone: BT_STONES[0].x })));
  // the log: asked from the bank, it's gone, and the jaw's in the way; asked from on it, over he goes
  check('log from the bank', await E(() => { b_room(1); b_to(565); b_run(['ArrowDown'], 3); b_run([], 60); const gone = !BT_JAWS[1].hold; let m = 0; b_until(() => { m = Math.max(m, l1Mid()); return BT_JAWS[1].hold; }, ['ArrowRight'], 900); return gone && m < 600 && BT_JAWS[1].hold === BT_LOG; }));
  check('swimming is no use', await E(() => { b_room(1); b_until(() => P.afloat, ['ArrowRight'], 400); let top = 999; for (let t = 0; t < 900; t++) { b_run(t % 40 < 20 ? ['ArrowRight', 'ArrowUp'] : ['ArrowRight'], 1); if (P.x > 840) top = Math.min(top, P.y + P.h); } window.b_top = top; return P.x < 860; }), await E(() => ({ top: b_top, x: P.x })));
  check('and he can get back on it', await E(() => { b_until(() => P.x < 690, ['ArrowLeft'], 900); b_until(btOnLog, () => frame % 30 < 12 ? ['ArrowLeft', 'ArrowUp'] : ['ArrowLeft'], 300); b_run([], 10); return btOnLog(); }), await E(() => ({ x: P.x, y: P.y })));
  await E(() => { b_room(1); b_to(640); }); await shot('2_on');
  check('log from on it', await E(() => { b_run(['ArrowDown'], 3); b_run([], 70); return btOnLog() && BT_LOG.x > 660; })); await shot('2_off');
  check('and up', await E(() => { b_until(() => BT_LOG.wait > 0, []); b_run(['ArrowRight'], 15); b_run(['ArrowRight', 'ArrowUp'], 3); b_run(['ArrowRight'], 40); return P.grnd && P.y + P.h <= 252 && P.x > 855; }), await E(() => ({ x: P.x, y: P.y + P.h })));
  // two jaws, one boulder
  check('two jaws: the first', await E(() => { b_room(2); b_run(['ArrowRight', 'ArrowUp'], 3); b_until(() => BT_JAWS[2].hold, ['ArrowRight'], 1500); b_run([], 5); b_over(); b_to(1138); return BT_JAWS[2].hold && l1Mid() > 1124; })); await shot('3_first');
  check('two jaws: the second shuts him out', await E(() => { let m = 0; for (let t = 0; t < 1500; t++) { b_run(t % 60 < 3 ? ['ArrowRight', 'ArrowUp'] : ['ArrowRight'], 1); m = Math.max(m, l1Mid()); } return m > 1262 && m < 1360; }));
  check('two jaws: asked for it back', await E(() => { b_to(1138); b_until(() => BTK.S.moon.mode === 'pack', []); b_run(['ArrowDown'], 3); b_run([], 90); return !BT_STONES[1].in && BT_STONES[1].x > 1140; }), await E(() => ({ s: BT_STONES[1].x, x: P.x })));
  check('two jaws: on, up and off', await E(() => { const s = BT_STONES[1]; if (l1Mid() > s.x) { b_run(['ArrowLeft', 'ArrowUp'], 3); b_run(['ArrowLeft'], 30); }
    b_until(() => s.x > 1225, () => l1Mid() < 1127 && l1Mid() > s.x ? [] : ['ArrowRight'], 1500); b_until(() => BT_PLATE.y === BT.U, []); return b_until(() => BT_JAWS[3].hold, ['ArrowRight'], 1500); }), await E(() => ({ s: BT_STONES[1].x, x: P.x, y: P.y }))); await shot('3_second');
  check('two jaws: out', await E(() => { b_run([], 10); b_over(); b_run(['ArrowRight'], 60); return l1Mid() > 1374; }), await E(() => ({ x: P.x })));
  // five minutes of mashing in each room: nobody's ever stuck. From wherever he's got to, each thing's still where it can be had
  check('no traps', await E(() => { let q = 7; const rnd = () => (q = q * 16807 % 2147483647) / 2147483647, bad = []; for (let r = 0; r < 3; r++) { b_room(r); let keys = [], n = 0;
    for (let t = 0; t < 18000; t++) { if (--n <= 0) { n = 4 + rnd() * 50; keys = [rnd() < 0.6 ? 'ArrowRight' : 'ArrowLeft']; if (rnd() < 0.35) keys.push('ArrowUp'); if (rnd() < 0.2) keys = ['ArrowDown']; } b_run(keys, 1); if (P.x > 1660) break;
      const m = l1Mid(), [s1, s3] = BT_STONES, w = (s, j) => { const J = BT_JAWS[j]; return s.in || s.fly || BTK.S.moon.mode === 'tap' || (s.x - J.x) * (m - J.x) > 0; };
      if (s1.x < 180 || s1.x > 474 || s3.x < 889 || s3.x > 1465 || r === 0 && m < 474 && m > 14 && !w(s1, 0) || r === 2 && m > 889 && m < 1190 && s3.x < 1200 && !w(s3, 2) || !Number.isFinite(P.x + s1.y + s3.y)) { bad.push([r, t, Math.round(m), Math.round(s1.x), Math.round(s3.x)]); break; } } }
    window.b_bad = bad; return !bad.length; }), await E(() => ({ bad: b_bad })));
  check('back in the Playground', await E(() => { P.x = LB_SK; P.y = 270; b_run([], 20); return PG.water === 315 && P.grnd; })); await shot('4_seek');
  console.log(JSON.stringify(errs)); await b.close();
})();

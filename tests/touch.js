// A phone, played with two real fingers (one on Right, one on the other side): the run, the slide, the skim, the eye-plant. One Action button does all but the run. Keys can hide a move that thumbs can't make.
//   NODE_PATH=$(npm root -g) node tests/touch.js        Passing: every line PASS, last line [] (no page errors).
const { chromium } = require('playwright'), path = require('path');
(async () => { const b = await chromium.launch(), errs = [];
  for (const [name, w, h] of [['upright', 375, 667], ['small', 360, 640], ['sideways', 667, 375]]){
    const cx = await b.newContext({ hasTouch: true, isMobile: true, viewport: { width: w, height: h }, deviceScaleFactor: 2 }), p = await cx.newPage(); p.on('pageerror', e => errs.push(e.message));
    await p.addInitScript(() => { window.requestAnimationFrame = () => 0; }); await p.goto('file://' + path.resolve(__dirname, '..', 'index.html')); const cdp = await cx.newCDPSession(p), E = (f, a) => p.evaluate(f, a), check = (n, ok, o) => console.log(JSON.stringify({ [name + ': ' + n]: ok ? 'PASS' : 'FAIL', ...o }));
    const box = id => E(id => { const r = document.getElementById(id).getBoundingClientRect(); return { x: r.x, y: r.y, w: r.width, h: r.height, on: getComputedStyle(document.getElementById(id)).visibility === 'visible' }; }, id);
    // the fingers that are down now: [[button, id]]
    let was = 0; const fingers = async list => { const pts = []; for (const [id, n] of list){ const q = await box(id); pts.push({ x: q.x + q.w / 2, y: q.y + q.h / 2, id: n }); } await cdp.send('Input.dispatchTouchEvent', { type: pts.length > was ? 'touchStart' : pts.length ? 'touchMove' : 'touchEnd', touchPoints: pts }); was = pts.length; };
    const run = n => E(n => { for (let i = 0; i < n; i++) update(); draw(); }, n);
    await E(() => { beginLevel(1); update(); draw(); }); const j1 = await box('bJ'), s1 = await box('bA');
    await E(() => { beginLevel(4); F1_S.four = L4.FREE; F1K.moon('pack'); update(); draw(); }); const j4 = await box('bJ'), all = {}; for (const id of ['bL', 'bR', 'bJ', 'bA', 'bM']) all[id] = await box(id);
    const inside = Object.values(all).every(q => q.x >= 0 && q.y >= 0 && q.x + q.w <= w && q.y + q.h <= h), ids = Object.keys(all), over = ids.some((a, i) => ids.slice(i + 1).some(c => { const A = all[a], C = all[c]; return A.x < C.x + C.w - 1 && C.x < A.x + A.w - 1 && A.y < C.y + C.h - 1 && C.y < A.y + A.h - 1; }));
    check('the buttons', s1.on && all.bA.on && inside && !over && Math.abs(j1.x - j4.x) < 1 && Math.abs(j1.y - j4.y) < 1, { inside, over, action: [Math.round(all.bA.w), Math.round(all.bA.h)] });
    // the first water, with one thumb on Right and the other on Action
    await E(() => { P.x = LK.SHORE - 420; P.y = f1y(P.x) - 24; P.vx = 0; for (let i = 0; i < 5; i++) update(); }); await fingers([['bR', 1]]); let n = 0; while (n++ < 400 && await E(() => l1Mid() < L4_WET[0][0] - 45)) await run(3); await fingers([['bR', 1], ['bA', 2]]); await run(40); const skims = await E(() => F1_S.skims + P.skim); await run(200); const over1 = await E(() => l1Mid() > F4.waters[0].b - 20);
    await fingers([]); await run(5); const let_ = await E(() => !K.ArrowDown && !K.ArrowRight && !touchCrouch); check('skims', skims > 0 && over1 && let_, { skims, over1, let: let_ });
    // a thumb slid from Right to Left and back, never lifted; then lifted
    await E(() => { beginLevel(1); for (let i = 0; i < 30; i++) update(); }); const ks = () => p.waitForTimeout(50).then(() => E(() => [!!K.ArrowLeft, !!K.ArrowRight].join())), sl = []; await fingers([['bR', 1]]); sl.push(await ks()); await fingers([['bL', 1]]); sl.push(await ks()); await fingers([['bR', 1]]); sl.push(await ks()); await fingers([['bL', 1]]); await fingers([]); sl.push(await ks());
    check('the thumb slides', sl.join(' ') === 'false,true true,false false,true false,false', { sl });
    // level 3's first root arch, the same way
    await E(() => { beginLevel(3); F1_S.three = L3.FREE + 5; update(); draw(); }); await E(() => { const S = F1_S, a = RN_ARCH[0]; S.boots = S.flew = true; P.x = a.x - 260; P.y = f1y(P.x) - 24; for (let i = 0; i < 4; i++) update(); draw(); });
    await fingers([['bR', 1]]); n = 0; while (n++ < 200 && await E(() => P.x < RN_ARCH[0].x - 50)) await run(2); await fingers([['bR', 1], ['bA', 2]]); await run(4); const v = await E(() => P.slide > 0); for (let i = 0; i < 40 && await E(() => P.x < RN_ARCH[0].x + RN_ARCH[0].w + 8); i++) await run(2); const under = await E(() => P.x > RN_ARCH[0].x + RN_ARCH[0].w); await fingers([]); await run(6);
    check('slides', v && under && await E(() => !P.crouch), { slid: v, under });
    // an eye-plant (level 4's, on the hill): beside it, Action pokes it and holds it down
    await E(() => { beginLevel(4); F1_S.four = L4.FREE; F1K.moon('pack'); const q = F1_C.buds.find(q => q.gate === 11); P.x = q.x - 5; P.y = q.g - 24; P.vx = 0; for (let i = 0; i < 20; i++) update(); draw(); }); const before = await E(() => F1_C.buds.find(q => q.gate === 11).pressed); await fingers([['bA', 1]]); await run(120); const after = await E(() => F1_C.buds.find(q => q.gate === 11).pressed); await fingers([]); await run(6); check('pokes', !before && after && await E(() => !P.crouch), { before, after });
    // the menus, with no Down button: Action turns a password's letter on, and Jump back; on the end's screen Action plays the level again
    const tap = async id => { await fingers([[id, 1]]); await fingers([]); }; await E(() => { quitToTitle(); openPass(); draw(); }); const a0 = await E(() => passSlots[passCur]); await tap('bA'); const a1 = await E(() => passSlots[passCur]); await tap('bJ'); const a2 = await E(() => passSlots[passCur]);
    await E(() => { beginLevel(4); gameover = win = true; overAt = frame; for (let i = 0; i < 400; i++) update(); }); const ended = await E(() => canReplay()); await tap('bA'); const again = await E(() => !gameover && mode === 'play' && CUR.num === 4); check('menus', a1 !== a0 && a2 === a0 && ended && again, { a0, a1, a2, ended, again });
    if (process.argv[2]){ await E(() => { beginLevel(4); F1_S.four = L4.FREE; F1K.moon('pack'); update(); draw(); }); await p.screenshot({ path: path.join(process.argv[2], 'touch_' + name + '.png') }); } await cx.close(); }
  console.log(JSON.stringify(errs)); await b.close(); })();

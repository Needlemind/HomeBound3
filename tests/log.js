// The play log (game/telemetry.js): off in the tests, with ?nolog, and while LOG_URL is empty; on with ?log and a
// stand-in address (the network is intercepted: nothing reaches a real sheet). Its rows: the session; a level begun
// (chosen, test play, replay) with who is played and the game's own state; a restart; put back with why; a checkpoint;
// counts into the clear, not a row each; the clear with its seconds and active seconds; a pause; a quit with its time;
// a scripted move not a reset; the game finished once; nothing but the game's own fields.
//   node tests/log.js        Passing: every line PASS, last line [] (no page errors).
const path = require('path');
const { chromium } = require('playwright');
const FILE = 'file://' + path.resolve(__dirname, '..', 'index.html');
const STAND_IN = 'https://script.google.com/macros/s/TEST/exec';
(async () => {
  const b = await chromium.launch(); const errs = [];
  const check = (name, ok, detail) => console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${ok ? '' : '  ' + JSON.stringify(detail)}`);
  async function page(q, url){
    const p = await b.newPage(), posts = [];
    p.on('pageerror', e => errs.push(e.message));
    await p.route('https://script.google.com/**', (route, req) => { posts.push(JSON.parse(req.postData() || '{}')); route.fulfill({status: 200, body: 'ok'}); });
    await p.addInitScript(u => { window.requestAnimationFrame = () => 0; localStorage.clear(); if(u) window.TEST_LOG_URL = u; }, url || '');
    await p.goto(FILE + q); await p.waitForTimeout(300);
    return {p, posts};
  }
  let {p} = await page('', STAND_IN);
  check('off in an automated browser (every other test)', (await p.evaluate(() => TELE.on)) === false);
  await p.close(); ({p} = await page('?log&nolog', STAND_IN));
  check('off with ?nolog', (await p.evaluate(() => TELE.on)) === false);
  await p.close(); ({p} = await page('?log'));
  check('off with no address (LOG_URL empty, no sheet yet)', (await p.evaluate(() => TELE.on)) === false);
  await p.close();

  let posts; ({p, posts} = await page('?log', STAND_IN));
  const V = await p.evaluate(() => HB3_VERSION);
  check('on with ?log and an address; the version set (digits and dots)', (await p.evaluate(() => TELE.on)) === true && /^\d+\.\d+\.\d+$/.test(V), V);
  await p.evaluate(() => {
    const run = n => { for(let i = 0; i < n; i++) update(); };
    GAME.logState = () => ({moon: 'baby'});                         // (what the game will tell it: here, made up)
    run(2);                                                         // the title: the session row
    beginLevel(LEVELS.length - 1); run(200);                        // the last level, chosen (finishing it finishes the game)
    reset(); run(30);                                               // restarted (the pause menu's Restart)
    TL('reset', 'pit'); run(5); TL('reset', 'grabbed'); run(5);    // put back twice
    TL('ev', 'checkpoint', {i: 1}); TL('count', 'tendril'); TL('count', 'tendril'); TL('count', 'glide');
    TL('moved'); P.x += 300; P.y -= 200; run(5);                                // a scripted move: not a reset
    run(60); gameover = true; win = true; overAt = frame; run(3);   // cleared (the last level: the game finished)
    reset(); run(30);                                               // played again from its end
    paused = true; run(2); paused = false; run(2);                  // a pause
    quitToTitle(); run(2);                                          // quit
    testRun = true; beginLevel(LEVELS.length - 1); run(10); gameover = true; win = true; run(3); quitToTitle(); run(2); testRun = false;   // test play, cleared
    TELE.flush();
  });
  await p.waitForTimeout(300);
  const rows = posts.flatMap(x => (x.ev || []).map(e => Object.assign({pid: x.pid, v: x.v}, e)));
  const of = e => rows.filter(r => r.e === e), one = e => of(e)[0] || {};
  check('posted: a random player code, the version, rows in order of time', rows.length > 0 && rows.every(r => /^[a-z0-9]{4,}$/.test(r.pid) && r.v === V) && rows.every((r, i) => !i || r.t >= rows[i - 1].t), rows.slice(0, 3));
  const last = await p.evaluate(() => ({num: LEVELS[LEVELS.length - 1].num, name: LEVELS[LEVELS.length - 1].name}));
  const S = one('session');
  check('session: touch, screen size, best level reached', S.touch === false && S.w > 0 && S.h > 0 && S.best >= 1, S);
  const lv = of('level');
  check('level begun: chosen, then replay, then test play; who is played; the game\'s state', lv.length === 3 && lv[0].lv === last.num && lv[0].how === 'chosen'
    && lv[0].name === last.name && lv[0].who === 'barnes' && lv[0].game && lv[0].game.moon === 'baby'
    && lv[1].how === 'replay' && lv[2].how === 'test' && lv[2].test === true, lv);
  check('restart: counted and sent', of('restart').length === 1 && of('restart')[0].lv === last.num, of('restart'));
  const rs = of('reset');
  check('put back: the fall and the grab, with why (and no false "other", nor for the scripted move)', rs.length === 2 && rs[0].why === 'pit' && rs[1].why === 'grabbed', rs);
  check('checkpoint: sent', of('checkpoint').length === 1 && of('checkpoint')[0].i === 1, of('checkpoint'));
  check('counts: into the clear, no row each', !of('tendril').length && !of('count').length);
  const C = of('clear')[0] || {};
  check('clear: its seconds and active seconds, restarts, resets, who, counts', C.lv === last.num && C.secs >= 0 && C.active >= 4 && C.active <= 7
    && C.restarts === 1 && C.resets === 2 && C.who === 'barnes' && C.n && C.n.tendril === 2 && C.n.glide === 1, C);
  check('pause: sent', of('pause').length === 1 && of('pause')[0].lv === last.num, of('pause'));
  const Q = of('quit');
  check('quit: the replay, with its time (none for the cleared test play)', Q.length === 1 && Q[0].lv === last.num && Q[0].active >= 0 && Q[0].restarts === 0, Q);
  check('complete: the game finished once (not again in test play)', of('complete').length === 1 && of('complete')[0].game.moon === 'baby', of('complete'));
  check('nothing personal: only the game\'s own fields', rows.every(r => Object.keys(r).every(k => ['pid', 'v', 't', 'e', 'lv', 'st', 'touch', 'w', 'h', 'best', 'how', 'name', 'test',
    'who', 'game', 'n', 'secs', 'active', 'resets', 'restarts', 'x', 'y', 'tox', 'toy', 'why', 'i', 'pts', 'by'].includes(k))), [...new Set(rows.flatMap(Object.keys))]);
  await p.close();

  // a level that plays itself: no active time, no idling
  ({p, posts} = await page('?log', STAND_IN));
  await p.evaluate(() => {
    const run = n => { for(let i = 0; i < n; i++) update(); };
    run(2); beginLevel(0); LEVEL.scripted = true; for(const k in K) K[k] = false; run(2400);   // forty seconds, nothing pressed: watched, not idle
    gameover = true; win = true; overAt = frame; run(3); LEVEL.scripted = false; TELE.flush();
  });
  await p.waitForTimeout(300);
  const rows2 = posts.flatMap(x => x.ev || []), of2 = e => rows2.filter(r => r.e === e), cl2 = of2('clear')[0];
  check('a level that plays itself: no idle row, no active time in its clear', !of2('idle').length && cl2 && cl2.active === undefined && cl2.secs >= 0, {idle: of2('idle'), clear: cl2});
  await b.close();
  console.log(JSON.stringify(errs));
})();

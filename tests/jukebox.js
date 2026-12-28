// The jukebox (game/jukebox.js): in from the title by key and by tap, every song plays, choosing one again goes on to its next part, a part leads into the next by itself,
// the spectrum moves, a finger scrolls the list, and leaving puts the title's song back. It listens in real time, so it takes about 40 seconds.
const { chromium } = require('playwright');
const path = require('path');
(async () => {
  const b = await chromium.launch({ args: ['--autoplay-policy=no-user-gesture-required'] }), p = await b.newPage({ viewport: { width: 960, height: 600 } }), errs = []; let bad = 0;
  p.on('pageerror', e => errs.push(e.message)); const wait = ms => p.waitForTimeout(ms), E = f => p.evaluate(f), key = k => p.keyboard.press(k);
  const check = (n, ok, o) => { if (!ok) bad++; console.log(JSON.stringify({ [n]: ok ? 'PASS' : 'FAIL', ...o })); };
  await p.goto('file://' + path.resolve(__dirname, '..', 'index.html')); await wait(500);
  const st = () => E(() => ({ mode, on: JB_TRACKS[JB.playing].name, part: JB.part, piece: MUSIC.state.piece && MUSIC.state.piece.name, sec: MUSIC.state.sec, want: JB_TRACKS[JB.playing].parts[JB.part][0], at: +jbAt().toFixed(1), loud: MUSIC.spectrum(JB.bins) ? Math.max(...JB.bins) : 0 }));
  const real = await E(() => JB_TRACKS.flatMap(T => T.parts.filter(q => !MUSIC.pieces[T.piece].sections[q[0]]).map(q => T.name + ':' + q[0])));
  check('partsExist', real.length === 0, { real });
  // every part a level asks for is in its song (but a hush, 'still', needn't be): the list is written by hand, and this is what says when it's behind
  const src = f => require('fs').readFileSync(path.resolve(__dirname, '..', 'game', f), 'utf8'), cues = await E(() => Object.fromEntries(JB_TRACKS.map(T => [T.name, T.parts.map(q => q[0])]))), secs = await E(() => Object.fromEntries(JB_TRACKS.map(T => [T.name, Object.keys(MUSIC.pieces[T.piece].sections)]))), missing = [];
  for (const [name, files] of [['KESTREL', ['level-01.js', 'field-life.js']], ['GRASS', ['level-02.js']], ['BOOTS', ['level-03.js', 'level-03-night.js']], ['LAKE', ['level-04.js']], ['RIDGE', ['level-05.js']], ['ROCKS', ['level-06.js']]]) for (const f of files) for (const line of src(f).split('\n').filter(l => /musicNow = |nightCue = |F1\.music = /.test(l) && !/start = play\.start/.test(l))) for (const [, s] of line.matchAll(/'(\w+)'/g)) if (secs[name].includes(s) && s !== 'still' && !cues[name].includes(s)) missing.push(name + ':' + s);
  // and no level plays a note of its own: it says what's happened (SND.hit, SND.sfx, musicNow), and the score says what that sounds like
  const inLevels = require('fs').readdirSync(path.resolve(__dirname, '..', 'game')).filter(f => /^(level|field)-/.test(f) && /MUSIC\.(tap|sting|piece|instrument|section)\(/.test(src(f)));
  check('scoreOnly', inLevels.length === 0, { inLevels });
  check('nothingMissing', missing.length === 0, { missing });
  await key('KeyJ'); await wait(1500); const inn = await st(); check('fromTheTitle', inn.mode === 'jukebox' && inn.piece === 'title' && inn.loud > 20, inn);
  const each = []; for (let i = 0; i < await E(() => JB_TRACKS.length); i++) { if (i) await key('ArrowDown'); if (i) await key('Enter'); await wait(1600); each.push(await st()); }
  check('everySong', each.every(s => s.part === 0 && s.sec === s.want && s.loud > 20) && new Set(each.map(s => s.on)).size === each.length, { each: each.map(s => `${s.on} ${s.sec} ${s.loud}`) });
  await E(() => { JB.cur = 3; jukePlay(3); }); await wait(900); await key('Enter'); await wait(900); const n1 = await st(); check('nextPart', n1.part === 1 && n1.sec === 'walk', n1);
  await E(() => jbStart(1, 4)); await wait(800); const len = await E(() => jbLen(JB_TRACKS[1], 4)); await wait(len * 1000 + 1200); const n2 = await st(); check('leadsOn', n2.part === 5 && n2.sec === 'gone', n2);
  await key('Escape'); await wait(1500); const out = await E(() => ({ mode, piece: MUSIC.state.piece.name })); check('leaving', out.mode === 'title' && out.piece === 'title', out);
  const cx = await b.newContext({ hasTouch: true, isMobile: true, viewport: { width: 960, height: 600 } }), q = await cx.newPage(); q.on('pageerror', e => errs.push(e.message)); await q.goto('file://' + path.resolve(__dirname, '..', 'index.html')); await q.waitForTimeout(400);
  const touch = await q.evaluate(() => { const r = c.getBoundingClientRect(), ev = (x, y) => ({ target: c, clientX: r.left + x * r.width / VW, clientY: r.top + y * r.height / VH }), o = { is: TOUCH }, J = MODES.jukebox; GAME.titleTap({ x: VW / 2, y: TITLE.y + TITLE.rows.findIndex(r => r[1] === 'jukebox') * TITLE.gap + 3 }); o.in = mode; const L = JB_L();
    J.down(ev(160, L.top + 60)); J.move(ev(160, L.top + 20)); o.scrolled = JB.scroll > 1; J.tap(ev(160, L.top + 20)); o.notPlayed = JB.playing === 0; JB.scroll = 0; JB.vel = 0; J.down(ev(160, L.top + 5 + L.pitch * 2)); J.tap(ev(160, L.top + 5 + L.pitch * 2)); o.tapped = JB.playing; draw(); const B = JB_BACK(); J.tap(ev(B.x + 8, B.y + 5)); o.out = mode; return o; });
  check('touch', touch.is && touch.in === 'jukebox' && touch.scrolled && touch.notPlayed && touch.tapped === 2 && touch.out === 'title', touch);
  console.log(JSON.stringify(errs)); await b.close(); process.exit(bad || errs.length ? 1 : 0);
})();

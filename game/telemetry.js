// ═══ The play log: anonymous, game-only, invisible ═══
// From HOMEBOUND 2's (its game/telemetry.js), rebuilt for HOMEBOUND 3 from the start (MEASURING.md says what it's for
// and how it's read). Records what happens in play and posts it, in small batches, to the owner's Google Sheet through
// an Apps Script web app (its receiving end: tools/sheet-logger.gs). What it records: levels begun (on from the last,
// chosen, test play, replay) and cleared, with the time taken (real seconds, and active seconds: paused, hidden and
// idle time taken off), which hero was played, each restart and each time he's put back (Bible Rule #3: no death,
// only delay and retry, so this is the cost of failing), checkpoints, where he goes (every 4 seconds), the views
// stopped at, pauses, idling, quits, full-screen scenes, and the game finished. No names, no contact details, nothing
// typed: a random player code kept on this device, and the game's own numbers. Nothing is shown on screen.
//
// Off when: LOG_URL is empty (until the owner makes HB3's sheet); the page's address has ?nolog; or the browser is
// automated (the tests), unless ?log. Bump HB3_VERSION with each build given to players, so their rows can be told apart.
// The game reports through TL() (engine/level.js), which does nothing if this file is missing or the log is off:
//   TL('reset', 'pit')            put back, and why (a fall, a grab by the planet...)
//   TL('ev', 'checkpoint', {i})   anything worth a row of its own
//   TL('count', 'tendril')        a thing that happens often: counted into the level's clear row, no row each
//   TL('moved')                   a scripted move carried him far in a frame: not a reset
//   TL('hit', 'thorns')           something hurt him
// The game can say more through GAME (game/hb3.js), each optional:
//   GAME.hero()      who is being played: 'barnes' (the default) or 'moon'; sent with each level and clear
//   GAME.logState()  a small object of the game's own state (Moon's stage, powers held), sent with each level begun
// A level that plays itself sets LEVEL.scripted (no active time, no idling); a level that hands straight on to the next
// with no end card is logged cleared as the next begins.
const LOG_URL = '';                // HB3's own sheet's web app address (…/exec), once made: tools/sheet-logger.gs
const HB3_VERSION = '0.1.0';

const TELE = (() => {
  const q0 = location.search;
  // (the log's own test gives a stand-in address, and only an automated browser may)
  const url = LOG_URL || (navigator.webdriver && window.TEST_LOG_URL) || '';
  const on = !!url && !/[?&]nolog\b/.test(q0) && (!navigator.webdriver || /[?&]log\b/.test(q0));
  const rid = () => Math.random().toString(36).slice(2, 10);
  let pid = 'anon';
  try { pid = localStorage.getItem('homebound3-pid') || rid(); localStorage.setItem('homebound3-pid', pid); } catch(e){}
  const sid = rid(), t0 = performance.now(), q = [];
  const secs = () => Math.round((performance.now() - t0) / 100) / 10;
  const r = n => Math.round(n);
  const hero = () => { try { return GAME.hero ? GAME.hero() : 'barnes'; } catch(e){ return '?'; } };
  const state = () => { try { return GAME.logState ? GAME.logState() : undefined; } catch(e){ return undefined; } };
  // which level (its number, 1 on) and where in it (a chaptered level's checkpoint) an event belongs to
  const here = () => (mode === 'play' && CUR) ? {lv: CUR.num, st: LEVEL && LEVEL.cp !== undefined ? LEVEL.cp : undefined} : {};
  function log(e, d){
    if(!on) return;
    q.push(Object.assign({t: secs(), e}, here(), d || {}));
    if(q.length >= 25) flush();
  }
  function flush(final){
    if(!on || !q.length) return;
    const body = JSON.stringify({pid, sid, v: HB3_VERSION, ev: q.splice(0)});
    try {
      if(final && navigator.sendBeacon && navigator.sendBeacon(url, new Blob([body], {type: 'text/plain'}))) return;
      fetch(url, {method: 'POST', mode: 'no-cors', keepalive: true, headers: {'Content-Type': 'text/plain'}, body}).catch(() => {});
    } catch(e){}
  }
  if(on){
    addEventListener('visibilitychange', () => { if(document.hidden){ log('hidden'); flush(true); } });
    addEventListener('pagehide', () => flush(true));
    setInterval(() => flush(), 60000);
  }

  // what was true last frame
  const S = {started: false, mode: null, lvNo: 0, cur: null, frame: 0, t0: 0, act: 0, go: false, paused: false,
             px: 0, py: 0, supp: 0, resets: 0, restarts: 0, n: {}, trail: [], trailF: 0,
             lastIn: 0, idle: false, idleAt: 0, vis: null, scene: null, sceneF: 0, test: false, cleared: -2};
  const wall = () => r(performance.now() / 1000 - S.t0);
  // a level that plays itself (LEVEL.scripted) has no active time and no idling: it's watched
  const scripted = () => !!(LEVEL && LEVEL.scripted);
  const tally = () => ({secs: wall(), active: scripted() ? undefined : r(S.act / 60), resets: S.resets, restarts: S.restarts,
                        who: hero(), n: Object.keys(S.n).length ? Object.assign({}, S.n) : undefined});
  function endTrail(){ if(S.trail.length){ log('trail', {lv: S.lvNo, pts: S.trail.join(';')}); S.trail = []; } }
  function begin(how){
    if(S.cur) endTrail();
    S.cur = CUR; S.lvNo = CUR.num; S.frame = frame; S.t0 = performance.now() / 1000; S.act = 0; S.go = false;
    S.resets = 0; S.restarts = 0; S.n = {}; S.trailF = 0; S.idle = false; S.lastIn = 0; S.vis = null;
    S.px = P.x; S.py = P.y; S.supp = 2; S.test = !!testRun;
    log('level', {how, name: CUR.name, test: S.test || undefined, who: hero(), game: state()});
  }

  function tick(){
    if(!on) return;
    if(!S.started){ S.started = true; log('session', {touch: !!TOUCH, w: innerWidth, h: innerHeight, best: bestLevel() + 1}); }
    // scenes and other full-screen modes: how long each was open
    const M = MODES[mode] ? mode : null;
    if(S.scene && M !== S.scene){ log('scene', {name: S.scene, secs: r(S.sceneF / 60)}); S.scene = null; }
    if(M){ if(!S.scene){ S.scene = M; S.sceneF = 0; } S.sceneF++; }
    // handed straight on to the next level with no end card: the one before was cleared, though it never set gameover
    if(mode === 'play' && S.mode === 'play' && S.cur && CUR !== S.cur && !S.go && LEVELS.indexOf(CUR) === LEVELS.indexOf(S.cur) + 1){
      S.go = true; S.cleared = LEVELS.indexOf(S.cur); log('clear', Object.assign({lv: S.lvNo, st: undefined}, tally())); }
    // into a level: on from the one just cleared (through its scene, if any), or chosen (the title, the level select,
    // a password), or test play
    // (a scene inside a level, a MODES one, and back: the same level carries on, not begun again)
    if(mode === 'play' && (!S.cur || CUR !== S.cur)) begin(S.cleared === LEVELS.indexOf(CUR) - 1 ? 'on' : testRun ? 'test' : 'chosen');
    else if(S.mode === 'play' && mode !== 'play' && !MODES[mode] && S.cur){
      if(!S.go) log('quit', Object.assign({lv: S.lvNo}, tally()));
      endTrail(); flush(); S.cur = null;
    }
    if(mode === 'title' || mode === 'select' || mode === 'pass') S.cleared = -2;   // (back at a menu: what's begun next is chosen)
    S.mode = mode;
    if(mode !== 'play') return;

    if(paused && !S.paused) log('pause');
    S.paused = paused;
    if(paused){ S.frame = frame; return; }

    // begun again: the engine's frame count goes back to 0 (a restart from the pause menu, or replaying a cleared level)
    if(frame < S.frame){ if(S.go){ begin('replay'); return; } S.restarts++; S.supp = 2; log('restart', {x: r(S.px), y: r(S.py)}); }
    S.frame = frame;

    // cleared it
    if(gameover && !S.go){
      S.go = true; S.cleared = LEVELS.indexOf(CUR); log('clear', tally()); endTrail();
      if(CUR === LEVELS[LEVELS.length - 1] && !S.test) log('complete', {game: state()});
      flush();
    }
    if(gameover) return;

    // active time: not hidden, not idle
    if(!document.hidden && !S.idle) S.act++;
    // put back somewhere he didn't walk to (a checkpoint after a fall): further in a frame than he can move
    if(S.supp > 0) S.supp--;
    else if(Math.hypot(P.x - S.px, P.y - S.py) > 90){ S.resets++; log('reset', {why: 'other', x: r(S.px), y: r(S.py), tox: r(P.x), toy: r(P.y)}); }
    S.px = P.x; S.py = P.y;
    // idle: half a minute with nothing held, until a key is pressed again (a view being taken in isn't idle)
    if(VIS.cur || scripted()){ S.idle = false; S.lastIn = frame; }
    else if(Object.keys(K).some(k => K[k])){ if(S.idle){ log('back', {secs: r((frame - S.idleAt) / 60)}); S.idle = false; } S.lastIn = frame; }
    else if(!S.idle && frame - S.lastIn > 1800){ S.idle = true; S.idleAt = S.lastIn; S.act = Math.max(0, S.act - 1800); log('idle', {x: r(P.x), y: r(P.y)}); }
    // where he is, every 4 seconds: enough to draw where people go and where they linger
    if(S.trailF++ % 240 === 0){ S.trail.push(r(P.x) + ',' + r(P.y)); if(S.trail.length >= 30) endTrail(); }
    // the views
    if(VIS.cur && VIS.cur !== S.vis) log('vista', {x: r(VIS.cur.x)});
    S.vis = VIS.cur;
  }
  // hooks the game calls through TL (engine/level.js)
  const reset = why => { if(!on || mode !== 'play') return; S.resets++; S.supp = 150; log('reset', {why, x: r(P.x), y: r(P.y)}); };
  const ev = (e, d) => {
    if(!on) return;
    if(e === 'checkpoint') S.supp = 150;               // (a checkpoint can move him: not a reset)
    log(e, d);
  };
  const count = name => { if(on) S.n[name] = (S.n[name] || 0) + 1; };
  const moved = () => { if(on) S.supp = 2; };
  const hit = by => { if(on && mode === 'play') log('hit', {by, x: r(P.x), y: r(P.y)}); };
  return {tick: () => { try { tick(); } catch(e){} }, log, flush, reset, ev, count, hit, moved, get on(){ return on; }, version: HB3_VERSION};
})();

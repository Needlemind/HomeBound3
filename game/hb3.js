// ═══ HOMEBOUND 3: the game's wiring ═══
// The list of levels, and GAME: the game-wide hooks the engine calls (see ENGINE.md). For now the Playground
// (game/playground.js) and the rough versions of levels 1 to 6 (game/level-01.js to level-06.js). Everything here is the game's to change; engine/ needn't.

LEVELS.push(
  {L: PG, num: 0, name: 'THE PLAYGROUND', password: 'PLAY', hint: 'ARROWS MOVE. UP OR SPACE JUMPS. DOWN CROUCHES', song: 'playground',
   vistas: PG_VISTAS, build(){ this.terrain = tiledTerrain(PG, pgPaint); }},   // (in tiles: engine/terrain.js)
  {L: F1, num: 1, name: 'KESTREL', password: 'FIELD', hint: '',   // (it teaches the controls itself)
   song: 'morning',      // (the music a sketch, V for the old stand-in: game/score.js)
   light: 0, from: {...F1.spawn}, build(){ this.terrain = F1_TERRAIN || faBuild(); }},
  {L: F1, num: 2, name: 'GRASS', password: 'SUNSET', hint: '', song: 'morning',   // (the rough version: game/level-02.js. Level 1's music, for now)
   light: 1, from: {x: L2.X - 5, y: f1y(L2.X) - 24}, build(){ this.terrain = F1_TERRAIN || faBuild(); }},
  {L: F1, num: 3, name: 'BOOTS', password: 'DUSK', hint: '', song: 'morning',   // (the rough version: game/level-03.js)
   light: 2, from: {x: L3.X - 5, y: f1y(L3.X) - 24}, build(){ this.terrain = F1_TERRAIN || faBuild(); }},
  {L: F1, num: 4, name: 'LAKE', password: 'MIST', hint: '', song: 'morning',   // (the rough version: game/level-04.js)
   light: LAKE, from: {x: LK.SHORE - 22, y: f1y(LK.SHORE - 17) - 24}, build(){ this.terrain = F1_TERRAIN || faBuild(); }},
  {L: F1, num: 5, name: 'RIDGE', password: 'STONE', hint: '', song: 'ridge',   // (the rough version: game/level-05.js)
   light: LAKE, from: {x: F5.marks.start - 5, y: f1y(F5.marks.start) - 24}, build(){ this.terrain = F1_TERRAIN || faBuild(); }},
  {L: F1, num: 6, name: 'ROCKS', password: 'BLOW', hint: '', song: 'rocks',   // (game/level-06.js)
   light: LAKE, from: {x: F6.marks.start - 5, y: f1y(F6.marks.start) - 24}, build(){ this.terrain = F1_TERRAIN || faBuild(); }},
);

const TITLE = {at: 0, y: 106, gap: 9, rows: [['LEVEL 1, KESTREL', 1], ['THE BIG ONE, LEVEL 6', 'big'], ['THE STEP, LEVEL 7', 'step'], ['THE SECOND ROOM, LEVEL 7', 'under'], ['THE SQUEEZE, LEVEL 7', 'squeeze'], ['THE GULLY, LEVEL 7', 'gully'], ['THE PLAYGROUND', 0], ['JUKEBOX', 'jukebox']]};
Object.assign(GAME, {
  swim: 0.74,                              // the boots do the work (level-04.js: it still never beats the current)
  floats: 14,                              // no underwater levels in this game (Scott): out of his depth, he floats, in it to the waist
  id: 'homebound3',                        // save keys: homebound3-best, homebound3-progress
  titleSong: 'title',
  testPlay: true,                          // while the game is being made: T on the title opens every level
  vistaHint: 'STAND STILL A MOMENT TO TAKE IN THE VIEW',
  guide: () => LEVEL.guide && !gameover ? LEVEL.guide() : null,   // the hint arrow, if the level gives one
  // the title's menu, while the game's being made: up and down choose, Space or Enter starts, or click one; 1 is still level 1, and J the jukebox (game/jukebox.js). A click
  // anywhere else only gives the game the keyboard (Scott: a click used to start the Playground, so 1 could never be pressed)
  titleKey(e){ const go = n => { if(n === 'jukebox'){ openJukebox(); return true; } if(n === 'big'){ bigGo(); return true; } if(n === 'step'){ stepGo(); return true; } if(n === 'squeeze'){ sevenGo(2); return true; } if(n === 'gully'){ sevenGo(3); return true; } if(n === 'under'){ underGo(); return true; } if(n === 'skim'){ skimGo(); return true; } testRun = true; beginLevel(n); return true; };
    if(e.code === 'Digit1') return go(1); if(e.code === 'Digit2') return go(2); if(e.code === 'Digit3') return go(3); if(e.code === 'Digit4') return go(4); if(e.code === 'Digit5') return go(5); if(e.code === 'Digit6') return go(6); if(e.code === 'Digit7') return go('step'); if(e.code === 'KeyJ') return go('jukebox');
    if(e.code === 'ArrowUp' || e.code === 'KeyW' || e.code === 'ArrowDown' || e.code === 'KeyS'){ const n = TITLE.rows.length; TITLE.at = (TITLE.at + (e.code === 'ArrowUp' || e.code === 'KeyW' ? n - 1 : 1)) % n; return true; }
    return e.code === 'Space' || e.code === 'Enter' ? go(TITLE.rows[TITLE.at][1]) : false; },
  titleTap(p){ const i = TITLE.rows.findIndex((r, i) => Math.abs(p.x - VW / 2) < 80 && Math.abs(p.y - TITLE.y - i * TITLE.gap - 3) < TITLE.gap / 2 + 0.1);
    if(i >= 0){ TITLE.at = i; return this.titleKey({code: 'Space'}); }
    if(Math.abs(p.y - 179) < 6 && Math.abs(p.x - VW / 2) < 70){ if(p.x < VW / 2) openSelect(true); else openPass(); } return true; },   // (T and P, where they're written)
  onBeginLevel(n){ const E = LEVELS[n]; if(E.from){ E.L.spawn = E.from; faSet(E.light); } },   // (the time of day, and where he starts)
  tick(){ SND.cue(); },                    // the music follows him (game/sound.js)
  goal(){
    const ex = LEVEL.exit;
    if(ov(P.x, P.y, P.w, P.h, ex.x - 9, ex.y - 16, 18, 16)){
      gameover = true; win = true; overAt = frame; P.vx = 0;
      burst(ex.x, ex.y - 8, FRM.silver[1], 24);   // silver sparks: the game's own colours, never Immortal's gold SND.sfx('win');
    }
  },
  drawPickups(){                           // the way on: a silver post with a bronze cap, its light blinking (the frame's colours)
    const ex = LEVEL.exit; ctx.fillStyle = FRM.silver[2]; ctx.fillRect(ex.x - 1, ex.y - 16, 2, 16); ctx.fillStyle = FRM.silver[0]; ctx.fillRect(ex.x - 1, ex.y - 16, 1, 16);
    ctx.fillStyle = FRM.bronze[1]; ctx.fillRect(ex.x - 2, ex.y - 18, 4, 3);
    if((frame >> 4) & 1){ ctx.fillStyle = FRM.bronze[3]; ctx.fillRect(ex.x - 1, ex.y - 18, 2, 2); }
  },
  drawEnd(t){
    ctx.fillStyle = FRM.bg + '0.85)'; ctx.fillRect(60, 150, VW - 120, 25);
    pxc(CUR.name, 155, FRM.gold[1]);                    // the level's name: Immortal's gold, as on its card (Visual Dictionary: Level card)
    if(t > 60 && (blink >> 4) & 1) pxc(TOUCH ? 'TAP TO GO ON' : 'SPACE TO GO ON', 165, FRM.help);
  },
  drawStars(t){ ctx.fillStyle = '#02040c'; ctx.fillRect(0, 0, VW, VH);
    for(let i = 0; i < 60; i++){ ctx.fillStyle = (t + i * TITLE.gap) % 120 < 5 ? '#ffffff' : '#3a4a70'; ctx.fillRect((i * 97) % VW, (i * 37) % VH, 1, 1); } },
  drawTitle(t){ skimGone(); sevenGone();
    this.drawStars(t);
    ctx.fillStyle = '#16305a'; ctx.beginPath(); ctx.arc(VW / 2, VH + 150, 230, 0, 7); ctx.fill();   // the blue planet's rim
    // the title is a menu: Barnes's silver lettering on a bronze shadow (Visual Dictionary: Frame); the planet behind is the world's
    const title = 'HOMEBOUND 3', s = 3, tx = (VW - textW(title) * s) >> 1;
    pxs(title, tx + 1, 41, s, FRM.bronze.slice(0, 3).reverse().concat(FRM.bronze[0], FRM.bronze[0])); pxs(title, tx, 40, s, FRM.silver);
    pxc('THE PLAYGROUND', 66, FRM.bronze[2]);
    ctx.drawImage(HERO.idleR, (VW - HW) >> 1, 75);
    TITLE.rows.forEach(([name], i) => { const on = !TOUCH && i === TITLE.at, y = TITLE.y + i * TITLE.gap; pxc(name, y, on || TOUCH ? FRM.text : FRM.help);
      if(on && (t >> 4) % 4){ const x = (VW - textW(name)) >> 1; ctx.fillStyle = FRM.bronze[2]; for(let k = 0; k < 3; k++) ctx.fillRect(x - 9 + k, y + k, 1, 5 - k * 2); } });
    pxc('T  TEST PLAY     P  PASSWORD', 176, FRM.help); if(!TOUCH) pxc('UP AND DOWN TO CHOOSE, SPACE TO START, OR CLICK', 187, FRM.bronze[2]);
  },
});

// start up: the title, with the first level ready behind it
loadLevel(0); reset(); mode = 'title';
startEngine();

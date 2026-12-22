// ═══ HOMEBOUND 3: the game's wiring ═══
// The list of levels, and GAME: the game-wide hooks the engine calls (see ENGINE.md). For now the Playground
// (game/playground.js) and the rough version of level 1 (game/level-01.js). Everything here is the game's to change; engine/ needn't.

LEVELS.push(
  {L: PG, num: 0, name: 'THE PLAYGROUND', password: 'PLAY', hint: 'ARROWS MOVE. UP OR SPACE JUMPS. DOWN CROUCHES', song: 'playground',
   vistas: PG_VISTAS, build(){ this.terrain = tiledTerrain(PG, pgPaint); }},   // (in tiles: engine/terrain.js)
  {L: F1, num: 1, name: 'FIELD 1', password: 'FIELD', hint: 'ARROWS MOVE. UP OR SPACE JUMPS. DOWN CROUCHES', song: 'playground',   // (Scott's to name; the music a stand-in)
   build(){ this.terrain = tiledTerrain(F1, f1Paint); }},
);

Object.assign(GAME, {
  id: 'homebound3',                        // save keys: homebound3-best, homebound3-progress
  titleSong: 'title',
  testPlay: true,                          // while the game is being made: T on the title opens every level
  vistaHint: 'STAND STILL A MOMENT TO TAKE IN THE VIEW',
  guide: () => LEVEL.guide && !gameover ? LEVEL.guide() : null,   // the hint arrow, if the level gives one
  titleKey(e){ if(e.code !== 'Digit1') return false; testRun = true; beginLevel(1); return true; },   // (while the game's being made)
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
    if(t > 60 && (blink >> 4) & 1) pxc(TOUCH ? 'TAP TO GO ON' : 'FIRE TO GO ON', 165, FRM.help);
  },
  drawTitle(t){
    ctx.fillStyle = '#02040c'; ctx.fillRect(0, 0, VW, VH);
    for(let i = 0; i < 60; i++){ ctx.fillStyle = (t + i * 11) % 120 < 5 ? '#ffffff' : '#3a4a70'; ctx.fillRect((i * 97) % VW, (i * 37) % VH, 1, 1); }
    ctx.fillStyle = '#16305a'; ctx.beginPath(); ctx.arc(VW / 2, VH + 150, 230, 0, 7); ctx.fill();   // the blue planet's rim
    // the title is a menu: Barnes's silver lettering on a bronze shadow (Visual Dictionary: Frame); the planet behind is the world's
    const title = 'HOMEBOUND 3', s = 3, tx = (VW - textW(title) * s) >> 1;
    pxs(title, tx + 1, 41, s, FRM.bronze.slice(0, 3).reverse().concat(FRM.bronze[0], FRM.bronze[0])); pxs(title, tx, 40, s, FRM.silver);
    pxc('THE PLAYGROUND', 66, FRM.bronze[2]);
    ctx.drawImage(HERO.idleR, (VW - HW) >> 1, 96);
    if((t >> 5) & 1) pxc(TOUCH ? 'TAP TO START' : 'SPACE TO START', 140, FRM.text);
    pxc('T  TEST PLAY     P  PASSWORD', 160, FRM.help); if(!TOUCH) pxc('1  LEVEL 1, THE ROUGH VERSION', 172, FRM.bronze[2]);
  },
});

// start up: the title, with the first level ready behind it
loadLevel(0); reset(); mode = 'title';
startEngine();

// ═══ HOMEBOUND 3: the game's wiring ═══
// The list of levels, and GAME: the game-wide hooks the engine calls (see ENGINE.md). For now one level, the
// Playground (game/playground.js). Everything here is the game's to change; engine/ needn't.

LEVELS.push(
  {L: PG, num: 1, name: 'THE PLAYGROUND', password: 'PLAY', hint: 'ARROWS MOVE. UP OR SPACE JUMPS. DOWN CROUCHES', song: 'playground',
   vistas: PG_VISTAS, build(){ this.terrain = tiledTerrain(PG, pgPaint); }},   // (in tiles: engine/terrain.js)
);

Object.assign(GAME, {
  id: 'homebound3',                        // save keys: homebound3-best, homebound3-progress
  titleSong: 'title',
  testPlay: true,                          // while the game is being made: T on the title opens every level
  vistaHint: 'STAND STILL A MOMENT TO TAKE IN THE VIEW',
  tick(){ SND.cue(); },                    // the music follows him (game/sound.js)
  goal(){
    const ex = LEVEL.exit;
    if(ov(P.x, P.y, P.w, P.h, ex.x - 9, ex.y - 16, 18, 16)){
      gameover = true; win = true; overAt = frame; P.vx = 0;
      burst(ex.x, ex.y - 8, '#ffd870', 24); SND.sfx('win');
    }
  },
  drawPickups(){                           // the way on: a post with a light
    const ex = LEVEL.exit; ctx.fillStyle = '#ffd870'; ctx.fillRect(ex.x - 1, ex.y - 16, 2, 16);
    if((frame >> 4) & 1){ ctx.fillStyle = '#fff4d0'; ctx.fillRect(ex.x - 2, ex.y - 18, 4, 3); }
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
    const title = 'HOMEBOUND 3', s = 3; pxs(title, (VW - textW(title) * s) >> 1, 40, s, ['#fff4d0', '#ffe08a', '#ffd060', '#e8b040', '#c89030']);
    pxc('THE PLAYGROUND', 66, '#8aa8d0');
    ctx.drawImage(HERO.idleR, (VW - HW) >> 1, 96);
    if((t >> 5) & 1) pxc(TOUCH ? 'TAP TO START' : 'SPACE TO START', 140, '#ffffff');
    pxc('T  TEST PLAY     P  PASSWORD', 160, '#5a6a90');
  },
});

// start up: the title, with the first level ready behind it
loadLevel(0); reset(); mode = 'title';
startEngine();

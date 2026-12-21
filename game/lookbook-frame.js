// ═══ The Lookbook: the Frame Room ═══
// The Frame (Visual Dictionary: Frame, Level card, Hint arrow, Menus) shown over one area's background, the verdant
// field. Three pads on the ground; stand on one and its piece plays on the screen, over the world as it is:
//   LEVEL CARD  the level's name fades in over the view, in Immortal's gold and white, holds, then fades out
//   HINT ARROW  the game's arrow, in Immortal's gold and white, over a post, beside HB2's yellow and black one
//   PAUSE MENU  the game's pause menu, in Barnes's silver and bronze: stand on it to see it
// The arrow and the pause menu are the engine's own (engine/menus.js), in the Frame's colours since Scott's go-ahead;
// the level card is still a study here, until the game has one.

const FR_X = LB_FR + 20, FR = {card: FR_X + 40, arrow: FR_X + 150, pause: FR_X + 260, ground: 300, pad: 26};
const FR_GOLD = ['#ffffff', '#fff8ec', '#ffe8a0', '#ffd060', '#c89030'];          // Immortal's: white to gold
let frCardT = 0;                                                                   // how far into the card it's played

const frOn = x => Math.abs(P.x + P.w / 2 - x) < FR.pad / 2 && P.y + P.h >= FR.ground - 1;

// ── the level card: name over the opening view (the first frame holds still in the game; here the world plays on) ──
const FR_CARD = {name: 'THE VERDANT FIELD', num: 'LEVEL 1', in: 50, hold: 110, out: 40};
function frCardAlpha(t){ const {in: a, hold: h, out: o} = FR_CARD;
  if(t < a) return t / a; if(t < a + h) return 1; if(t < a + h + o) return 1 - (t - a - h) / o; return 0; }
function frCard(t){
  const a = frCardAlpha(t); if(a <= 0) return;
  const s = 2, w = textW(FR_CARD.name) * s, x = (VW - w) >> 1, y = 70;
  // light behind the name first (added, never painted), so the letters sit in her glow
  ctx.save(); ctx.globalAlpha = a; glow(VW / 2, y + 5, {size: w * 0.6, colour: COL.gold[1], intensity: 0.35, pulse: 0}); ctx.restore();
  ctx.save(); ctx.globalAlpha = a;
  pxs(FR_CARD.name, x + 1, y + 1, s, [COL.edge, COL.edge, COL.edge, COL.edge, COL.edge]);   // the deep gold edge, as on her
  // the letters rise a pixel as they come in, and the white sweeps across them once, left to right
  const rise = t < FR_CARD.in ? Math.round(1 - t / FR_CARD.in) : 0;
  pxs(FR_CARD.name, x, y + rise, s, FR_GOLD);
  const sweep = (t - FR_CARD.in * 0.6) * 3;
  if(sweep > 0 && sweep < w + 20){ ctx.save(); ctx.beginPath(); ctx.rect(x + sweep - 12, y - 2, 12, 16); ctx.clip();
    pxs(FR_CARD.name, x, y + rise, s, ['#ffffff', '#ffffff', '#fff8ec', '#fff8ec', '#ffe8a0']); ctx.restore(); }
  px(FR_CARD.num, (VW - textW(FR_CARD.num)) >> 1, y - 10, COL.gold[0]);
  ctx.restore();
}

// ── the hint arrow: the game's own (engine/menus.js), now hers, beside HB2's yellow and black, for comparison ──
function frArrowHB2(ax, ay){
  for(let i = 0; i < 5; i++){ ctx.fillStyle = '#000'; ctx.fillRect(ax - i - 1, ay - i - 1, i * 2 + 3, 1); }
  for(let i = 0; i < 5; i++){ ctx.fillStyle = i < 2 ? '#ffffff' : '#ffe060'; ctx.fillRect(ax - i, ay - i, i * 2 + 1, 1); }
  ctx.fillStyle = '#000'; ctx.fillRect(ax - 2, ay - 11, 5, 7); ctx.fillStyle = '#ffe060'; ctx.fillRect(ax - 1, ay - 10, 3, 6);
}
function frArrows(){                                                    // (world space: the posts, HB2's arrow, the labels)
  const bob = Math.round(Math.abs(Math.sin(frame / 8)) * 5), {arrow: x, ground} = FR;
  for(const [dx, label, lc] of [[-24, 'HB2', '#8aa8d0'], [24, 'HB3', COL.gold[0]]]){
    ctx.fillStyle = COL.wood[1]; ctx.fillRect(x + dx - 1, ground - 16, 2, 16);   // a post to point at
    px(label, x + dx - (textW(label) >> 1), ground + 14, lc); }
  frArrowHB2(x - 24, ground - 22 - bob);
}
function frArrowHB3(){                                                  // (screen space: the engine's own arrow, as the game draws it)
  const x = FR.arrow + 24; if(x < camX - 8 || x > camX + VW + 8) return;
  drawGuideArrow(x, FR.ground - 22);
}

// ── the pause menu: the game's own (engine/menus.js), in silver and bronze; the choice walks down on its own ──
function frPause(){ const keep = pauseCur; pauseCur = (frame >> 6) % PAUSE_OPTS.length; drawPause(frame); pauseCur = keep;
  pxc('STEP OFF TO CLOSE', 150, FRM.help); }

// ── the room: the verdant field behind, three pads, and their names under the ground ──
function frRoom(){
  const x0 = FR_X - 20, x1 = FR_X + 300, top = 226;
  for(let y = top; y < FR.ground; y++){ ctx.fillStyle = ramp(['#1e4a18', '#2e6a22', '#3a7a2a', '#5a9a3a'], 1 - (y - top) / (FR.ground - top) * 0.9, x0, y);
    ctx.fillRect(x0, y, x1 - x0, 1); }
  for(const [x, label, col] of [[FR.card, 'LEVEL CARD', COL.gold[0]], [FR.pause, 'PAUSE MENU', COL.bronze[2]]]){
    const on = frOn(x); ctx.fillStyle = on ? col : '#4a6e9a'; ctx.fillRect(x - FR.pad / 2, FR.ground - 1, FR.pad, 1);
    px(label, x - (textW(label) >> 1), FR.ground + 6, col); }
  px('HINT ARROW', FR.arrow - (textW('HINT ARROW') >> 1), FR.ground + 6, COL.gold[0]);
  frArrows();
}

// ── wiring it into the Playground ──
PG_SIGNS.push([FR_X - 20, 'FRAME ROOM']);
{ const tick0 = PG.play.tick, world0 = PG.play.drawWorld, hud0 = PG.play.drawHUD;
  PG.play.tick = function(){ if(tick0) tick0.call(this);
    if(frOn(FR.card)) frCardT++; else frCardT = 0;
    if(frCardT > FR_CARD.in + FR_CARD.hold + FR_CARD.out + 60) frCardT = 1; };    // stand on it and it plays again
  PG.play.drawWorld = function(){ world0.call(this); if(camX + VW > FR_X - 40 && camX < FR_X + 340) frRoom(); };
  PG.play.drawHUD = function(){ if(hud0) hud0.call(this);
    if(frCardT > 0) frCard(frCardT);
    frArrowHB3(); if(frOn(FR.pause)) frPause(); };
}

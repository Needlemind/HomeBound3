// ═══ The Lookbook: the Frame Room ═══
// The Frame (Visual Dictionary: Frame, Level card, Hint arrow, Menus) shown over one area's background, the verdant
// field. Three pads on the ground; stand on one and its piece plays on the screen, over the world as it is:
//   LEVEL CARD  the level's name fades in over the view, in Immortal's gold and white, holds, then fades out
//   HINT ARROW  the arrow in Immortal's gold and white over a post, beside the arrow the engine draws today
//   PAUSE MENU  the pause menu in Barnes's silver and bronze, beside nothing: stand on it to see it
// These are studies drawn here, not the engine's own Frame (engine/menus.js), which keeps its HB2 colours until
// Scott says otherwise.

const FR_X = LB_X + 2360, FR = {card: FR_X + 40, arrow: FR_X + 150, pause: FR_X + 260, ground: 300, pad: 26};
const FR_GOLD = ['#ffffff', '#fff8ec', '#ffe8a0', '#ffd060', '#c89030'];          // Immortal's: white to gold
const FR_SILVER = ['#ffffff', '#e2e8f2', '#a8b2c4', '#687286', '#3a4250'];        // Barnes's suit, for headings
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

// ── the hint arrow: hers (gold and white, a deep gold edge in place of the black) and today's (yellow, black) ──
function frArrow(ax, ay, body, tip, edge){
  for(let i = 0; i < 5; i++){ ctx.fillStyle = edge; ctx.fillRect(ax - i - 1, ay - i - 1, i * 2 + 3, 1); }
  for(let i = 0; i < 5; i++){ ctx.fillStyle = i < 2 ? tip : body[i < 3 ? 0 : 1]; ctx.fillRect(ax - i, ay - i, i * 2 + 1, 1); }
  ctx.fillStyle = edge; ctx.fillRect(ax - 2, ay - 11, 5, 7);
  ctx.fillStyle = body[1]; ctx.fillRect(ax - 1, ay - 10, 3, 6); ctx.fillStyle = tip; ctx.fillRect(ax - 1, ay - 10, 1, 6);
}
function frArrows(){
  const bob = Math.round(Math.abs(Math.sin(frame / 8)) * 5), {arrow: x, ground} = FR;
  for(const [dx, label, lc] of [[-24, 'TODAY', '#8aa8d0'], [24, 'HERS', COL.gold[0]]]){
    ctx.fillStyle = COL.wood ? COL.wood[1] : '#4a3020'; ctx.fillRect(x + dx - 1, ground - 16, 2, 16);   // a post to point at
    px(label, x + dx - (textW(label) >> 1), ground + 14, lc); }
  frArrow(x - 24, ground - 22 - bob, ['#ffe060', '#ffe060'], '#ffffff', '#000');
  ctx.save(); glow(x + 24, ground - 26 - bob, {size: 12, colour: COL.gold[1], intensity: 0.35, pulse: 0}); ctx.restore();
  frArrow(x + 24, ground - 22 - bob, [COL.gold[2], COL.gold[1]], COL.white[0], COL.edge);
}

// ── the pause menu in silver and bronze: the same layout as engine/menus.js's, only the colours change ──
function frBox(b, label, sel, col){
  ctx.fillStyle = sel ? '#2a2420' : 'rgba(14,12,12,0.9)'; ctx.fillRect(b.x, b.y, b.w, b.h);
  ctx.fillStyle = sel && ((frame >> 4) & 1) ? COL.bronze[2] : COL.bronze[0];
  ctx.fillRect(b.x, b.y, b.w, 1); ctx.fillRect(b.x, b.y + b.h - 1, b.w, 1); ctx.fillRect(b.x, b.y, 1, b.h); ctx.fillRect(b.x + b.w - 1, b.y, 1, b.h);
  px(label, b.x + ((b.w - textW(label)) >> 1), b.y + ((b.h - 5) >> 1), col);
}
function frPause(){
  ctx.fillStyle = 'rgba(8,6,6,0.78)'; ctx.fillRect(0, 0, VW, VH);
  ctx.fillStyle = 'rgba(8,6,6,0.9)'; ctx.fillRect(0, 0, VW, 24);
  ctx.fillStyle = COL.bronze[1]; ctx.fillRect(0, 23, VW, 1);
  pxs('PAUSED', (VW - textW('PAUSED') * 2) >> 1, 5, 2, FR_SILVER);
  const sel = (frame >> 6) % PAUSE_OPTS.length;                                     // the choice walks down on its own
  PAUSE_OPTS.forEach((o, i) => frBox(PAUSE_ROW(i), o, i === sel, i === 3 ? COL.bronze[2] : COL.silver[2]));
  pxc('A STUDY  STEP OFF TO CLOSE', 134, COL.silver[1]);
}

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
    if(frOn(FR.pause)) frPause(); };
}

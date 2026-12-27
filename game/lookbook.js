// ═══ The Lookbook: the Visual Dictionary's spots in the Playground ═══
// Each entry in the Visual Dictionary (VISUAL_DICTIONARY.md, a copy of Scott's doc) names a spot here, so the words
// can be seen on screen. Words change in the doc first; this follows. The spots come first in the Playground, newest
// first, so the latest is found as soon as play starts; the Playground's own run follows them. Everything drawn here is a study (sizes and colours), not the
// art: the art pass is phase 4.

// Where each spot starts (its sign), newest first from the left: the latest is the first thing found. The Playground's
// own run (game/playground.js) follows at PG_O, and the level is widened by that much.
const LB_BT_W = 2760;                                                 // level 6's first puzzle, plain: a blow moves everything loose (game/study-blow.js)
const LB_SK = 2840;                                                  // hide and seek with the buds (game/study-seek.js)
const LB_EC = 3940;                                                  // a reason to go on: the echo, the ridge, crumbs (game/study-echo.js)
const LB_L1 = 5340, LB_L1_W = 1620;                                  // level 1's three new things (game/study-level1.js)
const LB_GR = 6960, LB_GR_W = 760;                                  // the grass (game/study-grass.js), then Lost Ground
const LB_LG = 7720, LB_LG_W = 1240;                                 // phase 3's level-design studies (game/study-*.js) come first
const LB_IF = 8960, LB_GT = 9580, LB_KT = 10000, LB_PL = 10320, LB_PN = 15940, LB_AS = 16340, LB_FR = 17960, LB_GM = 18380, LB_CW = 19150, LB_GB = 19860, LB_SL = 20300;
                                                                         // the Ice Forest (game/lookbook-ice.js), the Stone giants and the Kite
                                                                         // (game/lookbook-sights.js), Planet Life (game/lookbook-life.js), Panic (game/lookbook-panic.js),
                                                                         // the Area Strip (game/lookbook-areas.js),
                                                                         // the Frame Room (game/lookbook-frame.js), the
                                                                         // Garden of Moods (game/lookbook-garden.js), the
                                                                         // Colour Wall, the Glow Bench, the Scale Line
PG.w += PG_O;
const GM_X = LB_GM + 30, GM_PIT = {x: GM_X + 390, w: 24, floor: 392};   // the Garden, and its pit (Visual Dictionary: Falls)
LEVEL = PG; solid(LB_BT_W, 300, LB_L1 - LB_BT_W, 100); solid(LB_GR, 300, LB_LG - LB_GR, 100); solid(LB_LG + LB_LG_W, 300, GM_PIT.x - LB_LG - LB_LG_W, 100);   // (the studies build their own ground)
solid(GM_PIT.x, GM_PIT.floor, GM_PIT.w, 400 - GM_PIT.floor);
solid(GM_PIT.x + GM_PIT.w, 300, PG_O - GM_PIT.x - GM_PIT.w, 100); LEVEL = null;
PG.colliders = [...PG.solids, ...PG.plats];

// ── the Scale Line (Visual Dictionary: Scale) ──
// Moon at his three sizes, Barnes, and a slice of Immortal, standing side by side on flat ground. A dotted line
// at Barnes's height (22px) runs along them to measure against.
const LB_SCALE = {x: LB_SL + 40, ground: 300};
const MOON_PAL = ['#3a0804', '#7a1608', '#b02a0e', '#d8441a', '#ff7a40'];   // a deep, red blood orange (Decided)
const MOON_SIZES = [                                                       // [name, bell width, bell height, tendrils]
  ['BABY', 7, 5, 3],                                                      // about a third of Barnes: rides the backpack
  ['CHILD', 10, 7, 4],                                                    // about half: carries a level alone
  ['TEEN', 16, 12, 8],                                                    // close to his height: too big for the backpack
];
// one Moon, drawn in code: a dome of a bell, shaded from the top-left, and tendrils hanging under it
function moonSprite(bw, bh, tl, PAL = MOON_PAL){
  const w = bw + 2, h = bh + tl + 1, T = new Pix(w, h), cx = (bw - 1) / 2 + 1;
  for(let y = 0; y < bh; y++) for(let x = 0; x < w; x++){
    const dx = (x - cx) / (bw / 2), dy = (bh - y - 0.5) / bh;
    if(dx * dx + dy * dy > 1) continue;
    const lit = 0.55 + (1 - dy) * -0.2 + dy * 0.3 - dx * 0.25;
    T.set(x, y, PAL[Math.max(1, Math.min(4, Math.round(lit * 4)))]);
  }
  for(let x = 1; x < w - 1; x++) T.set(x, bh, PAL[1]);                // the bell's rim
  const n = Math.max(2, Math.round(bw / 4));
  for(let i = 0; i < n; i++){ const x0 = Math.round(1 + (i + 0.5) * (bw / n));
    for(let y = 1; y <= tl; y++) T.set(x0 + ((y >> 1) & 1 ? (i & 1 ? 1 : -1) : 0), bh + y, PAL[y > tl - 2 ? 1 : 2]); }
  return T.done();
}
const MOON_SPR = MOON_SIZES.map(([, bw, bh, tl]) => moonSprite(bw, bh, tl));

// Immortal: bigger than the screen, only ever seen in part. Here the top of her bell, rising from below the ground
// behind the line, and one tendril curling up in front of it; soft light, not pixels (Visual Dictionary: the look in
// one line). Drawn with the sky, so the ground stays in front of her
function lbImmortal(){
  const {x, ground} = LB_SCALE, ix = x + 230, iy = ground + 200, ir = 240;
  ctx.save(); ctx.globalCompositeOperation = 'lighter';   // light added to what's behind, not paint over it: over the planet's
                                                          // blue, translucent gold paint goes a muddy olive; added light stays gold
  const g = ctx.createRadialGradient(ix, iy, ir * 0.55, ix, iy, ir);
  g.addColorStop(0, 'rgba(255,208,96,0)'); g.addColorStop(0.8, 'rgba(150,100,20,0.35)'); g.addColorStop(1, 'rgba(220,160,50,0.7)');
  ctx.fillStyle = g; ctx.beginPath(); ctx.arc(ix, iy, ir, Math.PI, 2 * Math.PI); ctx.fill();
  ctx.strokeStyle = 'rgba(255,224,138,0.7)'; ctx.lineWidth = 1; ctx.beginPath(); ctx.arc(ix, iy, ir, Math.PI * 1.12, Math.PI * 1.62); ctx.stroke();
  ctx.restore();
  lbTendril(x + 158, ground, 70, false, 6, 5);
}
function lbScaleLine(){
  const {x, ground} = LB_SCALE, bob = Math.round(Math.sin(frame / 40));
  // the line at Barnes's height
  ctx.fillStyle = '#4a6e9a'; for(let lx = x - 20; lx < x + 140; lx += 4) ctx.fillRect(lx, ground - STAND_H, 2, 1);
  // Moon at three sizes, floating a pixel or two over the ground
  let mx = x;
  MOON_SIZES.forEach(([name], i) => { const s = MOON_SPR[i];
    ctx.drawImage(s, mx, ground - s.height - 2 + (i === 1 ? -bob : bob));
    px(name, mx + (s.width >> 1) - (textW(name) >> 1), ground + 6, '#8aa8d0'); mx += s.width + 26; });
  // Barnes, standing still, drawn as the engine draws him (the player can walk up and stand beside him too)
  const bx = mx; ctx.drawImage(HERO.idleR, bx - 7, ground - STAND_H - 8);
  px('BARNES', bx + 5 - (textW('BARNES') >> 1), ground + 6, '#8aa8d0');
  px('IMMORTAL', x + 158 - (textW('IMMORTAL') >> 1), ground + 14, '#c8a860');
}

// ── the colours (Visual Dictionary: Colour, Gold, Glow) ──
const COL = {
  silver: ['#687286', '#a8b2c4', '#e2e8f2'],            // Barnes's suit (engine/hero.js's own)
  bronze: ['#6a3e18', '#a0662a', '#cd8a3c'],            // Barnes's bronze, as the dictionary says: a study, see the note on the wall
  helmet: ['#c89030', '#ffd060'],                       // his helmet: gold, the tie to Immortal
  moon: MOON_PAL.slice(1),                              // blood orange
  jelly: ['#1a8a80', '#4ae0c4', '#a8fff0'],             // teal, as in HB2 (HB2's game/jelly.js)
  gold: ['#c89030', '#ffd060', '#ffe8a0'],              // Immortal: gold and white
  edge: '#6a3a08',                                      // her deep gold edge: over pale ground only, the one painted part of her
  white: ['#fff8ec'],                                   // her white: warm, a touch of cream, always light
  cold: ['#a8c8e8', '#cfe4ff', '#eef6ff'],              // the world's white: cool, a touch of blue, a surface (snow, ice, frost)
  wood: ['#1a1210', '#2a1c14', '#3e2a1c'],              // the planet: dark, woody, thorned
  turned: ['#a88a5c', '#9ccc5c'],                       // whatever of it turns on him: a lighter shade of what it is already (wood, leaf). Never blue: blue's for scenery
  hit: '#e6ead6',                                       // and Barnes, the moment he's hit: pale. Every knockback, every level
};
const JELLY_PAL = ['#0a3a36', '#1a8a80', '#2ab8a4', '#4ae0c4', '#a8fff0'];
const JELLY_SPR = moonSprite(20, 14, 10, JELLY_PAL);
const SWORD = (() => { const T = new Pix(3, 9);          // Barnes's sword of flame, a stand-in for his powers
  for(let y = 0; y < 6; y++) T.set(1, y, y < 2 ? COL.gold[2] : COL.gold[1]); T.set(0, 6, COL.gold[0]); T.set(1, 6, COL.gold[0]); T.set(2, 6, COL.gold[0]);
  T.set(1, 7, COL.silver[1]); T.set(1, 8, COL.silver[0]); return T.done(); })();

// ── the Glow Bench (Visual Dictionary: Glow) ──
// One column per glow, each glow shown twice: over the field's green (top) and over the planet's dark wood (bottom). Every
// glow is engine/glow.js's glow(), with only its four settings changed.
const LB_GLOW = {x: LB_GB + 80, top: 196, mid: 246, ground: 300, col: 70};
const GLOWS = [
  {name: 'IMMORTAL', G: {size: 34, colour: COL.gold[1], intensity: 0.6, pulse: 0.12}, core: {size: 9, colour: COL.white[0], intensity: 0.7, pulse: 0.12},
   draw(x, y){ ctx.fillStyle = COL.gold[2]; for(let t = 0; t < 14; t++) ctx.fillRect(Math.round(x + Math.sin(t / 3 + frame / 50) * 2), y + 8 - t, 1, 1); }},
  {name: 'POWERS', G: {size: 7, colour: COL.gold[1], intensity: 0.9, pulse: 0}, draw(x, y){ ctx.drawImage(SWORD, x - 1, y - 4); }},
  {name: 'MOON', G: {size: 11, colour: COL.moon[2], intensity: 0.5, pulse: 0.3}, draw(x, y){ const s = MOON_SPR[1]; ctx.drawImage(s, x - (s.width >> 1), y - 5); }},
  {name: 'JELLY', G: {size: 28, colour: COL.jelly[1], intensity: 0.8, pulse: 0.2}, fade: true,
   draw(x, y, a){ ctx.globalAlpha = a; ctx.drawImage(JELLY_SPR, x - (JELLY_SPR.width >> 1), y - 9); ctx.globalAlpha = 1; }},
];
function lbGlowBench(){
  const {x, top, mid, ground, col} = LB_GLOW, w = col * GLOWS.length;
  for(let y = top; y < mid; y++){ ctx.fillStyle = ramp(['#1e4a18', '#2e6a22', '#3a7a2a'], 1 - (y - top) / (mid - top), x, y); ctx.fillRect(x, y, w, 1); }   // the field
  for(let y = mid; y < ground; y++){ ctx.fillStyle = ramp(COL.wood, 1 - (y - mid) / (ground - mid), x, y); ctx.fillRect(x, y, w, 1); }   // the planet
  px('OVER THE FIELD', x + 2, top + 2, '#cfe4ff'); px('OVER THE PLANET', x + 2, mid + 2, '#cfe4ff');
  const loop = (frame % 360) / 360, jellyK = loop < 0.5 ? loop * 2 : 1;   // Jelly's vision: light fills in as she fades, then again
  GLOWS.forEach((g, i) => { const cx = x + col * i + (col >> 1);
    for(const cy of [(top + mid) >> 1, (mid + ground) >> 1]){
      const G = g.fade ? {...g.G, intensity: g.G.intensity * jellyK} : g.G;
      g.draw(cx, cy, g.fade ? 1 - jellyK : 1); glow(cx, cy, G, i); if(g.core) glow(cx, cy, g.core, i); }
    px(g.name, cx - (textW(g.name) >> 1), ground + 6, '#8aa8d0'); });
}

// ── the Colour Wall (Visual Dictionary: Colour) ──
// A board of swatches per family, and in front of each board a character from another family, to see that they
// never mix: Immortal's tendril before the family's colours, Moon before Immortal's gold, Barnes before the planet's;
// and THE COLD: the world's cool white, with her gold and warm white shining over it.
const LB_WALL = {x: LB_CW + 80, top: 206, ground: 300, board: 110, gap: 24};
// one of Immortal's tendrils rising from the ground at x, h tall: light, and over pale ground her deep gold edge under it
const LB_TCV = document.createElement('canvas'), LB_TG = LB_TCV.getContext('2d');   // a scratch layer: the tendril is drawn
                                                                                  // whole here, then added as light once
function lbTendril(x, g, h, edge, sway = 4, wave = 6){
  // tapered: 3px at the root to 1px at the tip, a warm gold body. A thin warm-white highlight runs down her lit side
  // (the left), for character depth: she reads as round, a living thing, not a line (Visual Dictionary: Immortal).
  // Over pale ground her deep gold edge goes under it all, painted
  const pad = 4, W = sway * 2 + pad * 2 + 4, H = h + pad * 2, ox = x - W / 2, oy = g - h - pad, pts = [];
  for(let t = 0; t <= 1.001; t += 0.05) pts.push([x - ox + Math.sin(t * wave + frame / 50) * sway, g - oy - t * h, 3 - 2 * t]);
  const run = (G, dx, wAdd, col, minW = 0) => { G.strokeStyle = col; G.lineCap = 'round';
    for(let k = 1; k < pts.length; k++){ const [ax, ay, w] = pts[k - 1], [bx, by] = pts[k]; if(w < minW) break;
      G.lineWidth = w + wAdd; G.beginPath(); G.moveTo(ax + dx, ay); G.lineTo(bx + dx, by); G.stroke(); } };
  if(edge){ ctx.save(); ctx.translate(ox, oy); run(ctx, 0, 2, COL.edge); ctx.restore(); }
  if(LB_TCV.width < W || LB_TCV.height < H){ LB_TCV.width = Math.max(LB_TCV.width, W); LB_TCV.height = Math.max(LB_TCV.height, H); }
  LB_TG.clearRect(0, 0, LB_TCV.width, LB_TCV.height);
  run(LB_TG, 0, 0, COL.gold[0]); run(LB_TG, 0.5, -1, COL.gold[1]);                 // body: deep gold, brighter toward the light
  run(LB_TG, -1, -2, COL.white[0], 1.8);                                           // the highlight, down her lit side, until she thins
  ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.drawImage(LB_TCV, ox, oy); ctx.restore();
  const [tx, ty] = pts[pts.length - 1];
  glow(tx + ox, ty + oy, {size: 16, colour: COL.gold[1], intensity: 0.6, pulse: 0.12}); glow(tx + ox, ty + oy, {size: 5, colour: COL.white[0], intensity: 0.8, pulse: 0.12});
}
const BOARDS = [
  {name: 'FAMILY', under(x, y, w, g){ for(let r = y; r < g; r++){ ctx.fillStyle = ramp(COL.silver, 1 - (r - y) / (g - y), x, r); ctx.fillRect(x, r, w, 1); } }, rows: [['SILVER', COL.silver], ['BRONZE', COL.bronze], ['HELMET', COL.helmet], ['MOON', COL.moon], ['JELLY', COL.jelly]]},
  {name: 'IMMORTAL', under(x, y, w, g){ ctx.fillStyle = '#05060a'; ctx.fillRect(x, y, w, g - y);
    for(let k = 0; k < 3; k++) glow(x + w * (k + 1) / 4, g - 20, {size: 30, colour: k === 1 ? COL.white[0] : COL.gold[1], intensity: 0.55, pulse: 0.12}, k); }, rows: [['GOLD', COL.gold], ['WHITE', COL.white], ['EDGE', [COL.edge]]]},
  {name: 'THE COLD', under(x, y, w, g){ for(let r = y; r < g; r++){ ctx.fillStyle = ramp(COL.cold, 1 - (r - y) / (g - y), x, r); ctx.fillRect(x, r, w, 1); }
    // her tendril over the snow twice: as light alone (it all but vanishes), then with her deep gold edge (Decided)
    lbTendril(x + w * 0.28, g, 44, false); lbTendril(x + w * 0.72, g, 44, true);
    px('LIGHT', x + w * 0.28 - (textW('LIGHT') >> 1), y + 2, '#4a6e9a'); px('EDGE', x + w * 0.72 - (textW('EDGE') >> 1), y + 2, '#4a6e9a'); },
   rows: [['SNOW', COL.cold]]},
  {name: 'PLANET', under(x, y, w, g){ for(let r = y; r < g; r++){ ctx.fillStyle = ramp(COL.wood, (1 - (r - y) / (g - y)) * 0.999, x, r); ctx.fillRect(x, r, w, 1); } }, rows: [['WOOD', COL.wood], ['TURNED', COL.turned]]},
];
function lbColourWall(){
  const {x, top, ground, board, gap} = LB_WALL, rowH = 12;
  BOARDS.forEach((B, i) => { const bx = x + i * (board + gap);
    ctx.fillStyle = '#0c1020'; ctx.fillRect(bx - 2, top - 12, board + 4, ground - top + 12);
    px(B.name, bx + (board >> 1) - (textW(B.name) >> 1), top - 9, '#cfe4ff');
    B.rows.forEach(([label, cs], r) => { const y = top + r * (rowH + 3), sw = Math.floor((board - 46) / cs.length);
      px(label, bx, y + 3, '#8aa8d0');
      cs.forEach((c, k) => { ctx.fillStyle = c; ctx.fillRect(bx + 46 + k * sw, y, sw - 1, rowH); }); });
    B.under(bx, top + B.rows.length * (rowH + 3) + 4, board, ground);   // the family's colour, down to the ground: what the character stands before
  });
  // the characters, each before another family's board
  const fx = x + (board >> 1), ix = x + board + gap + (board >> 1), plx = x + 3 * (board + gap) + (board >> 1);
  lbTendril(fx, ground, 50, false, 5);                                                                    // Immortal's tendril before the family
  const m = MOON_SPR[2]; ctx.drawImage(m, ix - (m.width >> 1), ground - m.height - 2);                 // Moon before Immortal's gold
  ctx.drawImage(HERO.idleR, plx - 12, ground - STAND_H - 8);                                            // Barnes before the planet
}

PG_SIGNS.push([LB_GB, 'GLOW BENCH'], [LB_CW, 'COLOUR WALL'], [LB_SL, 'SCALE LINE']);
const lbDrawWorld = PG.play.drawWorld, lbDrawBackground = PG.play.drawBackground;
PG.play.drawWorld = function(){ lbScaleLine(); lbGlowBench(); lbColourWall(); lbDrawWorld.call(this); };
PG.play.drawBackground = function(cx, cy){ lbDrawBackground.call(this, cx, cy);
  if(cx + VW > LB_SCALE.x - 40){ ctx.save(); ctx.translate(-cx, -cy); lbImmortal(); ctx.restore(); } };

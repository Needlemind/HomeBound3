// ═══ Study: THE STEP (level 7's first room, LEVEL_07.md) ═══
// Scott, 2026-12-28: "I prefer the snowball, feels like a continuation of what we've started in HB3", and "Yes, build The Step in the Playground". A place of its own, on the title's menu, as
// the skim has. How the ball works is game/snowball.js. Plain: a study, not level 7's art
//   THE LEDGE  is too high to jump to. There's a small snowball at the foot of it; and off that, he's a good way short
//   THE ANSWER roll it away from the ledge, over the fresh snow, till it's big; bring it back, and climb on
//   SHOWN BY   the ball itself, that grows whenever it moves; and lumps that come off the fir, roll down the bank swelling as they come, and burst beside it, twice its size
const ST = newLevel(900, 400, {x: 700, y: 200});
const ST_X = {FROM: 34, FIR: 128, WALL: 465, LEDGE: 200, BIG: 34}, ST_LAND = [[0, 222], [60, 228], [330, 298], [350, 300], [443, 300], [465, 293]];
const stY = x => { if(x >= ST_X.WALL) return ST_X.LEDGE; for(let i = 1; i < ST_LAND.length; i++) if(x <= ST_LAND[i][0]){ const [a, p] = ST_LAND[i - 1], [b, q] = ST_LAND[i]; return Math.round(p + (q - p) * (x - a) / (b - a)); } return 293; };
Object.assign(ST, {spawn: {x: 178, y: 220}, lights: [], pace: {...F1.pace}, dust: '#e6f0fa'});
for(let x = 0, a = 0; x <= ST.w; x++) if(x === ST.w || stY(x) !== stY(a)){ ST.solids.push({x: a, y: stY(a), w: x - a, h: 400 - stY(a), t: 'g', slope: true}); a = x; }
ST.colliders = [...ST.solids];
const ST_C = {ship: -9999, shipG: 300, take: 300, sees: () => false, watches: () => false, hides: [{x: 0, g: 0}], buds: [], gates: [], rocks: [], flowers: [], moonDoes: {}}, STK = fieldKit(ST, ST_C);
const STB = snowKit(ST, {ground: x => Math.min(300, x >= ST_X.WALL ? 293 : stY(x)), from: ST_X.FROM, wall: ST_X.WALL, at: 402, size: 16, enough: ST_X.BIG, lump: {x: ST_X.FIR + 12, up: 44, every: 330, from: 215}, onBig(){ STK.S.moon.bud = {}; STK.moon('joy'); SND.sfx('moonYes'); }});
const ST_S = {idle: 0, lead: 0};
// a hand's breadth short, and he hauls himself up. (So a ball that looks big enough is)
function stHaul(){ const f = P.y + P.h, l = ST_X.LEDGE; if(!P.grnd && P.vy > -3 && (K.ArrowRight || K.KeyD) && P.x + P.w >= ST_X.WALL - 2 && P.x < ST_X.WALL && f > l && f <= l + 7){ P.y = l - P.h; P.vy = 0; P.vx = Math.max(P.vx, 1); } }
// the hint arrow, if he's stood about: to the far side of the ball; then up the bank; and when it's big enough, to the ledge
function stGuide(){ const S = STB.S; if(ST_S.idle < 900 || l1Mid() > ST_X.WALL) return null; if(S.d >= ST_X.BIG) return S.x < 405 ? {x: S.x, y: STB.top() - 8} : {x: ST_X.WALL + 12, y: ST_X.LEDGE - 8}; return l1Mid() < S.x ? {x: S.x + STB.half() + 8, y: stY(S.x) - 28} : {x: S.x - 70, y: stY(S.x - 70) - 12}; }
ST.guide = stGuide;
ST.play = {
  start(){ Object.assign(F1_S, {three: 0, two: 0, lake: 0, epic: 0, turn: 0, six: 0, five: 0}); STK.reset(); STB.reset(); Object.assign(ST_S, {idle: 0, lead: 0}); },
  tick(){ STB.tick(); STK.tick(); ST_S.idle = Object.values(K).some(Boolean) ? 0 : ST_S.idle + 1; },
  beforeStep: stHaul,
  // the ledge and the ball are both on the screen from the foot of the bank; and up the bank he sees more of what's below him
  camX(){ const m = l1Mid(), l = m < 300 ? 62 : m < ST_X.WALL ? 62 - Math.min(1, (m - 300) / 60) * 40 : 30; ST_S.lead += (l - ST_S.lead) * 0.06; return m - VW / 2 + ST_S.lead; },
  camY: () => P.y - VH * (l1Mid() < ST_X.WALL ? 0.62 : 0.55),
  drawBackground: () => stFar(),
  drawWorld(){ STB.draw(); stLoose(); STB.drawBall(); STK.draw(); },
  drawWorldFront(){ STK.drawFront(); stSnow(); },
};
ST.lit = () => faLit('lit', -999, -999); ST.musicNow = () => 'frost';

// ── drawing it, plain ──
const ST_ROCK = ['#8b9bb0', '#64758c', '#46566d', '#323f54'], ST_FIRP = ['#0c1c28', '#16303c', '#24464e', '#3a625f'], ST_WHITE = ['#8fa9c6', '#c4d6e8', '#e6f0fa', '#fbfdff'];
const stBand = (x, y, s) => Math.sin(x / 21 + y / 9 + s) + Math.sin(x / 7 - y / 5 + s * 3) * 0.5;
function stPaint(T, x0, y0, x1, y1){ for(let x = x0; x < x1; x++){ const g = stY(x); for(let y = Math.max(y0, g); y < y1; y++){ const d = y - g, bed = (y + Math.round(Math.sin(x / 26) * 5 + Math.sin(x / 9) * 2)) % 23;
      T.set(x, y, d < 2 ? ST_ROCK[2] : bed === 0 ? ST_ROCK[3] : bed === 1 ? ST_ROCK[1] : stBand(x, y, 0) > 1.05 ? ST_ROCK[1] : y > 326 + Math.sin(x / 40) * 5 ? ST_ROCK[3] : ST_ROCK[2]); } } }
// the ledge's face, broken: how far it sticks out, at each height (up to 4 pixels: his shoulder covers it)
const stEdge = y => Math.max(0, Math.round(1.6 + Math.sin(y / 11) * 1.6 + Math.sin(y / 4.3 + 1) * 1.1 + (hash2(y >> 3, 21) - 0.5) * 2));
const stFir = (() => { let c; return () => c || (c = (() => { const T = new Pix(90, 124); mtFir(T, 45, 122, 104, 5, 0.95, ST_FIRP, ST_WHITE.slice(1)); return T.done(); })()); })();
// the sky, and two ranges of mountains, far off
function stFar(){ const F = (c, x, y, w, h) => { ctx.fillStyle = c; ctx.fillRect(x, y, w, h); }; ['#54759e', '#6d8db3', '#8aa6c5', '#a9c0d6', '#c6d7e6', '#dce8f1'].forEach((c, i) => F(c, 0, i * 27, VW, i === 5 ? VH : 27));
  const rise = (x, a, s) => a * (Math.abs(Math.sin(x / 61 + s)) * 0.6 + Math.abs(Math.sin(x / 27 + s * 2)) * 0.3 + Math.abs(Math.sin(x / 11 + s)) * 0.1);
  for(const [k, y, a, s, C] of [[0.05, 150, 82, 1, ['#c3d3e3', '#a3b8cf']], [0.14, 178, 70, 3.4, ['#a9bfd6', '#7f99b8']]]) for(let x = 0; x < VW; x += 2){ const X = Math.floor((x + camX * k) / 2) * 2, h = rise(X, a, s), t = Math.round(y - h - camY * k * 0.3 + 12), cap = 5 + h * 0.3 + Math.sin(X / 5) * 4; F(C[1], x, t, 2, VH); F(C[0], x, t, 2, Math.max(2, cap)); } }
// the fir, over its own shadow; and the mark the lumps leave on the rock, where they've burst: that high
function stLoose(){ const f = stFir(), shake = STB.S.lumps.some(q => q.vy > 0 && q.vy < 3 && !q.v) ? (frame >> 1 & 1) : 0, g = stY(ST_X.FIR); ctx.fillStyle = 'rgba(40,62,94,0.25)'; ctx.fillRect(ST_X.FIR - 24, g + 1, 52, 2); ctx.drawImage(f, ST_X.FIR - 45 + shake, g - 119);
  for(let y = ST_X.LEDGE + 3; y < 296; y++){ const w = stEdge(y); if(w > 0){ ctx.fillStyle = ST_ROCK[2]; ctx.fillRect(ST_X.WALL - w, y, w + 3, 1); ctx.fillStyle = ST_ROCK[(y >> 2) % 5 ? 1 : 0]; ctx.fillRect(ST_X.WALL - w, y, 1, 1); } }
  const m = STB.S.mark; if(m){ ctx.fillStyle = '#e6f0fa'; for(let i = 0; i < 22; i++) ctx.fillRect(ST_X.WALL - 2, Math.round(293 - m / 2 + (hash2(i, 3) - 0.5) * m * 0.9), 1 + (hash2(i, 4) * 3 | 0), 2); } }
// the snow lying: deep where it's fresh, gone where a ball's been. In front of his feet, so he's in it, not on it
function stSnow(){ const a = Math.max(0, Math.floor(camX) - 1), b = Math.min(ST.w, camX + VW + 2); for(let x = a; x < b; x++){ const g = stY(x), s = x >= ST_X.WALL - 1 ? 1 : STB.snow(x), h = Math.round(s * (5 + Math.sin(x / 13) * 0.9 + Math.sin(x / 5) * 0.5)); if(h < 1) continue; const over = x >= ST_X.WALL && x < ST_X.WALL + 4 ? 2 : 0;
    ctx.fillStyle = ST_WHITE[3]; ctx.fillRect(x, g - 2, 1, 1); ctx.fillStyle = ST_WHITE[2]; ctx.fillRect(x, g - 1, 1, h - 1 + over); ctx.fillStyle = ST_WHITE[1]; ctx.fillRect(x, g + h - 2 + over, 1, 2); ctx.fillStyle = ST_WHITE[0]; ctx.fillRect(x, g + h + over, 1, 1); } }
// it's not one of the game's levels: it's only in the list while it's being played (as the skim is)
const ST_LEVEL = {L: ST, num: 7, name: 'THE STEP', hint: '', song: 'rocks', light: LAKE, from: {...ST.spawn}, build(){ this.terrain = tiledTerrain(ST, stPaint, 64); }};
function stepGo(){ if(!LEVELS.includes(ST_LEVEL)) LEVELS.push(ST_LEVEL); testRun = true; beginLevel(LEVELS.indexOf(ST_LEVEL)); }
function stepGone(){ const i = LEVELS.indexOf(ST_LEVEL); if(i >= 0) LEVELS.splice(i, 1); }

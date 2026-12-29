// ═══ Study: THE SQUEEZE (level 7's third room, LEVEL_07.md) ═══
// Two rooms have said "make it big". Here, big's no good
//   THE GAP    a wall of rock, and one low way through it, too low to stand in. A small ball fits; but the bank down to it is deep in snow, and by the bottom the ball's too big, and bursts on the rock
//   THE LEDGE  on the far side, is The Step's: he needs the ball over there, and big
//   THE ANSWER he slides. It gets him through the gap (as in level 3), and it takes the snow off the bank as he goes. So the ball follows down a bare track, small, and through; and there he grows it
//   SHOWN BY   his own slide, that has to be done anyway to see what's past the gap, and leaves the ground bare behind him; and the wind-bared rock at the top, where the ball rolls and doesn't grow
//   (going down it on hands and knees takes the snow off too, only slower)
// NO TRAPS     a burst ball's snow goes back over the bank, and another drops off the fir. He can always get back through the gap. Once it's through, the ball stays through
const SQ = newLevel(1060, 460, {x: 920, y: 200});
const SQ_X = {BARE: 230, GAP: 390, TO: 430, WALL: 760, LEDGE: 200, AT: 80, FIR: 36, FITS: 20, BIG: 34}, SQ_LAND = [[0, 250], [230, 250], [374, 290], [390, 290], [430, 293], [490, 300], [738, 300], [760, 293]];
const sqLow = x => { for(let i = 1; i < SQ_LAND.length; i++) if(x <= SQ_LAND[i][0]){ const [a, p] = SQ_LAND[i - 1], [b, q] = SQ_LAND[i]; return Math.round(p + (q - p) * (x - a) / (b - a)); } return 293; }, sqY = x => x >= SQ_X.WALL ? SQ_X.LEDGE : sqLow(x);
const sqRoof = x => x < 403 ? 270 : x < 416 ? 271 : x < 424 ? 272 : 273;
Object.assign(SQ, {spawn: {x: 126, y: 226}, lights: [], pace: {...F1.pace}, dust: '#e6f0fa', slide: BOOTS.SLIDE, grace: BOOTS.GRACE});
for(let x = 0, a = 0; x <= SQ.w; x++) if(x === SQ.w || sqY(x) !== sqY(a)){ SQ.solids.push({x: a, y: sqY(a), w: x - a, h: 460 - sqY(a), t: 'g', slope: true}); a = x; }
for(const [a, b, y] of [[390, 403, 270], [403, 416, 271], [416, 424, 272], [424, 430, 273]]) SQ.solids.push({x: a, y: -400, w: b - a, h: y + 400, t: 'g'});          // (20 pixels over the floor all the way, as level 3's arches are: he's 22 standing, 19 down)
SQ.colliders = [...SQ.solids];
const SQ_C = {...ST_C, buds: [], gates: [], moonDoes: {}}, SQK = fieldKit(SQ, SQ_C);
const SQB = snowKit(SQ, {ground: sqLow, from: 13, wall: SQ_X.WALL, at: SQ_X.AT, size: 12, enough: SQ_X.BIG, heal: 1 / 6000, fir: 26,          // (level for the last bit, so there's room to come back up through the gap)
  gap: {x: SQ_X.GAP, to: SQ_X.TO, fits: SQ_X.FITS}, fresh: x => x < SQ_X.BARE ? 0 : x < SQ_X.BARE + 8 ? (x - SQ_X.BARE) / 8 : x > SQ_X.GAP - 3 && x < SQ_X.TO + 3 ? 0 : 1,
  onBig(){ SQK.S.moon.bud = {}; SQK.moon('joy'); SND.sfx('moonYes'); }, onBurst(){ SQ_S.jolt = 20; }});
const SQ_S = {idle: 0, lead2: 0, jolt: 0, last: 0};
// how much snow's left on the bank, 0 to 1
const sqBank = () => { let s = 0; for(let x = SQ_X.BARE + 8; x < SQ_X.GAP - 4; x += 4) s += SQB.snow(x); return s / 37; };
function sqTick(){ const m = l1Mid(), S = SQ_S; bootsTick(S, true, true); if(S.jolt > 0) S.jolt--;
  if((P.slide || P.crouch) && P.grnd && Math.abs(m - S.last) < 12 && Math.abs(m - S.last) > 0.05){ const k = SQB.strip(Math.min(m, S.last) - 4, Math.max(m, S.last) + 4); if(k > 0.5){ burst(m - P.dir * 3, P.y + P.h - 3, '#fbfdff', P.slide ? 5 : 1); if(frame % 5 === 0) SND.hit('crumble', 0.2); } }
  S.last = m; }
// the hint arrow, if he's stood about: down the bank (there's a slide in it); then the ball; then the gap; and on the far side, as in The Step
SQ.guide = () => { const B = SQB.S, m = l1Mid(); if(SQ_S.idle < 900 || m > SQ_X.WALL || B.gone) return null; if(!B.thru){ if(m > SQ_X.TO) return {x: SQ_X.TO + 4, y: sqLow(SQ_X.TO) - 30}; if(sqBank() > 0.4) return {x: SQ_X.GAP - 6, y: sqLow(SQ_X.GAP) - 34}; return m > B.x ? {x: B.x - 12, y: sqLow(B.x) - 30} : {x: B.x + 40, y: sqLow(B.x + 40) - 14}; }
  if(m < SQ_X.GAP) return {x: SQ_X.GAP - 6, y: sqLow(SQ_X.GAP) - 34}; return B.d >= SQ_X.BIG ? B.x < SQ_X.WALL - 60 ? {x: B.x, y: SQB.top() - 8} : {x: SQ_X.WALL + 12, y: SQ_X.LEDGE - 8} : {x: B.x + (B.x > 600 ? -60 : 60), y: sqLow(B.x) - 14}; };
SQ.play = {
  start(){ Object.assign(F1_S, {three: 0, two: 0, lake: 0, epic: 0, turn: 0, six: 0, five: 0}); SQK.reset(); SQB.reset(); bootsStart(SQ_S); Object.assign(SQ_S, {idle: 0, lead2: 0, jolt: 0, last: P.x + 5}); },
  tick(){ sqTick(); SQB.tick(); SQK.tick(); SQ_S.idle = Object.values(K).some(Boolean) ? 0 : SQ_S.idle + 1; },
  beforeStep: () => stHaul(SQ_X),
  camX(){ const m = l1Mid(), S = SQ_S, l = m < SQ_X.GAP ? 40 : m < SQ_X.WALL - 90 ? 30 : 16; S.lead2 += (l - S.lead2) * 0.06; return m - VW / 2 + S.lead2 + S.lead * 0.45; },
  camY: () => P.y + P.h - 24 - VH * (l1Mid() < SQ_X.WALL ? 0.64 : 0.55) + (SQ_S.jolt ? Math.sin(SQ_S.jolt * 1.3) * SQ_S.jolt / 6 : 0),
  drawBackground: () => stFar(),
  drawWorld(){ sqLoose(); SQB.draw(); SQK.draw(); },
  drawWorldFront(){ bootsDraw(SQ_S); SQK.drawFront(); stSnow(sqY, SQB, SQ.w, SQ_X.WALL); },
};
SQ.lit = STP.lit; SQ.musicNow = STP.musicNow;

// ── drawing it, plain ──
function sqPaint(T, x0, y0, x1, y1){ stPaint(T, x0, y0, x1, y1, sqY); for(let x = Math.max(x0, SQ_X.GAP); x < Math.min(x1, SQ_X.TO); x++){ const r = sqRoof(x);
    for(let y = y0; y < Math.min(y1, r); y++){ const bed = (y + Math.round(Math.sin(x / 26) * 5 + Math.sin(x / 9) * 2)) % 23; T.set(x, y, y > r - 2 ? ST_ROCK[3] : bed === 0 ? ST_ROCK[3] : bed === 1 ? ST_ROCK[1] : stBand(x, y, 0) > 1.05 ? ST_ROCK[1] : ST_ROCK[2]); }
    for(let y = Math.max(y0, r); y < Math.min(y1, sqLow(x)); y++){ const deep = Math.min(x - SQ_X.GAP, SQ_X.TO - x) + Math.sin(y / 3) * 2; T.set(x, y, deep < 5 ? '#7f93ad' : deep < 11 ? '#53667f' : '#33435b'); } } }
// the fir; the wall's two broken faces; the ledge's
function sqLoose(){ const f = stFir(), g = sqLow(SQ_X.FIR); ctx.fillStyle = 'rgba(40,62,94,0.25)'; ctx.fillRect(SQ_X.FIR - 24, g + 1, 52, 2); ctx.drawImage(f, SQ_X.FIR - 45 + (SQB.S.fall > 60 ? frame >> 1 & 1 : 0), g - 119);
  const face = (x, y0, y1, s) => { for(let y = Math.max(y0, Math.floor(camY) - 1); y < Math.min(y1, camY + VH + 1); y++){ const w = stEdge(y + x); if(w > 0){ ctx.fillStyle = ST_ROCK[2]; ctx.fillRect(s < 0 ? x - w : x - 1, y, w + 1, 1); ctx.fillStyle = ST_ROCK[s > 0 ? 3 : (y >> 2) % 5 ? 1 : 0]; ctx.fillRect(s < 0 ? x - w : x + w - 1, y, 1, 1); } } };
  face(SQ_X.GAP, 0, 268, -1); face(SQ_X.TO, 0, 271, 1); face(SQ_X.WALL, SQ_X.LEDGE + 3, 294, -1); }
const SQ_LEVEL = {L: SQ, num: 7, name: 'THE SQUEEZE', hint: '', song: 'rocks', light: LAKE, from: {...SQ.spawn}, build(){ this.terrain = tiledTerrain(SQ, sqPaint, 64); }};
SEVEN.push(SQ_LEVEL);

// ═══ Study: THE GULLY (level 7's fourth room, LEVEL_07.md) ═══ where the Creepers strike for the first time
// Scott, 2026-12-29: "Yes, build The Gully with The Theft in it"
//   THE LIE    the first few shrink back from him, as they have since level 1. So do the ones in the gully; and then it turns out that drawing back is how they wind up
//   THE GULLY  a crack across the far end, too wide but at a full sprint; and all along the way to it, creepers, from the floor and over the rim. They can't keep him out (one knock costs 48 pixels at the most,
//              and then nothing can touch him for a second and a half: BIBLE.md), but each knock breaks his run, so he never gets up the speed
//   IT SEEMS   there's a snowball. Grow it, take it in, and fill the crack with it
//   THE THEFT  they have it off him the moment it's in, all of them, and squabble over it, up over his head. And while they've got it, they haven't got him: sprint, and jump. The bigger it is, the longer it lasts
//   ON THE WAY OUT  they come after him, and fall short. Just
// NO TRAPS     the crack has a step up out of it, on the near side, and they leave him be in there. They leave him be if he's going back, too. There's always another ball, off the fir; and the snow comes back
const GU = newLevel(1260, 480, {x: 1150, y: 300});
const GU_X = {IN: 600, PIT: 932, END: 1020, STEP: 952, G: 300, DEEP: 384, AT: 356, FIR: 318, BIG: 34, RIM: 184}, GU_LAND = [[0, 222], [60, 228], [330, 298], [350, 300], [1260, 300]];
const GU_T = {TELL: 24, LASH: 9, WIN: CAP.window, LIFT: 26, HOLD: d => Math.max(46, Math.min(400, 60 + (d - 25) * 19)), DAZE: 26};
const guLow = x => { for(let i = 1; i < GU_LAND.length; i++) if(x <= GU_LAND[i][0]){ const [a, p] = GU_LAND[i - 1], [b, q] = GU_LAND[i]; return Math.round(p + (q - p) * (x - a) / (b - a)); } return 300; };
const guY = x => x >= GU_X.PIT && x < GU_X.STEP ? GU_X.G + 42 : x >= GU_X.STEP && x < GU_X.END ? GU_X.DEEP : guLow(x);
Object.assign(GU, {spawn: {x: 440, y: 276}, lights: [], pace: {...F1.pace}, dust: '#e6f0fa', slide: BOOTS.SLIDE, grace: BOOTS.GRACE});
for(let x = 0, a = 0; x <= GU.w; x++) if(x === GU.w || guY(x) !== guY(a)){ GU.solids.push({x: a, y: guY(a), w: x - a, h: 480 - guY(a), t: 'g', slope: x < 360}); a = x; }
GU.colliders = [...GU.solids];
const GU_C = {...ST_C, buds: [], gates: [], moonDoes: {}}, GUK = fieldKit(GU, GU_C);
const GUB = snowKit(GU, {ground: guLow, from: 13, wall: GU_X.IN + 80, at: GU_X.AT, size: 14, enough: GU_X.BIG, heal: 1 / 700, fresh: x => x < 338 ? 1 : 0.35,
  onBig(){ GUK.S.moon.bud = {}; GUK.moon('joy'); SND.sfx('moonYes'); }});
// the creepers. up: from the floor; or over the rim, hanging. shy: the first few, that shrink from him, and never touch him
const guVine = (x, up, shy) => ({x, up, shy, g: up ? GU_X.G : GU_X.RIM, x1: x, y1: 0, hot: 0, ph: hash2(x, 5) * 6, len: 30 + 14 * hash2(x, 9)});
const GU_V = [guVine(478, 1, 1), guVine(522, 1, 1), guVine(556, 1, 1), ...[618, 684, 752, 828, 904].map(x => guVine(x, 1)), ...[596, 650, 718, 790, 868].map(x => guVine(x, 0))];
const GU_S = {idle: 0, lead2: 0};
const guIn = () => P.x + P.w > GU_X.PIT && P.x < GU_X.END && P.y + P.h > GU_X.G + 12;          // he's down the crack
function guStart(){ Object.assign(GU_S, {idle: 0, lead2: 40, win: 0, wind: 0, lash: 0, who: null, struck: 0, hits: 0, busy: 0, hold: 0, d0: 0, x0: 0, daze: 0, drop: 0, over: 0, fly: 0, last: 0}); GM_STATE.flash = 0; for(const v of GU_V){ v.hot = 0; const r = guRest(v); v.x1 = r[0]; v.y1 = r[1]; } }

function guTick(){ const S = GU_S, B = GUB.S, m = l1Mid(); bootsTick(S, true, true); if(S.win > 0) S.win--; if(GM_STATE.flash > 0) GM_STATE.flash--; if(S.lash > 0) S.lash--; if(S.daze > 0) S.daze--;
  // the ball: it's in, and it's gone
  if(!S.busy && !B.held && !B.gone && B.x + GUB.half() > GU_X.IN + 6){ GUB.seize(); Object.assign(S, {busy: 1, d0: B.d, x0: B.x, hold: GU_T.HOLD(B.d), wind: 0, who: null}); if(Math.abs(m - B.x) < 60) P.runT = 0; SND.sfx('slither'); SND.sfx('drop'); burst(B.x, GU_X.G - B.d / 2, '#f2f8ff', 14); }
  if(S.busy){ const t = S.busy++, k = TK.ease(t / GU_T.LIFT), u = Math.max(0, (t - GU_T.LIFT) / S.hold), tug = 2 + 5 * u; B.d = S.d0 * (1 - 0.42 * Math.min(1, u));
    B.x = S.x0 + (GU_X.IN + 52 - S.x0) * k + k * (Math.sin(t / 7) * tug + Math.sin(t / 3.1) * tug * 0.3); B.hy = GU_X.G - 74 * k + k * Math.sin(t / 5) * 2; B.rot += Math.sin(t / 7) * 0.03;
    if(t % (u > 0.6 ? 5 : 11) === 0){ burst(B.x + (hash2(t, 3) - 0.5) * B.d, B.hy - B.d * 0.2, '#e6f0fa', u > 0.6 ? 4 : 2); SND.hit('crumble', 0.2 + 0.4 * u); } if(t % 46 === 20) SND.sfx('slither', {gain: 0.5});
    if(u >= 1){ GUB.smash(); S.busy = 0; S.daze = GU_T.DAZE; } }
  // another, off the fir
  if(B.gone > 70 && !S.busy){ GUB.again(); GUB.seize(); S.drop = 1; B.hy = guLow(GU_X.AT) - 62; SND.hit('crumble', 0.5); burst(GU_X.AT, B.hy - 8, '#f2f8ff', 10); }
  if(S.drop){ const t = S.drop++; B.hy = Math.min(guLow(GU_X.AT), guLow(GU_X.AT) - 62 + t * t * 0.12); if(B.hy >= guLow(GU_X.AT)){ S.drop = 0; GUB.letGo(); burst(GU_X.AT, B.hy - 2, '#f2f8ff', 10); SND.hit('stoneLand', 0.3); } }
  // him. They see him coming, however fast; and wind up, back, away from him, as if they were afraid
  const back = P.dir < 0 && P.vx < 0.1 && P.push <= 0, near = GU_X.IN - (m + Math.max(0, P.vx) * GU_T.TELL), shield = !B.held && !B.gone && B.x > m && B.x - m < GUB.half() + 26, fast = m > GU_X.PIT - 24 && P.vx > 2.45;
  const him = !S.busy && !S.daze && !S.over && near < 0 && m > GU_X.IN - 90 && m < GU_X.END - 14 && !guIn() && !back && !shield && !fast;
  if(him && S.win <= GU_T.TELL){ if(!S.wind){ S.who = GU_V.filter(v => !v.shy).reduce((a, v) => Math.abs(v.x - m - 34) < Math.abs(a.x - m - 34) ? v : a); SND.sfx('tell'); } S.wind++;
    if(S.wind >= GU_T.TELL && !S.win){ S.wind = 0; S.lash = GU_T.LASH; if(m > GU_X.IN - 16) guHit(); else S.win = 30; } }
  else if(!him) S.wind = Math.max(0, S.wind - 2);
  // over, and safe. They come after him, and fall short
  if(!S.over && P.grnd && P.x + P.w > GU_X.END && !guIn()){ S.over = 1; if(S.busy){ GUB.smash(); S.busy = 0; } S.daze = 0; if(m < GU_X.END + 60){ SND.sfx('slither'); SND.hit('crumble', 0.4); } } else if(S.over){ S.over++; if(m < GU_X.IN || guIn()) S.over = 0; }
  const scared = S.busy || !(m > GU_X.IN - 70 && m < GU_X.END) ? 0 : 0.7; GUK.S.cower += (scared - GUK.S.cower) * 0.12;
  if(P.slide && P.grnd && Math.abs(m - S.last) < 12 && GUB.strip(Math.min(m, S.last) - 4, Math.max(m, S.last) + 4) > 0.5) burst(m - P.dir * 3, P.y + P.h - 3, '#fbfdff', 4); S.last = m;
  for(const v of GU_V) guMove(v); }
function guHit(){ const S = GU_S; S.struck = 1; S.hits++; S.win = GU_T.WIN; P.slide = 0; if(P.crouch && canStand()) setCrouch(false); Object.assign(P, {push: 14, pushV: -3.3, vy: -2.6, grnd: false, runT: 0}); GM_STATE.flash = 14; SND.sfx('drop'); burst(l1Mid(), P.y + 12, '#e6f0fa', 6); }

// where each one's tip wants to be
const guRest = v => v.up ? [v.x + Math.sin(frame / 41 + v.ph) * 7, v.g - v.len + Math.sin(frame / 29 + v.ph) * 2] : [v.x + Math.sin(frame / 37 + v.ph) * 8, v.g + v.len + 4 + Math.sin(frame / 31 + v.ph) * 2];
function guMove(v){ const S = GU_S, B = GUB.S, m = l1Mid(), hy = P.y + 12, d = m - v.x, a = Math.abs(d), r = guRest(v); let to = r, e = 0.08, hot = 0; const from = Math.sign(-d) || 1;
  if(v.shy){ if(a < 62 && !S.struck){ to = [v.x + from * 16, v.g - 9]; e = 0.16; } else if(S.struck && a < 90){ to = [v.x + Math.sign(d) * 12, v.g - v.len + 3]; e = 0.05; } }          // (they're not afraid any more)
  else if(S.busy){ const i = GU_V.indexOf(v), t = S.busy, q = i / 10 * Math.PI * 2 + 0.4, late = (i % 5) * 3; if(t > late){ to = [B.x + Math.cos(q) * B.d * 0.46, B.hy - B.d / 2 + Math.sin(q) * B.d * 0.46]; e = 0.34; hot = 1; } }
  else if(S.daze){ to = [r[0] - from * 6, r[1]]; e = 0.14; hot = 0.5; }
  else if(S.over && S.over < 74 && v.x > GU_X.PIT - 180 && m < GU_X.END + 130){ const k = Math.sin(Math.min(1, S.over / 74) * Math.PI), i = GU_V.indexOf(v); to = [Math.min(m - 15 - (i % 4) * 7, GU_X.END + 34 - (i % 4) * 9) * k + r[0] * (1 - k), (GU_X.G - 14 - (i % 5) * 9) * k + r[1] * (1 - k)]; e = 0.3; hot = 1; }
  else if(S.who === v && S.lash){ to = m > GU_X.IN - 16 || S.win > 40 ? [m, hy] : [GU_X.IN - 12, hy]; e = 0.75; hot = 1; }
  else if(S.who === v && S.wind){ to = [v.x + from * (18 + S.wind * 0.6) + Math.sin(frame * 1.5) * 1.2, v.up ? v.g - 16 : v.g + 14]; e = 0.2; hot = S.wind > 6 ? 1 : 0.4; }
  else if(guIn() && v.x > GU_X.PIT - 90){ to = [v.x + (GU_X.PIT + 6 - v.x) * 0.7, GU_X.G - 14 - v.len * 0.4]; e = 0.05; }          // over the edge, looking down at him
  else if(a < 70 && !S.struck){ to = [v.x + from * 14, v.up ? v.g - 12 : v.g + 18]; e = 0.14; }                                       // shrinking, as they always have
  else if(a < 90){ to = [r[0] + Math.sign(d) * 14, r[1] + (v.up ? 4 : 6)]; hot = 0.25; }
  v.x1 += (to[0] - v.x1) * e; v.y1 += (to[1] - v.y1) * e; v.hot += (hot - v.hot) * 0.25; }

// the hint arrow, if he's stood about: to the ball; up the bank with it, till it's big; into the gully; and over
GU.guide = () => { const S = GU_S, B = GUB.S, m = l1Mid(); if(S.idle < 900 || m > GU_X.END) return null; if(S.busy) return {x: GU_X.END + 12, y: GU_X.G - 14}; if(B.gone || B.held) return null; if(guIn()) return {x: GU_X.PIT + 6, y: GU_X.G - 10};
  if(B.d < GU_X.BIG) return m < B.x ? {x: B.x + GUB.half() + 8, y: guLow(B.x) - B.d - 14} : {x: B.x - 60, y: guLow(B.x - 60) - 14}; return m > B.x ? {x: B.x - GUB.half() - 8, y: guLow(B.x) - B.d - 14} : {x: Math.min(GU_X.IN + 10, B.x + 90), y: guLow(B.x + 90) - 16}; };
GU.play = {
  start(){ Object.assign(F1_S, {three: 0, two: 0, lake: 0, epic: 0, turn: 0, six: 0, five: 0}); GUK.reset(); GUB.reset(); bootsStart(GU_S); guStart(); },
  tick(){ GUB.tick(); guTick(); GUK.tick(); GU_S.idle = Object.values(K).some(Boolean) ? 0 : GU_S.idle + 1; },
  // a leap at full tilt carries: the boots hold him up a little. (So there's a good long stretch to jump from, not just the very edge); and he can haul himself up from a bit lower
  beforeStep(){ const S = GU_S; if(P.grnd) S.fly = 0; else if(!S.fly && P.vy < -4 && P.vx > 2.45 && P.x > GU_X.PIT - 60 && P.x < GU_X.END) S.fly = 1; if(S.fly && P.vx > 1.5) P.vy -= 0.09;
    stHaul({WALL: GU_X.END, LEDGE: GU_X.G}, 13); },
  camX(){ const m = l1Mid(), S = GU_S, l = m < 330 ? 50 : m < GU_X.IN - 90 ? 26 : m < GU_X.END ? 66 : 20; S.lead2 += (l - S.lead2) * 0.05; return m - VW / 2 + S.lead2 + S.lead * 0.4; },
  camY: () => Math.min(P.y + P.h, GU_X.G + 58) - 24 - VH * 0.64,
  drawBackground: () => stFar(),
  drawWorld(){ guWall(); guFir(); for(const v of GU_V) if(!(GU_S.busy ? GU_V.indexOf(v) % 3 === 0 : 0)) guDraw(v); GUB.draw(); if(GU_S.busy) for(const v of GU_V) if(!v.shy && GU_V.indexOf(v) % 3 === 0) guDraw(v); GUK.draw(); },
  drawWorldFront(){ bootsDraw(GU_S); GUK.drawFront(); gmFlashDraw(); stSnow(guY, {snow: x => x < GU_X.IN + 80 ? GUB.snow(x) : x < GU_X.END ? 0.35 : 1}, GU.w, 9999); if(GU_S.lash && GU_S.who) guDraw(GU_S.who); },
};
GU.lit = STP.lit; GU.musicNow = STP.musicNow;

// ── drawing it, plain ──
const guPaint = (T, x0, y0, x1, y1) => stPaint(T, x0, y0, x1, y1, guY);
// the rock behind: the gully's far side, in shade, with snow along the top of it
const guWall = (() => { let c; const X0 = GU_X.IN - 40, W = GU_X.END + 30 - X0, Y0 = GU_X.RIM - 22, C = ['#6f8099', '#5c6d86', '#4d5d76', '#3f4e66']; return () => { c = c || (() => { const T = new Pix(W, GU_X.DEEP + 1 - Y0); for(let i = 0; i < W; i++){ const x = X0 + i, k = Math.min(1, i / 34, (W - i) / 40), top = Math.round(GU_X.RIM + (1 - TK.ease(k)) * 118 + Math.sin(x / 19) * 4 + Math.sin(x / 6.3) * 2 + (hash2(x >> 3, 4) - 0.5) * 5);
      for(let y = top; y < Math.min(GU_X.G + 1, guY(x) + 1); y++){ const d = y - top, b = (y + Math.round(Math.sin(x / 31) * 6 + Math.sin(x / 8) * 2)) % 27; T.set(i, y - Y0, d < 1 ? '#f2f8ff' : d < 5 + Math.sin(x / 9) * 2 ? '#d5e2ef' : d < 7 + Math.sin(x / 9) * 2 ? '#a9bfd8' : b === 0 ? C[3] : b === 1 ? C[0] : stBand(x * 0.8, y, 4) > 0.95 ? C[1] : C[2]); }
      // down the crack it's dark, and darker as it goes; its two sides broken
      if(guY(x) > GU_X.G) for(let y = GU_X.G; y < guY(x); y++){ const l = x - GU_X.PIT - Math.sin(y / 6) * 2, r = GU_X.END - x + Math.sin(y / 5 + 2) * 2, d = (y - GU_X.G) / 84 + (Math.min(l, r) < 5 ? -0.25 : 0) + Math.sin(x / 9 + y / 7) * 0.05; T.set(i, y - Y0, d < 0.05 ? '#3f4e66' : d < 0.3 ? '#2f3c53' : d < 0.62 ? '#222d42' : '#182134'); } } return T.done(); })(); if(camX + VW > X0 && camX < X0 + W) ctx.drawImage(c, X0, Y0); }; })();
function guFir(){ const f = stFir(), x = GU_X.FIR, g = guLow(x); ctx.fillStyle = 'rgba(40,62,94,0.25)'; ctx.fillRect(x - 24, g + 1, 52, 2); ctx.drawImage(f, x - 45, g - 119); }
// a creeper: as level 1's (tkVine), thick to thin, thorned; and a shade brighter when it means it. Its fingers close on what it's got
const GU_WOOD = ['#1d1410', '#3d291d', '#593c28'], GU_HOT = ['#2b1a10', '#7a4c2a', '#a36a3c'];
function guDraw(v){ if(v.x < camX - 160 || v.x > camX + VW + 160) return; const own = COL.wood.slice(), hot = v.hot > 0.5, S = GU_S; (hot ? GU_HOT : GU_WOOD).forEach((c, i) => { COL.wood[i] = c; });
  try { const s = v.up ? -1 : 1, dx = v.x1 - v.x, dy = v.y1 - v.g, far = Math.hypot(dx, dy), bow = Math.max(6, v.len * 0.9 - far * 0.25), side = Math.sign(dx) || 1;
    const T = tkVine([[v.x, v.g - s * 4], [v.x - side * bow * 0.3, v.g + s * (6 + far * 0.12)], [v.x + dx * 0.3, v.g + dy * 0.45 + s * bow * 0.5], [v.x + dx * 0.72, v.g + dy * 0.85 + s * bow * 0.35], [v.x1, v.y1]], v.shy ? 2.4 : 4, 1.5, v.x & 7); if(!T) return;
    const open = S.busy && !v.shy ? -0.5 : S.who === v && S.lash ? 0.9 : v.shy ? 0.4 : 0.6, n = v.shy ? 4 : 6; for(let i = 0; i < 3; i++){ let x = T.x, y = T.y, a = T.a + (i - 1) * open + Math.sin(frame / 11 + i * 2 + v.ph) * 0.15; for(let q = 0; q < n; q++){ a += (i - 1) * -0.06 + (S.busy ? 0.16 : 0.03); x += Math.cos(a); y += Math.sin(a); fpDot(COL.wood[0], x, y + 1); fpDot(COL.wood[q > n - 3 ? 2 : 1], x, y); } } }
  finally { own.forEach((c, i) => { COL.wood[i] = c; }); } }
const GU_LEVEL = {L: GU, num: 7, name: 'THE GULLY', hint: '', song: 'rocks', light: LAKE, from: {...GU.spawn}, build(){ this.terrain = tiledTerrain(GU, guPaint, 64); }};
SEVEN.push(GU_LEVEL);

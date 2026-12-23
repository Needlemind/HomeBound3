// ═══ Study: THE SKIM (levels 4 to 6, LEVELS.md) ═══
// Scott, 2026-12-23: "I like the skim idea, if we can make the physics of it work well enough." So: four stretches of water, to feel it on. A study, not level 4, and
// not its art. The move itself is the engine's (player.js, LEVEL.skim); what's here is the place, and the figures to choose.
//   1 ACROSS      a short one: get used to it
//   2 FROM A HILL longer than running speed will take him: slide down to it
//   3 OVER, UNDER a log to leap off the water over, and roots to stay low beneath
//   4 LILY PADS   longer than anything: each pad he lands on throws him on, faster
// Never deep: wherever he sinks he's up to his waist, and can wade out either way.
// K: how far a skim carries. J: how high it hops. On a phone, tap their labels. The title's 4, or its menu.
const SK_W = 5300, SK_WATER = 300;
const SK_LAND = [[0, 276], [560, 276], [650, 297], [690, 314], [880, 314], [935, 297], [990, 284], [1050, 276], [1240, 210], [1330, 210], [1640, 297], [1676, 314], [2330, 314], [2390, 297], [2450, 282], [2860, 282], [2920, 297], [2956, 314], [3400, 314], [3460, 297], [3520, 280], [3880, 280], [3940, 297], [3976, 314], [4990, 314], [5050, 297], [5110, 284], [SK_W, 284]];
const skY = x => { for(let i = 1; i < SK_LAND.length; i++) if(x <= SK_LAND[i][0]){ const [a, p] = SK_LAND[i - 1], [b, q] = SK_LAND[i]; return Math.round(p + (q - p) * (x - a) / (b - a)); } return SK_LAND.at(-1)[1]; };
const SK = newLevel(SK_W, 420, {x: 5220, y: 284});
Object.assign(SK, {spawn: {x: 60, y: 250}, water: SK_WATER, lights: [], pace: {walk: 1, run: 1.95, delay: 16, ramp: 130}, grace: 5, slide: {...RN.SLIDE}, dust: '#cfe0a0'});
const SK_SPANS = (() => { const out = []; let a = -1; for(let x = 0; x <= SK_W; x++){ const wet = x < SK_W && skY(x) > SK_WATER; if(wet && a < 0) a = x; if(!wet && a >= 0){ out.push([a, x]); a = -1; } } return out; })(); SK.surfX = SK_SPANS;
const SK_LOG = {x: 3075, y: SK_WATER - 13, w: 26, h: 27, t: 'g'}, SK_ROOT = {x: 3225, y: SK_WATER - 112, w: 70, h: 72, t: 'g'};
const SK_PADS = [4170, 4390, 4610, 4820].map(x => ({x, y: SK_WATER - 1, w: 64, h: 4, t: 'p', k: 0}));
for(let x = 0, a = 0; x <= SK_W; x++) if(x === SK_W || skY(x) !== skY(a)){ SK.solids.push({x: a, y: skY(a), w: x - a, h: 420 - skY(a), t: 'g', slope: true}); a = x; }
SK.colliders = [...SK.solids, SK_LOG, SK_ROOT, ...SK_PADS];
// the figures, three of each: the middle ones are the proposal
const SK_SET = {far: 1, high: 1, FAR: [['SHORT', 0.93], ['MIDDLING', 0.95], ['LONG', 0.968]], HIGH: [['FLAT', [0.4, 0.36]], ['LIKE A STONE', [0.7, 0.55]], ['BOUNCY', [1.2, 0.72]]]};
function skSet(){ SK.skim = {from: 1.9, keep: SK_SET.FAR[SK_SET.far][1], hop: SK_SET.HIGH[SK_SET.high][1], grav: 0.3, stop: 1.45, leap: 5.4}; } skSet();
const SK_S = {rings: [], heel: [], last: null, from: 0, best: 0, lead: 0};
const SK_NOTES = [62, 64, 66, 69, 71, 74, 76, 78, 81, 83, 86, 88, 90];
const skLabels = () => [`${TOUCH ? 'TAP' : 'K'}  CARRIES: ${SK_SET.FAR[SK_SET.far][0]}`, `${TOUCH ? 'TAP' : 'J'}  HOPS: ${SK_SET.HIGH[SK_SET.high][0]}`];
const skNext = i => { const k = i ? 'high' : 'far'; SK_SET[k] = (SK_SET[k] + 1) % 3; skSet(); };
const SK_SIGNS = [[430, 'RUN, THEN DOWN AS YOU REACH THE WATER'], [1230, 'SLIDE DOWN TO IT'], [2700, 'JUMP WORKS OFF THE WATER TOO'], [3740, 'THE PADS THROW YOU ON']];

SK.play = {
  start(){ Object.assign(F1_S, {three: 0, two: 0, lake: 0, epic: 0, turn: 0}); Object.assign(SK_S, {rings: [], heel: [], last: null, from: 0, lead: 0}); for(const p of SK_PADS) p.k = 0; },
  camX: () => P.x - VW / 2 + 5 + SK_S.lead,
  tick(){ const S = SK_S, v = Math.abs(P.vx); S.lead += (P.dir * 78 * Math.max(0, Math.min(1, (v - 1.4) / 1.6)) - S.lead) * 0.035;
    S.heel.unshift([P.x + 5 - P.dir * 3, P.y + P.h - 1]); if(S.heel.length > 22) S.heel.pop(); S.rings = S.rings.filter(r => ++r.t < 60); for(const p of SK_PADS) p.k *= 0.9;
    if(S.from && !P.skim){ S.last = {px: Math.round(Math.abs(P.x - S.from)), n: S.n - 1}; S.best = Math.max(S.best, S.last.px); S.from = 0; } },
  onSkim(x, v, n){ const S = SK_S; if(!S.from) S.from = P.x; S.n = n; S.rings.push({x, t: 0, k: v / 3.2}); burst(x - P.dir * 3, SK_WATER - 1, '#eaf6f0', 2 + Math.round(v)); burst(x, SK_WATER - 1, '#9ccfd0', 2); MUSIC.tap('skimHop', 0.35 + 0.15 * v, SK_NOTES[Math.min(SK_NOTES.length - 1, n - 2)] || 62); },
  skimOn(on){ if(on !== 'p') return false; const p = SK_PADS.find(p => P.x + P.w > p.x && P.x < p.x + p.w); if(!p) return false; p.k = 1; P.skimV = Math.sign(P.skimV) * Math.min(4, Math.abs(P.skimV) + 0.75); return true; },
  key(e){ if(e.repeat) return; if(e.code === 'KeyK') skNext(0); if(e.code === 'KeyJ') skNext(1); },
  drawBackground: (cx, cy) => faBackground(cx, 330 + cy * 0.2),
  drawWorld(){ const L = faLight(); for(const [x, t] of SK_SIGNS) if(Math.abs(x - camX - VW / 2) < VW){ const y = skY(x) - 74, w = textW(t); ctx.fillStyle = FRM.bg + '0.55)'; ctx.fillRect(x - w / 2 - 4, y - 3, w + 8, 11); px(t, Math.round(x - w / 2), y, FRM.text); }
    const g = SK_LOG; for(let x = 0; x < g.w; x++) for(let y = 0; y < g.h; y++){ const r = Math.hypot(x - g.w / 2 + 0.5, (y - 12) * 1.05); if(r > 13) continue; ctx.fillStyle = r > 11.5 ? '#2a1c1a' : (r | 0) % 4 === 0 ? '#5a3e2e' : '#8a6446'; ctx.fillRect(g.x + x, g.y + y, 1, 1); } ctx.fillStyle = L.turf[1]; ctx.fillRect(g.x + 5, g.y - 1, 16, 2);
    ctx.drawImage(rnArchArt(SK_ROOT.w), SK_ROOT.x - 24, SK_WATER + 14 - RN.GAP - RN.TALL - 50, SK_ROOT.w + 48, RN.TALL + RN.GAP + 20 + 36);
    for(const p of SK_PADS){ const d = Math.round(p.k * 3); ctx.fillStyle = L.turf[3]; ctx.fillRect(p.x + 3, p.y + d + 2, p.w - 6, 2); ctx.fillStyle = L.turf[2]; ctx.fillRect(p.x, p.y + d, p.w, 2); ctx.fillStyle = L.turf[0]; ctx.fillRect(p.x + 2, p.y + d, p.w - 4, 1); ctx.fillRect(p.x, p.y + d - 2, 2, 2); ctx.fillRect(p.x + p.w - 2, p.y + d - 2, 2, 2); } },
  drawWorldFront(){ const S = SK_S, k = Math.max(0, Math.min(1, (Math.abs(P.vx) - 1.4) / 1.4)); ctx.save(); ctx.globalCompositeOperation = 'lighter';
    if(k > 0) for(let i = 1; i < S.heel.length; i++){ ctx.globalAlpha = k * 0.7 * (1 - i / S.heel.length); ctx.strokeStyle = COL.gold[1]; ctx.lineWidth = 2.6 * (1 - i / S.heel.length) + 0.4; ctx.beginPath(); ctx.moveTo(...S.heel[i - 1]); ctx.lineTo(...S.heel[i]); ctx.stroke(); } ctx.restore();
    const F = playerFrame(); ctx.drawImage(l3Shod(F.img), F.x, F.y); glow(P.x + 5, P.y + P.h - 1, {size: 11 + 12 * k, colour: COL.gold[1], intensity: 0.3 + 0.3 * k, pulse: 0});
    for(const r of S.rings){ const w = 4 + r.t * 0.7 * r.k, a = 1 - r.t / 60; ctx.globalAlpha = 0.85 * a; ctx.fillStyle = '#f4fbf6'; for(const s of [-1, 1]) ctx.fillRect(Math.round(r.x + s * w - 3), SK_WATER, 6, 1); ctx.globalAlpha = 0.5 * a; ctx.fillRect(Math.round(r.x - w * 0.5), SK_WATER + 2, Math.round(w), 1); } ctx.globalAlpha = 1; },
  drawFG: (cx, cy) => faFront(cx, cy),
  drawHUD(){ skLabels().forEach((t, i) => { ctx.fillStyle = FRM.bg + '0.6)'; ctx.fillRect(4, 4 + i * 12, textW(t) + 6, 10); px(t, 7, 7 + i * 12, FRM.text); });
    const S = SK_S; if(S.last){ const t = `LAST SKIM: ${S.last.px} PX, ${S.last.n} HOPS. BEST ${S.best}`; ctx.fillStyle = FRM.bg + '0.6)'; ctx.fillRect(4, VH - 14, textW(t) + 6, 10); px(t, 7, VH - 11, FRM.text); } },
};
SK.waterLook = {deep: '#3f7f8c', tint: 'rgba(0,0,0,0)', surf: ['#ffffff', '#d6efe8', '#a8d4d2'], front(cx, cy, x0, x1, wy){ for(const [a, b] of SK_SPANS){ const l = Math.max(0, a - cx), r = Math.min(VW, b - cx); for(let x = Math.floor(l); x < r; x++){ const d = skY(Math.floor(x + cx)) - SK_WATER; if(d > 0){ ctx.fillStyle = 'rgba(70,146,160,0.62)'; ctx.fillRect(x, wy + 1, 1, d - 1); } } } }};
SK.lit = () => faLit('lit', -999, -999); SK.musicNow = () => 'view';
function skPaint(T, x0, y0, x1, y1){ const L = faLight(); for(let x = x0; x < x1; x++){ const g = skY(x), deep = 5 + hash2(x >> 1, 61) * 5; for(let y = Math.max(y0, g); y < y1; y++){ const d = y - g; T.set(x, y, d < 1 ? L.turf[0] : d < 3 ? L.turf[1] : d < deep ? L.turf[2] : d < deep + 2 ? L.turf[3] : L.earth[hash2(x >> 2, y >> 1) < 0.12 ? 2 : 1]); } } }
c.addEventListener('pointerdown', e => { if(mode !== 'play' || LEVEL !== SK || paused) return; const r = c.getBoundingClientRect(), x = (e.clientX - r.left) / r.width * VW, y = (e.clientY - r.top) / r.height * VH; if(x < 130 && y < 28) skNext(y < 15 ? 0 : 1); });
// it's not one of the game's levels: it's only in the list while it's being played, so level 3 doesn't run on into it
const SK_LEVEL = {L: SK, num: 4, name: 'THE SKIM', hint: '', song: 'morning', light: 0, from: {...SK.spawn}, build(){ this.terrain = tiledTerrain(SK, skPaint, 64); }};
function skimGo(){ if(!LEVELS.includes(SK_LEVEL)) LEVELS.push(SK_LEVEL); testRun = true; beginLevel(LEVELS.indexOf(SK_LEVEL)); }
function skimGone(){ const i = LEVELS.indexOf(SK_LEVEL); if(i >= 0) LEVELS.splice(i, 1); }
